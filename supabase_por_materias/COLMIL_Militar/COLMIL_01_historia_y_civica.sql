-- ============================================================================
-- SELAH SUPABASE: HISTORIA DE BOLIVIA Y CÍVICA (COLMIL)
-- Código de Materia: 'his_bol' | Total Reactivos: 346
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE HISTORIA DE BOLIVIA Y CÍVICA (COLMIL)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-1', 'his_bol', 'C Vica Y Doctrina De Estado', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-2', 'his_bol', 'Consolidaci N De La Rep Blica  1829 18', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-3', 'his_bol', 'Defensa De La Soberan A  Batalla De In', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-4', 'his_bol', 'Fundaci N De La Rep Blica  1825', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-5', 'his_bol', 'Guerra Del Acre Y Batalla De Bah A  19', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-6', 'his_bol', 'Guerra Del Chaco  Boquer N  1932', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-7', 'his_bol', 'Guerra Del Pac Fico  1879', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-8', 'his_bol', 'Historia De Bolivia Y Universal', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-9', 'his_bol', 'Historia Universal  La Guerra Fr A', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-10', 'his_bol', 'Historia Universal  Primera Y Segunda ', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-11', 'his_bol', 'Independencia  El Silogismo Altoperuan', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-12', 'his_bol', 'La Guerra De Guerrillas Y Republiqueta', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-13', 'his_bol', 'Misi N Constitucional De Las Fuerzas A', 'T13', 13)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-14', 'his_bol', 'Periodo Prehisp Nico  Tiwanaku', 'T14', 14)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-15', 'his_bol', 'Pueblos Del Oriente Y Se Or Os Aymaras', 'T15', 15)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-his_bol-16', 'his_bol', 'S Mbolos Patrios Del Estado', 'T16', 16)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (346 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-001', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quiénes son los autores del Himno Nacional?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-001-opt-a', 'COLMIL-HIS-001', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-001-opt-b', 'COLMIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-001-opt-c', 'COLMIL-HIS-001', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-001-opt-d', 'COLMIL-HIS-001', 'D', 'Benedetto Vincenti (Musica) Ignacio Sanjinez (Letra)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-002', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué quiere decir el UTTI POSSIDETIS JURIS y que establecía?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-002-opt-a', 'COLMIL-HIS-002', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-002-opt-b', 'COLMIL-HIS-002', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-002-opt-c', 'COLMIL-HIS-002', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-002-opt-d', 'COLMIL-HIS-002', 'D', 'Como posesión o como posees. Se refiere a que los partes interesados deben mantenerse en la situación territorial previa a las hostilidades o discusiones, mientras se resuelve el caso.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-003', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde y cuándo nació el libertador Simón Bolívar y en qué fecha murió y dónde?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-003-opt-a', 'COLMIL-HIS-003', 'A', 'Nació en Caracas el 24 de julio de 1783 Murió en diciembre de 1830', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-003-opt-b', 'COLMIL-HIS-003', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-003-opt-c', 'COLMIL-HIS-003', 'C', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-003-opt-d', 'COLMIL-HIS-003', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-004', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuántas Republicas libero Bolívar y cuál era s u nombre completo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-004-opt-a', 'COLMIL-HIS-004', 'A', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-004-opt-b', 'COLMIL-HIS-004', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-004-opt-c', 'COLMIL-HIS-004', 'C', '5 repúblicas Simón José Antonio de la Santísima Trinidad Bolívar y Palacios', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-004-opt-d', 'COLMIL-HIS-004', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-005', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En honor a que Batalla se instituyo el día 6 de agosto para recordar la fundación de la Repu blica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-005-opt-a', 'COLMIL-HIS-005', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-005-opt-b', 'COLMIL-HIS-005', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-005-opt-c', 'COLMIL-HIS-005', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-005-opt-d', 'COLMIL-HIS-005', 'D', 'En honor a la Batalla de Junín', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-006', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con que superficie nació Bolivia a la vida independiente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-006-opt-a', 'COLMIL-HIS-006', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-006-opt-b', 'COLMIL-HIS-006', 'B', '2.363.769 km2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-006-opt-c', 'COLMIL-HIS-006', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-006-opt-d', 'COLMIL-HIS-006', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-007', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año se desarrolló la Guerra del Pacífico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-007-opt-a', 'COLMIL-HIS-007', 'A', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-007-opt-b', 'COLMIL-HIS-007', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-007-opt-c', 'COLMIL-HIS-007', 'C', 'El año 1879', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-007-opt-d', 'COLMIL-HIS-007', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-008', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A quiénes recuerda la historia boliviana como las Heroínas de la Coronilla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-008-opt-a', 'COLMIL-HIS-008', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-008-opt-b', 'COLMIL-HIS-008', 'B', 'A las mujeres del pueblo que enfrentaron a las tropas realistas de Manuel Goyeneche', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-008-opt-c', 'COLMIL-HIS-008', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-008-opt-d', 'COLMIL-HIS-008', 'D', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-009', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál fue el presidente que concurrió a tres Guerras?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-009-opt-a', 'COLMIL-HIS-009', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-009-opt-b', 'COLMIL-HIS-009', 'B', 'Andrés de Santa Cruz', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-009-opt-c', 'COLMIL-HIS-009', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-009-opt-d', 'COLMIL-HIS-009', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-010', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo comenzó la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-010-opt-a', 'COLMIL-HIS-010', 'A', 'El año 1932', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-010-opt-b', 'COLMIL-HIS-010', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-010-opt-c', 'COLMIL-HIS-010', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-010-opt-d', 'COLMIL-HIS-010', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-011', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde fue el lugar donde se enfrentaron por primera vez bolivianos y paraguayos y en qué fecha?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-011-opt-a', 'COLMIL-HIS-011', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-011-opt-b', 'COLMIL-HIS-011', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-011-opt-c', 'COLMIL-HIS-011', 'C', 'Laguna Chuquisaca en fecha 24 y 31 de julio.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-011-opt-d', 'COLMIL-HIS-011', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-012', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién dijo "Pisar fuerte en el Chaco" durante la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-012-opt-a', 'COLMIL-HIS-012', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-012-opt-b', 'COLMIL-HIS-012', 'B', 'Daniel Salamanca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-012-opt-c', 'COLMIL-HIS-012', 'C', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-012-opt-d', 'COLMIL-HIS-012', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-013', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A quién se denominó el "Corralito de Villamontes"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-013-opt-a', 'COLMIL-HIS-013', 'A', 'A que el Presidente Salamanca en su tercera visita a Villamontes fue obligado a renunciar por el alto mando.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-013-opt-b', 'COLMIL-HIS-013', 'B', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-013-opt-c', 'COLMIL-HIS-013', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-013-opt-d', 'COLMIL-HIS-013', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-014', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién dijo "No soy enemigo de los ricos, pero soy más amigo de los pobres"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-014-opt-a', 'COLMIL-HIS-014', 'A', 'Gualberto Villarroel.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-014-opt-b', 'COLMIL-HIS-014', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-014-opt-c', 'COLMIL-HIS-014', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-014-opt-d', 'COLMIL-HIS-014', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-015', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue la batalla más sangrienta dura nte la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-015-opt-a', 'COLMIL-HIS-015', 'A', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-015-opt-b', 'COLMIL-HIS-015', 'B', 'Boquerón', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-015-opt-c', 'COLMIL-HIS-015', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-015-opt-d', 'COLMIL-HIS-015', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-016', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se realizó la Batalla de INGAVI?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-016-opt-a', 'COLMIL-HIS-016', 'A', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-016-opt-b', 'COLMIL-HIS-016', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-016-opt-c', 'COLMIL-HIS-016', 'C', 'El 18 de noviembre de 1841', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-016-opt-d', 'COLMIL-HIS-016', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-017', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año se inició la Guerra del Chaco y cuando termino?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-017-opt-a', 'COLMIL-HIS-017', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-017-opt-b', 'COLMIL-HIS-017', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-017-opt-c', 'COLMIL-HIS-017', 'C', 'Comenzó en 1932', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-017-opt-d', 'COLMIL-HIS-017', 'D', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-018', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Dónde nació el presidente German Busch Becerra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-018-opt-a', 'COLMIL-HIS-018', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-018-opt-b', 'COLMIL-HIS-018', 'B', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-018-opt-c', 'COLMIL-HIS-018', 'C', 'En San Javier ( Santa Cruz) el 23 de marzo de 1904.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-018-opt-d', 'COLMIL-HIS-018', 'D', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-019', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A los pies de qué cerros se fundó la ciudad Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-019-opt-a', 'COLMIL-HIS-019', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-019-opt-b', 'COLMIL-HIS-019', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-019-opt-c', 'COLMIL-HIS-019', 'C', 'Sica Sica – Churuguella.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-019-opt-d', 'COLMIL-HIS-019', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-020', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con cuántas Universidades cuenta Bolivia y cuáles son?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-020-opt-a', 'COLMIL-HIS-020', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-020-opt-b', 'COLMIL-HIS-020', 'B', 'Beni 2, Chuquisaca 4, Cochabamba 18, La Paz 23, Oruro 4, Pando 1, Sucre', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-020-opt-c', 'COLMIL-HIS-020', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-020-opt-d', 'COLMIL-HIS-020', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-021', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '22. - ¿Cuántas Intendencias tenía bajo su control la Audiencia de Charcas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-021-opt-a', 'COLMIL-HIS-021', 'A', '4 Intendencias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-021-opt-b', 'COLMIL-HIS-021', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-021-opt-c', 'COLMIL-HIS-021', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-021-opt-d', 'COLMIL-HIS-021', 'D', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-022', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es la extensión territorial que perdió Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-022-opt-a', 'COLMIL-HIS-022', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-022-opt-b', 'COLMIL-HIS-022', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-022-opt-c', 'COLMIL-HIS-022', 'C', 'El 1 de marzo de 1879.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-022-opt-d', 'COLMIL-HIS-022', 'D', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-023', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Hasta cuándo ejerció el poder de la "Republica Bolívar" el Libertador Simón José Antonio de la Santísima Trinidad Bolívar y Palacios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-023-opt-a', 'COLMIL-HIS-023', 'A', 'Hasta el 29 de Enero de 1825.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-023-opt-b', 'COLMIL-HIS-023', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-023-opt-c', 'COLMIL-HIS-023', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-023-opt-d', 'COLMIL-HIS-023', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-024', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con cuántas Provincias cuenta Bolivia en su Organización?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-024-opt-a', 'COLMIL-HIS-024', 'A', 'Cuenta con 112 provincias actualmente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-024-opt-b', 'COLMIL-HIS-024', 'B', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-024-opt-c', 'COLMIL-HIS-024', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-024-opt-d', 'COLMIL-HIS-024', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-025', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿El General José Ballivian Segurola bajo qué circunstancias crea el departamento del Beni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-025-opt-a', 'COLMIL-HIS-025', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-025-opt-b', 'COLMIL-HIS-025', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-025-opt-c', 'COLMIL-HIS-025', 'C', 'El 18 de noviembre de 1842 para poblar la región y separar de Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-025-opt-d', 'COLMIL-HIS-025', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-026', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron las principales medidas del Gobierno de Víctor Paz Estensoro?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-026-opt-a', 'COLMIL-HIS-026', 'A', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-026-opt-b', 'COLMIL-HIS-026', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-026-opt-c', 'COLMIL-HIS-026', 'C', 'Voto Universal, reforma agraria, nacionalización de las minas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-026-opt-d', 'COLMIL-HIS-026', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-027', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Mencione algunas de las Batallas en las que participó el Mariscal de Zepita Andrés de Santa Cruz Calahumana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-027-opt-a', 'COLMIL-HIS-027', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-027-opt-b', 'COLMIL-HIS-027', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-027-opt-c', 'COLMIL-HIS-027', 'C', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-027-opt-d', 'COLMIL-HIS-027', 'D', 'La batalla de la Tablada, Pichincha, Zepita.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-028', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién fue el Presidente de la Junta Nacional Tuitiva y Comandante del Ejército Patriota?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-028-opt-a', 'COLMIL-HIS-028', 'A', 'Fue Pedro Domingo Murillo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-028-opt-b', 'COLMIL-HIS-028', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-028-opt-c', 'COLMIL-HIS-028', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-028-opt-d', 'COLMIL-HIS-028', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-029', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién le confirió el grado de Teniente Coronel a Juana Azurduy de Padilla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-029-opt-a', 'COLMIL-HIS-029', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-029-opt-b', 'COLMIL-HIS-029', 'B', 'Le confirió Simón Bolívar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-029-opt-c', 'COLMIL-HIS-029', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-029-opt-d', 'COLMIL-HIS-029', 'D', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-030', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue la figura más notable, leal y heroica de "La Republiqueta" de Tarija?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-030-opt-a', 'COLMIL-HIS-030', 'A', 'Fue Moto Méndez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-030-opt-b', 'COLMIL-HIS-030', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-030-opt-c', 'COLMIL-HIS-030', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-030-opt-d', 'COLMIL-HIS-030', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-031', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién levant ó el primer y más completo mapa de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-031-opt-a', 'COLMIL-HIS-031', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-031-opt-b', 'COLMIL-HIS-031', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-031-opt-c', 'COLMIL-HIS-031', 'C', 'El presidente José María Linares.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-031-opt-d', 'COLMIL-HIS-031', 'D', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-032', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo fue conocido el Dpto. de Pando al crearse?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-032-opt-a', 'COLMIL-HIS-032', 'A', 'Fue conocido como Cobija – 24 de septiembre de 1 938.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-032-opt-b', 'COLMIL-HIS-032', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-032-opt-c', 'COLMIL-HIS-032', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-032-opt-d', 'COLMIL-HIS-032', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-033', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué gobierno y Mediante qué documento se establece como "Día del Niño Boliviano"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-033-opt-a', 'COLMIL-HIS-033', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-033-opt-b', 'COLMIL-HIS-033', 'B', 'En 1955 en la presidencia de Víctor Paz Estensoro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-033-opt-c', 'COLMIL-HIS-033', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-033-opt-d', 'COLMIL-HIS-033', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-034', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A nivel mundial en que año se determinó como Año Internacional del Niño?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-034-opt-a', 'COLMIL-HIS-034', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-034-opt-b', 'COLMIL-HIS-034', 'B', 'ONU, El 20 de noviembre de 1959 se aprobó la declaración de los derechos del niño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-034-opt-c', 'COLMIL-HIS-034', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-034-opt-d', 'COLMIL-HIS-034', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-035', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año y donde se dio el Primer Grito Libertario de América?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-035-opt-a', 'COLMIL-HIS-035', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-035-opt-b', 'COLMIL-HIS-035', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-035-opt-c', 'COLMIL-HIS-035', 'C', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-035-opt-d', 'COLMIL-HIS-035', 'D', 'En el año 1809 en Chuquisaca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-036', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién y en qué año declaro la independencia de las Provincias del Alto Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-036-opt-a', 'COLMIL-HIS-036', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-036-opt-b', 'COLMIL-HIS-036', 'B', 'El 6 de agosto de 1825.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-036-opt-c', 'COLMIL-HIS-036', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-036-opt-d', 'COLMIL-HIS-036', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-037', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se firmó el contrato para explotación del mineral entre Chile y Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-037-opt-a', 'COLMIL-HIS-037', 'A', 'En año 1863.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-037-opt-b', 'COLMIL-HIS-037', 'B', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-037-opt-c', 'COLMIL-HIS-037', 'C', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-037-opt-d', 'COLMIL-HIS-037', 'D', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-038', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se firmó y con qué nombre, el tratado por el cual se cede territorio a Brasil, después de la Guerra del Acre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-038-opt-a', 'COLMIL-HIS-038', 'A', 'Con el nombre de Metropolis.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-038-opt-b', 'COLMIL-HIS-038', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-038-opt-c', 'COLMIL-HIS-038', 'C', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-038-opt-d', 'COLMIL-HIS-038', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-039', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año se inicia el conflicto de la Guerra del Pacífico y cuando Termina?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-039-opt-a', 'COLMIL-HIS-039', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-039-opt-b', 'COLMIL-HIS-039', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-039-opt-c', 'COLMIL-HIS-039', 'C', 'Se inicia 1879 y termina el 20 de octubre de 1883.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-039-opt-d', 'COLMIL-HIS-039', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-040', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué gobierno se firma el tratado que calma la tensión que provoco la anulación del tratado de límites con Chile firmado en el Gobierno de Melgarejo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-040-opt-a', 'COLMIL-HIS-040', 'A', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-040-opt-b', 'COLMIL-HIS-040', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-040-opt-c', 'COLMIL-HIS-040', 'C', 'Tratado de 1866 y la firma de alianza con el Perú. Presidencia Agustín Morales.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-040-opt-d', 'COLMIL-HIS-040', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-041', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año y fecha se realizó la Campaña Naval de la Guerra del Pacífico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-041-opt-a', 'COLMIL-HIS-041', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-041-opt-b', 'COLMIL-HIS-041', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-041-opt-c', 'COLMIL-HIS-041', 'C', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-041-opt-d', 'COLMIL-HIS-041', 'D', 'El 18 de octubre de 1879.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-042', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuántos hombres tenía bajo su mando el Cnl. Emilio Sotomayor, en la batalla de Dolores?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-042-opt-a', 'COLMIL-HIS-042', 'A', 'La Batalla de Dolores es la batalla de San Francisco, el chileno Emilio Soto Mayor con 220 jinetes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-042-opt-b', 'COLMIL-HIS-042', 'B', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-042-opt-c', 'COLMIL-HIS-042', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-042-opt-d', 'COLMIL-HIS-042', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-043', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se produjo el levantamiento de indígenas aymaras?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-043-opt-a', 'COLMIL-HIS-043', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-043-opt-b', 'COLMIL-HIS-043', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-043-opt-c', 'COLMIL-HIS-043', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-043-opt-d', 'COLMIL-HIS-043', 'D', 'En el año 1781 Túpac Katari', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-044', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué combate es considerado uno de los más importantes de la contienda del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-044-opt-a', 'COLMIL-HIS-044', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-044-opt-b', 'COLMIL-HIS-044', 'B', 'El Boquerón.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-044-opt-c', 'COLMIL-HIS-044', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-044-opt-d', 'COLMIL-HIS-044', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-045', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué sobre nombre le colocaron al Tte. Rosendo Villa quien participó en la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-045-opt-a', 'COLMIL-HIS-045', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-045-opt-b', 'COLMIL-HIS-045', 'B', 'El Teniente Fantasma.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-045-opt-c', 'COLMIL-HIS-045', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-045-opt-d', 'COLMIL-HIS-045', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-046', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál era la extensión del Chaco Boreal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-046-opt-a', 'COLMIL-HIS-046', 'A', 'El chaco boreal cuenta con una extensión de 290.000 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-046-opt-b', 'COLMIL-HIS-046', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-046-opt-c', 'COLMIL-HIS-046', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-046-opt-d', 'COLMIL-HIS-046', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-047', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué situación se vivió en Bolivia, tras la desaparición de la confederación Perú-Boliviana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-047-opt-a', 'COLMIL-HIS-047', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-047-opt-b', 'COLMIL-HIS-047', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-047-opt-c', 'COLMIL-HIS-047', 'C', 'Renuncio Andrés de Santa Cruz y vino una crisis económica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-047-opt-d', 'COLMIL-HIS-047', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-048', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué obligo a Rene Barrientos a acudir al apoyo de los militares en su gobierno de 1966?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-048-opt-a', 'COLMIL-HIS-048', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-048-opt-b', 'COLMIL-HIS-048', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-048-opt-c', 'COLMIL-HIS-048', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-048-opt-d', 'COLMIL-HIS-048', 'D', 'El país empezó muchos alzamientos y huelgas en contra el gobierno.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-049', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde se desarrolló la Batalla del Alto de la Alianza?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-049-opt-a', 'COLMIL-HIS-049', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-049-opt-b', 'COLMIL-HIS-049', 'B', 'La Batalla de Tacna fue en la meseta del cerro Yuty Orko, alto del sol.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-049-opt-c', 'COLMIL-HIS-049', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-049-opt-d', 'COLMIL-HIS-049', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-050', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo declara la guerra Chile a Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-050-opt-a', 'COLMIL-HIS-050', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-050-opt-b', 'COLMIL-HIS-050', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-050-opt-c', 'COLMIL-HIS-050', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-050-opt-d', 'COLMIL-HIS-050', 'D', 'El 5 de abril de 1879.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-051', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el fundador de la ciudad de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-051-opt-a', 'COLMIL-HIS-051', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-051-opt-b', 'COLMIL-HIS-051', 'B', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-051-opt-c', 'COLMIL-HIS-051', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-051-opt-d', 'COLMIL-HIS-051', 'D', 'El Cap. Alonso de Mendoza el 20 de octubre de 1548.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-052', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuándo fue creada la 1ra. Bandera boliviana y con qué características?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-052-opt-a', 'COLMIL-HIS-052', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-052-opt-b', 'COLMIL-HIS-052', 'B', 'Fue creada el 17 de agosto de 1825, con las siguientes características: Verdea los costados, rojo en el centro con 5 estrellas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-052-opt-c', 'COLMIL-HIS-052', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-052-opt-d', 'COLMIL-HIS-052', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-053', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Por quién fue creado el Departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-053-opt-a', 'COLMIL-HIS-053', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-053-opt-b', 'COLMIL-HIS-053', 'B', 'Fue creado por Antonio José de Sucre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-053-opt-c', 'COLMIL-HIS-053', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-053-opt-d', 'COLMIL-HIS-053', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-054', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y por quienes fue protagonizada la Guerra Federal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-054-opt-a', 'COLMIL-HIS-054', 'A', 'La guerra fue protagonizada en diciembre de 1898.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-054-opt-b', 'COLMIL-HIS-054', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-054-opt-c', 'COLMIL-HIS-054', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-054-opt-d', 'COLMIL-HIS-054', 'D', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-055', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién derroco al presidente Paz Estenssoro?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-055-opt-a', 'COLMIL-HIS-055', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-055-opt-b', 'COLMIL-HIS-055', 'B', 'Rene Barrientos Ortuño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-055-opt-c', 'COLMIL-HIS-055', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-055-opt-d', 'COLMIL-HIS-055', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-056', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué Gobiernos fueron los más importantes en el periodo Liberal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-056-opt-a', 'COLMIL-HIS-056', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-056-opt-b', 'COLMIL-HIS-056', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-056-opt-c', 'COLMIL-HIS-056', 'C', 'Pando, Montes, Villazon, Gutierrez de 1899 a 1920.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-056-opt-d', 'COLMIL-HIS-056', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-057', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con que nombre se fundó la ciudad de Cochabamba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-057-opt-a', 'COLMIL-HIS-057', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-057-opt-b', 'COLMIL-HIS-057', 'B', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-057-opt-c', 'COLMIL-HIS-057', 'C', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-057-opt-d', 'COLMIL-HIS-057', 'D', 'Con el nombre de Villa de Oropeza.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-058', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué se conoce como Revolución de Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-058-opt-a', 'COLMIL-HIS-058', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-058-opt-b', 'COLMIL-HIS-058', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-058-opt-c', 'COLMIL-HIS-058', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-058-opt-d', 'COLMIL-HIS-058', 'D', 'Se conoce al primer grito libertario del 25 de mayo de 1809.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-059', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuánto tiempo gobernó Pedro Blanco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-059-opt-a', 'COLMIL-HIS-059', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-059-opt-b', 'COLMIL-HIS-059', 'B', 'Gobernó 5 días.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-059-opt-c', 'COLMIL-HIS-059', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-059-opt-d', 'COLMIL-HIS-059', 'D', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-060', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué consistía el Tratado de Petrópolis?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-060-opt-a', 'COLMIL-HIS-060', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-060-opt-b', 'COLMIL-HIS-060', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-060-opt-c', 'COLMIL-HIS-060', 'C', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-060-opt-d', 'COLMIL-HIS-060', 'D', 'El tratado de Petrópolis consistía en que Bolivia cedía territorio a Br asil.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-061', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y cómo termina la Guerra del Pacífico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-061-opt-a', 'COLMIL-HIS-061', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-061-opt-b', 'COLMIL-HIS-061', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-061-opt-c', 'COLMIL-HIS-061', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-061-opt-d', 'COLMIL-HIS-061', 'D', 'Termina el 20 de octubre de 1883.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-062', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Mediante que decreto se instituye el Día de la Bandera?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-062-opt-a', 'COLMIL-HIS-062', 'A', 'El 17 de noviembre de 1825.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-062-opt-b', 'COLMIL-HIS-062', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-062-opt-c', 'COLMIL-HIS-062', 'C', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-062-opt-d', 'COLMIL-HIS-062', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-063', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué paso en la Batalla de Junín?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-063-opt-a', 'COLMIL-HIS-063', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-063-opt-b', 'COLMIL-HIS-063', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-063-opt-c', 'COLMIL-HIS-063', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-063-opt-d', 'COLMIL-HIS-063', 'D', 'Simón Bolívar derroto al ejército esp añol en los campos de Junín.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-064', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué son los Símbolos Nacionales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-064-opt-a', 'COLMIL-HIS-064', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-064-opt-b', 'COLMIL-HIS-064', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-064-opt-c', 'COLMIL-HIS-064', 'C', 'La bandera El escudo La escarapela El himno nacional La cantuta y El Patujú', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-064-opt-d', 'COLMIL-HIS-064', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-065', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y en qué gobierno fue creado el Departamento de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-065-opt-a', 'COLMIL-HIS-065', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-065-opt-b', 'COLMIL-HIS-065', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-065-opt-c', 'COLMIL-HIS-065', 'C', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-065-opt-d', 'COLMIL-HIS-065', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-066', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y en qué gobierno fue creado el Departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-066-opt-a', 'COLMIL-HIS-066', 'A', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-066-opt-b', 'COLMIL-HIS-066', 'B', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-066-opt-c', 'COLMIL-HIS-066', 'C', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-066-opt-d', 'COLMIL-HIS-066', 'D', 'Fue creado durante el gobierno de José Antonio de Sucre el 23 de enero de 1826.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-067', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se fundó la ciudad de Cobija y con qué nombre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-067-opt-a', 'COLMIL-HIS-067', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-067-opt-b', 'COLMIL-HIS-067', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-067-opt-c', 'COLMIL-HIS-067', 'C', 'El 9 de marzo de 1906.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-067-opt-d', 'COLMIL-HIS-067', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-068', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde era la sede del Congreso Nacional desde 1825?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-068-opt-a', 'COLMIL-HIS-068', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-068-opt-b', 'COLMIL-HIS-068', 'B', 'La sede era en la ciudad de Chuquisaca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-068-opt-c', 'COLMIL-HIS-068', 'C', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-068-opt-d', 'COLMIL-HIS-068', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-069', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué restos de la cultura Tiwanacota se tiene en la actualidad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-069-opt-a', 'COLMIL-HIS-069', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-069-opt-b', 'COLMIL-HIS-069', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-069-opt-c', 'COLMIL-HIS-069', 'C', 'La puerta del sol, Los Monolitos, Ponce Benet, Fraile, Puna Purco, Kalasasaya, Chullpas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-069-opt-d', 'COLMIL-HIS-069', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-070', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles eran los recursos que sustentaban la economía durante la Colonia y Republica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-070-opt-a', 'COLMIL-HIS-070', 'A', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-070-opt-b', 'COLMIL-HIS-070', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-070-opt-c', 'COLMIL-HIS-070', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-070-opt-d', 'COLMIL-HIS-070', 'D', 'Los recursos eran La agricultura y La minería.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-071', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo fue creada la Real Audiencia de Charcas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-071-opt-a', 'COLMIL-HIS-071', 'A', 'Fue creada la primera vez en 1561 y la segunda vez el 14 de abril de 1783.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-071-opt-b', 'COLMIL-HIS-071', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-071-opt-c', 'COLMIL-HIS-071', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-071-opt-d', 'COLMIL-HIS-071', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-072', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y en qué gobierno se modificó el segundo Escudo nacional?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-072-opt-a', 'COLMIL-HIS-072', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-072-opt-b', 'COLMIL-HIS-072', 'B', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-072-opt-c', 'COLMIL-HIS-072', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-072-opt-d', 'COLMIL-HIS-072', 'D', 'El 25 de julio de 1826 en el gobierno se José Antonio de Sucre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-073', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué artículo de la CPE: reconoce a la Wiphala como símbolo patrio?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-073-opt-a', 'COLMIL-HIS-073', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-073-opt-b', 'COLMIL-HIS-073', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-073-opt-c', 'COLMIL-HIS-073', 'C', 'Reconoce el artículo 6 párrafo II de la Constitución Política del Estado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-073-opt-d', 'COLMIL-HIS-073', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-074', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el nombre de origen del Continente actualmente denominado América?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-074-opt-a', 'COLMIL-HIS-074', 'A', 'El nombre de origen Américo Bespucio.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-074-opt-b', 'COLMIL-HIS-074', 'B', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-074-opt-c', 'COLMIL-HIS-074', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-074-opt-d', 'COLMIL-HIS-074', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-075', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el significado de Abya Yala?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-075-opt-a', 'COLMIL-HIS-075', 'A', 'Significa el nombre dado a América por el pueblo cuna de Panamá y Colombia antes que llegue colon. (Significa TIERRA EN PLENA MADURES)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-075-opt-b', 'COLMIL-HIS-075', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-075-opt-c', 'COLMIL-HIS-075', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-075-opt-d', 'COLMIL-HIS-075', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-076', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Los españoles llegan a América en 1492. ¿Qué año llegan los primeros conquistadores al territorio de lo que.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-076-opt-a', 'COLMIL-HIS-076', 'A', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-076-opt-b', 'COLMIL-HIS-076', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-076-opt-c', 'COLMIL-HIS-076', 'C', 'Llegan en noviembre de 1532.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-076-opt-d', 'COLMIL-HIS-076', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-077', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En 1549 se dio un alzamiento indígena en Potosí contra los primeros asentamientos españoles. ¿Quién dirigió este levantamiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-077-opt-a', 'COLMIL-HIS-077', 'A', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-077-opt-b', 'COLMIL-HIS-077', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-077-opt-c', 'COLMIL-HIS-077', 'C', 'Dirigió Tomas Katari.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-077-opt-d', 'COLMIL-HIS-077', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-078', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el Virrey Francisco de Toledo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-078-opt-a', 'COLMIL-HIS-078', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-078-opt-b', 'COLMIL-HIS-078', 'B', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-078-opt-c', 'COLMIL-HIS-078', 'C', 'Fue el quinto Virrey del Perú conde de Oropeza.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-078-opt-d', 'COLMIL-HIS-078', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-079', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué es la mita?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-079-opt-a', 'COLMIL-HIS-079', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-079-opt-b', 'COLMIL-HIS-079', 'B', 'Era una forma de trabajo obligatorio en las minas durante un año para todo hombre que cumplía los 18 años de edad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-079-opt-c', 'COLMIL-HIS-079', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-079-opt-d', 'COLMIL-HIS-079', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-080', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Tomas Katari?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-080-opt-a', 'COLMIL-HIS-080', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-080-opt-b', 'COLMIL-HIS-080', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-080-opt-c', 'COLMIL-HIS-080', 'C', 'Uno de los hermanos de Katari que intervinieron en los alzamientos indígenas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-080-opt-d', 'COLMIL-HIS-080', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-081', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Tomas Katari inicia un levantamiento porque las autoridades españolas ignoran los derechos reconocidos por Virrey de las Provincias Unidas del Rio de La Plata. ¿Qué año y en qué lugar sucedió la insurgencia dirigida por Tomas Katari?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-081-opt-a', 'COLMIL-HIS-081', 'A', 'En Chayanta-Potosí en el año 1781.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-081-opt-b', 'COLMIL-HIS-081', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-081-opt-c', 'COLMIL-HIS-081', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-081-opt-d', 'COLMIL-HIS-081', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-082', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Tomas Katari fue detenido varias veces. Durante su segunda detención es liberado por un grupo indígena armado ¿Cuándo ocurrió esto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-082-opt-a', 'COLMIL-HIS-082', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-082-opt-b', 'COLMIL-HIS-082', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-082-opt-c', 'COLMIL-HIS-082', 'C', 'Nicolás y Dámaso Katari.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-082-opt-d', 'COLMIL-HIS-082', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-083', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Túpac Amaru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-083-opt-a', 'COLMIL-HIS-083', 'A', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-083-opt-b', 'COLMIL-HIS-083', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-083-opt-c', 'COLMIL-HIS-083', 'C', 'José Gabriel Cóndor cancu, indígena que se sublevo contra los españoles en tinta cusco-Perú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-083-opt-d', 'COLMIL-HIS-083', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-084', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el nombre de ascendencia española de Túpac Amaru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-084-opt-a', 'COLMIL-HIS-084', 'A', 'José Gabriel Cóndor Cancu.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-084-opt-b', 'COLMIL-HIS-084', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-084-opt-c', 'COLMIL-HIS-084', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-084-opt-d', 'COLMIL-HIS-084', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-085', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Tomas Katari fue ejecutado por despeñamiento en la región de Chataquilla, cerca de la ciudad de La Plata, en la actualidad Sucre. ¿En qué fecha ocurrió la muerte del líder indígena?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-085-opt-a', 'COLMIL-HIS-085', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-085-opt-b', 'COLMIL-HIS-085', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-085-opt-c', 'COLMIL-HIS-085', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-085-opt-d', 'COLMIL-HIS-085', 'D', 'Lo mato el español Manuel Alvarez Villarroel de 1781', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-086', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Habiendo ejecutado a tomas Katari, sus captores son atacados y todos son ejecutados por los indígenas. En este hecho es que se escucha una consigna que demuestra que estos levantamientos estaban conectados con los de Túpac Amaru. ¿Cuál fue la consigna exclamada?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-086-opt-a', 'COLMIL-HIS-086', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-086-opt-b', 'COLMIL-HIS-086', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-086-opt-c', 'COLMIL-HIS-086', 'C', 'La consigna exclamada fue "Volveremos y seremos millones".', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-086-opt-d', 'COLMIL-HIS-086', 'D', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-087', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'A la muerte de Tomas Katari, ¿Qué rol desempeñaron los hermanos Dámaso y Nicolás Katari?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-087-opt-a', 'COLMIL-HIS-087', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-087-opt-b', 'COLMIL-HIS-087', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-087-opt-c', 'COLMIL-HIS-087', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-087-opt-d', 'COLMIL-HIS-087', 'D', 'Los hermanos Dámaso continuaron con los levantamientos indígenas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-088', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Victimas de traición, ¿Qué año fueron ejecutados los hermanos Dámaso y Nicolás Katari?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-088-opt-a', 'COLMIL-HIS-088', 'A', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-088-opt-b', 'COLMIL-HIS-088', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-088-opt-c', 'COLMIL-HIS-088', 'C', 'Fueron ejecutadas en Chayanta el año 1781.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-088-opt-d', 'COLMIL-HIS-088', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-089', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En todo el continente se producían levantamientos. Los de Túpac Amaru, Tomas Katari y Túpac Katari tuvieron cierto nivel de coordinación por lo que no fueron levantamientos aislados. ¿Dónde se desarrolló el levantamiento de Túpac Amaru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-089-opt-a', 'COLMIL-HIS-089', 'A', 'En la localidad de Tinta Cuzco-Perú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-089-opt-b', 'COLMIL-HIS-089', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-089-opt-c', 'COLMIL-HIS-089', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-089-opt-d', 'COLMIL-HIS-089', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-090', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron los objetivos del levantamiento de Túpac Amaru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-090-opt-a', 'COLMIL-HIS-090', 'A', 'Proclamarse rey y acabar con los españoles.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-090-opt-b', 'COLMIL-HIS-090', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-090-opt-c', 'COLMIL-HIS-090', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-090-opt-d', 'COLMIL-HIS-090', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-091', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde y cuándo fue ejecutado Túpac Amaru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-091-opt-a', 'COLMIL-HIS-091', 'A', 'Fue ejecutado en tinta Cusco-Perú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-091-opt-b', 'COLMIL-HIS-091', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-091-opt-c', 'COLMIL-HIS-091', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-091-opt-d', 'COLMIL-HIS-091', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-092', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Julián Apaza Nina, líder aymara, dirigió un levantamiento contra la opresión española y sitio dos veces a la ciudad de La Paz. ¿Qué nombre asume Apaza al inicio de su levantamiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-092-opt-a', 'COLMIL-HIS-092', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-092-opt-b', 'COLMIL-HIS-092', 'B', 'Túpac Katari.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-092-opt-c', 'COLMIL-HIS-092', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-092-opt-d', 'COLMIL-HIS-092', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-093', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Por qué Julián Apaza Nina asume el nombre de Túpac Katari?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-093-opt-a', 'COLMIL-HIS-093', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-093-opt-b', 'COLMIL-HIS-093', 'B', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-093-opt-c', 'COLMIL-HIS-093', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-093-opt-d', 'COLMIL-HIS-093', 'D', 'Tomaban nombres de sus antepasados.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-094', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año Túpac Katari sitio por primera vez la ciudad de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-094-opt-a', 'COLMIL-HIS-094', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-094-opt-b', 'COLMIL-HIS-094', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-094-opt-c', 'COLMIL-HIS-094', 'C', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-094-opt-d', 'COLMIL-HIS-094', 'D', 'El 15 de marzo de 1781.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-095', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo realizo Katari el segundo sitio a La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-095-opt-a', 'COLMIL-HIS-095', 'A', 'El 22 de abril de 1781.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-095-opt-b', 'COLMIL-HIS-095', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-095-opt-c', 'COLMIL-HIS-095', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-095-opt-d', 'COLMIL-HIS-095', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-096', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué sucedió en el Santuario de Peñas, tras los enfrentamientos de Katari con las fortalecidas fuerzas españolas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-096-opt-a', 'COLMIL-HIS-096', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-096-opt-b', 'COLMIL-HIS-096', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-096-opt-c', 'COLMIL-HIS-096', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-096-opt-d', 'COLMIL-HIS-096', 'D', 'Túpac Katari fue apresado y e jecutado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-097', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Barto li na Sisa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-097-opt-a', 'COLMIL-HIS-097', 'A', 'Fue la esposa de Túpac Katari llamado también Julián Apasa Nina.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-097-opt-b', 'COLMIL-HIS-097', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-097-opt-c', 'COLMIL-HIS-097', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-097-opt-d', 'COLMIL-HIS-097', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-098', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Los Trumpa guardianes desarrollaron continuos levantamientos. ¿En qué lugares del Oriente Boliviano se ejecutaron las sublevaciones de 1780 - 1781?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-098-opt-a', 'COLMIL-HIS-098', 'A', 'En Los Sauce s - Monteagudo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-098-opt-b', 'COLMIL-HIS-098', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-098-opt-c', 'COLMIL-HIS-098', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-098-opt-d', 'COLMIL-HIS-098', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-099', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quiénes dirigieron el levantamiento indígena en el Oriente boliviano de 1787 que continuaría en 1795?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-099-opt-a', 'COLMIL-HIS-099', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-099-opt-b', 'COLMIL-HIS-099', 'B', 'El levantamiento indígena dirigió Apia Guaki Tumpa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-099-opt-c', 'COLMIL-HIS-099', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-099-opt-d', 'COLMIL-HIS-099', 'D', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-100', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quiénes dirigieron el levantamiento indígena guaraní de 1799?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-100-opt-a', 'COLMIL-HIS-100', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-100-opt-b', 'COLMIL-HIS-100', 'B', 'El le vantamiento indígena guaraní dirigió Apia Guaki Tumpa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-100-opt-c', 'COLMIL-HIS-100', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-100-opt-d', 'COLMIL-HIS-100', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-101', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Mientras en Bolivia se gestaban movimientos libertarios, ¿cuál fue el primer país en América en abolir la esclavitud?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-101-opt-a', 'COLMIL-HIS-101', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-101-opt-b', 'COLMIL-HIS-101', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-101-opt-c', 'COLMIL-HIS-101', 'C', 'El primer país en abolir la esclavitud fue México en el año 1810 fue Miguel Hid algo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-101-opt-d', 'COLMIL-HIS-101', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-102', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron los movimientos libertarios que dieron inicio a la Guerra de la Independencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-102-opt-a', 'COLMIL-HIS-102', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-102-opt-b', 'COLMIL-HIS-102', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-102-opt-c', 'COLMIL-HIS-102', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-102-opt-d', 'COLMIL-HIS-102', 'D', 'En mayo de 1809 en Chuquisaca', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-103', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué hecho dio inicio al levantami ento del 25 de mayo de 1809?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-103-opt-a', 'COLMIL-HIS-103', 'A', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-103-opt-b', 'COLMIL-HIS-103', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-103-opt-c', 'COLMIL-HIS-103', 'C', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-103-opt-d', 'COLMIL-HIS-103', 'D', 'El cansancio contra los abusos españoles.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-104', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quiénes dirigieron el grito libertario del 25 de mayo de 1809?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-104-opt-a', 'COLMIL-HIS-104', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-104-opt-b', 'COLMIL-HIS-104', 'B', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-104-opt-c', 'COLMIL-HIS-104', 'C', 'Dirigió Jaime Zudañez', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-104-opt-d', 'COLMIL-HIS-104', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-105', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En la rebelión del 25 de mayo, en Sucre, además de los criollos, también hubo participación indígena. ¿Quién fue el principal indígena que participó en este grito libertario?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-105-opt-a', 'COLMIL-HIS-105', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-105-opt-b', 'COLMIL-HIS-105', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-105-opt-c', 'COLMIL-HIS-105', 'C', 'El principal indígena que participó fue el Cacique Colque.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-105-opt-d', 'COLMIL-HIS-105', 'D', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-106', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Durante el levantamiento del 16 de julio de 1809, los revolucionarios de La Paz conformaron una junta, de la cual sería presidente Pedro Domingo Murillo. ¿Cómo se denominó esta junta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-106-opt-a', 'COLMIL-HIS-106', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-106-opt-b', 'COLMIL-HIS-106', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-106-opt-c', 'COLMIL-HIS-106', 'C', 'Fue denominada Junta Tuitiva.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-106-opt-d', 'COLMIL-HIS-106', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-107', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Durante el grito libertario del 25 de mayo de 1809 los conspiradores tocan la campana de una de las catedrales para sublevar a la población, que hoy se denomina la Campana de la Libertad, ¿Dónde se encuentra esta campaña?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-107-opt-a', 'COLMIL-HIS-107', 'A', 'En la casa de la Libertad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-107-opt-b', 'COLMIL-HIS-107', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-107-opt-c', 'COLMIL-HIS-107', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-107-opt-d', 'COLMIL-HIS-107', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-108', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién sofoca el levantamiento del 16 de julio y que pasa con la Junta Tuitiva?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-108-opt-a', 'COLMIL-HIS-108', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-108-opt-b', 'COLMIL-HIS-108', 'B', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-108-opt-c', 'COLMIL-HIS-108', 'C', 'José Manuel de Goyeneche en fecha 30 de septiembre de 1889 se disuelve la Junta Tuitiva.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-108-opt-d', 'COLMIL-HIS-108', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-109', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Con el movimiento libertario derrotado, José Manuel de Goyeneche entra en La Paz, el 25 de octubre de 1809, y condena a los sublevados. ¿Cuál es la sentencia que se dicta contra Pedro Domingo Murillo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-109-opt-a', 'COLMIL-HIS-109', 'A', 'Murió en la Horca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-109-opt-b', 'COLMIL-HIS-109', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-109-opt-c', 'COLMIL-HIS-109', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-109-opt-d', 'COLMIL-HIS-109', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-110', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Uno de los miembros de la Junta Tuitiva, sería el responsable del encarcelamiento y muerte de Murillo. ¿Cómo se llamaba este personaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-110-opt-a', 'COLMIL-HIS-110', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-110-opt-b', 'COLMIL-HIS-110', 'B', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-110-opt-c', 'COLMIL-HIS-110', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-110-opt-d', 'COLMIL-HIS-110', 'D', 'Saturnino Castro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-111', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En 1810, luego de un periodo de calma después de los acontecimientos de mayo y julio de 1809, se produce otro levantamiento, esta vez en Trinidad, que sería disuelto con una gran matanza. ¿Quiénes dirigieron este levantamiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-111-opt-a', 'COLMIL-HIS-111', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-111-opt-b', 'COLMIL-HIS-111', 'B', 'Dirigió Pedro Ignacio Muiba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-111-opt-c', 'COLMIL-HIS-111', 'C', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-111-opt-d', 'COLMIL-HIS-111', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-112', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El levantamiento de 1810 en Trinidad fue reprimido por el Gobernador Pedro Pablo de Urquizo, quien antes haría una alianza con un importante cacique de la tribu Canichana. ¿Cuál era el nombre del cacique?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-112-opt-a', 'COLMIL-HIS-112', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-112-opt-b', 'COLMIL-HIS-112', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-112-opt-c', 'COLMIL-HIS-112', 'C', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-112-opt-d', 'COLMIL-HIS-112', 'D', 'El nombre del cacique fue Juan Maraza.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-113', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En Santa Cruz también se da un levantamiento contra la corona española, dirigido por los cruceños Suarez y Seoane, junto a los chuquisaqueños Lemoine y Moldes. ¿Qué fecha se da este levantamiento en la ciudad de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-113-opt-a', 'COLMIL-HIS-113', 'A', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-113-opt-b', 'COLMIL-HIS-113', 'B', 'El 24 de septiembre de 1812.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-113-opt-c', 'COLMIL-HIS-113', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-113-opt-d', 'COLMIL-HIS-113', 'D', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-114', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Siguiendo la ola de levantamientos luego de 1809, la ciudad de Oruro se subleva el 6 de octubre de 1810. ¿Quiénes dirigieron este levantamiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-114-opt-a', 'COLMIL-HIS-114', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-114-opt-b', 'COLMIL-HIS-114', 'B', 'Tomas Barron, Francisco del Ribro y Esteban Arze.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-114-opt-c', 'COLMIL-HIS-114', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-114-opt-d', 'COLMIL-HIS-114', 'D', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-115', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién es Esteban Arze?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-115-opt-a', 'COLMIL-HIS-115', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-115-opt-b', 'COLMIL-HIS-115', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-115-opt-c', 'COLMIL-HIS-115', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-115-opt-d', 'COLMIL-HIS-115', 'D', 'Esteban Arze era un patriota que encabezo el grito libertario en Cochabamba el 14 de Septiembre de 1810.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-116', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El levantamiento de Oruro recibe la ayuda de Esteban Arze, quien hacía tiempo venia luchando desde Cochabamba contra la corona española. A su llegada a la ciudad altiplánica enfrenta a los realistas derrotándolos el 14 de noviembre de 1810. ¿Dónde se desarrolla esta batalla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-116-opt-a', 'COLMIL-HIS-116', 'A', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-116-opt-b', 'COLMIL-HIS-116', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-116-opt-c', 'COLMIL-HIS-116', 'C', 'Se desarrolló en Aroma el 14 de noviembre de 1810.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-116-opt-d', 'COLMIL-HIS-116', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-117', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Potosí se levanta contra el dominio español. A la cabeza de este movimiento están patriotas como Salvador Mattos, Alejo y Mariano Nogales, los hermanos Militares, Manuel Molina, Mariano Zubieta, Melchor Daza, Diego Barrenechea y Pedro Costas. ¿En qué fecha se da esta revolución?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-117-opt-a', 'COLMIL-HIS-117', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-117-opt-b', 'COLMIL-HIS-117', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-117-opt-c', 'COLMIL-HIS-117', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-117-opt-d', 'COLMIL-HIS-117', 'D', 'El 10 de noviembre de 1810. ¿Quién era este personaje? R. Fue Francisco de Paula Sanz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-118', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué año y donde sucede el ultimo levantamiento contra el dominio español dirigido por Esteban Arze?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-118-opt-a', 'COLMIL-HIS-118', 'A', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-118-opt-b', 'COLMIL-HIS-118', 'B', 'Ocurrió en Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-118-opt-c', 'COLMIL-HIS-118', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-118-opt-d', 'COLMIL-HIS-118', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-119', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo y en qué circunstancias ocurrió la Batalla de la Coronilla en Cochabamba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-119-opt-a', 'COLMIL-HIS-119', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-119-opt-b', 'COLMIL-HIS-119', 'B', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-119-opt-c', 'COLMIL-HIS-119', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-119-opt-d', 'COLMIL-HIS-119', 'D', 'Las mujeres Cochabambinas se levantaron contra el ejército español el 27 de mayo de 1812.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-120', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denominaron las zonas en las que los revolucionarios tenían cierto control y cuántas había en el Alto Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-120-opt-a', 'COLMIL-HIS-120', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-120-opt-b', 'COLMIL-HIS-120', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-120-opt-c', 'COLMIL-HIS-120', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-120-opt-d', 'COLMIL-HIS-120', 'D', 'Se denominaron Zona s Guerrilleras o republiquetas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-121', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles eran los nombres de esas Republ iquetas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-121-opt-a', 'COLMIL-HIS-121', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-121-opt-b', 'COLMIL-HIS-121', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-121-opt-c', 'COLMIL-HIS-121', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-121-opt-d', 'COLMIL-HIS-121', 'D', 'Republiqueta de Chuquisaca – Larecaja Santa Cruz - Valle Grande. Tarija - Ay opaya cinti, porco y Chayanta.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-122', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Juana Azurduy de Padilla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-122-opt-a', 'COLMIL-HIS-122', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-122-opt-b', 'COLMIL-HIS-122', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-122-opt-c', 'COLMIL-HIS-122', 'C', 'Fue una guerrillera que en los campos de batalla se conoció con Manuel Ascencio Padilla, tuvieron 4 hijos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-122-opt-d', 'COLMIL-HIS-122', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-123', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'La Republiqueta de Larecaja, se encontraba comandada por el sacerdote católico Ildefonso Escolástico de las Muñecas. ¿Quién comando la Republiqueta de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-123-opt-a', 'COLMIL-HIS-123', 'A', 'Comando Ignacio Warnes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-123-opt-b', 'COLMIL-HIS-123', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-123-opt-c', 'COLMIL-HIS-123', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-123-opt-d', 'COLMIL-HIS-123', 'D', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-124', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién comando la Republiqueta de Vallegrande?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-124-opt-a', 'COLMIL-HIS-124', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-124-opt-b', 'COLMIL-HIS-124', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-124-opt-c', 'COLMIL-HIS-124', 'C', 'Coma ndo Ju an Antonio Álvarez de Arenales.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-124-opt-d', 'COLMIL-HIS-124', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-125', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'La Republiqueta de Cinti se encontraba comandada por José Vicente Camargo. ¿Quién comando la Republiqueta de Chayanata - Porco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-125-opt-a', 'COLMIL-HIS-125', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-125-opt-b', 'COLMIL-HIS-125', 'B', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-125-opt-c', 'COLMIL-HIS-125', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-125-opt-d', 'COLMIL-HIS-125', 'D', 'Comandaron Miguel Betanzas, José Ignacio de Zarate.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-126', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué Republiqueta comandaron Eust aquio Méndez, Francisco Pérez de Uriondo y Jose Maria Aviles?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-126-opt-a', 'COLMIL-HIS-126', 'A', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-126-opt-b', 'COLMIL-HIS-126', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-126-opt-c', 'COLMIL-HIS-126', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-126-opt-d', 'COLMIL-HIS-126', 'D', 'La Republiqueta de Tarija.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-127', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Derrotado en la batalla de El Villar en 1816, el comandante de la Republiqueta de La Laguna es capturado, y luego ejecutado. ¿Cómo fue ejecutado Manuel Ascencio Padilla, comandante de la Republiqueta de La Laguna?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-127-opt-a', 'COLMIL-HIS-127', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-127-opt-b', 'COLMIL-HIS-127', 'B', 'Fue decapitado, su cabeza fue puesta en la Plaza de la Laguna para escarmiento.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-127-opt-c', 'COLMIL-HIS-127', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-127-opt-d', 'COLMIL-HIS-127', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-128', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué papel desempaño el indígena Juan Huallparimachi en la Republiqueta de La Laguna?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-128-opt-a', 'COLMIL-HIS-128', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-128-opt-b', 'COLMIL-HIS-128', 'B', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-128-opt-c', 'COLMIL-HIS-128', 'C', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-128-opt-d', 'COLMIL-HIS-128', 'D', 'Fue un poeta quechua que se puso al servicio de su comandante para luchar en la republiqueta de la laguna.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-129', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'De lleno en la lucha por la independencia, los aguerridos y valientes indígenas de la región de Charcas se enfrentaron a los españoles en la Batalla de Jumbate. ¿Dónde y cuándo se desarrolló esta batalla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-129-opt-a', 'COLMIL-HIS-129', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-129-opt-b', 'COLMIL-HIS-129', 'B', 'El 12 de Marzo de 1816', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-129-opt-c', 'COLMIL-HIS-129', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-129-opt-d', 'COLMIL-HIS-129', 'D', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-130', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Con sencillas y rusticas armas como hondas, palos y piedras, los indígenas de Charcas derrotaron totalmente al ejercito realista, en la batalla de Jumbate. ¿Cómo denominaban a los realistas, los indígenas de Charcas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-130-opt-a', 'COLMIL-HIS-130', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-130-opt-b', 'COLMIL-HIS-130', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-130-opt-c', 'COLMIL-HIS-130', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-130-opt-d', 'COLMIL-HIS-130', 'D', 'Los denominaban los Verdes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-131', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue la última batalla librada en el Alto Perú contra la corona española?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-131-opt-a', 'COLMIL-HIS-131', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-131-opt-b', 'COLMIL-HIS-131', 'B', 'La Batalla de Junín el 9 de diciembre de 1824.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-131-opt-c', 'COLMIL-HIS-131', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-131-opt-d', 'COLMIL-HIS-131', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-132', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se llamaba el último general español que combatió en el Alto Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-132-opt-a', 'COLMIL-HIS-132', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-132-opt-b', 'COLMIL-HIS-132', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-132-opt-c', 'COLMIL-HIS-132', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-132-opt-d', 'COLMIL-HIS-132', 'D', 'General Goyeneche.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-133', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue la base geográfica y administrativa sobre la cual se creó la República de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-133-opt-a', 'COLMIL-HIS-133', 'A', 'Una república con 5 provincias que seguía con la administración española se llamara Alto Perú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-133-opt-b', 'COLMIL-HIS-133', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-133-opt-c', 'COLMIL-HIS-133', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-133-opt-d', 'COLMIL-HIS-133', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-134', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Ante la inminente caída de las autoridades españolas, hubo un grupo de personajes que cambiaron de bando para conservar su posición, pasando de realistas a independentistas ¿Cómo eran conocidos esos personajes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-134-opt-a', 'COLMIL-HIS-134', 'A', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-134-opt-b', 'COLMIL-HIS-134', 'B', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-134-opt-c', 'COLMIL-HIS-134', 'C', 'Eran conocidos como los 2 Caras.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-134-opt-d', 'COLMIL-HIS-134', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-135', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Con gran parte de los caudillos como Padilla, Warnes, Camargo y otros fuera de acción, la Asamblea Constituyente de 1825 una vez instalada, quedo bajo la dirección de antiguos realistas, pasados al bando independentista (los dos caras). ¿Cuál de ellos fue el principal conspirador para la creación de la nueva Republica a su conveniencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-135-opt-a', 'COLMIL-HIS-135', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-135-opt-b', 'COLMIL-HIS-135', 'B', 'El principal conspirador fue Olañeta.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-135-opt-c', 'COLMIL-HIS-135', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-135-opt-d', 'COLMIL-HIS-135', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-136', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se llamaba el único guerrillero de la independencia que firmó el acta de Declaración de Independencia en la Asamblea Constituyente de 1825?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-136-opt-a', 'COLMIL-HIS-136', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-136-opt-b', 'COLMIL-HIS-136', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-136-opt-c', 'COLMIL-HIS-136', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-136-opt-d', 'COLMIL-HIS-136', 'D', 'José Mariano Zerrano.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-137', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'La Asamblea Constituyente aprobó el 11 de agosto de 1825 una serie de premios y honores al Libertador Simón Bolívar. ¿Cuál fue el más importante de los reconocimientos que recibió el general venezolano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-137-opt-a', 'COLMIL-HIS-137', 'A', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-137-opt-b', 'COLMIL-HIS-137', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-137-opt-c', 'COLMIL-HIS-137', 'C', 'Llevar su nombre "Republica de Bolívar"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-137-opt-d', 'COLMIL-HIS-137', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-138', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se desarrolló el gobierno de Simón Bolívar?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-138-opt-a', 'COLMIL-HIS-138', 'A', 'Muy Sui Generis (visito La Paz, Potosí, La Plata y Cochabamba)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-138-opt-b', 'COLMIL-HIS-138', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-138-opt-c', 'COLMIL-HIS-138', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-138-opt-d', 'COLMIL-HIS-138', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-139', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuáles fueron las principales medidas que aprobó Simón Bolívar como Presidente de la nueva República?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-139-opt-a', 'COLMIL-HIS-139', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-139-opt-b', 'COLMIL-HIS-139', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-139-opt-c', 'COLMIL-HIS-139', 'C', 'Ley del 13 de agosto de 1825 la 1ra. Constitución Política del Estado, Los Símbolos Patrios.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-139-opt-d', 'COLMIL-HIS-139', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-140', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Antonio José de Sucre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-140-opt-a', 'COLMIL-HIS-140', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-140-opt-b', 'COLMIL-HIS-140', 'B', 'Un venezolano, nació el año 1795, murió el año 1830, fue presidente de Bolivia de 1826 a', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-140-opt-c', 'COLMIL-HIS-140', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-140-opt-d', 'COLMIL-HIS-140', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-141', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '145.- El principal organizador de la nueva Republica fue el Gran Mariscal de Ayacucho. ¿Qué medida aporto durante su gobierno?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-141-opt-a', 'COLMIL-HIS-141', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-141-opt-b', 'COLMIL-HIS-141', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-141-opt-c', 'COLMIL-HIS-141', 'C', 'Creo el Ministerio, Departamentos y Puso en vigencia la Constitución Política del Estado Vitalicia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-141-opt-d', 'COLMIL-HIS-141', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-142', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El 18 de abril de 1828 se produjo un motín en el cuartel de San Francisco en la ciudad de Sucre, en la que el Mariscal de Ayacucho fue herido y después del cual presento su renuncia. ¿Qué personaje importante y ex guerrillero de las Republiquetas falleció al intentar sofocar el motín?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-142-opt-a', 'COLMIL-HIS-142', 'A', 'Vicente Camargo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-142-opt-b', 'COLMIL-HIS-142', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-142-opt-c', 'COLMIL-HIS-142', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-142-opt-d', 'COLMIL-HIS-142', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-143', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el principal instigador del motín del 18 de abril de 1828 que se dio en el cuartel de San Francisco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-143-opt-a', 'COLMIL-HIS-143', 'A', 'Agustín Gamarra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-143-opt-b', 'COLMIL-HIS-143', 'B', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-143-opt-c', 'COLMIL-HIS-143', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-143-opt-d', 'COLMIL-HIS-143', 'D', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-144', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Simón Rodríguez, filósofo y educador venezolano, uno de los más grandes de su tiempo, tutor y mentor de Simón Bolívar, fue designado por el Libertador para elaborar un proyecto educativo para la nueva República. ¿Cómo se llamó el plan educativo propuesto por Simón Rodríguez para Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-144-opt-a', 'COLMIL-HIS-144', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-144-opt-b', 'COLMIL-HIS-144', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-144-opt-c', 'COLMIL-HIS-144', 'C', 'Modelo Liberal y Libertario.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-144-opt-d', 'COLMIL-HIS-144', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-145', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Una vez formada la Confederación Perú-Boliviana por el Mariscal Andrés de Santa Cruz, el principal país que se declaró enemigo de la misma fue chile, que desconoció el tratado de paucarpata y que mediante un conflicto armado logro su disolución. ¿En qué fecha tuvo lugar la Batalla de Yungay que significo el fin de la Confederación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-145-opt-a', 'COLMIL-HIS-145', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-145-opt-b', 'COLMIL-HIS-145', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-145-opt-c', 'COLMIL-HIS-145', 'C', 'El 20 de enero de 1839.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-145-opt-d', 'COLMIL-HIS-145', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-146', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el Mariscal Andrés de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-146-opt-a', 'COLMIL-HIS-146', 'A', 'Nació en la ciudad de La Paz de padre Español y madre indígena primero lucho en el ejército realista luego se pasó al patriotismo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-146-opt-b', 'COLMIL-HIS-146', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-146-opt-c', 'COLMIL-HIS-146', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-146-opt-d', 'COLMIL-HIS-146', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-147', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué lugar fue derrotada la fuerza invasora?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-147-opt-a', 'COLMIL-HIS-147', 'A', 'Campos de Ingavi.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-147-opt-b', 'COLMIL-HIS-147', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-147-opt-c', 'COLMIL-HIS-147', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-147-opt-d', 'COLMIL-HIS-147', 'D', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-148', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué políticas adopto Manuel Isidoro Belzu como presidente de la Republica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-148-opt-a', 'COLMIL-HIS-148', 'A', 'Apoyar a los pobres repartiendo dinero, era apodado el "Tata".', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-148-opt-b', 'COLMIL-HIS-148', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-148-opt-c', 'COLMIL-HIS-148', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-148-opt-d', 'COLMIL-HIS-148', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-149', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'La caída de Mariano Melgarejo, cochabambino de nacimiento, y uno de los presidentes más nefastos que tuvo la Republica, se debió a una insurrección general en la cual también hubo participación importante de contingentes indígenas. ¿Cómo se llamaba el aymara que dirigió aquellos contingentes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-149-opt-a', 'COLMIL-HIS-149', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-149-opt-b', 'COLMIL-HIS-149', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-149-opt-c', 'COLMIL-HIS-149', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-149-opt-d', 'COLMIL-HIS-149', 'D', 'Zarate Vilca ayudo a la caída de Melgarejo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-150', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Melgarejo inicio el primer gran intento por desarticular a la comunidad indígena desde que Sucre había suspendido durante su gobierno los decretos de Bolívar. ¿Cómo son conocidas estas acciones en contra de la comunidad indígena?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-150-opt-a', 'COLMIL-HIS-150', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-150-opt-b', 'COLMIL-HIS-150', 'B', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-150-opt-c', 'COLMIL-HIS-150', 'C', 'Confisco sus tierras para remataras.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-150-opt-d', 'COLMIL-HIS-150', 'D', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-151', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En 1875 se gestó el movimiento "igualitario" en la ciudad de Santa Cruz que propugnaba el federalismo con un tinte socialista. ¿Cómo se llamaba el principal dirigente de este movimiento?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-151-opt-a', 'COLMIL-HIS-151', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-151-opt-b', 'COLMIL-HIS-151', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-151-opt-c', 'COLMIL-HIS-151', 'C', 'Andrés Ibañez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-151-opt-d', 'COLMIL-HIS-151', 'D', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-152', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Ante la guerra no declarada de Chile con la invasión de Antofagasta el 14 de febrero de 1879, la población civil en Calama se organiza para defender territorio patrio. ¿Quiénes organizaron la defensa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-152-opt-a', 'COLMIL-HIS-152', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-152-opt-b', 'COLMIL-HIS-152', 'B', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-152-opt-c', 'COLMIL-HIS-152', 'C', 'Eduardo Abaroa y Nataniel Aguirre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-152-opt-d', 'COLMIL-HIS-152', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-153', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue el número de fuerzas por el lado boliviano en la heroica defensa de Calama?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-153-opt-a', 'COLMIL-HIS-153', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-153-opt-b', 'COLMIL-HIS-153', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-153-opt-c', 'COLMIL-HIS-153', 'C', 'No pasaron de 50 fusileros.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-153-opt-d', 'COLMIL-HIS-153', 'D', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-154', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Genoveva Ríos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-154-opt-a', 'COLMIL-HIS-154', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-154-opt-b', 'COLMIL-HIS-154', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-154-opt-c', 'COLMIL-HIS-154', 'C', 'Fue una niña que corrió a la prefectura bajo la bandera boliviana y se escapó con ella para que no caiga en manos chilenas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-154-opt-d', 'COLMIL-HIS-154', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-155', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Un Estafeta, conocido con el apodo de "Goyo", recorrió 380 kilómetros en seis días desde las costas del Océano Pacífico a La Paz para informar al gobierno de Hilarión Daza de la invasión chilena. ¿Quién fue ese extraordinario personaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-155-opt-a', 'COLMIL-HIS-155', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-155-opt-b', 'COLMIL-HIS-155', 'B', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-155-opt-c', 'COLMIL-HIS-155', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-155-opt-d', 'COLMIL-HIS-155', 'D', 'Gregorio Colque.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-156', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Hilarión Daza recibió la noticia de la invasión chilena traída por el estafeta Gregorio Collque y a primeras horas de la madrugada del 26 de febrero de dirigió a palacio de Gobierno y con sus ministros redacto dos decretos. La versión chilena asegura que el Mandatario "ocultó" la noticia para festejar el Carnaval. El periódico El Comercio público el 28 de febrero los dos decretos de Daza se desmienten la versión chilena. ¿De qué Decretos de trata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-156-opt-a', 'COLMIL-HIS-156', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-156-opt-b', 'COLMIL-HIS-156', 'B', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-156-opt-c', 'COLMIL-HIS-156', 'C', 'Mediante el decreto del 1 de marzo que hablaba de cortar todo comercio y comunicación con chile y desalojar a los habitantes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-156-opt-d', 'COLMIL-HIS-156', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-157', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron las principales causas para la invasión Chilena y la usurpación del litoral boliviano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-157-opt-a', 'COLMIL-HIS-157', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-157-opt-b', 'COLMIL-HIS-157', 'B', 'Que el gobierno boliviano subió el impuesto de 10 centavos a cada quintal de guano y salitre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-157-opt-c', 'COLMIL-HIS-157', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-157-opt-d', 'COLMIL-HIS-157', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-158', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo comenzó la Guerra Federal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-158-opt-a', 'COLMIL-HIS-158', 'A', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-158-opt-b', 'COLMIL-HIS-158', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-158-opt-c', 'COLMIL-HIS-158', 'C', 'Empieza por un choque entre campesinos y la elite urbana.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-158-opt-d', 'COLMIL-HIS-158', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-159', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Zarate Willka?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-159-opt-a', 'COLMIL-HIS-159', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-159-opt-b', 'COLMIL-HIS-159', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-159-opt-c', 'COLMIL-HIS-159', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-159-opt-d', 'COLMIL-HIS-159', 'D', 'Indígena Aymara, líder de sus campesinos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-160', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quiénes fueron los barones del Estaño?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-160-opt-a', 'COLMIL-HIS-160', 'A', 'Simón Patiño y Aramayo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-160-opt-b', 'COLMIL-HIS-160', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-160-opt-c', 'COLMIL-HIS-160', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-160-opt-d', 'COLMIL-HIS-160', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-161', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué papel cumplieron los barones del Estaño en la política y el gobierno de la Republica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-161-opt-a', 'COLMIL-HIS-161', 'A', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-161-opt-b', 'COLMIL-HIS-161', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-161-opt-c', 'COLMIL-HIS-161', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-161-opt-d', 'COLMIL-HIS-161', 'D', 'Desangrar Bolivia explotando toda la riqueza minera con grandes riquezas personales y nombrar presidentes por su poder económico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-162', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue la principal mina de estaño de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-162-opt-a', 'COLMIL-HIS-162', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-162-opt-b', 'COLMIL-HIS-162', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-162-opt-c', 'COLMIL-HIS-162', 'C', 'La Salvadora.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-162-opt-d', 'COLMIL-HIS-162', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-163', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Afianzada la economía del estaño en la Republica y habiendo pasado varios años de la traición de José Manuel Pando, quien actuaria de forma similar a Olañeta, la población indígena ya en el XX protagoniza nuevos levantamientos contra el gobierno que sigue tratando a los indios como los conquistadores españoles. ¿Cuáles fueron los levantamientos indígenas más importantes de este periodo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-163-opt-a', 'COLMIL-HIS-163', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-163-opt-b', 'COLMIL-HIS-163', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-163-opt-c', 'COLMIL-HIS-163', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-163-opt-d', 'COLMIL-HIS-163', 'D', 'En año', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-164', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'El presidente Saavedra en la represión al levantamiento de Jesús de Machaca dejo más de un centenar de casas incendiadas y un número similar de aymaras muertos entre mujeres, hombres y niños, ¿Qué dispuso el Presidente Hernando Siles respecto a los detenidos por el levantamiento de Chayanta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-164-opt-a', 'COLMIL-HIS-164', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-164-opt-b', 'COLMIL-HIS-164', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-164-opt-c', 'COLMIL-HIS-164', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-164-opt-d', 'COLMIL-HIS-164', 'D', 'Amnistía a los responsables del levantamiento.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-165', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Inspirada en los planteamientos de Franz Tamayo respecto a la "Creación de una pedagogía Nacional", ¿Qué características tenía la organización y orientación escolar en Warisata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-165-opt-a', 'COLMIL-HIS-165', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-165-opt-b', 'COLMIL-HIS-165', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-165-opt-c', 'COLMIL-HIS-165', 'C', 'Era la primera normal indígena donde la enseñanza fue el idioma aymara.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-165-opt-d', 'COLMIL-HIS-165', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-166', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El 4 de junio de 1923 a la par que los movimientos obreros comienzan la lucha por sus reivindicaciones, es también el fin de una de las primeras organizaciones sindicales de Bolivia. ¿Qué organización era esta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-166-opt-a', 'COLMIL-HIS-166', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-166-opt-b', 'COLMIL-HIS-166', 'B', 'La federación de llallagua y la salvadora crearon la federación obrera central.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-166-opt-c', 'COLMIL-HIS-166', 'C', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-166-opt-d', 'COLMIL-HIS-166', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-167', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El ejército paraguayo ataco Boquerón con el objetivo de retomarlo, para ello contaba con superioridad numérica. ¿Cuántos combatientes por bando se enfrentaron en la defensa de Boquerón?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-167-opt-a', 'COLMIL-HIS-167', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-167-opt-b', 'COLMIL-HIS-167', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-167-opt-c', 'COLMIL-HIS-167', 'C', '600 soldados', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-167-opt-d', 'COLMIL-HIS-167', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-168', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'En el Fortín Boquerón no hubo rendición, el Coronel Marzana decidió pedir una tregua para una capitulación honrosa. ¿Qué fecha sucedió la caída de Boquerón?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-168-opt-a', 'COLMIL-HIS-168', 'A', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-168-opt-b', 'COLMIL-HIS-168', 'B', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-168-opt-c', 'COLMIL-HIS-168', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-168-opt-d', 'COLMIL-HIS-168', 'D', 'En diciembre de 1932.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-169', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Marzana fue hecho prisionero y no volvería al país sino tres años más tarde. ¿Cuáles fueron sus palabras al ser consultado sobre la heroica defensa de Boqueron?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-169-opt-a', 'COLMIL-HIS-169', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-169-opt-b', 'COLMIL-HIS-169', 'B', 'No hicimos nada más que cumplir con nuestro deber.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-169-opt-c', 'COLMIL-HIS-169', 'C', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-169-opt-d', 'COLMIL-HIS-169', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-170', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron los Comandantes en Jefe del ejército boliviano durante la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-170-opt-a', 'COLMIL-HIS-170', 'A', 'General Filiberto Osorio de 1932 General José Leonardo Lanza 1932 General Hans Kund 1932-1933 General Enrique Peñaranda.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-170-opt-b', 'COLMIL-HIS-170', 'B', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-170-opt-c', 'COLMIL-HIS-170', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-170-opt-d', 'COLMIL-HIS-170', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-171', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué efectos internos ocasiono la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-171-opt-a', 'COLMIL-HIS-171', 'A', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-171-opt-b', 'COLMIL-HIS-171', 'B', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-171-opt-c', 'COLMIL-HIS-171', 'C', 'Quedamos con una gran depresión económica y nos dimos cuenta que la clase indígena aportaba mucho al país.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-171-opt-d', 'COLMIL-HIS-171', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-172', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El soldado boliviano probo una vez más en la Guerra del Chaco su valor y heroísmo como lo hiciera antes, en la Guerra del Pacífico. Sin pretender ignorar a los soldados anónimos indigenas y obreros. ¿Cuáles fueron algunos referentes de aquellos bolivianos que defendieron Bolivia en la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-172-opt-a', 'COLMIL-HIS-172', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-172-opt-b', 'COLMIL-HIS-172', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-172-opt-c', 'COLMIL-HIS-172', 'C', 'Su gran patriotismo, su gran lealtad, sacrificio y soberanía para resistir hambre sed y dolor.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-172-opt-d', 'COLMIL-HIS-172', 'D', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-173', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo termino la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-173-opt-a', 'COLMIL-HIS-173', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-173-opt-b', 'COLMIL-HIS-173', 'B', 'Perdimos grandes territorios en el Chaco Boreal', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-173-opt-c', 'COLMIL-HIS-173', 'C', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-173-opt-d', 'COLMIL-HIS-173', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-174', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Concluida la Guerra del Chaco y perdido gran parte del territorio en disputa al Paraguay, en Bolivia comienzan a germinar vientos de cambio contra los grupos tradicionales de poder y se fundan nuevos partidos con variadas tendencias. ¿Cuáles fueron los partidos más importantes que nacieron en este periodo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-174-opt-a', 'COLMIL-HIS-174', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-174-opt-b', 'COLMIL-HIS-174', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-174-opt-c', 'COLMIL-HIS-174', 'C', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-174-opt-d', 'COLMIL-HIS-174', 'D', 'El partido Liberal y el MNR.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-175', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué sucedió en el denominado corralito en noviembre de 1934?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-175-opt-a', 'COLMIL-HIS-175', 'A', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-175-opt-b', 'COLMIL-HIS-175', 'B', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-175-opt-c', 'COLMIL-HIS-175', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-175-opt-d', 'COLMIL-HIS-175', 'D', 'Que el presidente Daniel Salamanca fue obligado a renunciar a la presidencia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-176', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El gobierno de Toro, a pesar del discurso nacionalista y revolucionario al asumir el mando, fue más bien tibio con los grupos de poder, sin embargo dispuso algunas políticas importantes que tuvieron gran repercusión en la historia ¿Cuáles fueron las políticas más importantes asumidas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-176-opt-a', 'COLMIL-HIS-176', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-176-opt-b', 'COLMIL-HIS-176', 'B', 'Realizo la primera nacionalización de los hidrocarburos a la única empresa americana Estándar Oíl.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-176-opt-c', 'COLMIL-HIS-176', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-176-opt-d', 'COLMIL-HIS-176', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-177', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Fuera de la Constitución de 1938 que introdujo a Bolivia en la nueva corrientes del Constitucionalismo Social, reconociendo nuevos derechos individuales y colectivos, de orden civil, político y social, Busch tomo medidas importantes durante su gobierno que sobre todo fueron a favorecer a la clase obrera. ¿Qué tipo de medidas adopto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-177-opt-a', 'COLMIL-HIS-177', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-177-opt-b', 'COLMIL-HIS-177', 'B', 'Dicta un nuevo código de trabajo a favor de todo trabajador.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-177-opt-c', 'COLMIL-HIS-177', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-177-opt-d', 'COLMIL-HIS-177', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-178', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué medida importante respecto a la educación e hidrocarburos adopto German Busch durante su gobierno?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-178-opt-a', 'COLMIL-HIS-178', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-178-opt-b', 'COLMIL-HIS-178', 'B', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-178-opt-c', 'COLMIL-HIS-178', 'C', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-178-opt-d', 'COLMIL-HIS-178', 'D', 'Que se entregue el 100% de divisas al estado, una nueva ley de reforma educativa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-179', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Busch se vio constantemente acosado por los partidos de derecha, en particular tuvo un encuentro con el entonces jefe de partido liberal a quien en su despacho le dio una aleccionadora bofetada. ¿Cómo se llamaba este personaje que además público varias críticas a su gobierno?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-179-opt-a', 'COLMIL-HIS-179', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-179-opt-b', 'COLMIL-HIS-179', 'B', 'Fue German Busch.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-179-opt-c', 'COLMIL-HIS-179', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-179-opt-d', 'COLMIL-HIS-179', 'D', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-180', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue Alcides Arguedas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-180-opt-a', 'COLMIL-HIS-180', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-180-opt-b', 'COLMIL-HIS-180', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-180-opt-c', 'COLMIL-HIS-180', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-180-opt-d', 'COLMIL-HIS-180', 'D', 'Fue un gran escritor poeta historiador que nos dejó mucha literatura importante.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-181', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Por las circunstancias en las que sucedió la muerte de German Busch, siendo aún presidente de la Republica, siempre levanto sospechas que no se trató de un suicidio, sino de un asesinato. ¿Qué fecha aconteció la muerte de German Busch?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-181-opt-a', 'COLMIL-HIS-181', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-181-opt-b', 'COLMIL-HIS-181', 'B', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-181-opt-c', 'COLMIL-HIS-181', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-181-opt-d', 'COLMIL-HIS-181', 'D', 'El 23 de agosto de 1939', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-182', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Por qué es importante la masacre de Catavi de 1942 en la historia de la lucha obrera?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-182-opt-a', 'COLMIL-HIS-182', 'A', 'Creo la Federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-182-opt-b', 'COLMIL-HIS-182', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-182-opt-c', 'COLMIL-HIS-182', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-182-opt-d', 'COLMIL-HIS-182', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-183', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles fueron las características del Gobierno de Gualberto Villarroel?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-183-opt-a', 'COLMIL-HIS-183', 'A', 'Apoyar al campesino, a la clase obrera y a la clase minera.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-183-opt-b', 'COLMIL-HIS-183', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-183-opt-c', 'COLMIL-HIS-183', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-183-opt-d', 'COLMIL-HIS-183', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-184', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Fruto del Congreso Indígenal, Villarroel adopta dos medidas importantes para la historia de Bolivia y la reivindicación de la mayoría indígena del país. ¿Cuáles son estas medidas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-184-opt-a', 'COLMIL-HIS-184', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-184-opt-b', 'COLMIL-HIS-184', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-184-opt-c', 'COLMIL-HIS-184', 'C', 'Crea la federación Sindical de Trabajadores Mineros de Bolivia (FSTMB)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-184-opt-d', 'COLMIL-HIS-184', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-185', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Ante las medidas a favor del pueblo que iba tomando el gobierno de Villarroel, la rosca minero-feudal plasmado en el Partido de la Unión Republicana Socialista (PURS), logra que el partido de Izquierda Revolucionario (PIR) en una mala interpretación de la coyuntura nacional se alié a esta, traicionando así su vinculación con los sectores populares e instigando a la población junto con la prensa, a derrocar al Presidente que no solo se conformara con su renuncia, sino que lo colgaran en la plaza murillo junto a algunos de sus colaboradores ¿Qué fecha se dio este horrendo crimen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-185-opt-a', 'COLMIL-HIS-185', 'A', 'El 21 de julio de 1945.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-185-opt-b', 'COLMIL-HIS-185', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-185-opt-c', 'COLMIL-HIS-185', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-185-opt-d', 'COLMIL-HIS-185', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-186', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denominaron los levantamientos indígenas acaecidos luego de 1946?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-186-opt-a', 'COLMIL-HIS-186', 'A', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-186-opt-b', 'COLMIL-HIS-186', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-186-opt-c', 'COLMIL-HIS-186', 'C', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-186-opt-d', 'COLMIL-HIS-186', 'D', 'El Congreso Indígena.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-187', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Durante qué presidente se desarrolló la Revolución de 1952?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-187-opt-a', 'COLMIL-HIS-187', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-187-opt-b', 'COLMIL-HIS-187', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-187-opt-c', 'COLMIL-HIS-187', 'C', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-187-opt-d', 'COLMIL-HIS-187', 'D', 'Durante la presidencia de Víctor Paz Estensoro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-188', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'No se puede negar que la revolución de 1952 es un hito importante en la historia boliviana por los cambios que provoco. ¿Qué cambios trajo la Revolución de 1952?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-188-opt-a', 'COLMIL-HIS-188', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-188-opt-b', 'COLMIL-HIS-188', 'B', 'La Reforma Agraria, el Voto Universal, la Nacionalización de las Minas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-188-opt-c', 'COLMIL-HIS-188', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-188-opt-d', 'COLMIL-HIS-188', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-189', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El pacto militar campesino tuvo sobre todo su bastión en Cochabamba, de donde era originario Barrientos. Sin embargo, en el altiplano el pacto no se recreó con el mismo éxito y es así que en diciembre de 1968 durante una concentración campesina Rene Barrientos es echado a pedradas. ¿En qué localidad se dio este hecho?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-189-opt-a', 'COLMIL-HIS-189', 'A', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-189-opt-b', 'COLMIL-HIS-189', 'B', 'En los centros mineros.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-189-opt-c', 'COLMIL-HIS-189', 'C', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-189-opt-d', 'COLMIL-HIS-189', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-190', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'El gobierno de Barrientos tomo medidas antipopulares para complacer a Estados Unidos, es así que se dispuso el desmantelamiento del Banco Minero y la libre comercialización de minerales, pero sus acciones no se limitaron al sector minero. ¿Cuál fue la medida que afecto a Yacimientos Petrolíferos Fiscales Bolivianos (YPFB)?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-190-opt-a', 'COLMIL-HIS-190', 'A', 'Renovó el contrato con la Gulf Oil Company.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-190-opt-b', 'COLMIL-HIS-190', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-190-opt-c', 'COLMIL-HIS-190', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-190-opt-d', 'COLMIL-HIS-190', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-191', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'Con la muerte de Barrientos asumiría la presidencia su vicepresidente Luis Adolfo Siles Salinas, a quien el general Alfredo Ovando Candia daría un Golpe de Estado, y que en un principio tomaría ciertas medidas populares. ¿Qué tipo de medidas tomo el general Ovando?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-191-opt-a', 'COLMIL-HIS-191', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-191-opt-b', 'COLMIL-HIS-191', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-191-opt-c', 'COLMIL-HIS-191', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-191-opt-d', 'COLMIL-HIS-191', 'D', 'Realizo la segunda nacionalización de la Gulf Oíl Company.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-192', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué papel desempeño Marcelo Quiroga Santa Cruz en la Nacionalización de la Gulf Oil Company?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-192-opt-a', 'COLMIL-HIS-192', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-192-opt-b', 'COLMIL-HIS-192', 'B', 'Era ministro de Minas e Hidrocarburos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-192-opt-c', 'COLMIL-HIS-192', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-192-opt-d', 'COLMIL-HIS-192', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-193', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El gobierno de Torres se diferencia de Ovando y da pasos concretos hacia una política nacionalista. ¿Qué tipo de medidas asumió Torres durante su gobierno?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-193-opt-a', 'COLMIL-HIS-193', 'A', 'Era izquierdista y creo la asamblea popular en reemplazo de diputados y senadores.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-193-opt-b', 'COLMIL-HIS-193', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-193-opt-c', 'COLMIL-HIS-193', 'C', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-193-opt-d', 'COLMIL-HIS-193', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-194', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'La dictadura de Banzer se enmarco en el Plan Cóndor, gestionado por la Agencia Central de Inteligencia (CIA) de los Estados Unidos. ¿Qué fue el Plan Cóndor?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-194-opt-a', 'COLMIL-HIS-194', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-194-opt-b', 'COLMIL-HIS-194', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-194-opt-c', 'COLMIL-HIS-194', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-194-opt-d', 'COLMIL-HIS-194', 'D', 'Consistía en perseguir en cualquier país del plan Cóndor a los izquierdistas, socialistas y y si es posible hacerlos desaparecer.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-195', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cómo se denomina la propiedad que el estado sobre tierras, bosques y aguas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-195-opt-a', 'COLMIL-HIS-195', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-195-opt-b', 'COLMIL-HIS-195', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-195-opt-c', 'COLMIL-HIS-195', 'C', 'Es denominado SOBERANIA.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-195-opt-d', 'COLMIL-HIS-195', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-196', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cómo se denomina el régimen que aspira una sociedad sin estado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-196-opt-a', 'COLMIL-HIS-196', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-196-opt-b', 'COLMIL-HIS-196', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-196-opt-c', 'COLMIL-HIS-196', 'C', 'Es denominado TIRANIA.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-196-opt-d', 'COLMIL-HIS-196', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-197', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo es entendido cualquier bien o conjunto de bienes que puede ser empleado como medio de producción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-197-opt-a', 'COLMIL-HIS-197', 'A', 'Se entiende como Capital.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-197-opt-b', 'COLMIL-HIS-197', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-197-opt-c', 'COLMIL-HIS-197', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-197-opt-d', 'COLMIL-HIS-197', 'D', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-198', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A que dieron lugar las contradicciones internas del esclavismo y las invasiones de los pueblos barbaros?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-198-opt-a', 'COLMIL-HIS-198', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-198-opt-b', 'COLMIL-HIS-198', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-198-opt-c', 'COLMIL-HIS-198', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-198-opt-d', 'COLMIL-HIS-198', 'D', 'Dieron lugar a la Edad Media.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-199', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿A qué nos referimos con el sentimiento colectivo que deriva de la pertenecía a la patria, servicio honrado y honesto, provechoso a la comunidad en la que vive?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-199-opt-a', 'COLMIL-HIS-199', 'A', 'Nos referimos al Patriotismo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-199-opt-b', 'COLMIL-HIS-199', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-199-opt-c', 'COLMIL-HIS-199', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-199-opt-d', 'COLMIL-HIS-199', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-200', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama la Nación a la que uno pertenece con todas sus características materiales, espirituales, tradicionales y costumbres comunes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-200-opt-a', 'COLMIL-HIS-200', 'A', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-200-opt-b', 'COLMIL-HIS-200', 'B', 'Se llama País.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-200-opt-c', 'COLMIL-HIS-200', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-200-opt-d', 'COLMIL-HIS-200', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-201', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A que se denomina la facultad que tienen de obrar con una autoridad suprema e independiente para el cumplimiento de sus fines?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-201-opt-a', 'COLMIL-HIS-201', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-201-opt-b', 'COLMIL-HIS-201', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-201-opt-c', 'COLMIL-HIS-201', 'C', 'Se lo denomina Dictador.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-201-opt-d', 'COLMIL-HIS-201', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-202', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se denomina la forma de gobierno en el que el único soberano es el pueblo, la colectividad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-202-opt-a', 'COLMIL-HIS-202', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-202-opt-b', 'COLMIL-HIS-202', 'B', 'Se lo denomina Democracia Soberana.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-202-opt-c', 'COLMIL-HIS-202', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-202-opt-d', 'COLMIL-HIS-202', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-203', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál es la ley dictada el18 de julio de 1988 cuya finalidad es combatir el narcotráfico en nuestro país?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-203-opt-a', 'COLMIL-HIS-203', 'A', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-203-opt-b', 'COLMIL-HIS-203', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-203-opt-c', 'COLMIL-HIS-203', 'C', 'Ley', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-203-opt-d', 'COLMIL-HIS-203', 'D', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-204', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué se denomina la escuela del pensamiento económico que antepone la función social a la propiedad privada y el bienestar colectivo a los derechos individuales?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-204-opt-a', 'COLMIL-HIS-204', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-204-opt-b', 'COLMIL-HIS-204', 'B', 'Es denominado Socialismo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-204-opt-c', 'COLMIL-HIS-204', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-204-opt-d', 'COLMIL-HIS-204', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-205', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se denominan los medios de producción más los hombres que poseen determinada experiencia de producción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-205-opt-a', 'COLMIL-HIS-205', 'A', 'Se denominan Fabriles.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-205-opt-b', 'COLMIL-HIS-205', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-205-opt-c', 'COLMIL-HIS-205', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-205-opt-d', 'COLMIL-HIS-205', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-206', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denomina la medida impuesta por el poder central, que conserva la unidad de su soberanía y que distribuye la actuación administrativa en uso de su potestad para el mejor servicio de la nación y del pueblo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-206-opt-a', 'COLMIL-HIS-206', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-206-opt-b', 'COLMIL-HIS-206', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-206-opt-c', 'COLMIL-HIS-206', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-206-opt-d', 'COLMIL-HIS-206', 'D', 'Se denomina Centralismo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-207', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué denominativo se da cuando el pueblo elige directa o indirectamente un grupo reducido de ciudadanos para que gobiernen en su nombre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-207-opt-a', 'COLMIL-HIS-207', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-207-opt-b', 'COLMIL-HIS-207', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-207-opt-c', 'COLMIL-HIS-207', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-207-opt-d', 'COLMIL-HIS-207', 'D', 'Es denominado Democracia. R.Ovalo, pabellónes tricolores, rama de laurel, rama de olivo, cañones, gorro, hacha, cóndor, cerro rico, llama, haz de trigo, 10 estrellas, capilla, cerro rico, fusil, sol, cerro menor.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-208', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál es el segundo aspecto aparte de la autonomía en el régimen administrativo de un estado derivado de la descentralización?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-208-opt-a', 'COLMIL-HIS-208', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-208-opt-b', 'COLMIL-HIS-208', 'B', 'Conducirse económica y socialmente por cuenta propia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-208-opt-c', 'COLMIL-HIS-208', 'C', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-208-opt-d', 'COLMIL-HIS-208', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-209', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál es el decreto promulgado en el gobierno de Víctor Paz en 1985, por el cual el Estado boliviano pasa de ser productor a ser regulador y facilitador de la actividad económica del país?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-209-opt-a', 'COLMIL-HIS-209', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-209-opt-b', 'COLMIL-HIS-209', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-209-opt-c', 'COLMIL-HIS-209', 'C', 'Decreto 21060.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-209-opt-d', 'COLMIL-HIS-209', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-210', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama el conjunto de personas y familias que forman una comunidad humana de carácter estable con larga formación histórica con territorio común, con la misma lengua costumbres y tradiciones?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-210-opt-a', 'COLMIL-HIS-210', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-210-opt-b', 'COLMIL-HIS-210', 'B', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-210-opt-c', 'COLMIL-HIS-210', 'C', 'El conjunto de personas y familias que forman una comunidad se llama NACION.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-210-opt-d', 'COLMIL-HIS-210', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-211', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se denomina la forma de organización del régimen político, a través de la cual los ciudadanos ejercen su poder discutiendo y acordando sin intermediarios sobre los asuntos públicos de interés general?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-211-opt-a', 'COLMIL-HIS-211', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-211-opt-b', 'COLMIL-HIS-211', 'B', 'Es denominado un Régimen Político Caótico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-211-opt-c', 'COLMIL-HIS-211', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-211-opt-d', 'COLMIL-HIS-211', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-212', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué se llama en la constitución bolivariana el poder que rige las elecciones y esta ejercido por los ciudadanos que constituyen el cuerpo electoral?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-212-opt-a', 'COLMIL-HIS-212', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-212-opt-b', 'COLMIL-HIS-212', 'B', 'Se llama Voto.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-212-opt-c', 'COLMIL-HIS-212', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-212-opt-d', 'COLMIL-HIS-212', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-213', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el concepto de célula social básica de la sociedad que tiene como origen un impulso genuinamente natural, que es la atracción sexual para la reproducción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-213-opt-a', 'COLMIL-HIS-213', 'A', 'El concepto a la descripción es Familia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-213-opt-b', 'COLMIL-HIS-213', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-213-opt-c', 'COLMIL-HIS-213', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-213-opt-d', 'COLMIL-HIS-213', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-214', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Las relaciones sociales de cooperación y ayuda mutua es decir no existía la explotación del hombre por el hombre, son característicos de:.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-214-opt-a', 'COLMIL-HIS-214', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-214-opt-b', 'COLMIL-HIS-214', 'B', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-214-opt-c', 'COLMIL-HIS-214', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-214-opt-d', 'COLMIL-HIS-214', 'D', 'Socialismo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-215', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo se inicia el intercambio de productos primero entre familiares y luego entre comunidades surge así?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-215-opt-a', 'COLMIL-HIS-215', 'A', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-215-opt-b', 'COLMIL-HIS-215', 'B', 'Surge así el Trueque.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-215-opt-c', 'COLMIL-HIS-215', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-215-opt-d', 'COLMIL-HIS-215', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-216', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es la tercera forma principal de explotar a los siervos aparte de la prestación personal y la renta en especie y?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-216-opt-a', 'COLMIL-HIS-216', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-216-opt-b', 'COLMIL-HIS-216', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-216-opt-c', 'COLMIL-HIS-216', 'C', 'La tercera forma fue la Esclavitud.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-216-opt-d', 'COLMIL-HIS-216', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-217', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es la segunda forma que se distinguen las clases de parentesco aparte de la consanguinidad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-217-opt-a', 'COLMIL-HIS-217', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-217-opt-b', 'COLMIL-HIS-217', 'B', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-217-opt-c', 'COLMIL-HIS-217', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-217-opt-d', 'COLMIL-HIS-217', 'D', 'Es la afinidad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-218', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es la instancia que se da a través de tres mecanismos democráticos: la asamblea constituyente, la iniciativa ciudadana y el referéndum?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-218-opt-a', 'COLMIL-HIS-218', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-218-opt-b', 'COLMIL-HIS-218', 'B', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-218-opt-c', 'COLMIL-HIS-218', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-218-opt-d', 'COLMIL-HIS-218', 'D', 'Es la Constitución Política del Estado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-219', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es uno de los principales organismos financieros encargado de llevar adelante políticas de crédito y fiscalización?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-219-opt-a', 'COLMIL-HIS-219', 'A', 'Es el B.I.D.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-219-opt-b', 'COLMIL-HIS-219', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-219-opt-c', 'COLMIL-HIS-219', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-219-opt-d', 'COLMIL-HIS-219', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-220', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿El poder nacional se determina, por la combinación de una serie de factores que determinan la calidad de ese poder cuales son los mismos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-220-opt-a', 'COLMIL-HIS-220', 'A', 'Son los 4 poderes del estado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-220-opt-b', 'COLMIL-HIS-220', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-220-opt-c', 'COLMIL-HIS-220', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-220-opt-d', 'COLMIL-HIS-220', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-221', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué quiere decir ALCA?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-221-opt-a', 'COLMIL-HIS-221', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-221-opt-b', 'COLMIL-HIS-221', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-221-opt-c', 'COLMIL-HIS-221', 'C', 'Alca significa.- Área de libre comercio de las américas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-221-opt-d', 'COLMIL-HIS-221', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-222', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué quiere decir ALBA?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-222-opt-a', 'COLMIL-HIS-222', 'A', 'Alba significa.- Alianza Bolivariana para los pueblos de las américas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-222-opt-b', 'COLMIL-HIS-222', 'B', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-222-opt-c', 'COLMIL-HIS-222', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-222-opt-d', 'COLMIL-HIS-222', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-223', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué constituye un derecho y es la base del orden social y económico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-223-opt-a', 'COLMIL-HIS-223', 'A', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-223-opt-b', 'COLMIL-HIS-223', 'B', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-223-opt-c', 'COLMIL-HIS-223', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-223-opt-d', 'COLMIL-HIS-223', 'D', 'Constituyen las Leyes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-224', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama el emblema incaico representado por un hacha de armas y con asta de más de una braza de largo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-224-opt-a', 'COLMIL-HIS-224', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-224-opt-b', 'COLMIL-HIS-224', 'B', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-224-opt-c', 'COLMIL-HIS-224', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-224-opt-d', 'COLMIL-HIS-224', 'D', 'Chaska Chuki.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-225', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué departamento careció de escudo propio durante el coloniaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-225-opt-a', 'COLMIL-HIS-225', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-225-opt-b', 'COLMIL-HIS-225', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-225-opt-c', 'COLMIL-HIS-225', 'C', 'El departamento de Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-225-opt-d', 'COLMIL-HIS-225', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-226', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuántos cuarteles posee la Whipala, con colores del arco iris que representaba a los diferentes ayllus?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-226-opt-a', 'COLMIL-HIS-226', 'A', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-226-opt-b', 'COLMIL-HIS-226', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-226-opt-c', 'COLMIL-HIS-226', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-226-opt-d', 'COLMIL-HIS-226', 'D', 'Tiene 49 cuarteles.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-227', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién creo la Bandera Boliviana fue creada el 17 de agosto de 1825?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-227-opt-a', 'COLMIL-HIS-227', 'A', 'La', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-227-opt-b', 'COLMIL-HIS-227', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-227-opt-c', 'COLMIL-HIS-227', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-227-opt-d', 'COLMIL-HIS-227', 'D', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-228', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál es la insignia más aproximada a una bandera, por su uso y por su forma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-228-opt-a', 'COLMIL-HIS-228', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-228-opt-b', 'COLMIL-HIS-228', 'B', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-228-opt-c', 'COLMIL-HIS-228', 'C', 'La escarapela.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-228-opt-d', 'COLMIL-HIS-228', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-229', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué se llama el proceso político económico como social y ecológico por el cual cada vez existe mayor relación económica entre diferentes países regidos por leyes propias?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-229-opt-a', 'COLMIL-HIS-229', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-229-opt-b', 'COLMIL-HIS-229', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-229-opt-c', 'COLMIL-HIS-229', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-229-opt-d', 'COLMIL-HIS-229', 'D', 'Se llama Integración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-230', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿De qué hablamos cuando decimos que el ahorro de tiempo, esfuerzo, y materia prima eleva la productividad y baja costos, el trabajador adquiere mayor destreza y habilidad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-230-opt-a', 'COLMIL-HIS-230', 'A', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-230-opt-b', 'COLMIL-HIS-230', 'B', 'Estamos hablando de la Tecnología.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-230-opt-c', 'COLMIL-HIS-230', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-230-opt-d', 'COLMIL-HIS-230', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-231', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo entendido cualquier bien o conjunto de bienes que puede ser empleado como medio de producción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-231-opt-a', 'COLMIL-HIS-231', 'A', 'Capital.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-231-opt-b', 'COLMIL-HIS-231', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-231-opt-c', 'COLMIL-HIS-231', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-231-opt-d', 'COLMIL-HIS-231', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-232', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué países conformaban la Confederación Perú-Boliviana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-232-opt-a', 'COLMIL-HIS-232', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-232-opt-b', 'COLMIL-HIS-232', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-232-opt-c', 'COLMIL-HIS-232', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-232-opt-d', 'COLMIL-HIS-232', 'D', 'Perú', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-233', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama la situación en que se encuentra una persona física o jurídica, que le impide hacer frente a sus obligaciones de pago, similar a la quiebra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-233-opt-a', 'COLMIL-HIS-233', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-233-opt-b', 'COLMIL-HIS-233', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-233-opt-c', 'COLMIL-HIS-233', 'C', 'Esta Insolvente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-233-opt-d', 'COLMIL-HIS-233', 'D', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-234', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama la actividad realizada entre dos o más naciones, las cuales compran los artículos que necesitan y venden lo que producen?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-234-opt-a', 'COLMIL-HIS-234', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-234-opt-b', 'COLMIL-HIS-234', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-234-opt-c', 'COLMIL-HIS-234', 'C', 'Se llama Integración.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-234-opt-d', 'COLMIL-HIS-234', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-235', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es la ciencia que estudia todas la actividades económicas que el hombre realiza, con el fin de producir todos los bienes materiales y satisfacer sus necesidades?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-235-opt-a', 'COLMIL-HIS-235', 'A', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-235-opt-b', 'COLMIL-HIS-235', 'B', 'La Economía.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-235-opt-c', 'COLMIL-HIS-235', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-235-opt-d', 'COLMIL-HIS-235', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-236', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿De qué hablamos cuando decimos que es una actividad consciente del hombre por medio de la cual, trata de superar la escasez y tiende a acrecentar la cantidad de bienes, destinados a la satisfacción de sus necesidades?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-236-opt-a', 'COLMIL-HIS-236', 'A', 'Hablamos de la Producción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-236-opt-b', 'COLMIL-HIS-236', 'B', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-236-opt-c', 'COLMIL-HIS-236', 'C', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-236-opt-d', 'COLMIL-HIS-236', 'D', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-237', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién dijo "Hay dos tipos de personas: los que hacen el trabajo y los que toman el crédito. Procura estar en el primer grupo, hay menos competencia"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-237-opt-a', 'COLMIL-HIS-237', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-237-opt-b', 'COLMIL-HIS-237', 'B', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-237-opt-c', 'COLMIL-HIS-237', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-237-opt-d', 'COLMIL-HIS-237', 'D', 'Adam Smith.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-238', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llamaban los campesinos que no tenían parcela de tierra de su propiedad y que para vivir tenían que trabajar en la tierra de un señor o noble a condición de cumplir con un tributo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-238-opt-a', 'COLMIL-HIS-238', 'A', 'Era llamados Pongos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-238-opt-b', 'COLMIL-HIS-238', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-238-opt-c', 'COLMIL-HIS-238', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-238-opt-d', 'COLMIL-HIS-238', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-239', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuáles eran los idiomas más hablados en el imperio incaico? ¿Qué se llama la aptitud que tiene una persona para adquirir derechos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-239-opt-a', 'COLMIL-HIS-239', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-239-opt-b', 'COLMIL-HIS-239', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-239-opt-c', 'COLMIL-HIS-239', 'C', 'Quechua y el Aymara ciudadano.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-239-opt-d', 'COLMIL-HIS-239', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-240', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el segundo tipo de persona que se reconocen dentro del marco legar aparte las jurídicas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-240-opt-a', 'COLMIL-HIS-240', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-240-opt-b', 'COLMIL-HIS-240', 'B', 'Persona Natural.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-240-opt-c', 'COLMIL-HIS-240', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-240-opt-d', 'COLMIL-HIS-240', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-241', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llaman las relaciones que los hombres establecen en el proceso de producción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-241-opt-a', 'COLMIL-HIS-241', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-241-opt-b', 'COLMIL-HIS-241', 'B', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-241-opt-c', 'COLMIL-HIS-241', 'C', 'Son llamados Trabajadores.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-241-opt-d', 'COLMIL-HIS-241', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-242', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué se llama el sentimiento colectivo que deriva de la pertenencia a la patria, servicio honrado y honesto, austero entusiasta y provechoso a la comunidad en la cual de vive?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-242-opt-a', 'COLMIL-HIS-242', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-242-opt-b', 'COLMIL-HIS-242', 'B', 'Sentimiento Patriota.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-242-opt-c', 'COLMIL-HIS-242', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-242-opt-d', 'COLMIL-HIS-242', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-243', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué provincia ocupo el imperio del Brasil en 1825, cuando invadió el oriente del país?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-243-opt-a', 'COLMIL-HIS-243', 'A', 'La provincia El Acre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-243-opt-b', 'COLMIL-HIS-243', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-243-opt-c', 'COLMIL-HIS-243', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-243-opt-d', 'COLMIL-HIS-243', 'D', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-244', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuáles son los conceptos de federalismo y descentralización?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-244-opt-a', 'COLMIL-HIS-244', 'A', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-244-opt-b', 'COLMIL-HIS-244', 'B', 'Federalismo.- es una doctrina política que busca que una entidad política que busca que una entidad política y organización este formada por distintos organismos, que se asocian delegado algunas libertades o poderes propios a otro organismo superior, a quien pertenece la soberanía y que conservan cierta autonomía, ya que algunas competencias les pertenecen exclusivamente. Descentralización.- supone transferir el poder de un gobierno central hacia autoridades que no están jerárquicamente sometidas. Además, la relación entre entidades descéntrales es siempre jerárquica, no vertical y son olvidar que la descentralización de un estado puede ser política, administrativa y social en distintos grados o niveles', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-244-opt-c', 'COLMIL-HIS-244', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-244-opt-d', 'COLMIL-HIS-244', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-245', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama la facultad que tienen las instituciones públicas para gobernarse con potestad de dictar legislación propia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-245-opt-a', 'COLMIL-HIS-245', 'A', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-245-opt-b', 'COLMIL-HIS-245', 'B', 'Se llama Autonomía.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-245-opt-c', 'COLMIL-HIS-245', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-245-opt-d', 'COLMIL-HIS-245', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-246', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se denomina los organismos que se encuentran justo a la presidencia de la república, para colaborar estrechamente en sus tareas administrativas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-246-opt-a', 'COLMIL-HIS-246', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-246-opt-b', 'COLMIL-HIS-246', 'B', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-246-opt-c', 'COLMIL-HIS-246', 'C', 'Son denominados Ministerios.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-246-opt-d', 'COLMIL-HIS-246', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-247', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿De qué forma están interrelacionados el proceso de trabajo, los medio de producción y el trabajo del hombre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-247-opt-a', 'COLMIL-HIS-247', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-247-opt-b', 'COLMIL-HIS-247', 'B', 'En la Producción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-247-opt-c', 'COLMIL-HIS-247', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-247-opt-d', 'COLMIL-HIS-247', 'D', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-248', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál era la organización social de los incas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-248-opt-a', 'COLMIL-HIS-248', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-248-opt-b', 'COLMIL-HIS-248', 'B', 'El Inca, Nobleza, Pueblo, Mitmas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-248-opt-c', 'COLMIL-HIS-248', 'C', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-248-opt-d', 'COLMIL-HIS-248', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-249', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién organizo la revolución en abril de 1952?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-249-opt-a', 'COLMIL-HIS-249', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-249-opt-b', 'COLMIL-HIS-249', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-249-opt-c', 'COLMIL-HIS-249', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-249-opt-d', 'COLMIL-HIS-249', 'D', 'El Partido Político MNR.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-250', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué corresponde el concepto de: Pueblos debemos entender la voluntad de la mayoría, la voluntad general, la cual es inalienable, es decir intransmisible imprescriptible e inviolable?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-250-opt-a', 'COLMIL-HIS-250', 'A', 'Corresponde a Juan Evo Morales Ayma.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-250-opt-b', 'COLMIL-HIS-250', 'B', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-250-opt-c', 'COLMIL-HIS-250', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-250-opt-d', 'COLMIL-HIS-250', 'D', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-251', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué nombre recibe el conjunto de personas, que se reúne por una combinación de vínculos de parentesco o lazos de carácter económico – social, que cumple finalidades de provecho común?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-251-opt-a', 'COLMIL-HIS-251', 'A', 'Familia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-251-opt-b', 'COLMIL-HIS-251', 'B', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-251-opt-c', 'COLMIL-HIS-251', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-251-opt-d', 'COLMIL-HIS-251', 'D', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-252', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué concepto responde el conjunto de conocimientos y de prácticas para el gobierno de los pueblos y la provisión de las necesidades de esas actividades?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-252-opt-a', 'COLMIL-HIS-252', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-252-opt-b', 'COLMIL-HIS-252', 'B', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-252-opt-c', 'COLMIL-HIS-252', 'C', 'Al concepto de Economía.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-252-opt-d', 'COLMIL-HIS-252', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-253', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Por quién fue desarrollado el pensamiento liberal- individualista fue desarrollado en Francia por varios pensadores, uno de ellos fue el propulsor del "despotismo ilustrado", practicado por muchos monarcas autocráticos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-253-opt-a', 'COLMIL-HIS-253', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-253-opt-b', 'COLMIL-HIS-253', 'B', 'Johu Loke.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-253-opt-c', 'COLMIL-HIS-253', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-253-opt-d', 'COLMIL-HIS-253', 'D', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-254', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Comúnmente como se conoce la intervención de las máquinas y su aplicación en las industrias, reemplazando en gran escala el trabajo humano, responde en el siglo XIX?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-254-opt-a', 'COLMIL-HIS-254', 'A', 'La Revolución Industrial.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-254-opt-b', 'COLMIL-HIS-254', 'B', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-254-opt-c', 'COLMIL-HIS-254', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-254-opt-d', 'COLMIL-HIS-254', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-255', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue uno de los grandes pensadores sostuvo que le agente de todos los hechos cosas y fenómenos del universo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-255-opt-a', 'COLMIL-HIS-255', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-255-opt-b', 'COLMIL-HIS-255', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-255-opt-c', 'COLMIL-HIS-255', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-255-opt-d', 'COLMIL-HIS-255', 'D', 'Fue Maquiavelo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-256', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denominan las fricciones y los choques de intereses entre los sectores sociales que tienen propiedad y los que no tienen, determinando una diferencia de la burguesía con el proletariado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-256-opt-a', 'COLMIL-HIS-256', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-256-opt-b', 'COLMIL-HIS-256', 'B', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-256-opt-c', 'COLMIL-HIS-256', 'C', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-256-opt-d', 'COLMIL-HIS-256', 'D', 'Es denominada como Pobreza.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-257', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el principal líder de la federación sindical de trabajadores mineros de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-257-opt-a', 'COLMIL-HIS-257', 'A', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-257-opt-b', 'COLMIL-HIS-257', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-257-opt-c', 'COLMIL-HIS-257', 'C', 'Fue Juan Lechin Oquendo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-257-opt-d', 'COLMIL-HIS-257', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-258', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se denominaba composición de la sociedad boliviana ha variado con el transcurrir de las historia, en la época de los aymaras y del imperio incaico estaba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-258-opt-a', 'COLMIL-HIS-258', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-258-opt-b', 'COLMIL-HIS-258', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-258-opt-c', 'COLMIL-HIS-258', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-258-opt-d', 'COLMIL-HIS-258', 'D', 'El Mestizaje.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-259', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo son los conocidos los grupos de vástagos de las uniones legítimas de los conquistadores con mujeres indígenas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-259-opt-a', 'COLMIL-HIS-259', 'A', 'Son conocidos como Mestizos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-259-opt-b', 'COLMIL-HIS-259', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-259-opt-c', 'COLMIL-HIS-259', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-259-opt-d', 'COLMIL-HIS-259', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-260', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue capturado en Vallegrande en el campo de batalla, siendo poco después ejecutado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-260-opt-a', 'COLMIL-HIS-260', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-260-opt-b', 'COLMIL-HIS-260', 'B', 'Ernesto Che Guevara.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-260-opt-c', 'COLMIL-HIS-260', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-260-opt-d', 'COLMIL-HIS-260', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-261', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuánto duro el gobierno del presidente Pedro Blanco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-261-opt-a', 'COLMIL-HIS-261', 'A', 'Duro', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-261-opt-b', 'COLMIL-HIS-261', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-261-opt-c', 'COLMIL-HIS-261', 'C', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-261-opt-d', 'COLMIL-HIS-261', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-262', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año se inicia la Batalla de Ingavi?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-262-opt-a', 'COLMIL-HIS-262', 'A', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-262-opt-b', 'COLMIL-HIS-262', 'B', 'La Batalla de Ingavi inicio el 18 de noviembre de 1841.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-262-opt-c', 'COLMIL-HIS-262', 'C', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-262-opt-d', 'COLMIL-HIS-262', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-263', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el héroe de la Revolución Libertaria de la ciudad de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-263-opt-a', 'COLMIL-HIS-263', 'A', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-263-opt-b', 'COLMIL-HIS-263', 'B', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-263-opt-c', 'COLMIL-HIS-263', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-263-opt-d', 'COLMIL-HIS-263', 'D', 'Fue Bernardo Monteagudo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-264', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuándo concluyo la presidencia de Simón Bolívar?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-264-opt-a', 'COLMIL-HIS-264', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-264-opt-b', 'COLMIL-HIS-264', 'B', 'Concluyo el 29 de diciembre de 1825.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-264-opt-c', 'COLMIL-HIS-264', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-264-opt-d', 'COLMIL-HIS-264', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-265', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, 'El derrocamiento del presidente Salamanca en plena Guerra del Chaco, en una acción bélica se la denomino:.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-265-opt-a', 'COLMIL-HIS-265', 'A', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-265-opt-b', 'COLMIL-HIS-265', 'B', 'Corralito de Villamontes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-265-opt-c', 'COLMIL-HIS-265', 'C', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-265-opt-d', 'COLMIL-HIS-265', 'D', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-266', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué año comenzó la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-266-opt-a', 'COLMIL-HIS-266', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-266-opt-b', 'COLMIL-HIS-266', 'B', 'La Guerra del Chaco comenzó el año 1932.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-266-opt-c', 'COLMIL-HIS-266', 'C', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-266-opt-d', 'COLMIL-HIS-266', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-267', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuántas fases se reconocen a lo largo de la Guerra del Chaco:?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-267-opt-a', 'COLMIL-HIS-267', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-267-opt-b', 'COLMIL-HIS-267', 'B', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-267-opt-c', 'COLMIL-HIS-267', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-267-opt-d', 'COLMIL-HIS-267', 'D', 'Se reconocen 4 fases.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-268', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué año finalizo su gobierno el presidente José María Linares?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-268-opt-a', 'COLMIL-HIS-268', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-268-opt-b', 'COLMIL-HIS-268', 'B', 'El gobierno de José María Linares finalizo el año 1861.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-268-opt-c', 'COLMIL-HIS-268', 'C', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-268-opt-d', 'COLMIL-HIS-268', 'D', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-269', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el tercer partido político que nació durante la presidencia de Gregorio Pacheco el año 1884 aparte del conservador y demócrata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-269-opt-a', 'COLMIL-HIS-269', 'A', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-269-opt-b', 'COLMIL-HIS-269', 'B', 'El partido Democrático.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-269-opt-c', 'COLMIL-HIS-269', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-269-opt-d', 'COLMIL-HIS-269', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-270', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Virreinato de Nueva España, Virreinato de Nueva Granada Virreinato de Rio de la Plata fueron Los dominios españoles en América después de la conquista fueron divididos en 4 virreinatos cual es el cuarto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-270-opt-a', 'COLMIL-HIS-270', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-270-opt-b', 'COLMIL-HIS-270', 'B', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-270-opt-c', 'COLMIL-HIS-270', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-270-opt-d', 'COLMIL-HIS-270', 'D', 'El cuarto Virreinato es Virreinato del Perú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-271', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año fue creado el departamento del Beni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-271-opt-a', 'COLMIL-HIS-271', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-271-opt-b', 'COLMIL-HIS-271', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-271-opt-c', 'COLMIL-HIS-271', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-271-opt-d', 'COLMIL-HIS-271', 'D', 'El departamento del Beni fue creado el 18 de noviembre de 1842.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-272', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿En qué año fue la última reforma a la Bandera Boliviana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-272-opt-a', 'COLMIL-HIS-272', 'A', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-272-opt-b', 'COLMIL-HIS-272', 'B', 'El', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-272-opt-c', 'COLMIL-HIS-272', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-272-opt-d', 'COLMIL-HIS-272', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-273', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quien murió en un extraño accidente de helicóptero en abril de 1969?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-273-opt-a', 'COLMIL-HIS-273', 'A', 'Rene Barrientos Ortuño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-273-opt-b', 'COLMIL-HIS-273', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-273-opt-c', 'COLMIL-HIS-273', 'C', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-273-opt-d', 'COLMIL-HIS-273', 'D', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-274', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién es el autor de la música del himno nacional de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-274-opt-a', 'COLMIL-HIS-274', 'A', 'El autor es Benedetto Vicenti.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-274-opt-b', 'COLMIL-HIS-274', 'B', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-274-opt-c', 'COLMIL-HIS-274', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-274-opt-d', 'COLMIL-HIS-274', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-275', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A quién corresponde las palabras "Belzu ha muerto! ¿quién vive ahora"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-275-opt-a', 'COLMIL-HIS-275', 'A', 'Corresponde a Mariano Melgarejo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-275-opt-b', 'COLMIL-HIS-275', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-275-opt-c', 'COLMIL-HIS-275', 'C', 'Batalla de Boquerón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-275-opt-d', 'COLMIL-HIS-275', 'D', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-276', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿A qué presidente de denominaban "Tata"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-276-opt-a', 'COLMIL-HIS-276', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-276-opt-b', 'COLMIL-HIS-276', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-276-opt-c', 'COLMIL-HIS-276', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-276-opt-d', 'COLMIL-HIS-276', 'D', 'Se lo denominaba a Manuel Isidoro Belzu.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-277', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año el conflicto internacional entre Paraguay y Bolivia se inicia con la acción bélica sobre la laguna de Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-277-opt-a', 'COLMIL-HIS-277', 'A', 'El año 1932', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-277-opt-b', 'COLMIL-HIS-277', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-277-opt-c', 'COLMIL-HIS-277', 'C', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-277-opt-d', 'COLMIL-HIS-277', 'D', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-278', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién defendió con su vida el fortín boquerón?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-278-opt-a', 'COLMIL-HIS-278', 'A', 'El Cnel. Emilio Aguirre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-278-opt-b', 'COLMIL-HIS-278', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-278-opt-c', 'COLMIL-HIS-278', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-278-opt-d', 'COLMIL-HIS-278', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-279', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue el periodo de tiempo que duro la Guerra de la independencia en el alto Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-279-opt-a', 'COLMIL-HIS-279', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-279-opt-b', 'COLMIL-HIS-279', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-279-opt-c', 'COLMIL-HIS-279', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-279-opt-d', 'COLMIL-HIS-279', 'D', 'La guerra de la independencia duro 16 años.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-280', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue uno de los grandes héroes de la Guerra del chaco protagonista de kilómetro 7 y la Defensa de Villamontes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-280-opt-a', 'COLMIL-HIS-280', 'A', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-280-opt-b', 'COLMIL-HIS-280', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-280-opt-c', 'COLMIL-HIS-280', 'C', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-280-opt-d', 'COLMIL-HIS-280', 'D', 'Fue Bernardino Bilbao Rioja y German Jordán.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-281', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué guerra batalla del Alto de la Alianza fue la última?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-281-opt-a', 'COLMIL-HIS-281', 'A', 'En la Guerra del Pacífico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-281-opt-b', 'COLMIL-HIS-281', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-281-opt-c', 'COLMIL-HIS-281', 'C', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-281-opt-d', 'COLMIL-HIS-281', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-282', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con que nombre fue fundado el departamento de Oruro el 1° de noviembre de 1606 por Manuel Castro Padilla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-282-opt-a', 'COLMIL-HIS-282', 'A', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-282-opt-b', 'COLMIL-HIS-282', 'B', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-282-opt-c', 'COLMIL-HIS-282', 'C', 'Con el nombre de Villa de San Felipe de Austria.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-282-opt-d', 'COLMIL-HIS-282', 'D', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-283', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cómo se denominara el periodo de la independencia, en que nuestros antepasados tuvieron que luchar con los españoles para dejarnos una patria libre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-283-opt-a', 'COLMIL-HIS-283', 'A', 'Es denominado el periodo Colonial.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-283-opt-b', 'COLMIL-HIS-283', 'B', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-283-opt-c', 'COLMIL-HIS-283', 'C', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-283-opt-d', 'COLMIL-HIS-283', 'D', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-284', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el nombre del militar alemán que vino a Bolivia para ser comandante del ejército durante la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-284-opt-a', 'COLMIL-HIS-284', 'A', 'El nombre del militar alemán es Hans Kuntd.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-284-opt-b', 'COLMIL-HIS-284', 'B', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-284-opt-c', 'COLMIL-HIS-284', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-284-opt-d', 'COLMIL-HIS-284', 'D', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-285', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué gobierno y en qué año se perdió definitivamente el Litoral por medio de un acuerdo funesto?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-285-opt-a', 'COLMIL-HIS-285', 'A', 'Bajo el gobierno de Ismael Montes Gamboa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-285-opt-b', 'COLMIL-HIS-285', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-285-opt-c', 'COLMIL-HIS-285', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-285-opt-d', 'COLMIL-HIS-285', 'D', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-286', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué gobierno se implementa el plan de estabilización económica durante la etapa de la revolución nacional?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-286-opt-a', 'COLMIL-HIS-286', 'A', 'En el gobierno de Hernan Siles Suazo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-286-opt-b', 'COLMIL-HIS-286', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-286-opt-c', 'COLMIL-HIS-286', 'C', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-286-opt-d', 'COLMIL-HIS-286', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-287', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué gobierno se produjo la "masacre se San Juan" que dejó como saldo varias docenas de mineros muertos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-287-opt-a', 'COLMIL-HIS-287', 'A', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-287-opt-b', 'COLMIL-HIS-287', 'B', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-287-opt-c', 'COLMIL-HIS-287', 'C', 'Bajo el gobierno de Rene Barrientos Ortuño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-287-opt-d', 'COLMIL-HIS-287', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-288', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Por qué motivo el gobierno del Gral. Juan José Torrez tomo la decisión de expulsar al "cuerpo de paz" estadounidense?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-288-opt-a', 'COLMIL-HIS-288', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-288-opt-b', 'COLMIL-HIS-288', 'B', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-288-opt-c', 'COLMIL-HIS-288', 'C', 'Por qué descubrió que esterilizaba a las mujeres campesinas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-288-opt-d', 'COLMIL-HIS-288', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-289', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué gobierno se producen los actos de liberación del E.G.T.K y del C.N.P.Z?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-289-opt-a', 'COLMIL-HIS-289', 'A', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-289-opt-b', 'COLMIL-HIS-289', 'B', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-289-opt-c', 'COLMIL-HIS-289', 'C', 'En el gobierno de Jaime Paz Zamora.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-289-opt-d', 'COLMIL-HIS-289', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-290', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Por qué existía un vacío de poder en las colonias que fue aprovechado por los revolucionarios antes del inicio de la guerra de la independencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-290-opt-a', 'COLMIL-HIS-290', 'A', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-290-opt-b', 'COLMIL-HIS-290', 'B', 'Porque España estaba en guerra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-290-opt-c', 'COLMIL-HIS-290', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-290-opt-d', 'COLMIL-HIS-290', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-291', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién fue designado presidente de la Junta Tuitiva al proclamarse la Revolución de La Paz, siguiendo el levantamiento de Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-291-opt-a', 'COLMIL-HIS-291', 'A', 'Fue designado Pedro Domingo Murillo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-291-opt-b', 'COLMIL-HIS-291', 'B', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-291-opt-c', 'COLMIL-HIS-291', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-291-opt-d', 'COLMIL-HIS-291', 'D', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-292', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué fecha las mujeres cochabambinas hicieron gala de su heroísmo enfrentando al ejército realista?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-292-opt-a', 'COLMIL-HIS-292', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-292-opt-b', 'COLMIL-HIS-292', 'B', 'Batalla de Calama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-292-opt-c', 'COLMIL-HIS-292', 'C', 'El', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-292-opt-d', 'COLMIL-HIS-292', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-293', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denominan los ejércitos no regulares que apoyaban la causa de la independencia y que actuaban en todo el espacio de charcas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-293-opt-a', 'COLMIL-HIS-293', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-293-opt-b', 'COLMIL-HIS-293', 'B', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-293-opt-c', 'COLMIL-HIS-293', 'C', 'Eran denominados Guerrilleros.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-293-opt-d', 'COLMIL-HIS-293', 'D', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-294', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cómo se denominaban los espacios geográficos determinados que constituyeron entidades políticas independientes durante la Guerra de la Independencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-294-opt-a', 'COLMIL-HIS-294', 'A', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-294-opt-b', 'COLMIL-HIS-294', 'B', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-294-opt-c', 'COLMIL-HIS-294', 'C', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-294-opt-d', 'COLMIL-HIS-294', 'D', 'Son denominados Republiquetas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-295', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién comando la guerrilla en Tarija durante la guerra de la independencia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-295-opt-a', 'COLMIL-HIS-295', 'A', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-295-opt-b', 'COLMIL-HIS-295', 'B', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-295-opt-c', 'COLMIL-HIS-295', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-295-opt-d', 'COLMIL-HIS-295', 'D', 'Comando Moto Méndez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-296', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué militar peruano venció Ballivian en la batalla de Ingavi?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-296-opt-a', 'COLMIL-HIS-296', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-296-opt-b', 'COLMIL-HIS-296', 'B', 'El Militar Agustín Gamarra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-296-opt-c', 'COLMIL-HIS-296', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-296-opt-d', 'COLMIL-HIS-296', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-297', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'La confederación Perú – Boliviana se conforma durante el periodo presidencial de:.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-297-opt-a', 'COLMIL-HIS-297', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-297-opt-b', 'COLMIL-HIS-297', 'B', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-297-opt-c', 'COLMIL-HIS-297', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-297-opt-d', 'COLMIL-HIS-297', 'D', 'Durante la presidencia de Andrés de Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-298', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué presidente dividió a Bolivia en provincias y cantones?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-298-opt-a', 'COLMIL-HIS-298', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-298-opt-b', 'COLMIL-HIS-298', 'B', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-298-opt-c', 'COLMIL-HIS-298', 'C', 'El presidente José Antonio de Sucre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-298-opt-d', 'COLMIL-HIS-298', 'D', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-299', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Dónde nació el Mcal. Andrés de Santa Cruz Calahumana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-299-opt-a', 'COLMIL-HIS-299', 'A', 'Manuel Isidoro Belzu', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-299-opt-b', 'COLMIL-HIS-299', 'B', 'El Mcal. Andrés de Santa Cruz nació en el departamento de La Paz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-299-opt-c', 'COLMIL-HIS-299', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-299-opt-d', 'COLMIL-HIS-299', 'D', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-300', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Durante la presidencia de quien se crea la Universidad Mayor de San Andrés?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-300-opt-a', 'COLMIL-HIS-300', 'A', 'Se crea durante la presidencia de José Antonio de Sucre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-300-opt-b', 'COLMIL-HIS-300', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-300-opt-c', 'COLMIL-HIS-300', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-300-opt-d', 'COLMIL-HIS-300', 'D', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-301', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién fue presidente de Bolivia al finalizar la Guerra del Pacífico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-301-opt-a', 'COLMIL-HIS-301', 'A', 'Fue Narciso Campero.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-301-opt-b', 'COLMIL-HIS-301', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-301-opt-c', 'COLMIL-HIS-301', 'C', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-301-opt-d', 'COLMIL-HIS-301', 'D', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-302', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál es el hecho final que da fin a la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-302-opt-a', 'COLMIL-HIS-302', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-302-opt-b', 'COLMIL-HIS-302', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-302-opt-c', 'COLMIL-HIS-302', 'C', 'La defensa de Villamontes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-302-opt-d', 'COLMIL-HIS-302', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-303', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'El BNB fue creado durante la presidencia de:.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-303-opt-a', 'COLMIL-HIS-303', 'A', 'Durante la presidencia de Aniceto Arce.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-303-opt-b', 'COLMIL-HIS-303', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-303-opt-c', 'COLMIL-HIS-303', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-303-opt-d', 'COLMIL-HIS-303', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-304', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En que se basaba la economía boliviana durante el gobierno del partido liberal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-304-opt-a', 'COLMIL-HIS-304', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-304-opt-b', 'COLMIL-HIS-304', 'B', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-304-opt-c', 'COLMIL-HIS-304', 'C', 'La economía boliviana estaba basada en la explotación de minas de estaño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-304-opt-d', 'COLMIL-HIS-304', 'D', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-305', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué presidencia se determina el servicio militar obligatorio sin restricciones para nadie?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-305-opt-a', 'COLMIL-HIS-305', 'A', 'Constitución Vitalicia de 1826', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-305-opt-b', 'COLMIL-HIS-305', 'B', 'Bajo la presidencia de Ismael Montes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-305-opt-c', 'COLMIL-HIS-305', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-305-opt-d', 'COLMIL-HIS-305', 'D', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-306', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuál es el último presidente del periodo liberal oligarca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-306-opt-a', 'COLMIL-HIS-306', 'A', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-306-opt-b', 'COLMIL-HIS-306', 'B', 'José Gutiérrez Guerra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-306-opt-c', 'COLMIL-HIS-306', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-306-opt-d', 'COLMIL-HIS-306', 'D', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-307', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Con que otro nombre era conocido Andrés de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-307-opt-a', 'COLMIL-HIS-307', 'A', 'Andrés de Santa Cruz era conocido como el Mariscal de Zepita.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-307-opt-b', 'COLMIL-HIS-307', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-307-opt-c', 'COLMIL-HIS-307', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-307-opt-d', 'COLMIL-HIS-307', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-308', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién se desempeñó como presidente durante gran parte de la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-308-opt-a', 'COLMIL-HIS-308', 'A', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-308-opt-b', 'COLMIL-HIS-308', 'B', 'Durante el gobierno de Daniel Salamanca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-308-opt-c', 'COLMIL-HIS-308', 'C', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-308-opt-d', 'COLMIL-HIS-308', 'D', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-309', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué empresa extranjera se la acusa de haber impulsado de la guerra del chaco por el lado de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-309-opt-a', 'COLMIL-HIS-309', 'A', 'A la empresa Estándar Oíl Company y Rogul Durt Shell.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-309-opt-b', 'COLMIL-HIS-309', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-309-opt-c', 'COLMIL-HIS-309', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-309-opt-d', 'COLMIL-HIS-309', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-310', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién comandaba el ejército boliviano durante la tercera fase de la Guerra del Chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-310-opt-a', 'COLMIL-HIS-310', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-310-opt-b', 'COLMIL-HIS-310', 'B', 'Comando Enrique Peñaranda.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-310-opt-c', 'COLMIL-HIS-310', 'C', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-310-opt-d', 'COLMIL-HIS-310', 'D', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-311', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué presidencia se crea Yacimientos Petrolíferos Fiscales Bolivianos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-311-opt-a', 'COLMIL-HIS-311', 'A', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-311-opt-b', 'COLMIL-HIS-311', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-311-opt-c', 'COLMIL-HIS-311', 'C', 'Tratado de 1866', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-311-opt-d', 'COLMIL-HIS-311', 'D', 'Bajo la presidencia de David Toro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-312', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué presidencia se dio la fundación de la federación sindical de trabajadores mineros de Bolivia y la abolición del pongueaje?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-312-opt-a', 'COLMIL-HIS-312', 'A', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-312-opt-b', 'COLMIL-HIS-312', 'B', 'Bajo la presidencia de Gualberto Villarroel.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-312-opt-c', 'COLMIL-HIS-312', 'C', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-312-opt-d', 'COLMIL-HIS-312', 'D', 'Cochabamba, 14 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-313', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué tendencia indo americanista y anti-imperialista, se expresó en el campo político mediante una organización política que nació en el Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-313-opt-a', 'COLMIL-HIS-313', 'A', 'El ejército Revolucionario Túpac Katari.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-313-opt-b', 'COLMIL-HIS-313', 'B', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-313-opt-c', 'COLMIL-HIS-313', 'C', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-313-opt-d', 'COLMIL-HIS-313', 'D', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-314', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿En el gobierno de que presidente se implementa el llamado "Plan Decenal"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-314-opt-a', 'COLMIL-HIS-314', 'A', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-314-opt-b', 'COLMIL-HIS-314', 'B', 'En el gobierno de Víctor Paz Estensoro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-314-opt-c', 'COLMIL-HIS-314', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-314-opt-d', 'COLMIL-HIS-314', 'D', 'Virreinato del Perú', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-315', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue la principal empresa pública creada durante el gobierno del MNR luego de la revolución del 52?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-315-opt-a', 'COLMIL-HIS-315', 'A', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-315-opt-b', 'COLMIL-HIS-315', 'B', 'Antonio José de Sucre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-315-opt-c', 'COLMIL-HIS-315', 'C', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-315-opt-d', 'COLMIL-HIS-315', 'D', 'La principal empresa pública era "COMIBOL"', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-316', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién fue el encargado del derrocamiento del presidente Víctor Paz Estensoro en 1964?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-316-opt-a', 'COLMIL-HIS-316', 'A', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-316-opt-b', 'COLMIL-HIS-316', 'B', 'El encargado del derrocamiento fue Rene Barrientos Ortuño.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-316-opt-c', 'COLMIL-HIS-316', 'C', 'Víctor Paz Estenssoro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-316-opt-d', 'COLMIL-HIS-316', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-317', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Quién presidio el golpe de estado que derroco a Walter Guevara Arce?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-317-opt-a', 'COLMIL-HIS-317', 'A', 'Presidio Natuch Busch.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-317-opt-b', 'COLMIL-HIS-317', 'B', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-317-opt-c', 'COLMIL-HIS-317', 'C', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-317-opt-d', 'COLMIL-HIS-317', 'D', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-318', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A qué nombre correspondía la inicial de donde desprendió La teoría expuesta por San Agustín en "La ciudad de Dios"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-318-opt-a', 'COLMIL-HIS-318', 'A', 'Provincias Unidas del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-318-opt-b', 'COLMIL-HIS-318', 'B', 'La ciudad de Dios contra paganos o Historia Sagrada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-318-opt-c', 'COLMIL-HIS-318', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-318-opt-d', 'COLMIL-HIS-318', 'D', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-319', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿A quién perteneció el último gobierno de facto, para dar inicio a la democracia en nuestro país?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-319-opt-a', 'COLMIL-HIS-319', 'A', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-319-opt-b', 'COLMIL-HIS-319', 'B', 'Perteneció a Guido Vildoso.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-319-opt-c', 'COLMIL-HIS-319', 'C', 'Simón Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-319-opt-d', 'COLMIL-HIS-319', 'D', 'Tratado de Paz y Amistad de 1904', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-320', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Bajo qué gobierno se dio inicio a la capitalización de las empresas bolivianas a consorcios extranjeros?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-320-opt-a', 'COLMIL-HIS-320', 'A', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-320-opt-b', 'COLMIL-HIS-320', 'B', 'Bajo el gobierno de Jaime Paz Zamora.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-320-opt-c', 'COLMIL-HIS-320', 'C', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-320-opt-d', 'COLMIL-HIS-320', 'D', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-321', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Cuál fue el motivo que origino la hiperinflación durante el gobierno de Siles Suazo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-321-opt-a', 'COLMIL-HIS-321', 'A', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-321-opt-b', 'COLMIL-HIS-321', 'B', 'Batalla del Alto de la Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-321-opt-c', 'COLMIL-HIS-321', 'C', 'Gualberto Villarroel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-321-opt-d', 'COLMIL-HIS-321', 'D', 'El motivo que origino la hiperinflación fue La Baja de los Minerales.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-322', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Durante que presidencia se produce la extradición de klauss Barbie?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-322-opt-a', 'COLMIL-HIS-322', 'A', 'Durante la presidencia de Jaime Paz Zamora.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-322-opt-b', 'COLMIL-HIS-322', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-322-opt-c', 'COLMIL-HIS-322', 'C', 'Real Audiencia de Charcas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-322-opt-d', 'COLMIL-HIS-322', 'D', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-323', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Qué se llama la ley que reconoce a las comunidades originarias, organizaciones indígenas tradicionales y territorios indígenas del oriente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-323-opt-a', 'COLMIL-HIS-323', 'A', 'Andrés de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-323-opt-b', 'COLMIL-HIS-323', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-323-opt-c', 'COLMIL-HIS-323', 'C', 'República de Bolívar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-323-opt-d', 'COLMIL-HIS-323', 'D', 'Estado Plurinacional.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-324', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, 'Durante los conflictos de Amayapampa y Capacirca se tuvo la investigación de una organización internacional ¿Cuál fue la misma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-324-opt-a', 'COLMIL-HIS-324', 'A', 'La Paz, 16 de julio de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-324-opt-b', 'COLMIL-HIS-324', 'B', 'José Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-324-opt-c', 'COLMIL-HIS-324', 'C', 'Tratado de 1874', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-324-opt-d', 'COLMIL-HIS-324', 'D', 'Fue la Organización de estados americanos (OEA)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-325', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué se llama el plan que durante la década del 70 estuvo en boga destinado a eliminar las cabezas revolucionarias izquierdistas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-325-opt-a', 'COLMIL-HIS-325', 'A', 'El Plan Cóndor.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-325-opt-b', 'COLMIL-HIS-325', 'B', 'Germán Busch', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-325-opt-c', 'COLMIL-HIS-325', 'C', 'Constitución Política de 1967', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-325-opt-d', 'COLMIL-HIS-325', 'D', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-326', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué gobierno fue fundada la Universidad Mayor Juan Misael Saracho de Tarija?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-326-opt-a', 'COLMIL-HIS-326', 'A', 'Hernando Siles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-326-opt-b', 'COLMIL-HIS-326', 'B', 'Daniel Salamanca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-326-opt-c', 'COLMIL-HIS-326', 'C', 'En el Gobierno de Gualberto Villarroel el 6 de junio de 1946.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-326-opt-d', 'COLMIL-HIS-326', 'D', 'Chuquisaca, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-327', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fundo la ciudad de Cochabamba fue fundada el 2 de agosto de 1571?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-327-opt-a', 'COLMIL-HIS-327', 'A', 'La ciudad de Cochabamba fue fundada por Gerónimo de Osorio.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-327-opt-b', 'COLMIL-HIS-327', 'B', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-327-opt-c', 'COLMIL-HIS-327', 'C', 'Potosí, 10 de noviembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-327-opt-d', 'COLMIL-HIS-327', 'D', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-328', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fue el héroe Chuquisaqueño que hizo posible el levantamiento libertario?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-328-opt-a', 'COLMIL-HIS-328', 'A', 'Batalla de Junín', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-328-opt-b', 'COLMIL-HIS-328', 'B', 'El héroe Chuquisaqueño fue Jaime Zudáñez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-328-opt-c', 'COLMIL-HIS-328', 'C', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-328-opt-d', 'COLMIL-HIS-328', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-329', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿En qué año fue fundado el departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-329-opt-a', 'COLMIL-HIS-329', 'A', 'Mariano Melgarejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-329-opt-b', 'COLMIL-HIS-329', 'B', 'Constitución Política del Estado de 2009', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-329-opt-c', 'COLMIL-HIS-329', 'C', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-329-opt-d', 'COLMIL-HIS-329', 'D', 'El departamento de Chuquisaca fue fundado el 1 de abril de 1545.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-330', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Quién fundo la ciudad de Cobija?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-330-opt-a', 'COLMIL-HIS-330', 'A', 'La ciudad de Cobija fue fundada el 9 de febrero de 1906 por el teniente coronel Enrique Cornejo Fernández.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-330-opt-b', 'COLMIL-HIS-330', 'B', 'Combate de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-330-opt-c', 'COLMIL-HIS-330', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-330-opt-d', 'COLMIL-HIS-330', 'D', 'Oruro, 10 de febrero de 1781', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-331', 'his_bol', 'tema-colmil-his_bol-1', 'colmil-bolivia', 3, 90, '¿Cuándo fue creada la primera bandera nacional?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-331-opt-a', 'COLMIL-HIS-331', 'A', 'La primera bandera nacional fue creada el 17 de agosto de 1825.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-331-opt-b', 'COLMIL-HIS-331', 'B', 'Adolfo Ballivián', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-331-opt-c', 'COLMIL-HIS-331', 'C', 'Batalla de Ingavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-331-opt-d', 'COLMIL-HIS-331', 'D', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-HIS-332', 'his_bol', 'tema-colmil-his_bol-8', 'colmil-bolivia', 3, 90, '¿Qué cultura implemento los Suka Kollus?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-332-opt-a', 'COLMIL-HIS-332', 'A', 'Tihuanaco y tawantinsuyo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-332-opt-b', 'COLMIL-HIS-332', 'B', 'Santa Cruz, 24 de septiembre de 1810', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-332-opt-c', 'COLMIL-HIS-332', 'C', 'Batalla de Ayacucho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-HIS-332-opt-d', 'COLMIL-HIS-332', 'D', 'Tratado de Petrópolis de 1903', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-001', 'his_bol', 'tema-colmil-his_bol-4', 'colmil-bolivia', 3, 90, '¿En qué lugar y fecha se firmó solemnemente el Acta de la Independencia de las Provincias del Alto Perú que dio nacimiento a Bolivia? (Ejemplo Oficial Guía Pág. 67)', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-001-opt-a', 'MIL-HIS-001', 'A', 'Chuquisaca, 6 de agosto de 1825', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-001-opt-b', 'MIL-HIS-001', 'B', 'Chuquisaca, 6 de agosto de 1809', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-001-opt-c', 'MIL-HIS-001', 'C', 'La Paz, 6 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-001-opt-d', 'MIL-HIS-001', 'D', 'Chuquisaca, 17 de agosto de 1825', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-002', 'his_bol', 'tema-colmil-his_bol-14', 'colmil-bolivia', 3, 90, 'En la historia prehispánica de Bolivia, la civilización de Tiwanaku tuvo su mayor apogeo y expansión imperial en el Altiplano durante el periodo:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-002-opt-a', 'MIL-HIS-002', 'A', 'Periodo Clásico y Expansivo (Horizonte Medio, aprox. 400 - 1100 d.C.)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-002-opt-b', 'MIL-HIS-002', 'B', 'Periodo Formativo Temprano (1500 a.C.)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-002-opt-c', 'MIL-HIS-002', 'C', 'Invasión Incaica del siglo XV', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-002-opt-d', 'MIL-HIS-002', 'D', 'Periodo Colonial del siglo XVI', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-003', 'his_bol', 'tema-colmil-his_bol-15', 'colmil-bolivia', 3, 90, 'Antes de la conquista española, la región del Altiplano y valles circundantes al lago Titicaca quedó articulada políticamente como parte del Imperio Inca bajo la provincia o suyo denominado:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-003-opt-a', 'MIL-HIS-003', 'A', 'Collasuyo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-003-opt-b', 'MIL-HIS-003', 'B', 'Chinchaysuyo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-003-opt-c', 'MIL-HIS-003', 'C', 'Antisuyo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-003-opt-d', 'MIL-HIS-003', 'D', 'Contisuyo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-004', 'his_bol', 'tema-colmil-his_bol-11', 'colmil-bolivia', 3, 90, 'En el proceso de la Independencia (1808-1809), ¿en qué consistió el célebre "Silogismo de Charcas" formulado por los doctores de la Universidad San Francisco Xavier?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-004-opt-a', 'MIL-HIS-004', 'A', '"La corona de España recae en el Rey; estando Fernando VII cautivo de Napoleón, la soberanía revierte legalmente a los pueblos americanos."', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-004-opt-b', 'MIL-HIS-004', 'B', '"El Alto Perú debe unirse incondicionalmente al Virreinato del Río de la Plata."', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-004-opt-c', 'MIL-HIS-004', 'C', '"La única autoridad legítima en América es la Junta Suprema Central de Sevilla."', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-004-opt-d', 'MIL-HIS-004', 'D', '"Las provincias deben someterse a la regencia de la infanta Carlota Joaquina de Borbón."', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-005', 'his_bol', 'tema-colmil-his_bol-12', 'colmil-bolivia', 3, 90, 'Durante los quince años de guerra emancipadora (1809-1825), ¿quiénes comandaron la combativa Republiqueta de La Laguna en los valles de Tomina y Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-005-opt-a', 'MIL-HIS-005', 'A', 'Manuel Ascencio Padilla y Juana Azurduy de Padilla', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-005-opt-b', 'MIL-HIS-005', 'B', 'Ignacio Warnes y José Manuel Mercado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-005-opt-c', 'MIL-HIS-005', 'C', 'José Miguel Lanza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-005-opt-d', 'MIL-HIS-005', 'D', 'Vicente Camargo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-006', 'his_bol', 'tema-colmil-his_bol-2', 'colmil-bolivia', 3, 90, 'Bajo la presidencia del Mcal. Andrés de Santa Cruz (1829-1839), Bolivia alcanzó una etapa de orden institucional, hacienda pública estable y proyección geopolítica con la creación de:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-006-opt-a', 'MIL-HIS-006', 'A', 'La Confederación Perú-Boliviana', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-006-opt-b', 'MIL-HIS-006', 'B', 'La Gran Colombia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-006-opt-c', 'MIL-HIS-006', 'C', 'El Virreinato de Buenos Aires', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-006-opt-d', 'MIL-HIS-006', 'D', 'La Federación de los Andes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-007', 'his_bol', 'tema-colmil-his_bol-3', 'colmil-bolivia', 3, 90, '¿En qué batalla el general José Ballivián derrotó al ejército invasor peruano del general Agustín Gamarra, consolidando definitivamente la independencia y soberanía de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-007-opt-a', 'MIL-HIS-007', 'A', 'Batalla de Ingavi (18 de noviembre de 1841)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-007-opt-b', 'MIL-HIS-007', 'B', 'Batalla de Yanacocha', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-007-opt-c', 'MIL-HIS-007', 'C', 'Batalla de Socabaya', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-007-opt-d', 'MIL-HIS-007', 'D', 'Batalla de Aroma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-008', 'his_bol', 'tema-colmil-his_bol-7', 'colmil-bolivia', 3, 90, 'Durante la invasión chilena al Litoral boliviano el 23 de marzo de 1879, ¿en qué puente del río Loa se inmoló el héroe Eduardo Abaroa Hidalgo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-008-opt-a', 'MIL-HIS-008', 'A', 'Puente del Topáter (Calama)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-008-opt-b', 'MIL-HIS-008', 'B', 'Paso de Tambillo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-008-opt-c', 'MIL-HIS-008', 'C', 'Puente de Tocoa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-008-opt-d', 'MIL-HIS-008', 'D', 'Paso de Canchas Blancas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-009', 'his_bol', 'tema-colmil-his_bol-5', 'colmil-bolivia', 3, 90, 'En la Guerra del Acre contra los filibusteros brasileños, ¿qué indígena tacana del Batallón Porvenir es recordado como héroe nacional por incendiar las trincheras enemigas con una flecha incendiaria en la Batalla de Bahía?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-009-opt-a', 'MIL-HIS-009', 'A', 'Bruno Racua', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-009-opt-b', 'MIL-HIS-009', 'B', 'Santos Pariamo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-009-opt-c', 'MIL-HIS-009', 'C', 'Plácido de Castro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-009-opt-d', 'MIL-HIS-009', 'D', 'José Manuel Pando', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-010', 'his_bol', 'tema-colmil-his_bol-6', 'colmil-bolivia', 3, 90, 'En la epopeya de Boquerón (septiembre de 1932), ¿qué teniente coronel boliviano comandó la defensa heroica de los 619 soldados sitiados frente a más de 12.000 enemigos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-010-opt-a', 'MIL-HIS-010', 'A', 'Tcnl. Manuel Marzana', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-010-opt-b', 'MIL-HIS-010', 'B', 'Cnl. Enrique Peñaranda', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-010-opt-c', 'MIL-HIS-010', 'C', 'Gral. Hans Kundt', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-010-opt-d', 'MIL-HIS-010', 'D', 'My. Bernardino Bilbao Rioja', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-011', 'his_bol', 'tema-colmil-his_bol-10', 'colmil-bolivia', 3, 90, '¿Cuál fue el hecho detonante o casus belli que precipitó el estallido de la Primera Guerra Mundial en junio de 1914?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-011-opt-a', 'MIL-HIS-011', 'A', 'El asesinato del archiduque Francisco Fernando de Austria en Sarajevo por Gavrilo Princip', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-011-opt-b', 'MIL-HIS-011', 'B', 'La invasión nazi a Polonia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-011-opt-c', 'MIL-HIS-011', 'C', 'El bombardeo de Pearl Harbor', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-011-opt-d', 'MIL-HIS-011', 'D', 'La Revolución Rusa de Octubre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-012', 'his_bol', 'tema-colmil-his_bol-9', 'colmil-bolivia', 3, 90, 'Se denomina "Guerra Fría" (1947-1991) al periodo de confrontación ideológica, militar, tecnológica y geopolítica que polarizó al mundo entre:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-012-opt-a', 'MIL-HIS-012', 'A', 'Estados Unidos (bloque capitalista - OTAN) y la Unión Soviética (bloque socialista - Pacto de Varsovia)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-012-opt-b', 'MIL-HIS-012', 'B', 'El Imperio Británico y Francia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-012-opt-c', 'MIL-HIS-012', 'C', 'Alemania y Japón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-012-opt-d', 'MIL-HIS-012', 'D', 'China Imperial y la Santa Alianza', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-013', 'his_bol', 'tema-colmil-his_bol-13', 'colmil-bolivia', 3, 90, 'De acuerdo al Artículo 244 de la Constitución Política del Estado de Bolivia, las Fuerzas Armadas tienen por misión fundamental:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-013-opt-a', 'MIL-HIS-013', 'A', 'Defender y conservar la independencia, seguridad y estabilidad del Estado, su honor y la soberanía del país; asegurar el imperio de la Constitución y garantizar la estabilidad del gobierno legalmente constituido.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-013-opt-b', 'MIL-HIS-013', 'B', 'Intervenir en deliberaciones políticas partidarias en periodos electorales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-013-opt-c', 'MIL-HIS-013', 'C', 'Administrar la justicia penal y comercial de los juzgados ordinarios.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-013-opt-d', 'MIL-HIS-013', 'D', 'Fijar los aranceles de importación y el presupuesto general de la nación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-HIS-014', 'his_bol', 'tema-colmil-his_bol-16', 'colmil-bolivia', 3, 90, '¿Cuáles son los símbolos del Estado Plurinacional de Bolivia reconocidos taxativamente en el Artículo 6 (parágrafo II) de la Constitución?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-014-opt-a', 'MIL-HIS-014', 'A', 'La bandera tricolor rojo, amarillo y verde; el himno boliviano; el escudo de armas; la wiphala; la escarapela; la flor de la kantuta y la flor del patujú.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-014-opt-b', 'MIL-HIS-014', 'B', 'Únicamente el Escudo de Armas y la Bandera Nacional.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-014-opt-c', 'MIL-HIS-014', 'C', 'La Puerta del Sol y el Cerro Rico de Potosí.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-HIS-014-opt-d', 'MIL-HIS-014', 'D', 'El Cóndor Andino y el Árbol del Pan.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
