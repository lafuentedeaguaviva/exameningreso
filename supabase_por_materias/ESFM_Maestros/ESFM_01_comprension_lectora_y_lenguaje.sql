-- ============================================================================
-- SELAH SUPABASE: COMPRENSIÓN LECTORA, LENGUAJE Y DIDÁCTICA (ESFM)
-- Código de Materia: 'leng' | Total Reactivos: 135
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE COMPRENSIÓN LECTORA, LENGUAJE Y DIDÁCTICA (ESFM)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-1', 'leng', 'Análisis Textual / Medio Ambiente', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-+2', 'leng', 'Comprensión Lectora y Razonamiento Verbal', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-3', 'leng', 'Conocimientos de la Especialidad y Didáctica', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-4', 'leng', 'Economía Circular y Sostenibilidad', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-5', 'leng', 'Educación y TIC', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-6', 'leng', 'Historia Tecnológica', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-7', 'leng', 'Inteligencia Artificial Generativa', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-8', 'leng', 'Misión Didáctica: Misión 10: Conectores de Oposición y Causa', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-9', 'leng', 'Misión Didáctica: Misión 12: Historia de la Educación: Warisata', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-10', 'leng', 'Misión Didáctica: Misión 14: Distinguir Hecho vs. Opinión', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-11', 'leng', 'Misión Didáctica: Misión 15: Estructura del Estado Plurinacional', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-12', 'leng', 'Misión Didáctica: Misión 17: Vocabulario en Contexto', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-13', 'leng', 'Misión Didáctica: Misión 18: Lenguas Oficiales y Plurilingüismo', 'T13', 13)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-14', 'leng', 'Misión Didáctica: Misión 19: Resolución Pacífica de Conflictos en Aula', 'T14', 14)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-15', 'leng', 'Misión Didáctica: Misión 1: La Regla del Detective', 'T15', 15)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-16', 'leng', 'Misión Didáctica: Misión 20: Empatía y Escucha Activa Comunitaria', 'T16', 16)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-17', 'leng', 'Misión Didáctica: Misión 21: Inclusión Educativa y No Discriminación', 'T17', 17)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-18', 'leng', 'Misión Didáctica: Misión 22: Trabajo Colaborativo y Ayni Pedagógico', 'T18', 18)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-19', 'leng', 'Misión Didáctica: Misión 23: Inteligencia Emocional y Manejo del Estrés', 'T19', 19)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-20', 'leng', 'Misión Didáctica: Misión 24: Ética Docente y Vocación de Servicio', 'T20', 20)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-21', 'leng', 'Misión Didáctica: Misión 25: Desafío de Comprensión Científica', 'T21', 21)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-22', 'leng', 'Misión Didáctica: Misión 27: El Modelo Educativo Sociocomunitario Productivo (MESCP)', 'T22', 22)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-23', 'leng', 'Misión Didáctica: Misión 29: El Decálogo del Postulante Exitoso', 'T23', 23)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-24', 'leng', 'Misión Didáctica: Misión 30: Gran Simulacro de Graduación y Admisión', 'T24', 24)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-25', 'leng', 'Misión Didáctica: Misión 3: Ser, Saber, Hacer, Decidir', 'T25', 25)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-26', 'leng', 'Misión Didáctica: Misión 4: La Hamburguesa de Lectura', 'T26', 26)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-27', 'leng', 'Misión Didáctica: Misión 6: Control del Reloj y Hoja Óptica', 'T27', 27)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-28', 'leng', 'Misión Didáctica: Misión 7: Descifrar Porcentajes y Proporciones en Textos', 'T28', 28)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-29', 'leng', 'Misión Didáctica: Misión 9: La Constitución Política y la Educación', 'T29', 29)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-30', 'leng', 'Recursos Hídricos y Cambio Climático', 'T30', 30)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-31', 'leng', 'Resistencia Antimicrobiana', 'T31', 31)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-32', 'leng', 'Salud y Cambio Climático', 'T32', 32)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-33', 'leng', 'Sociedad Digital y Participación', 'T33', 33)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-leng-34', 'leng', 'Tecnología Educativa / IA', 'T34', 34)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (135 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-001', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿cuál fue la reducción porcentual de la superficie forestal entre 1900 y 1960 y cómo se compara con la pérdida de cobertura forestal entre 1990 y 2020?', 'El párrafo sobre colonización indica que la superficie forestal pasó de 4,9 a 3,9 millones de hectáreas entre 1900 y 1960 (reducción del 20%, INE 2021). En impactos climáticos se menciona que entre 1990 y 2020 la pérdida fue de aproximadamente 15%.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-001-opt-a', 'CL-DEF-001', 'A', 'Reducción del 20% (1900-1960) frente a aproximadamente 15% (1990-2020)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-001-opt-b', 'CL-DEF-001', 'B', 'Reducción del 15% (1900-1960) frente a aproximadamente 20% (1990-2020)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-001-opt-c', 'CL-DEF-001', 'C', 'Reducción del 10% (1900-1960) frente a aproximadamente 30% (1990-2020)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-001-opt-d', 'CL-DEF-001', 'D', 'Reducción del 25% (1900-1960) frente a aproximadamente 12% (1990-2020)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-002', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que, ¿cuáles son los problemas identificados que el artículo señala como consecuencias de la deforestación en los Andes bolivianos?', 'La sección ''Impactos climáticos y retroalimentaciones'' indica que la deforestación ha generado un aumento de la temperatura media de 0,6 °C, mayor variabilidad de precipitaciones con sequías más intensas, menor retención de agua y aumento de emisiones de CO2 (~12 MtCO2/año entre 2000-2015) debido a la quema forestal.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-002-opt-a', 'CL-DEF-002', 'A', 'Aumento de temperatura media de 0,6 °C, mayor variabilidad de lluvias con sequías intensas, menor retención de agua en el suelo y aumento de emisiones de CO2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-002-opt-b', 'CL-DEF-002', 'B', 'Disminución de la temperatura invernal e incremento uniforme de precipitaciones pluviales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-002-opt-c', 'CL-DEF-002', 'C', 'Aparición exclusiva de plagas agrícolas sin alteraciones en el ciclo hidrológico local', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-002-opt-d', 'CL-DEF-002', 'D', 'Incremento del caudal base de los ríos de montaña sin impacto en el régimen térmico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-003', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que, en la cadena de procesos que relaciona la deforestación con el aumento de la temperatura en los Andes bolivianos, ¿cuál es el primer factor técnico mencionado?', 'En el modelo de balance energético se describe: ''La reducción del albedo (reflectancia de la superficie) y la pérdida de transpiración vegetal disminuyen el flujo de energía latente, aumentando la temperatura de superficie''. El texto menciona primero la reducción del albedo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-003-opt-a', 'CL-DEF-003', 'A', 'La reducción del albedo (reflectancia de la superficie)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-003-opt-b', 'CL-DEF-003', 'B', 'El incremento directo del flujo de calor latente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-003-opt-c', 'CL-DEF-003', 'C', 'La acumulación de cenizas en la troposfera alta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-003-opt-d', 'CL-DEF-003', 'D', 'La elevación súbita de la humedad relativa del suelo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-004', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que, entre 1990 y 2020, los valores observados de pérdida de cobertura forestal y aumento de temperatura media fueron:', 'Los datos explícitos del artículo indican que la pérdida de cobertura forestal entre 1990 y 2020 fue de aproximadamente 15%, y en la sección ''Impactos climáticos y retroalimentaciones'' se reporta un incremento de la temperatura media de 0,6 °C para el mismo período.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-004-opt-a', 'CL-DEF-004', 'A', 'Aproximadamente 15% de pérdida forestal y 0,6 °C de aumento en la temperatura media', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-004-opt-b', 'CL-DEF-004', 'B', 'Aproximadamente 25% de pérdida forestal y 1,2 °C de aumento en la temperatura media', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-004-opt-c', 'CL-DEF-004', 'C', 'Aproximadamente 10% de pérdida forestal y 0,3 °C de aumento en la temperatura media', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-004-opt-d', 'CL-DEF-004', 'D', 'Aproximadamente 30% de pérdida forestal y 0,8 °C de aumento en la temperatura media', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-005', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿qué proceso técnico se ve incrementado directamente por la reducción del calor latente (LE) tras la pérdida de bosques, contribuyendo al aumento de la temperatura del aire?', 'La disminución del calor latente (LE) al perderse los bosques eleva el calor sensible (H) y, por ende, la temperatura del aire (Gómez et al., 2020). Esto muestra que la reducción de LE provoca un incremento directo de H.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-005-opt-a', 'CL-DEF-005', 'A', 'El aumento del calor sensible (H)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-005-opt-b', 'CL-DEF-005', 'B', 'La radiación neta absorbida negativa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-005-opt-c', 'CL-DEF-005', 'C', 'La evapotranspiración de dosel profundo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-005-opt-d', 'CL-DEF-005', 'D', 'El calor latente residual de condensación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-006', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que, ¿cuál de los siguientes conjuntos de actores se menciona en el artículo como participantes tanto en las causas históricas de la deforestación como en las respuestas actuales al problema?', 'El artículo menciona a pueblos originarios (Aymara y Guaraní), colonizadores en la minería/carreteras, al Estado en la industrialización y a ONG/comunidades en las iniciativas actuales de restauración.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-006-opt-a', 'CL-DEF-006', 'A', 'Pueblos originarios (Aymara y Guaraní), colonizadores españoles, el Estado boliviano, ONG y comunidades campesinas actuales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-006-opt-b', 'CL-DEF-006', 'B', 'Compañías petroleras transnacionales y el Banco Mundial exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-006-opt-c', 'CL-DEF-006', 'C', 'Ganaderos pampeanos y colonias menonitas del norte argentino', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-006-opt-d', 'CL-DEF-006', 'D', 'Fuerzas armadas bolivianas y misiones jesuitas del siglo XVIII', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-007', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuál de las siguientes afirmaciones compara mejor el impacto de la colonización española con el de la agricultura comercial del siglo XX sobre la temperatura local?', 'La expansión del siglo XX aceleró la deforestación de 32 000 a 45 000 ha/año, reduciendo el calor latente (LE) y calentando el aire de forma directa. La época colonial tuvo una escala mucho menor sin impactos térmicos directos cuantificados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-007-opt-a', 'CL-DEF-007', 'A', 'La agricultura del siglo XX aceleró la deforestación a gran escala disminuyendo el flujo latente (LE) y aumentando la temperatura, mientras que la colonización española tuvo una escala menor y un impacto térmico indirecto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-007-opt-b', 'CL-DEF-007', 'B', 'La colonización española causó mayor calentamiento que la agricultura del siglo XX debido al sobrepastoreo de ovinos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-007-opt-c', 'CL-DEF-007', 'C', 'Ambos periodos generaron idéntica alteración del flujo de calor latente y la misma tasa de pérdida forestal anual', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-007-opt-d', 'CL-DEF-007', 'D', 'Ninguno de los dos procesos alteró la temperatura local según los modelos presentados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-008', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Al comparar el mecanismo de retroalimentación climática por pérdida de bosque con el papel de los sistemas agroforestales tradicionales, ¿cuál es la diferencia clave?', 'La pérdida de bosque reduce LE y eleva H. En contraste, la agroforestería precolombina combinaba árboles y cultivos, favoreciendo la retención hídrica y manteniendo un flujo latente protector.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-008-opt-a', 'CL-DEF-008', 'A', 'La deforestación reduce el flujo latente (LE) y eleva el calor sensible (H), mientras que los sistemas agroforestales conservan la transpiración vegetal sostenida mitigando el aumento térmico', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-008-opt-b', 'CL-DEF-008', 'B', 'Ambos procesos aceleran la emisión de dióxido de carbono en tasas idénticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-008-opt-c', 'CL-DEF-008', 'C', 'Los sistemas agroforestales prehispánicos destruían la cobertura vegetal nativa en un 85%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-008-opt-d', 'CL-DEF-008', 'D', 'La pérdida de bosque incrementa el albedo a niveles polares enfriando el microclima', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-009', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿qué principio general se puede extraer sobre las consecuencias sociales de la deforestación en los Andes bolivianos?', 'La degradación del suelo afecta el sustento rural, y el artículo demuestra que la resiliencia social y ecológica depende de revalorizar las prácticas de manejo comunitario indígena.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-009-opt-a', 'CL-DEF-009', 'A', 'Reduce la capacidad de retención hídrica de los suelos y aumenta la vulnerabilidad campesina, exigiendo integrar saberes comunitarios en las soluciones de mitigación', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-009-opt-b', 'CL-DEF-009', 'B', 'Genera una migración inmediata de toda la población andina hacia el continente europeo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-009-opt-c', 'CL-DEF-009', 'C', 'Provoca la privatización forzosa de todas las tierras comunitarias de origen', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-009-opt-d', 'CL-DEF-009', 'D', 'Incentiva el abandono de la agricultura en favor de la minería aurífera artesanal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-010', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿qué efecto indirecto es probable que tenga la ampliación del programa Biodiversidad Andina (2020-2024) sobre la vulnerabilidad de los sistemas agropecuarios locales frente a la variabilidad de precipitaciones?', 'El programa ha sembrado 3,5 millones de árboles nativos y la restauración forestal combinada con saberes tradicionales incrementa la retención de agua y modula el microclima, reduciendo la vulnerabilidad ante la variabilidad pluvial.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-010-opt-a', 'CL-DEF-010', 'A', 'Reducción de la vulnerabilidad agropecuaria mediante mayor retención hídrica del suelo y modulación microclimática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-010-opt-b', 'CL-DEF-010', 'B', 'Aumento de la erosión hídrica por reemplazo de especies arbóreas comerciales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-010-opt-c', 'CL-DEF-010', 'C', 'Desplazamiento forzado de comunidades agrícolas hacia centros urbanos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-010-opt-d', 'CL-DEF-010', 'D', 'Agotamiento de acuíferos superficiales debido al consumo de agua de los plantines', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-011', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿qué es probable que ocurra si la tendencia actual de expansión agrícola y pérdida de bosques en los Andes bolivianos continúa sin cambios durante la próxima década?', 'El artículo proyecta que continuar con la tasa de pérdida de 45 000 ha/año reducirá aún más el flujo latente y retroalimentará el calentamiento, esperando al menos 0,3 °C de aumento térmico y más sequías e incendios en la próxima década.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-011-opt-a', 'CL-DEF-011', 'A', 'Un incremento adicional de temperatura de al menos 0,3 °C acompañado de sequías más intensas y mayor frecuencia de incendios', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-011-opt-b', 'CL-DEF-011', 'B', 'Una estabilización espontánea del albedo y el cese de emisiones de CO2', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-011-opt-c', 'CL-DEF-011', 'C', 'El restablecimiento autónomo del caudal de los ríos de montaña sin intervención humana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-011-opt-d', 'CL-DEF-011', 'D', 'La disminución generalizada de las temperaturas estivales debido a la nubosidad inducida por cenizas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-012', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, '¿Cuál de las siguientes afirmaciones compara de manera más precisa los efectos de la disminución del flujo latente (LE) y del albedo sobre el balance térmico local?', 'El balance energético Q = Rn - G - H - LE muestra cómo la pérdida de evaporación y transpiración (LE) deriva la energía hacia calor sensible (H), provocando calentamiento del aire.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-012-opt-a', 'CL-DEF-012', 'A', 'La pérdida de flujo latente (LE) eleva el calor sensible aumentando la temperatura, mientras la reducción del albedo absorbe mayor radiación neta pero es modulada por la energía disponible', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-012-opt-b', 'CL-DEF-012', 'B', 'El albedo siempre produce un enfriamiento de 5 °C en los trópicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-012-opt-c', 'CL-DEF-012', 'C', 'La transpiración vegetal no guarda relación con la temperatura de superficie', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-012-opt-d', 'CL-DEF-012', 'D', 'Ambos fenómenos anulan por completo la radiación neta absorbida', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-014', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que la iniciativa Biodiversidad Andina (2020-2024) tiene como objetivo principal:', 'El texto explicita que la meta de Biodiversidad Andina fue la siembra de 3,5 millones de especies arbóreas nativas integrando saberes ancestrales comunitarios.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-014-opt-a', 'CL-DEF-014', 'A', 'Sembrar 3,5 millones de árboles nativos en los Yungas reviviendo prácticas agroforestales para aportar resiliencia frente al cambio climático', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-014-opt-b', 'CL-DEF-014', 'B', 'Exportar madera certificada a mercados asiáticos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-014-opt-c', 'CL-DEF-014', 'C', 'Construir hidroeléctricas en áreas protegidas andinas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-014-opt-d', 'CL-DEF-014', 'D', 'Erradicar los cultivos tradicionales de papa y maíz en valles altos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-015', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿qué efecto indirecto tuvo la apertura de la carretera Cochabamba-Santa Cruz (finalizada en 1978) sobre los sistemas agroforestales tradicionales en los Yungas?', 'La carretera Cochabamba-Santa Cruz (1978) abrió vastas áreas del bosque subtropical a la colonización de campesinos y agroindustrias, acelerando la deforestación y reduciendo el bosque disponible para prácticas tradicionales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-015-opt-a', 'CL-DEF-015', 'A', 'Abrió vastas áreas a la colonización agroindustrial, reduciendo el bosque disponible para el manejo agroforestal tradicional indígena', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-015-opt-b', 'CL-DEF-015', 'B', 'Eliminó inmediatamente el pastoreo de ovinos en toda la cordillera oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-015-opt-c', 'CL-DEF-015', 'C', 'Permitió la reforestación masiva de especies nativas a lo largo de toda la cuenca amazónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-015-opt-d', 'CL-DEF-015', 'D', 'Frenó la tala comercial al facilitar la importación de madera desde el extranjero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-019', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿cuál es la finalidad principal de combinar los conocimientos agroforestales tradicionales con tecnologías de monitoreo satelital en los programas de restauración forestal actuales?', 'La integración de saberes ancestrales con monitoreo satelital permite una gestión adaptativa que optimiza la selección de especies nativas y mejora la resiliencia de la restauración frente al estrés hídrico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-019-opt-a', 'CL-DEF-019', 'A', 'Permitir una gestión adaptativa, donde los sensores térmicos detectan estrés hídrico y la ciencia del suelo orienta especies nativas tolerantes a la sequía', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-019-opt-b', 'CL-DEF-019', 'B', 'Eliminar por completo la mano de obra campesina e industrializar la reforestación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-019-opt-c', 'CL-DEF-019', 'C', 'Sustituir especies nativas por variedades transgénicas de rápido crecimiento', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-019-opt-d', 'CL-DEF-019', 'D', 'Monitorear exclusivamente el pago de impuestos territoriales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-020', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'El artículo señala que la pérdida de bosque reduce la retención de agua y aumenta la variabilidad de lluvias. ¿Qué consecuencia social se deduce?', 'La merma hídrica golpea la agricultura de subsistencia, empujando a familias campesinas a desplazarse a urbes en busca de estabilidad económica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-020-opt-a', 'CL-DEF-020', 'A', 'Mayor vulnerabilidad económica de los campesinos que puede forzar la migración hacia centros urbanos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-020-opt-b', 'CL-DEF-020', 'B', 'Crecimiento instantáneo de la producción agroindustrial de exportación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-020-opt-c', 'CL-DEF-020', 'C', 'Disminución de los conflictos comunitarios por derechos de riego', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-020-opt-d', 'CL-DEF-020', 'D', 'Eliminación del empleo informal en ciudades metropolitanas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-022', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuál de las siguientes consecuencias sociales relacionadas con la deforestación y el cambio climático no es contemplada en el análisis del autor?', 'El artículo describe detalladamente los impactos climáticos y proyectos comunitarios, pero no aborda explícitamente el desplazamiento forzado de poblaciones indígenas originarias provocado por la frontera agrícola y vial.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-022-opt-a', 'CL-DEF-022', 'A', 'El desplazamiento forzado de poblaciones indígenas originarias por la expansión de infraestructura y agronegocios', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-022-opt-b', 'CL-DEF-022', 'B', 'La alteración de la disponibilidad de agua para el consumo agrícola familiar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-022-opt-c', 'CL-DEF-022', 'C', 'La pérdida de saberes ancestrales vinculados al manejo de los bosques nativos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-022-opt-d', 'CL-DEF-022', 'D', 'La vulnerabilidad productiva de las familias campesinas frente a sequías prolongadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-027', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que el autor omite considerar cuál de los siguientes factores al evaluar los impactos climáticos de la deforestación en los Andes bolivianos?', 'El artículo se enfoca en variables físicas y biogeoquímicas pero no aborda los motores socioeconómicos internacionales como el mercado y demanda de soja, lo cual representa una omisión metodológica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-027-opt-a', 'CL-DEF-027', 'A', 'El componente socioeconómico internacional que impulsa la expansión agrícola (políticas de mercado y demanda externa de soja)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-027-opt-b', 'CL-DEF-027', 'B', 'La alteración del balance de energía y la reflectancia superficial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-027-opt-c', 'CL-DEF-027', 'C', 'La variación histórica de la cobertura vegetal desde la época precolombina', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-027-opt-d', 'CL-DEF-027', 'D', 'Las emisiones de dióxido de carbono causadas por quemas forestales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-029', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que el argumento del autor, según el cual la disminución del flujo de calor latente (LE) por pérdida de bosque eleva la temperatura del aire al incrementar el calor sensible (H), es:', 'El texto presenta explícitamente la ecuación de balance energético Q = Rn - G - H - LE y respalda la relación física con estudios (Gómez et al., 2020), lo que confiere validez técnica al argumento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-029-opt-a', 'CL-DEF-029', 'A', 'Válido, pues se fundamenta en el modelo físico de balance energético Q = Rn - G - H - LE y literatura científica citada', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-029-opt-b', 'CL-DEF-029', 'B', 'Inválido, porque la temperatura solo depende de la radiación solar directa sin influencia de la vegetación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-029-opt-c', 'CL-DEF-029', 'C', 'Especulativo, al no existir relación comprobada entre transpiración vegetal y balance térmico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-029-opt-d', 'CL-DEF-029', 'D', 'Inconsistente, ya que la deforestación aumenta la evapotranspiración neta del suelo desnudo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-DEF-030', 'leng', 'tema-esfm-leng-1', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿qué tan válido es el argumento del autor sobre la efectividad de los pagos por servicios ambientales (PSA) para mitigar la deforestación andina?', 'La iniciativa muestra resultados físicos concretos de reforestación asociados a incentivos ambientales, pero el texto no aporta métricas consolidadas sobre disminución neta de la tasa de deforestación anual.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-030-opt-a', 'CL-DEF-030', 'A', 'Razonablemente válido, porque se sustenta en logros concretos como la siembra de 3,5 millones de árboles nativos, aunque carece de métricas cuantitativas sobre hectáreas netas preservadas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-030-opt-b', 'CL-DEF-030', 'B', 'Totalmente inválido por tratarse de una propuesta teórica sin ningún antecedente en Bolivia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-030-opt-c', 'CL-DEF-030', 'C', 'Irrefutable, ya que resolvió de manera definitiva el cambio climático en los Yungas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-DEF-030-opt-d', 'CL-DEF-030', 'D', 'Falso, porque los PSA incrementaron la tala comercial de madera', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-001', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿cómo se define el concepto de brecha digital?', 'El artículo establece textualmente: ''La brecha digital se define como la diferencia entre quienes pueden acceder y utilizar eficazmente las TIC y quienes no lo pueden'' (UNESCO, 2022).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-001-opt-a', 'CL-ED-001', 'A', 'La diferencia entre quienes pueden acceder y utilizar eficazmente las TIC y quienes no lo pueden', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-001-opt-b', 'CL-ED-001', 'B', 'La disparidad de precios en el mercado de dispositivos móviles entre ciudades', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-001-opt-c', 'CL-ED-001', 'C', 'El desfase temporal entre la tecnología 4G y la tecnología 5G', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-001-opt-d', 'CL-ED-001', 'D', 'El porcentaje de docentes titulados sin teléfono inteligente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-002', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuáles fueron los indicadores de conectividad en Bolivia reportados para 2023?', 'El texto cita cifras oficiales del INE (2023): acceso urbano del 71% y rural de 33%. A finales de 2023, solo el 42% de primaria y el 58% de secundaria tenían acceso regular a banda ancha en el hogar.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-002-opt-a', 'CL-ED-002', 'A', 'Hogares urbanos 71%, hogares rurales 33%, primaria con banda ancha 42% y secundaria 58%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-002-opt-b', 'CL-ED-002', 'B', 'Hogares urbanos 85%, hogares rurales 45%, primaria con banda ancha 50% y secundaria 65%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-002-opt-c', 'CL-ED-002', 'C', 'Hogares urbanos 60%, hogares rurales 20%, primaria con banda ancha 30% y secundaria 40%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-002-opt-d', 'CL-ED-002', 'D', 'Hogares urbanos 90%, hogares rurales 50%, primaria con banda ancha 60% y secundaria 70%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-003', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que, según el artículo, los pilares que deben integrar las políticas públicas para lograr una educación digital inclusiva en Bolivia son:', 'Las políticas públicas deben adoptar un enfoque sistémico considerando inversión en infraestructura, formación docente continua y entornos de aprendizaje colaborativos con participación comunitaria.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-003-opt-a', 'CL-ED-003', 'A', 'Infraestructura de conectividad, formación y capacitación docente continua, y entornos colaborativos con participación comunitaria', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-003-opt-b', 'CL-ED-003', 'B', 'Distribución gratuita de celulares y eliminación total de los libros de texto físicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-003-opt-c', 'CL-ED-003', 'C', 'Privatización de las telecomunicaciones y cobro de aranceles por uso de plataformas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-003-opt-d', 'CL-ED-003', 'D', 'Instalación exclusiva de antenas en capitales de departamento', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-004', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿qué universidad implementó el Programa de Formación Docente en Tecnologías Educativas (FOTED)?', 'El artículo indica explícitamente: ''la Universidad Mayor de San Andrés (UMSA) emprendió el Programa de Formación Docente en Tecnologías Educativas (FOTED)''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-004-opt-a', 'CL-ED-004', 'A', 'Universidad Mayor de San Andrés (UMSA)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-004-opt-b', 'CL-ED-004', 'B', 'Universidad Católica Boliviana (UCB)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-004-opt-c', 'CL-ED-004', 'C', 'Universidad Mayor de San Simón (UMSS)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-004-opt-d', 'CL-ED-004', 'D', 'Universidad Autónoma Tomás Frías (UATF)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-005', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿en qué porcentaje se redujo el costo promedio por kilómetro de fibra óptica respecto a estimaciones previas, según el Programa Nacional de Conectividad Rural?', 'En ''Expansión de infraestructura'' se indica que la alianza público-privada permitió reducir el costo promedio por kilómetro en un 15% respecto a estimaciones previas (Ministerio de Obras Públicas, 2023).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-005-opt-a', 'CL-ED-005', 'A', '15%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-005-opt-b', 'CL-ED-005', 'B', '10%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-005-opt-c', 'CL-ED-005', 'C', '20%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-005-opt-d', 'CL-ED-005', 'D', '25%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-006', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que la barrera principal para lograr una educación digital equitativa en Bolivia es:', 'El texto enfatiza que la barrera no es un factor aislado, sino la interacción entre déficit de red de transporte (ATT, 2022), carencia de equipamiento escolar y falta de formación pedagógica previa en el magisterio.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-006-opt-a', 'CL-ED-006', 'A', 'La combinación estructural de baja cobertura de fibra óptica (24% de municipios), escasez de dispositivos en escuelas rurales (38% sin equipos) y limitada capacitación docente formal (27%)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-006-opt-b', 'CL-ED-006', 'B', 'El desinterés manifiesto de los estudiantes rurales por aprender sobre herramientas tecnológicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-006-opt-c', 'CL-ED-006', 'C', 'La prohibición legal del uso de teléfonos móviles en el sistema educativo plurinacional', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-006-opt-d', 'CL-ED-006', 'D', 'El elevado costo de la energía eléctrica exclusivamente en el departamento de Santa Cruz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-009', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿qué diferencia económica se describe entre la fibra óptica y los programas de dispositivos compartidos?', 'El PNCR optimizó costos de tendido en un 15% mediante alianzas, y ConectaTi en Tarija redujo el déficit de terminales en un 40% reutilizando tabletas comunitarias.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-009-opt-a', 'CL-ED-009', 'A', 'La fibra óptica redujo el costo por kilómetro en un 15%, mientras que los dispositivos compartidos (ConectaTi) disminuyeron la brecha de equipamiento en un 40%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-009-opt-b', 'CL-ED-009', 'B', 'La fibra óptica fue gratuita y los dispositivos compartidos generaron deudas estatales millonarias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-009-opt-c', 'CL-ED-009', 'C', 'Los dispositivos compartidos costaron el doble que la red troncal nacional', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-009-opt-d', 'CL-ED-009', 'D', 'Ambos programas presentaron idénticos costos unitarios por beneficiario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-011', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, '¿Cuál de los siguientes efectos en la educación rural se produce por la insuficiente cobertura de fibra óptica en los municipios bolivianos?', 'La falta de fibra en el 76% de municipios rurales condena a los estudiantes a recibir archivos estáticos sin retroalimentación en tiempo real, aumentando la brecha formativa.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-011-opt-a', 'CL-ED-011', 'A', 'Obliga a recurrir a materiales pasivos (PDFs desconectados) y limita la interacción sincrónica, propiciando rezago escolar y deserción', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-011-opt-b', 'CL-ED-011', 'B', 'Aumenta la asistencia presencial a clases en un 50%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-011-opt-c', 'CL-ED-011', 'C', 'Mejora automáticamente las calificaciones en matemáticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-011-opt-d', 'CL-ED-011', 'D', 'Elimina la necesidad de profesores en comunidades aisladas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-013', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'A partir del artículo, al comparar la expansión de fibra óptica y la tecnología de radio enlace de corto alcance, ¿cuál de las siguientes afirmaciones refleja mejor la relación entre la topografía y la solución tecnológica?', 'El artículo destaca que mientras la fibra óptica avanza en Santa Cruz y La Paz, en regiones como el Beni donde el terreno pantanoso dificulta el tendido subterráneo, el radio enlace de corto alcance ha demostrado alta efectividad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-013-opt-a', 'CL-ED-013', 'A', 'La fibra óptica se concentra en valles y corredores urbanos, mientras que el radio enlace es la solución efectiva para zonas de difícil acceso como el Beni', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-013-opt-b', 'CL-ED-013', 'B', 'El radio enlace se utiliza únicamente en el altiplano por su clima seco y despejado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-013-opt-c', 'CL-ED-013', 'C', 'La fibra óptica subterránea es la tecnología exclusiva para áreas pantanosas e inundables', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-013-opt-d', 'CL-ED-013', 'D', 'No existe relación entre topografía geográfica y la elección del medio de transmisión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-020', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'El artículo señala que tanto la fibra óptica como los dispositivos compartidos buscan reducir la brecha digital. ¿Cuál de estos enfoques muestra un impacto más inmediato en la participación de los estudiantes?', 'Las bibliotecas digitales comunitarias y proyectos como ConectaTi mostraron impactos inmediatos (+55% frecuencia de uso y -40% brecha de equipos), mientras que la fibra óptica es una obra de infraestructura a mediano plazo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-020-opt-a', 'CL-ED-020', 'A', 'Los dispositivos compartidos (bibliotecas digitales), que redujeron la brecha de equipamiento en un 40% de forma rápida', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-020-opt-b', 'CL-ED-020', 'B', 'El tendido troncal de fibra óptica, cuyos resultados de acceso son instantáneos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-020-opt-c', 'CL-ED-020', 'C', 'La capacitación universitaria a docentes de posgrado exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-020-opt-d', 'CL-ED-020', 'D', 'La licitación de frecuencias satelitales militares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-021', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿qué perspectiva ambiental relevante no ha sido considerada en el análisis del autor?', 'El artículo analiza a fondo aspectos técnicos, pedagógicos y económicos, pero no evalúa la huella ambiental, generación de basura electrónica ni impacto del cableado en ecosistemas nativos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-021-opt-a', 'CL-ED-021', 'A', 'Los posibles impactos ecológicos del despliegue de infraestructura, tales como alteración de hábitats, residuos electrónicos o consumo energético', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-021-opt-b', 'CL-ED-021', 'B', 'El costo de tendido por kilómetro en caminos rurales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-021-opt-c', 'CL-ED-021', 'C', 'La capacitación de docentes rurales en plataformas LMS', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-021-opt-d', 'CL-ED-021', 'D', 'La diferencia de rendimiento escolar en pruebas estandarizadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-022', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'El artículo señala que la brecha de conectividad afecta el rendimiento escolar y plantea soluciones. Sin embargo, ¿qué perspectiva importante no se contempla en el análisis del autor?', 'El análisis se enfoca en geografía, infraestructura y capacitación, omitiendo por completo la accesibilidad universal y las adaptaciones TIC para estudiantes con discapacidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-022-opt-a', 'CL-ED-022', 'A', 'La inclusión de estudiantes con discapacidades y la adaptación accesible de las TIC', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-022-opt-b', 'CL-ED-022', 'B', 'La capacitación docente en plataformas virtuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-022-opt-c', 'CL-ED-022', 'C', 'El costo de despliegue de infraestructura de telecomunicaciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-022-opt-d', 'CL-ED-022', 'D', 'La donación de dispositivos en comunidades rurales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-ED-023', 'leng', 'tema-esfm-leng-5', 'esfm-bolivia', 3, 90, 'Si evaluamos el artículo leído, ¿podríamos sostener que la evidencia estadística proporcionada es suficiente para afirmar que la falta de conectividad es la causa única del bajo rendimiento escolar rural?', 'Los datos del 12% de diferencia en pruebas estandarizadas muestran correlación, pero el estudio no incluye modelos controlados ni análisis multivariados que aíslen la conectividad de la preparación docente o nivel socioeconómico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-023-opt-a', 'CL-ED-023', 'A', 'No, porque los datos son correlacionales y descriptivos, y no aíslan el impacto de factores pedagógicos, socioeconómicos o de equipamiento', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-023-opt-b', 'CL-ED-023', 'B', 'Sí, porque el estudio demuestra una relación causal unívoca e incuestionable del 100%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-023-opt-c', 'CL-ED-023', 'C', 'Sí, porque los exámenes del Banco Mundial eliminaron todas las variables intervinientes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-ED-023-opt-d', 'CL-ED-023', 'D', 'No, porque la conectividad no influye en absoluto en el rendimiento académico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-001', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cómo define el concepto de acceso dial up?', 'El artículo describe el acceso dial up como el sistema que utilizaba la línea telefónica convencional para conectar a Internet a velocidades de 56 kbps.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-001-opt-a', 'CL-INT-001', 'A', 'Conexión a Internet que utilizaba la línea telefónica convencional a velocidades de 56 kbps', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-001-opt-b', 'CL-INT-001', 'B', 'Enlace por microondas dedicado exclusivamente a entidades bancarias a 1 Mbps', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-001-opt-c', 'CL-INT-001', 'C', 'Transmisión satelital militar con anchos de banda simétricos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-001-opt-d', 'CL-INT-001', 'D', 'Red inalámbrica de banda ancha móvil desplegada sobre fibra monomodo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-002', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿cuáles son los sectores sociales y económicos que se indican como directamente beneficiados por la expansión del Internet en Bolivia?', 'El artículo detalla transformaciones tangibles en la educación (Moodle, Classroom), auge de tiendas locales y Billetera Móvil en comercio, y consultas médicas a distancia mediante ''Salud en Línea''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-002-opt-a', 'CL-INT-002', 'A', 'Educación (plataformas y aulas virtuales), comercio electrónico (tiendas virtuales y pagos digitales) y salud (telemedicina)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-002-opt-b', 'CL-INT-002', 'B', 'Industria armamentista pesada y minería submarina exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-002-opt-c', 'CL-INT-002', 'C', 'Transporte aéreo transcontinental y satélites meteorológicos privados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-002-opt-d', 'CL-INT-002', 'D', 'Sector bancario suizo y telecomunicaciones diplomáticas internacionales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-003', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuáles son las implicaciones económicas asociadas a la expansión de banda ancha y fibra óptica entre 2006 y 2015?', 'El proyecto Red de Información Boliviana (RIB), cofinanciado por el BID, invirtió 350 millones de USD, logrando que el 60% urbano tuviera cobertura y abaratando planes de 10 Mbps a 15 USD mensuales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-003-opt-a', 'CL-INT-003', 'A', 'Inversión de 350 millones USD en el proyecto RIB, reducción de tarifas de planes de 10 Mbps a unos 15 USD/mes e impulso del comercio digital', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-003-opt-b', 'CL-INT-003', 'B', 'Aumento del costo del servicio a más de 100 USD mensuales debido a impuestos de importación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-003-opt-c', 'CL-INT-003', 'C', 'Quiebra generalizada de las empresas de telecomunicaciones públicas y privadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-003-opt-d', 'CL-INT-003', 'D', 'Eliminación del comercio electrónico minorista en favor de tiendas tradicionales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-004', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿cuál es la tercera etapa descrita en la cronología de conectividad en Bolivia?', 'La periodización del texto establece: 2.1 Era dial up (1995-2005); 2.2 Expansión de banda ancha y fibra óptica (2006-2015); y 2.3 Convergencia móvil, 4G y 5G.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-004-opt-a', 'CL-INT-004', 'A', 'Convergencia móvil, 4G LTE y llegada de 5G (2016 al presente)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-004-opt-b', 'CL-INT-004', 'B', 'Instalación de cables submarinos en el Pacífico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-004-opt-c', 'CL-INT-004', 'C', 'Era del telégrafo inalámbrico de onda corta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-004-opt-d', 'CL-INT-004', 'D', 'Monopolio exclusivo de centrales analógicas de cobre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-005', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que el orden cronológico de los principales actores que lideraron cada fase de conectividad en Bolivia es:', 'La secuencia documentada es: UMSA con el primer enlace satelital académico de 64 kbps en 1995; el Estado con el despliegue RIB de fibra en 2006; Entel con la red 4G comercial en 2016; y Viva Bolivia con el piloto 5G en Puerto Suárez en 2022.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-005-opt-a', 'CL-INT-005', 'A', '1) UMSA (conexión satelital 1995), 2) Gobierno (Red de Información Boliviana 2006), 3) Entel (4G LTE 2016), 4) Viva Bolivia (prueba piloto 5G 2022)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-005-opt-b', 'CL-INT-005', 'B', '1) Entel (1995), 2) Viva Bolivia (2006), 3) UMSA (2016), 4) Gobierno (2022)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-005-opt-c', 'CL-INT-005', 'C', '1) Gobierno (1995), 2) UMSA (2006), 3) Viva Bolivia (2016), 4) Entel (2022)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-005-opt-d', 'CL-INT-005', 'D', '1) Viva Bolivia (1995), 2) Entel (2006), 3) UMSA (2016), 4) BID (2022)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-009', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿qué efecto se puede deducir de la implementación del proyecto Red de Información Boliviana sobre los hogares urbanos?', 'El tendido troncal de fibra óptica de la RIB democratizó el acceso domiciliario en las ciudades, elevando la tasa del 5% al 38% para el año 2015.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-009-opt-a', 'CL-INT-009', 'A', 'La penetración de Internet en hogares urbanos se multiplicó sustancialmente, pasando del 5% en 2003 al 38% en 2015', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-009-opt-b', 'CL-INT-009', 'B', 'Se redujo el número de usuarios debido al colapso de las centrales telefónicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-009-opt-c', 'CL-INT-009', 'C', 'Todos los hogares bolivianos alcanzaron velocidades simétricas de 1 Gbps', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-009-opt-d', 'CL-INT-009', 'D', 'El acceso a Internet quedó restringido exclusivamente a las oficinas del Estado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-012', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿cuál es la idea principal implícita que el autor desea transmitir sobre la evolución del Internet en Bolivia?', 'El balance crítico del autor contrapone los hitos tecnológicos urbanos frente a la realidad rural desatendida (INE 2023: 68% sin servicio fijo).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-012-opt-a', 'CL-INT-012', 'A', 'A pesar de avances tecnológicos notables hacia 5G, persiste una profunda brecha estructural donde el 68% de los hogares rurales aún carece de acceso fijo a Internet', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-012-opt-b', 'CL-INT-012', 'B', 'Bolivia ha superado en velocidad y cobertura a todos los países del cono sur', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-012-opt-c', 'CL-INT-012', 'C', 'La tecnología dial up de 56 kbps sigue siendo suficiente para las necesidades actuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-012-opt-d', 'CL-INT-012', 'D', 'El acceso a Internet ha dejado de ser necesario gracias a la televisión satelital', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-016', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, '¿Qué puede deducirse del texto respecto al despliegue de 4G LTE por la empresa estatal Entel en 2016?', 'La red 4G equiparó la conectividad celular a la banda ancha fija urbana y tendió el soporte operativo necesario para las pruebas de 5G licitadas en 2022.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-016-opt-a', 'CL-INT-016', 'A', 'Consolidó una red móvil robusta con velocidades sobre 30 Mbps que sirvió de base técnica e infraestructura previa para ensayar la posterior llegada de 5G', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-016-opt-b', 'CL-INT-016', 'B', 'Causó la desconexión total de las redes de fibra óptica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-016-opt-c', 'CL-INT-016', 'C', 'Fue un proyecto fallido sin cobertura en ciudades capitales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-016-opt-d', 'CL-INT-016', 'D', 'Provocó la desaparición de los teléfonos inteligentes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-020', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, '¿Qué puede deducirse de la expansión de la red 5G en zonas estratégicas como Puerto Suárez según el texto?', 'La prueba piloto conectó hospitales y universidades con latencias menores a 10 ms, abriendo el camino a telecirugías y realidad aumentada para ingeniería en áreas tradicionalmente aisladas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-020-opt-a', 'CL-INT-020', 'A', 'Favorecerá la adopción de servicios avanzados de telemedicina (cirugías a distancia) y formación técnica en regiones fronterizas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-020-opt-b', 'CL-INT-020', 'B', 'Provocará la eliminación de los hospitales locales en favor de la atención automatizada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-020-opt-c', 'CL-INT-020', 'C', 'Reemplazará por completo la necesidad de cableado de fibra óptica en toda la provincia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-020-opt-d', 'CL-INT-020', 'D', 'Incrementará las tarifas de salud pública para los pacientes de bajos recursos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-026', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'A partir del análisis presentado respecto a las diferencias de acceso a Internet, ¿qué aspecto importante ha obviado el autor en su estudio?', 'Aunque el artículo examina minuciosamente la geografía y la economía, no incorpora datos desagregados por sexo ni discute las barreras diferenciales que enfrentan mujeres y hombres.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-026-opt-a', 'CL-INT-026', 'A', 'La brecha o sesgo de género en el acceso, adopción y uso de tecnologías digitales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-026-opt-b', 'CL-INT-026', 'B', 'La diferencia de cobertura entre áreas urbanas y rurales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-026-opt-c', 'CL-INT-026', 'C', 'El impacto de la velocidad de descarga en el rendimiento de los cibercafés', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-026-opt-d', 'CL-INT-026', 'D', 'El costo de las tarifas mensuales en la era dial up', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-INT-028', 'leng', 'tema-esfm-leng-6', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿cuál de las siguientes perspectivas no es considerada por el autor al formular políticas para cerrar la brecha digital?', 'Las recomendaciones de política pública del autor se concentran exclusivamente en incentivos financieros, marcos regulatorios y capacitación técnica, omitiendo la dimensión intercultural indígena.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-028-opt-a', 'CL-INT-028', 'A', 'La cosmovisión, necesidades culturales y participación directa de los pueblos indígenas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-028-opt-b', 'CL-INT-028', 'B', 'El incentivo a la inversión privada mediante subsidios estatales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-028-opt-c', 'CL-INT-028', 'C', 'La creación de un fondo nacional para infraestructura rural', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-INT-028-opt-d', 'CL-INT-028', 'D', 'La capacitación digital en escuelas y centros comunitarios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-001', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿cuál es la consecuencia social inmediata que tuvo la campaña del hashtag #ReformaEducativa2022?', 'El texto señala en la sección de movilización digital que la campaña organizada por estudiantes universitarios superó el cuarto de millón de interacciones y se tradujo en una marcha con 5 000 asistentes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-001-opt-a', 'CL-RED-001', 'A', 'Alcanzó más de 250 000 interacciones digitales y convocó una marcha presencial en la Plaza Murillo con más de 5 000 participantes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-001-opt-b', 'CL-RED-001', 'B', 'Provocó la renuncia inmediata de todas las autoridades del Ministerio de Educación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-001-opt-c', 'CL-RED-001', 'C', 'Logró la gratuidad absoluta del servicio de telefonía celular para estudiantes secundarios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-001-opt-d', 'CL-RED-001', 'D', 'Fue censurada en redes sociales antes de generar cualquier tipo de impacto público', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-002', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuál es la diferencia porcentual entre los jóvenes que se sienten capaces de distinguir noticias reales en La Paz versus Potosí?', 'El 76% de los jóvenes encuestados en La Paz afirmó poder identificar noticias reales frente al 54% en Potosí. La resta directa 76% - 54% arroja exactamente 22 puntos porcentuales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-002-opt-a', 'CL-RED-002', 'A', '22 puntos porcentuales (76% en La Paz frente a 54% en Potosí)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-002-opt-b', 'CL-RED-002', 'B', '35 puntos porcentuales (89% frente a 54%)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-002-opt-c', 'CL-RED-002', 'C', '15 puntos porcentuales (70% frente a 55%)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-002-opt-d', 'CL-RED-002', 'D', '10 puntos porcentuales (80% frente a 70%)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-003', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'Según la teoría del Efecto de Red citada en el texto, ¿cuál es el segundo mecanismo que explica cómo las plataformas digitales favorecen las protestas?', 'El primer mecanismo es la reducción de costos de coordinación y el segundo es la validación/apoyo social inmediato otorgado por las interacciones en tiempo real.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-003-opt-a', 'CL-RED-003', 'A', 'La retroalimentación instantánea (likes, retweets y compartidos) que refuerza la percepción de apoyo social', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-003-opt-b', 'CL-RED-003', 'B', 'El financiamiento automático de pasajes de transporte urbano mediante billeteras cripto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-003-opt-c', 'CL-RED-003', 'C', 'El hackeo coordinado de los servidores gubernamentales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-003-opt-d', 'CL-RED-003', 'D', 'La asignación aleatoria de líderes estudiantiles mediante algoritmos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-004', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'El artículo señala que, comparando el porcentaje nacional de jóvenes con smartphone (89%) frente al porcentaje en Potosí que distingue noticias reales (54%), la diferencia es:', 'Cálculo aritmético explícito respaldado por la Encuesta Nacional de Jóvenes 2022: 89% - 54% = 35%.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-004-opt-a', 'CL-RED-004', 'A', '35%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-004-opt-b', 'CL-RED-004', 'B', '33%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-004-opt-c', 'CL-RED-004', 'C', '41%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-004-opt-d', 'CL-RED-004', 'D', '30%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-005', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'A consecuencia del análisis presentado, ¿cómo define el artículo el concepto de participación simbólica?', 'El artículo define textualmente la participación simbólica como manifestaciones discursivas, adhesión a causas y debates digitales que no necesariamente culminan en movilización física o institucional.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-005-opt-a', 'CL-RED-005', 'A', 'La expresión de opiniones y valores en espacios virtuales sin necesariamente traducirse en acción concreta sobre el terreno', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-005-opt-b', 'CL-RED-005', 'B', 'La afiliación formal y disciplinada a un partido político tradicional con pago de cuotas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-005-opt-c', 'CL-RED-005', 'C', 'El sufragio obligatorio ejercido en cabinas de votación biométricas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-005-opt-d', 'CL-RED-005', 'D', 'La postulación formal a cargos de elección popular municipal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-006', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que, según el artículo, ¿cómo se define el concepto de alfabetización digital?', 'La definición formal de alfabetización digital enfatiza el juicio crítico para filtrar desinformación y usar los medios con responsabilidad ciudadana.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-006-opt-a', 'CL-RED-006', 'A', 'La capacidad de buscar, evaluar y utilizar la información digital de forma responsable (UNESCO, 2022)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-006-opt-b', 'CL-RED-006', 'B', 'La velocidad para escribir mensajes de texto con el teclado del celular', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-006-opt-c', 'CL-RED-006', 'C', 'El número de seguidores que acumula una cuenta de TikTok', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-006-opt-d', 'CL-RED-006', 'D', 'El conocimiento exclusivo para programar software en código binario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-008', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'Al comparar el proyecto Voces del Chaco con la campaña #ReformaEducativa2022, ¿cuál es la diferencia principal en el uso de las redes sociales?', 'El texto contrasta un proyecto formativo y deliberativo en Instagram/podcasts frente a una campaña en Twitter/TikTok que catalizó una manifestación masiva callejera.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-008-opt-a', 'CL-RED-008', 'A', 'Voces del Chaco es una iniciativa de participación simbólica y concientización ambiental mediante podcasts, mientras #ReformaEducativa2022 fue una movilización digital orientada a la protesta presencial', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-008-opt-b', 'CL-RED-008', 'B', 'Voces del Chaco recaudó fondos partidarios y la #ReformaEducativa2022 censuró el debate estudiantil', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-008-opt-c', 'CL-RED-008', 'C', 'Ambos proyectos fueron organizados exclusivamente por ministerios del Estado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-008-opt-d', 'CL-RED-008', 'D', 'No existieron diferencias funcionales en sus estrategias comunicacionales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-013', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, '¿Cuál es la conclusión más probable sobre el efecto histórico de la expansión digital entre 2013 y 2022 en la participación política juvenil?', 'Los datos revelan que la penetración de hardware no erradica las asimetrías cívicas: la desinformación deprime el voto en 12% a menos que se acompañe de alfabetización digital.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-013-opt-a', 'CL-RED-013', 'A', 'El acceso a Internet creció del 34% al 71% y el 89% tiene smartphone, pero la participación política de calidad solo mejoró donde hubo formación crítica, pues la tecnología por sí sola no garantiza cultura democrática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-013-opt-b', 'CL-RED-013', 'B', 'La expansión digital redujo a cero la asistencia a mítines presenciales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-013-opt-c', 'CL-RED-013', 'C', 'Todos los jóvenes rurales votaron masivamente en elecciones gremiales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-013-opt-d', 'CL-RED-013', 'D', 'Las redes sociales provocaron la disolución de los partidos políticos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-018', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que, si se implementan programas de alfabetización digital escolar a nivel nacional, es muy probable que:', 'Los estudios citados (Rodríguez y Salazar, 2023) demuestran que las noticias falsas deprimen el voto en un 12%; por ende, desarrollar juicio crítico restituye la motivación cívica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-018-opt-a', 'CL-RED-018', 'A', 'Se mitigue la reducción del 12% en la probabilidad de votar asociada a la desinformación y las fake news', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-018-opt-b', 'CL-RED-018', 'B', 'Disminuya la tenencia de smartphones entre los jóvenes menores de 18 años', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-018-opt-c', 'CL-RED-018', 'C', 'Se clausuren de forma permanente las plataformas comerciales como TikTok', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-018-opt-d', 'CL-RED-018', 'D', 'Aumente el voto nulo y blanco en comicios departamentales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RED-027', 'leng', 'tema-esfm-leng-33', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿qué sesgo socioeconómico está presente en el enfoque del autor?', 'El autor asume que poseer smartphone equivale a tener conectividad continua y capacidad de participar, omitiendo las barreras económicas de recarga de megas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-027-opt-a', 'CL-RED-027', 'A', 'No analiza cómo el nivel de ingresos y el costo de paquetes de datos móviles restringen la participación digital de jóvenes de sectores vulnerables', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-027-opt-b', 'CL-RED-027', 'B', 'Se enfoca exclusivamente en la clase alta sin mencionar a las universidades públicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-027-opt-c', 'CL-RED-027', 'C', 'Considera que los dispositivos inteligentes son gratuitos para toda la población', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RED-027-opt-d', 'CL-RED-027', 'D', 'Afirma erróneamente que las zonas rurales tienen mayores ingresos que las ciudades', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-001', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿qué actor es mencionado primero como iniciador de la implementación de herramientas de IA en la educación boliviana?', 'El artículo inicia su reseña cronológica con el programa ''Bolivia Aprende Digital'' del Ministerio de Educación, que integró alianzas con Khan Academy y Microsoft.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-001-opt-a', 'CL-IA-001', 'A', 'El Ministerio de Educación con el programa ''Bolivia Aprende Digital'' (2022-2025)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-001-opt-b', 'CL-IA-001', 'B', 'La Universidad Mayor de San Andrés con cascos de realidad virtual', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-001-opt-c', 'CL-IA-001', 'C', 'La Universidad Católica Boliviana con tutores inteligentes en línea', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-001-opt-d', 'CL-IA-001', 'D', 'El Banco Interamericano de Desarrollo con donación de servidores', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-002', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿qué organismo proporciona la cifra del 38% de hogares rurales con conexión a Internet de banda ancha?', 'El dato de que solo el 38% de los hogares rurales cuenta con banda ancha proviene de los censos e informes técnicos del INE (2023).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-002-opt-a', 'CL-IA-002', 'A', 'Instituto Nacional de Estadística (INE, 2023)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-002-opt-b', 'CL-IA-002', 'B', 'Ministerio de Educación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-002-opt-c', 'CL-IA-002', 'C', 'UNESCO', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-002-opt-d', 'CL-IA-002', 'D', 'Autoridad de Regulación ATT', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-003', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿cuál es la segunda consecuencia social que se menciona respecto a la adopción de la IA en la educación?', 'La primera consecuencia identificada es la profundización de la desigualdad educativa y la segunda es la subordinación acrítica al algoritmo pedagógico ante la falta de alfabetización técnica docente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-003-opt-a', 'CL-IA-003', 'A', 'La dependencia excesiva del algoritmo por falta de competencias técnicas docentes para intervenir críticamente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-003-opt-b', 'CL-IA-003', 'B', 'El aumento de la matrícula en escuelas normales superiores', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-003-opt-c', 'CL-IA-003', 'C', 'La reducción inmediata del salario de los maestros de secundaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-003-opt-d', 'CL-IA-003', 'D', 'El cierre masivo de centros educativos rurales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-004', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'El artículo señala que los dos conceptos neurocientíficos clave para la personalización del aprendizaje mediante IA son:', 'El documento señala explícitamente que los algoritmos adaptativos modelan la curva de aprendizaje regulando la carga cognitiva y respetando la plasticidad sináptica individual.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-004-opt-a', 'CL-IA-004', 'A', 'Plasticidad sináptica y carga cognitiva', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-004-opt-b', 'CL-IA-004', 'B', 'Inteligencia emocional y reflejos condicionados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-004-opt-c', 'CL-IA-004', 'C', 'Memoria de trabajo y aprendizaje asociativo exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-004-opt-d', 'CL-IA-004', 'D', 'Dopamina prefrontal y sinapsis neuromuscular', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-005', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuáles son los tres desafíos fundamentales para integrar la IA en las aulas bolivianas?', 'La sección ''Desafíos éticos, técnicos y estructurales'' divide el problema en tres ejes exactos: conectividad de base, formación del profesorado y protección de datos estudiantiles contra sesgos urbanocéntricos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-005-opt-a', 'CL-IA-005', 'A', 'Infraestructura y conectividad, capacitación docente, y privacidad con sesgo algorítmico', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-005-opt-b', 'CL-IA-005', 'B', 'Costos de licencias de software, escasez de papel y falta de impresoras', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-005-opt-c', 'CL-IA-005', 'C', 'Resistencia sindical absoluta, idioma extranjero y obsolescencia del hardware', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-005-opt-d', 'CL-IA-005', 'D', 'Falta de electricidad en todas las capitales departamentales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-009', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, '¿Qué tan válido es el argumento de que la IA reducirá automáticamente las brechas sociales en la educación boliviana?', 'El autor demuestra que incorporar tecnología de punta en un contexto donde el 62% del campo no tiene banda ancha y solo el 22% de maestros tiene formación digital, tiende a ensanchar la brecha más que a cerrarla de forma automática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-009-opt-a', 'CL-IA-009', 'A', 'Parcialmente válido, porque si bien ofrece tutores adaptativos, su efectividad depende estrictamente de resolver la brecha de conectividad rural y la capacitación docente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-009-opt-b', 'CL-IA-009', 'B', 'Totalmente válido, porque la IA opera sin necesidad de electricidad ni internet', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-009-opt-c', 'CL-IA-009', 'C', 'Completamente falso, porque ningún estudiante aprende con tutores digitales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-009-opt-d', 'CL-IA-009', 'D', 'Incierto, ya que no existen algoritmos educativos en español', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-013', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿cuál de los siguientes sesgos potenciales no se discute explícitamente en el artículo?', 'El artículo analiza detalladamente el sesgo geográfico/urbano y las brechas de infraestructura, pero no menciona discriminación o sesgo de género en sus apartados éticos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-013-opt-a', 'CL-IA-013', 'A', 'Sesgo de género', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-013-opt-b', 'CL-IA-013', 'B', 'Sesgo derivado de datos predominantemente urbanos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-013-opt-c', 'CL-IA-013', 'C', 'Sesgo por exclusión de estudiantes sin conectividad rural', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-013-opt-d', 'CL-IA-013', 'D', 'Sesgo algorítmico de los modelos comerciales entrenados en el extranjero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IA-028', 'leng', 'tema-esfm-leng-34', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿qué es probable que ocurra si el Estado boliviano implementa formación docente avanzada y simultáneamente expande la banda ancha rural?', 'El documento concluye que resolver la dualidad (conectividad precaria + solo 22% de docentes capacitados) es el único camino viable para que la IA democratice la calidad educativa en vez de polarizarla.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-028-opt-a', 'CL-IA-028', 'A', 'Se logrará reducir la brecha de acceso y se potenciará una integración equitativa y responsable de las plataformas de IA en la educación rural', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-028-opt-b', 'CL-IA-028', 'B', 'Se incrementará la deserción escolar en el nivel secundario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-028-opt-c', 'CL-IA-028', 'C', 'Se reemplazará a los docentes por asistentes robóticos autónomos en 2 años', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IA-028-opt-d', 'CL-IA-028', 'D', 'Aumentará el costo operativo escolar sin beneficio académico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-001', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que el artículo define el concepto de vector como:', 'En la introducción se define literalmente: ''vectores —organismos que transmiten patógenos a los humanos—''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-001-opt-a', 'CL-SAL-001', 'A', 'Organismos vivos que transmiten patógenos infecciosos a los seres humanos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-001-opt-b', 'CL-SAL-001', 'B', 'Medicamentos genéricos destinados al tratamiento de fiebres tropicales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-001-opt-c', 'CL-SAL-001', 'C', 'Microscopios de alta resolución utilizados en hospitales de tercer nivel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-001-opt-d', 'CL-SAL-001', 'D', 'Parámetros estadísticos que miden la radiación solar neta en humedales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-002', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿cuáles son los problemas climáticos que favorecen la proliferación de vectores en Bolivia?', 'El texto enumera el alza térmica, las lluvias concentradas que dejan charcos y la modificación costera en lagos de montaña como generadores de criaderos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-002-opt-a', 'CL-SAL-002', 'A', 'Aumento de temperatura media anual (0,6 °C), variabilidad con lluvias torrenciales e inundaciones, y variación de nivel en lagos andinos como el Titicaca', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-002-opt-b', 'CL-SAL-002', 'B', 'Descenso generalizado de las temperaturas en el oriente boliviano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-002-opt-c', 'CL-SAL-002', 'C', 'Ausencia de vientos en la región amazónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-002-opt-d', 'CL-SAL-002', 'D', 'Nevadas continuas en los valles interandinos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-003', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, 'En la ciudad de Santa Cruz, ¿qué medida de la iniciativa ''Ciudades Verdes'' logró reducir en un 30% la densidad de larvas de Aedes?', 'La iniciativa urbanística sostenible en barrios piloto utilizó cubiertas vegetales y pavimentos drenantes que impiden la formación de charcos donde se cría el mosquito.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-003-opt-a', 'CL-SAL-003', 'A', 'La incorporación de techos verdes y superficies permeables que eliminan la acumulación de agua estancada', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-003-opt-b', 'CL-SAL-003', 'B', 'La fumigación aérea química diaria con avionetas comerciales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-003-opt-c', 'CL-SAL-003', 'C', 'La tala de árboles en plazas públicas para eliminar sombras', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-003-opt-d', 'CL-SAL-003', 'D', 'El corte del suministro de agua potable durante la noche', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-004', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, 'De acuerdo con el artículo, ¿qué tres enfermedades transmitidas por vectores han mostrado incrementos preocupantes en Bolivia?', 'El texto desarrolla las estadísticas epidemiológicas específicas para dengue (Aedes), malaria (Anopheles) y Chagas (Triatoma infestans).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-004-opt-a', 'CL-SAL-004', 'A', 'Dengue (62 000 casos en 2023), malaria (+28% casos autóctonos 2015-2022) y enfermedad de Chagas por triatominos desplazados', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-004-opt-b', 'CL-SAL-004', 'B', 'Tuberculosis, gripe aviar y sarampión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-004-opt-c', 'CL-SAL-004', 'C', 'Cólera, hepatitis B y fiebre tifoidea', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-004-opt-d', 'CL-SAL-004', 'D', 'Lepra, poliomielitis y tétanos neonatal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-005', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, '¿Qué implicaciones económicas se asocian a las estrategias sostenibles de mitigación y adaptación en salud?', 'Las intervenciones preventivas reducen la carga hospitalaria por brotes epidémicos y aseguran la cadena de frío sanitaria mediante paneles fotovoltaicos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-005-opt-a', 'CL-SAL-005', 'A', 'Ahorro en gasto sanitario, seguridad energética mediante energía solar para conservar vacunas y captura de carbono en humedales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-005-opt-b', 'CL-SAL-005', 'B', 'Aumento del costo del pasaje en transporte urbano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-005-opt-c', 'CL-SAL-005', 'C', 'Pérdida de divisas por cese de importación de insecticidas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-005-opt-d', 'CL-SAL-005', 'D', 'Pago de multas internacionales por contaminación de acuíferos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-017', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, '¿Cuál de las siguientes afirmaciones describe mejor cómo el calentamiento afecta los ciclos biológicos de los vectores del dengue y la malaria?', 'El calor acorta drásticamente el periodo de desarrollo larvario del mosquito del dengue y amplía la ventana estacional de supervivencia del mosquito de la malaria.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-017-opt-a', 'CL-SAL-017', 'A', 'El desarrollo de Aedes aegypti se duplica al pasar de 20 °C a 28 °C acelerando el dengue, mientras en Anopheles se extiende la temporada de transmisión de malaria', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-017-opt-b', 'CL-SAL-017', 'B', 'El mosquito de la malaria muere por encima de 22 °C', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-017-opt-c', 'CL-SAL-017', 'C', 'El vector del dengue hiberna indefinidamente a 25 °C', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-017-opt-d', 'CL-SAL-017', 'D', 'Ambos mosquitos detienen su reproducción biológica con temperaturas elevadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-020', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, '¿Qué efecto se espera de la instalación de sistemas de captación de agua pluvial con cubiertas selladas en zonas urbanas de la Amazonía?', 'En áreas sin red continua de acueducto, almacenar agua en tanques herméticos suprime el principal reservorio reproductivo de Aedes aegypti.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-020-opt-a', 'CL-SAL-020', 'A', 'Eliminación de recipientes abiertos improvisados, reduciendo significativamente los criaderos artificiales del mosquito del dengue', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-020-opt-b', 'CL-SAL-020', 'B', 'Aumento del moho en los techos de las viviendas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-020-opt-c', 'CL-SAL-020', 'C', 'Contaminación masiva de los pozos profundos de agua potable', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-020-opt-d', 'CL-SAL-020', 'D', 'Aceleración de la erosión en los cimientos domiciliarios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-SAL-025', 'leng', 'tema-esfm-leng-32', 'esfm-bolivia', 3, 90, '¿Es válida la afirmación de que la gestión integral del agua es más efectiva que la planificación urbana para reducir la incidencia del dengue?', 'El texto carece de evidencia empírica comparativa directa entre ambas intervenciones; afirmar la superioridad unívoca de una sobre la otra constituye una extrapolación injustificada.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-025-opt-a', 'CL-SAL-025', 'A', 'No es válida, porque el artículo solo aporta datos cuantitativos de la planificación urbana (-30% de larvas) y carece de cifras comparativas directas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-025-opt-b', 'CL-SAL-025', 'B', 'Sí es válida, porque el agua potable erradica el 100% de los mosquitos adultos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-025-opt-c', 'CL-SAL-025', 'C', 'Sí es válida, porque la Organización Mundial de la Salud prohíbe los techos verdes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-SAL-025-opt-d', 'CL-SAL-025', 'D', 'No es válida, porque ninguna de las dos estrategias tiene impacto demostrado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-001', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cómo define el texto a los instrumentos financieros recomendados para estimular la economía circular en Bolivia?', 'El texto prescribe textualmente diseñar ''instrumentos financieros como fondos de garantía, líneas de crédito verde y esquemas de pago por servicios ambientales'' para reducir el riesgo de inversión.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-001-opt-a', 'CL-EC-001', 'A', 'Fondos de garantía, líneas de crédito verde y esquemas de pago por servicios ambientales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-001-opt-b', 'CL-EC-001', 'B', 'Subsidios directos a la importación de plástico virgen y exenciones tributarias plenas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-001-opt-c', 'CL-EC-001', 'C', 'Micro bonos especulativos e impuestos punitivos a los recolectores de base', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-001-opt-d', 'CL-EC-001', 'D', 'Créditos bancarios ordinarios de consumo sin criterios ambientales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-002', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿cómo define la economía circular y qué consecuencias sociales se asocian a su adopción?', 'Se define como un modelo regenerativo de ciclo cerrado que aporta beneficios socioeconómicos tangibles a emprendedores y recolectores de base.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-002-opt-a', 'CL-EC-002', 'A', 'Paradigma que cierra los ciclos de materiales minimizando desechos, y transforma los residuos en oportunidades de empleo para microempresas y jóvenes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-002-opt-b', 'CL-EC-002', 'B', 'Sistema de exportación de chatarra a países de ultramar sin valor agregado local', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-002-opt-c', 'CL-EC-002', 'C', 'Estrategia para privatizar los vertederos municipales de todo el país', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-002-opt-d', 'CL-EC-002', 'D', 'Mecanismo para prohibir el consumo de cualquier derivado plástico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-003', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'Del análisis presentado se desprende que, ¿qué metodología de reciclaje de plásticos se describe como la alternativa más viable a nivel local en Bolivia?', 'El artículo sostiene que la reciclación mecánica de plásticos es la alternativa más viable localmente porque requiere inversiones moderadas y se adapta con facilidad a pequeñas empresas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-003-opt-a', 'CL-EC-003', 'A', 'La reciclación mecánica (trituración, lavado y extrusión)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-003-opt-b', 'CL-EC-003', 'B', 'La reciclación química por pirólisis avanzada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-003-opt-c', 'CL-EC-003', 'C', 'La incineración controlada con captura de gases', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-003-opt-d', 'CL-EC-003', 'D', 'El soterramiento biológico en vertederos anaeróbicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-004', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuál es la implicación económica directa de la empresa ReciclArte en La Paz?', 'El caso documentado en el apartado 3.4 señala que la microempresa pagó 0,12 USD/kg a familias acopiadoras, facturó 22 000 USD y mitigó 15 toneladas de CO2eq.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-004-opt-a', 'CL-EC-004', 'A', 'Generó ingresos de 22 000 USD en 2022 y evitó la emisión de 15 toneladas de CO2 comprando PET a 0,12 USD/kg', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-004-opt-b', 'CL-EC-004', 'B', 'Obtuvo una ganancia neta de 150 000 USD exportando hojuelas de aluminio a Brasil', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-004-opt-c', 'CL-EC-004', 'C', 'Recibió un préstamo a fondo perdido de 50 000 USD del Banco Central', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-004-opt-d', 'CL-EC-004', 'D', 'Quebró en su primer semestre por falta de demanda de plástico procesado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-005', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'El proyecto piloto de digestores anaeróbicos en Cochabamba generó, por cada kilogramo de residuos orgánicos:', 'El apartado 3.2 especifica exactamente una tasa de generación de 0,45 m³ de biogás metano por kg de residuos fermentados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-005-opt-a', 'CL-EC-005', 'A', '0,45 m³ de metano, suficiente para cubrir el consumo de una familia durante un mes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-005-opt-b', 'CL-EC-005', 'B', '0,20 m³ de metano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-005-opt-c', 'CL-EC-005', 'C', '1,50 m³ de metano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-005-opt-d', 'CL-EC-005', 'D', '0,05 m³ de metano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-006', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'Al comparar la tasa de reciclaje de PET en Santa Cruz frente a la tasa nacional de recolección formal de residuos, se observa que:', 'En Santa Cruz solo se recicla el 8% del PET (el 70% va a botaderos o al río Mamoré), mientras que la recolección municipal formal en el país promedia apenas el 12% del total generado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-006-opt-a', 'CL-EC-006', 'A', 'La tasa de reciclaje de PET en Santa Cruz (8%) es inferior a la tasa de recolección formal nacional (12%)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-006-opt-b', 'CL-EC-006', 'B', 'Ambas tasas alcanzan exactamente el 25%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-006-opt-c', 'CL-EC-006', 'C', 'El reciclaje de PET en Santa Cruz supera el 50%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-006-opt-d', 'CL-EC-006', 'D', 'La recolección formal en Bolivia supera el 80%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-007', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, '¿Qué objetivo lograron los micro bonos ofrecidos por la ONG EcoBol al incentivar la separación de residuos en los Yungas?', 'El estímulo económico directo motivó la segregación en origen de residuos celulósicos en hogares comunitarios.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-007-opt-a', 'CL-EC-007', 'A', 'Aumentar la tasa de separación de papel y cartón del 3% al 18% en solo dos años', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-007-opt-b', 'CL-EC-007', 'B', 'Comprar camiones recolectores eléctricos para el municipio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-007-opt-c', 'CL-EC-007', 'C', 'Clausurar de inmediato el vertedero a cielo abierto de Caranavi', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-007-opt-d', 'CL-EC-007', 'D', 'Pagar sueldos a funcionarios gubernamentales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-015', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'Al comparar la reciclación mecánica de PET con los digestores anaeróbicos, ¿qué afirmación refleja mejor la relación entre inversión y contexto de aplicación?', 'El texto resalta que la trituración/extrusión mecánica calza con pequeños talleres citadinos, mientras la biodigestión resuelve el saneamiento y la energía doméstica en el campo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-015-opt-a', 'CL-EC-015', 'A', 'La reciclación mecánica requiere inversiones moderadas ideales para pymes urbanas, mientras que los digestores son idóneos para comunidades rurales con alta fracción orgánica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-015-opt-b', 'CL-EC-015', 'B', 'Los digestores anaeróbicos son exclusivamente aplicables en rascacielos comerciales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-015-opt-c', 'CL-EC-015', 'C', 'La extrusión mecánica de plástico no requiere maquinaria ni consumo eléctrico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-015-opt-d', 'CL-EC-015', 'D', 'Ambos procesos demandan plantas industriales multinacionales de alta inversión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-EC-024', 'leng', 'tema-esfm-leng-4', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuál de los siguientes posibles sesgos ambientales no está suficientemente abordado por el autor en su análisis?', 'El autor enfatiza el ahorro de CO2 en el reciclaje final, pero omite la huella de carbono asociada a la logística pesada y transporte automotor de recolección.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-024-opt-a', 'CL-EC-024', 'A', 'Las emisiones de gases de efecto invernadero derivadas del transporte y recolección de los residuos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-024-opt-b', 'CL-EC-024', 'B', 'La degradación del suelo por lixiviados en vertederos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-024-opt-c', 'CL-EC-024', 'C', 'La contaminación por plásticos arrojados al río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-EC-024-opt-d', 'CL-EC-024', 'D', 'El porcentaje de materia orgánica generado por las actividades agrícolas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-001', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'Considerando lo mencionado en el texto, ¿cuáles son las cuatro áreas de acción emergentes para enfrentar la resistencia bacteriana en Bolivia?', 'La sección de soluciones emergentes estructura su propuesta en estas cuatro ramas interdisciplinarias exactas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-001-opt-a', 'CL-RA-001', 'A', 'Fortalecimiento de la política sanitaria, programas de educación comunitaria, innovación biotecnológica y enfoque One Health (Una Salud)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-001-opt-b', 'CL-RA-001', 'B', 'Construcción de hospitales militares, importación de penicilina, vacunación obligatoria y aislamiento de pacientes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-001-opt-c', 'CL-RA-001', 'C', 'Cierre de farmacias privadas, subsidio a remedios caseros, control de precios y censura de internet', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-001-opt-d', 'CL-RA-001', 'D', 'Fumigación de establos, eliminación de la ganadería, prohibición de ventas y medicina tradicional exclusiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-002', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'Basándose en el texto, ¿cuál es el primer paso descrito en la iniciativa ambiental de One Health?', 'El monitoreo de antibióticos residuales y genes de resistencia en cursos de agua y avicultura constituye la línea de partida del plan conjunto MMAyA-Salud.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-002-opt-a', 'CL-RA-002', 'A', 'Lanzar proyectos de vigilancia de resistencia en fuentes de agua (ríos como el Pilcomayo) y en granjas avícolas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-002-opt-b', 'CL-RA-002', 'B', 'Eliminar todos los antibióticos de uso veterinario de inmediato', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-002-opt-c', 'CL-RA-002', 'C', 'Declarar reserva natural protegida a toda la cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-002-opt-d', 'CL-RA-002', 'D', 'Construir plantas de tratamiento de agua residual en cada granja avícola', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-003', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'Basándose en el texto, ¿cuál es el orden cronológico de las acciones contra la resistencia a los antibióticos en Bolivia?', 'El orden cronológico parte de la promulgación legislativa en 2022, seguida de las intervenciones educativas piloto, la adopción diagnóstica hospitalaria y los ensayos avanzados de fagoterapia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-003-opt-a', 'CL-RA-003', 'A', '1) Ley de Uso Responsable de Antibióticos (2022), 2) Campañas de concientización comunitaria de MSF, 3) Diagnósticos rápidos PCR en Hospital La Paz, 4) Ensayos clínicos con fagos del INS', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-003-opt-b', 'CL-RA-003', 'B', '1) Ensayos con fagos, 2) Ley de 2022, 3) Campañas de MSF, 4) PCR rápida', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-003-opt-c', 'CL-RA-003', 'C', '1) PCR rápida, 2) Ley de 2022, 3) Ensayos con fagos, 4) Campañas de MSF', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-003-opt-d', 'CL-RA-003', 'D', '1) Campañas de MSF, 2) PCR rápida, 3) Ley de 2022, 4) Ensayos con fagos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-004', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, '¿Cuál fue el impacto histórico fundamental de los antibióticos desde su descubrimiento en la década de 1940?', 'El texto rescata que los antimicrobianos revolucionaron la medicina del siglo XX curando infecciones letales antes de desencadenar la presión selectiva moderna.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-004-opt-a', 'CL-RA-004', 'A', 'Reducción drástica de la mortalidad infantil y aumento sostenido de la esperanza de vida mundial', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-004-opt-b', 'CL-RA-004', 'B', 'Erradicación total y permanente de todas las bacterias del planeta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-004-opt-c', 'CL-RA-004', 'C', 'Aparición inmediata de virus respiratorios incurables', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-004-opt-d', 'CL-RA-004', 'D', 'Sustitución de todas las medidas de higiene hospitalaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-005', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuáles son las medidas centrales de la Ley de Uso Responsable de Antibióticos aprobada en 2022 en Bolivia?', 'La ley prohíbe el uso preventivo o como promotor de crecimiento en animales y frena la venta libre en mostradores de farmacias.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-005-opt-a', 'CL-RA-005', 'A', 'Exigir receta médica obligatoria para dispensación en farmacias, limitar su uso pecuario solo a casos de enfermedad diagnosticada y crear un registro nacional de resistencia', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-005-opt-b', 'CL-RA-005', 'B', 'Prohibir la venta de penicilina y sancionar con cárcel a los pacientes con infecciones respiratorias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-005-opt-c', 'CL-RA-005', 'C', 'Obligar a las farmacias a regalar antibióticos genéricos a menores de edad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-005-opt-d', 'CL-RA-005', 'D', 'Eliminar la necesidad de diagnóstico médico previo para compras de emergencia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-006', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'El artículo señala que el 28% de los ingresos hospitalarios por infecciones respiratorias agudas en Bolivia están asociados a:', 'El informe epidemiológico ministerial reporta que casi 3 de cada 10 internaciones respiratorias enfrentan cepas bacterianas insensibles a tratamientos habituales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-006-opt-a', 'CL-RA-006', 'A', 'Bacterias resistentes a al menos un antibiótico de primera línea (Ministerio de Salud, 2023)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-006-opt-b', 'CL-RA-006', 'B', 'Complicaciones por automedicación con jarabes para la tos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-006-opt-c', 'CL-RA-006', 'C', 'Falta de ventiladores mecánicos en unidades de terapia intensiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-006-opt-d', 'CL-RA-006', 'D', 'Infecciones víricas no tratadas con antipiréticos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-007', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que, según el artículo, la resistencia a los antibióticos se define como:', 'El artículo define con precisión biológica que la resistencia radica en la bacteria que adquiere mecanismos defensivos, no en una intolerancia del paciente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-007-opt-a', 'CL-RA-007', 'A', 'La habilidad que adquiere una bacteria de sobrevivir a concentraciones de antibiótico que antes la mataban', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-007-opt-b', 'CL-RA-007', 'B', 'El rechazo inmunológico del cuerpo humano frente a la penicilina', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-007-opt-c', 'CL-RA-007', 'C', 'La pérdida de potencia de un fármaco cuando caduca su fecha de vencimiento', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-007-opt-d', 'CL-RA-007', 'D', 'La destrucción del sistema inmunológico por consumo excesivo de vitaminas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-009', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, '¿Qué característica comparten los diagnósticos rápidos por PCR y la fagoterapia en la lucha contra la resistencia en Bolivia?', 'La PCR detecta el gen exacto en una hora evitando fármacos innecesarios (-40% prescripción empírica), y los bacteriófagos atacan solo la bacteria diana sin barrer la flora benéfica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-009-opt-a', 'CL-RA-009', 'A', 'Ambas reducen el uso empírico e indiscriminado de antibióticos de amplio espectro permitiendo tratamientos altamente dirigidos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-009-opt-b', 'CL-RA-009', 'B', 'Ambas son vacunas preventivas que se aplican al nacer', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-009-opt-c', 'CL-RA-009', 'C', 'Ambas fueron introducidas en Bolivia en la década de 1940', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-009-opt-d', 'CL-RA-009', 'D', 'Ambas modifican genéticamente a las células humanas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-018', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿a cuánto asciende el costo económico hospitalario estimado de tratar infecciones resistentes en Bolivia?', 'El BID cuantificó en 55 millones de USD el sobrecosto asistencial por estancias prolongadas y medicamentos de reserva.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-018-opt-a', 'CL-RA-018', 'A', 'Aproximadamente 55 millones de dólares anuales según el BID (2022)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-018-opt-b', 'CL-RA-018', 'B', 'Aproximadamente 10 millones de dólares anuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-018-opt-c', 'CL-RA-018', 'C', 'Aproximadamente 100 millones de dólares anuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-018-opt-d', 'CL-RA-018', 'D', 'Aproximadamente 5 millones de dólares anuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-RA-027', 'leng', 'tema-esfm-leng-31', 'esfm-bolivia', 3, 90, 'Respecto a la terapia basada en bacteriófagos, ¿cuál es la principal limitación para su adopción inmediata a nivel nacional en Bolivia?', 'Aunque el ensayo preliminar contra E. coli reporta 85% de curación, la técnica está en fase de prueba en laboratorio y no está homologada para distribución en el sistema de salud.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-027-opt-a', 'CL-RA-027', 'A', 'Que se encuentra aún en fase de ensayos clínicos experimentales preliminares en el INS y carece de aprobación y disponibilidad comercial masiva', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-027-opt-b', 'CL-RA-027', 'B', 'Que los virus bacteriófagos son altamente letales para las células del cuerpo humano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-027-opt-c', 'CL-RA-027', 'C', 'Que el tratamiento tiene un costo de más de un millón de dólares por ampolla', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-RA-027-opt-d', 'CL-RA-027', 'D', 'Que fue rechazada de manera unánime por la comunidad médica boliviana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-001', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'Para enfrentar la escasez hídrica en la cuenca del Río Desaguadero se llevaron a cabo acciones encadenadas. ¿Cuál es el orden correcto de los actores involucrados?', 'El texto describe primero el monitoreo con imágenes satelitales USGS/NASA, luego el Programa de Gestión de Cuencas MMAyA/UMSA, y finalmente la reforestación ejecutada por el Servicio Solar Boliviano.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-001-opt-a', 'CL-HID-001', 'A', '1) Monitoreo satelital (USGS y NASA), 2) Programa de Gestión de Cuencas (MMAyA y UMSA), 3) Reforestación altoandina (Servicio Solar Boliviano mediante Bosques Andinos para el Agua)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-001-opt-b', 'CL-HID-001', 'B', '1) Servicio Solar Boliviano, 2) USGS y NASA, 3) MMAyA y UMSA', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-001-opt-c', 'CL-HID-001', 'C', '1) MMAyA y UMSA, 2) Servicio Solar Boliviano, 3) USGS y NASA', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-001-opt-d', 'CL-HID-001', 'D', '1) Comunidades campesinas, 2) Cooperación alemana GIZ, 3) Gobernación de Oruro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-002', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, '¿En qué orden describe el artículo las acciones para mitigar el impacto socioeconómico del retroceso glaciar?', 'La sección 3 ordena la estrategia desde el marco de gobernanza concertada (PIC), pasando por la restauración ecosistémica, hasta la matriz limpia hidroeléctrica/renovable.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-002-opt-a', 'CL-HID-002', 'A', '1) Planificación integrada de cuencas (PIC), 2) Reforestación altoandina para recarga de acuíferos, 3) Mitigación nacional con diversificación energética', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-002-opt-b', 'CL-HID-002', 'B', '1) Reforestación, 2) PIC, 3) Cierre de minas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-002-opt-c', 'CL-HID-002', 'C', '1) Bombeo subterráneo, 2) Desalinización, 3) Riego tecnificado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-002-opt-d', 'CL-HID-002', 'D', '1) Migración campesina, 2) Presas de concreto, 3) Subsidios a la quinua', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-003', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuáles son los dos factores principales que han intensificado la fusión glaciar (M) en el Altiplano boliviano?', 'En el modelo B = C - M, la fusión M se dispara por el alza térmica y el déficit de precipitación sólida invernal comprobados por el INLDE.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-003-opt-a', 'CL-HID-003', 'A', 'El aumento de la temperatura del aire (+1,2 °C en La Paz entre 1970 y 2020) y la disminución de la nevada invernal (-15%)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-003-opt-b', 'CL-HID-003', 'B', 'El aumento de la presión atmosférica y los vientos alisios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-003-opt-c', 'CL-HID-003', 'C', 'La radiación ultravioleta y el polvo de las carreteras de ripio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-003-opt-d', 'CL-HID-003', 'D', 'El sobrepastoreo de llamas y la quema de pastizales en bofedales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-004', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'El artículo señala que la Planificación Integrada de Cuencas (PIC) busca coordinar a los siguientes usuarios del agua:', 'La PIC se fundamenta en sentar a la mesa de concertación a todos los actores productivos, institucionales y comunitarios en conflicto.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-004-opt-a', 'CL-HID-004', 'A', 'Agricultores, gobiernos locales, compañías mineras y la sociedad civil', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-004-opt-b', 'CL-HID-004', 'B', 'Empresas embotelladoras transnacionales y el ejército exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-004-opt-c', 'CL-HID-004', 'C', 'Poblaciones turísticas y agencias de viaje de montaña', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-004-opt-d', 'CL-HID-004', 'D', 'Organizaciones internacionales de montañismo y deportistas de invierno', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-005', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿qué sectores económicos sufren el impacto directo de la merma de aportes glaciares al Río Desaguadero?', 'Los glaciares aportan entre 20% y 30% del caudal secoestacional de la cuenca; su reducción afecta campos agrícolas (-25% área cultivada), salares y fuentes de represas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-005-opt-a', 'CL-HID-005', 'A', 'Agricultura de riego (quinua), extracción de sal en Uyuni, consumo urbano (Oruro y La Paz), generación hidroeléctrica y minería', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-005-opt-b', 'CL-HID-005', 'B', 'Pesca marina de altura y transporte marítimo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-005-opt-c', 'CL-HID-005', 'C', 'Industria maderera de los llanos de Pando', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-005-opt-d', 'CL-HID-005', 'D', 'Producción de castaña amazónica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-009', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'Comparando los datos estadísticos del texto, la reducción de superficie glaciar entre 1970 y 2020 frente a la pérdida de superficie cultivable de quinua en la última década fue de:', 'La superficie de hielo retrocedió 40% en medio siglo (USGS/NASA), mientras los productores de quinua reportaron una caída del 25% en terrenos regados (CONZV).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-009-opt-a', 'CL-HID-009', 'A', '40% de pérdida glaciar (de 1 250 km² a 730 km²) frente a 25% de reducción en superficie cultivable', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-009-opt-b', 'CL-HID-009', 'B', '25% de pérdida glaciar frente a 40% de superficie cultivable', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-009-opt-c', 'CL-HID-009', 'C', '50% de pérdida glaciar frente a 50% de superficie cultivable', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-009-opt-d', 'CL-HID-009', 'D', '17% de pérdida glaciar frente a 10% de superficie cultivable', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-012', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'Al comparar el impacto del riego tecnificado frente a la reforestación altoandina en la mitigación de la escasez hídrica, es correcto afirmar que:', 'El riego tecnificado actúa sobre la demanda reduciendo pérdidas en 30%, y la siembra de 1,5 millones de árboles nativos actúa en la recarga subterránea aumentándola en 12%.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-012-opt-a', 'CL-HID-012', 'A', 'El riego por goteo reduce el consumo de agua en un 30% (gestión de la demanda), mientras que la reforestación incrementa la recarga de acuíferos en un 12% (gestión de la oferta)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-012-opt-b', 'CL-HID-012', 'B', 'La reforestación ahorra 30% de agua en los canales agrícolas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-012-opt-c', 'CL-HID-012', 'C', 'El riego por goteo incrementa la infiltración freática en 50%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-012-opt-d', 'CL-HID-012', 'D', 'Ambas medidas son idénticas en costo y porcentaje de recarga', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-016', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'Considerando la caída del caudal secoestacional y el ahorro del 30% por riego por goteo, ¿cuál es el resultado esperado en la agricultura andina?', 'La tecnificación de la demanda frena el desperdicio tradicional por inundación, contrarrestando la disminución física de aporte de deshielo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-016-opt-a', 'CL-HID-016', 'A', 'El ahorro generado por el riego por goteo compensa de forma parcial el déficit de caudal glaciar, mejorando la disponibilidad hídrica en parcelas agrícolas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-016-opt-b', 'CL-HID-016', 'B', 'Se produce una inundación permanente de los campos de cultivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-016-opt-c', 'CL-HID-016', 'C', 'Los agricultores abandonan por completo el cultivo de quinua', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-016-opt-d', 'CL-HID-016', 'D', 'Se destruyen los acuíferos subterráneos por exceso de presión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-HID-026', 'leng', 'tema-esfm-leng-30', 'esfm-bolivia', 3, 90, 'Basándose en la información proporcionada, ¿qué perspectiva ambiental importante no es considerada en el análisis del autor sobre la gestión hídrica?', 'El autor celebra el crecimiento del 45% de la hidroelectricidad como energía limpia, pero no analiza la fragmentación ecológica ni la alteración de cuencas provocada por las presas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-026-opt-a', 'CL-HID-026', 'A', 'Los posibles efectos adversos de las represas hidroeléctricas sobre los caudales ecológicos y los ecosistemas acuáticos fluviales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-026-opt-b', 'CL-HID-026', 'B', 'La reducción de la masa glaciar por balance negativo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-026-opt-c', 'CL-HID-026', 'C', 'La recarga de acuíferos mediante reforestación de especies nativas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-HID-026-opt-d', 'CL-HID-026', 'D', 'La huella hídrica en el cultivo de quinua', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-001', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'El artículo señala que, dado que el poder de cómputo local es limitado en Bolivia, ¿qué ventaja clave ofrecen los servicios en la nube para estudiantes y emprendedores?', 'La nube democratiza el uso de modelos transformer complejos al ejecutar el procesamiento en centros de datos remotos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-001-opt-a', 'CL-IAG-001', 'A', 'Permiten acceder a la potencia de modelos de IAG de gran escala sin necesidad de contar con hardware especializado ni servidores locales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-001-opt-b', 'CL-IAG-001', 'B', 'Eliminan por completo el costo de conexión a Internet', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-001-opt-c', 'CL-IAG-001', 'C', 'Garantizan que no existan sesgos en las respuestas generadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-001-opt-d', 'CL-IAG-001', 'D', 'Permiten operar sin conexión de red en teléfonos inteligentes básicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-002', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'En el contexto de la educación secundaria, ¿cuál es el tercer paso del proceso descrito para la retroalimentación de ejercicios de química mediante IAG?', 'El flujo pedagógico automatizado incluye: 1) generación del problema, 2) resolución del alumno, 3) diagnóstico adaptativo de fallas conceptuales por el modelo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-002-opt-a', 'CL-IAG-002', 'A', 'El algoritmo evalúa la respuesta del alumno, señala inconsistencias y sugiere conceptos teóricos a reforzar', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-002-opt-b', 'CL-IAG-002', 'B', 'El estudiante ingresa su número de cédula de identidad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-002-opt-c', 'CL-IAG-002', 'C', 'El docente califica manualmente el examen con bolígrafo rojo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-002-opt-d', 'CL-IAG-002', 'D', 'El sistema imprime un certificado de aprobación en papel oficial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-003', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuál es la formulación matemática exacta del mecanismo de atención escalado en los transformadores?', 'El artículo cita formalmente la ecuación del mecanismo de atención de Vaswani et al. utilizada en modelos de lenguaje generativos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-003-opt-a', 'CL-IAG-003', 'A', 'Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-003-opt-b', 'CL-IAG-003', 'B', 'Attention(Q, K, V) = sigmoid(Q * K + V)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-003-opt-c', 'CL-IAG-003', 'C', 'Attention(Q, K, V) = tanh((Q + K) / V)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-003-opt-d', 'CL-IAG-003', 'D', 'Attention(Q, K, V) = ReLU(Q * K) * V', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-004', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'De acuerdo con el texto, ¿cuál es la característica principal de los retos éticos y regulatorios que plantea la IAG en Bolivia?', 'La falta de marcos normativos locales agrava el riesgo de fraudes, suplantaciones de identidad y discriminación algorítmica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-004-opt-a', 'CL-IAG-004', 'A', 'La proliferación de desinformación (deepfakes), sesgos de datos y un vacío legal por falta de legislación específica sobre contenido sintetizado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-004-opt-b', 'CL-IAG-004', 'B', 'La prohibición constitucional de usar computadoras portátiles en campañas políticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-004-opt-c', 'CL-IAG-004', 'C', 'El monopolio comercial de empresas nacionales sobre los algoritmos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-004-opt-d', 'CL-IAG-004', 'D', 'El colapso de las redes de telefonía fija por exceso de mensajes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-005', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'Según el artículo, ¿qué consecuencia social se deriva de que solo el 35% de los hogares en Beni y Pando disponga de banda ancha estable frente al avance de la IAG?', 'El aislamiento comunicacional margina a las familias de las nuevas cadenas de valor y herramientas pedagógicas que ofrece la inteligencia artificial.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-005-opt-a', 'CL-IAG-005', 'A', 'Limita drásticamente la participación de las poblaciones rurales de esas regiones en la economía digital emergente y agudiza la brecha de oportunidades', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-005-opt-b', 'CL-IAG-005', 'B', 'Obliga a la población a utilizar exclusivamente bibliotecas impresas escolares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-005-opt-c', 'CL-IAG-005', 'C', 'Genera una migración obligatoria hacia el departamento de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-005-opt-d', 'CL-IAG-005', 'D', 'Aumenta la tasa de empleo manufacturero tradicional en el campo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-006', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿cuál de los siguientes enunciados describe la medida de Transparencia propuesta para la IAG en Bolivia?', 'La medida de transparencia apunta a etiquetar textos, audios o imágenes sintéticas para combatir la desinformación electoral y el engaño comercial.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-006-opt-a', 'CL-IAG-006', 'A', 'Obligar a que los sistemas y plataformas indiquen de forma clara y explícita cuando un contenido o producto ha sido generado por IA', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-006-opt-b', 'CL-IAG-006', 'B', 'Hacer público el código fuente secreto de todas las empresas tecnológicas mundiales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-006-opt-c', 'CL-IAG-006', 'C', 'Publicar en internet las contraseñas de todos los usuarios de redes sociales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-006-opt-d', 'CL-IAG-006', 'D', 'Prohibir la venta de software que no sea de código abierto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-011', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, '¿Qué efecto favorable en la huella ecológica reporta el caso de la startup MinkaDesign en la industria textil mediante el uso de IAG?', 'Al diseñar iterativamente en pantallas asistidas por IA, se suprimen prototipos textiles descartables, disminuyendo desperdicios en talleres de confección.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-011-opt-a', 'CL-IAG-011', 'A', 'Permite prototipar patrones y prendas de forma virtual reduciendo telas de descarte, muestras físicas y mermas materiales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-011-opt-b', 'CL-IAG-011', 'B', 'Genera electricidad solar a partir de imágenes vectoriales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-011-opt-c', 'CL-IAG-011', 'C', 'Sustituye la lana de alpaca por plásticos reciclados de botella', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-011-opt-d', 'CL-IAG-011', 'D', 'Elimina el consumo de agua en el lavado industrial de fibras', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-022', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'La lectura del texto permite identificar que, respecto a los desafíos ambientales en Bolivia, la información sobre IAG presentada en el texto es:', 'El texto reconoce explícitamente que no aborda casos de uso ecológico o de mitigación climática de la IA, focalizándose en el tejido social y escolar.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-022-opt-a', 'CL-IAG-022', 'A', 'De relevancia muy limitada, ya que el artículo se centra en educación, economía y regulación sin tratar aplicaciones en gestión ambiental o monitoreo de recursos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-022-opt-b', 'CL-IAG-022', 'B', 'Sumamente exhaustiva al dedicar tres capítulos a la reforestación mediante drones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-022-opt-c', 'CL-IAG-022', 'C', 'Incompatible con el desarrollo productivo del país', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-022-opt-d', 'CL-IAG-022', 'D', 'Un modelo normativo para el control de la minería ilegal de oro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CL-IAG-027', 'leng', 'tema-esfm-leng-7', 'esfm-bolivia', 3, 90, 'A partir de lo expuesto en el artículo, ¿qué limitación en el enfoque del autor conduce a una valoración incompleta del impacto de la IAG en Bolivia?', 'El autor advierte sobre la brecha rural pero todos sus casos de éxito empírico pertenecen al eje metropolitano, sesgando la visión integral nacional.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-027-opt-a', 'CL-IAG-027', 'A', 'Que los estudios de caso y ejemplos provienen casi en su totalidad de contextos urbanos (Cochabamba y Santa Cruz), sin datos cuantitativos de comunidades rurales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-027-opt-b', 'CL-IAG-027', 'B', 'Que solo analiza artículos publicados en idioma inglés', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-027-opt-c', 'CL-IAG-027', 'C', 'Que ignora la existencia de los teléfonos móviles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CL-IAG-027-opt-d', 'CL-IAG-027', 'D', 'Que no menciona la ley de derechos de autor boliviana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-VERB-001', 'leng', 'tema-esfm-leng-2', 'esfm-simon-bolivar', 4, 90, 'Texto: "La brecha digital en Bolivia no responde únicamente a la falta de tendido de fibra óptica en el 76% de municipios rurales, sino a una interacción estructural entre la escasez de terminales escolares y la carencia de capacitación pedagógica previa en el 73% del magisterio". Según el texto, ¿cuál es la causa principal de la brecha digital?', 'Trampa de causalidad única: asumir que el problema es solo el dinero o solo la fibra óptica, ignorando los 3 pilares del texto.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-001-opt-a', 'ESFM-VERB-001', 'A', 'La interacción de baja infraestructura de transporte, déficit de dispositivos en escuelas y limitada formación docente previa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-001-opt-b', 'ESFM-VERB-001', 'B', 'El rechazo deliberado de las comunidades campesinas al uso de teléfonos inteligentes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-001-opt-c', 'ESFM-VERB-001', 'C', 'La prohibición gubernamental del internet en unidades educativas fiscales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-001-opt-d', 'ESFM-VERB-001', 'D', 'La falta absoluta de satélites de telecomunicaciones en el espacio aéreo boliviano.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-VERB-002', 'leng', 'tema-esfm-leng-2', 'esfm-simon-bolivar', 4, 90, 'En la frase: "La pedagogía liberadora busca erradicar la educación bancaria donde el educando es un mero recipiente pasivo", la palabra BANCARIA alude en este contexto a:', 'Trampa de sentido literal: relacionar "bancaria" con dinero o bancos comerciales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-002-opt-a', 'ESFM-VERB-002', 'A', 'Un sistema mercantilizado donde el conocimiento se deposita mecánicamente sin reflexión crítica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-002-opt-b', 'ESFM-VERB-002', 'B', 'La administración financiera de los aranceles escolares y matrículas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-002-opt-c', 'ESFM-VERB-002', 'C', 'La necesidad de abrir cuentas de ahorro infantil en cooperativas de crédito.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-002-opt-d', 'ESFM-VERB-002', 'D', 'La enseñanza obligatoria de matemáticas financieras y cálculo de intereses.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-VERB-003', 'leng', 'tema-esfm-leng-2', 'esfm-simon-bolivar', 4, 90, 'Identifique el conector lógico que completa coherentemente la oración: "Los saberes ancestrales de los pueblos indígenas fueron históricamente marginados por el currículo colonial; __________, la Ley 070 los reivindica hoy como saberes de valor científico y pedagógico equivalente".', 'Elegir conectores de causa o consecuencia ("por consiguiente") cuando la relación lógica entre las dos proposiciones es de claro contraste histórico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-003-opt-a', 'ESFM-VERB-003', 'A', 'sin embargo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-003-opt-b', 'ESFM-VERB-003', 'B', 'por consiguiente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-003-opt-c', 'ESFM-VERB-003', 'C', 'es decir', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-003-opt-d', 'ESFM-VERB-003', 'D', 'en consecuencia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-VERB-004', 'leng', 'tema-esfm-leng-2', 'esfm-simon-bolivar', 4, 90, 'Determine el antónimo contextual de la palabra RESIGNACIÓN en el enunciado: "Frente a las precariedades del aula rural, el maestro comunitario no actuó con resignación, sino con iniciativa transformadora".', 'Marcar sinónimos de resignación como "conformismo" en lugar del antónimo solicitado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-004-opt-a', 'ESFM-VERB-004', 'A', 'Rebeldía activa y determinación', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-004-opt-b', 'ESFM-VERB-004', 'B', 'Conformismo y pasividad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-004-opt-c', 'ESFM-VERB-004', 'C', 'Tristeza y desconsuelo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-VERB-004-opt-d', 'ESFM-VERB-004', 'D', 'Paciencia y mansedumbre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-ESP-001', 'leng', 'tema-esfm-leng-3', 'esfm-simon-bolivar', 4, 90, 'En el Modelo Educativo Sociocomunitario Productivo (MESCP), ¿cuáles son los 4 momentos metodológicos de una clase?', 'Marcar el formato de didáctica tradicional conductista (Inicio, Desarrollo, Cierre).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-001-opt-a', 'ESFM-ESP-001', 'A', 'Práctica, Teoría, Valoración y Producción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-001-opt-b', 'ESFM-ESP-001', 'B', 'Inicio, Desarrollo, Cierre y Evaluación tradicional.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-001-opt-c', 'ESFM-ESP-001', 'C', 'Explicación del maestro, Copiado en cuaderno, Tarea y Examen escrito.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-001-opt-d', 'ESFM-ESP-001', 'D', 'Observación pasiva, Memorización, Repetición y Calificación.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-ESP-002', 'leng', 'tema-esfm-leng-3', 'esfm-simon-bolivar', 4, 90, '¿Cuáles son las 4 dimensiones de la formación integral del ser humano que se evalúan en el Sistema Educativo Plurinacional?', 'Confundir las 4 dimensiones de la persona con áreas académicas tradicionales de evaluación cuantitativa.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-002-opt-a', 'ESFM-ESP-002', 'A', 'Ser, Saber, Hacer y Decidir.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-002-opt-b', 'ESFM-ESP-002', 'B', 'Memoria, Conducta, Asistencia y Puntualidad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-002-opt-c', 'ESFM-ESP-002', 'C', 'Lectura, Escritura, Cálculo y Dibujo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-ESP-002-opt-d', 'ESFM-ESP-002', 'D', 'Física, Intelectual, Emocional y Económica.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-01', 'leng', 'tema-esfm-leng-15', 'esfm-simon-bolivar', 3, 90, 'Texto: "El estudio demostró que los estudiantes que duermen 8 horas diarias rinden un 25% más en pruebas de retención que los que duermen 5 horas". ¿Qué es necesariamente cierto?', 'La opción B resume fielmente los datos del estudio sin agregar dramatismo ni palabras exageradas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-01-opt-a', 'ESFM-MISION-01', 'A', 'Dormir 5 horas provoca reprobación automática en cualquier examen universitario.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-01-opt-b', 'ESFM-MISION-01', 'B', 'El descanso nocturno de 8 horas favoreció un mayor porcentaje de retención en la muestra analizada.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-01-opt-c', 'ESFM-MISION-01', 'C', 'Todos los alumnos con insomnio tienen coeficiente intelectual bajo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-01-opt-d', 'ESFM-MISION-01', 'D', 'Nunca se debe estudiar después de las 9 de la noche.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-03', 'leng', 'tema-esfm-leng-25', 'esfm-simon-bolivar', 3, 90, 'En la evaluación sociocomunitaria, cuando un docente califica los valores de respeto, solidaridad y reciprocidad (ayni) del estudiante, ¿qué dimensión evalúa?', 'Los principios, valores espirituales, respeto y solidaridad corresponden a la dimensión del Ser.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-03-opt-a', 'ESFM-MISION-03', 'A', 'Dimensión del Saber', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-03-opt-b', 'ESFM-MISION-03', 'B', 'Dimensión del Ser', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-03-opt-c', 'ESFM-MISION-03', 'C', 'Dimensión del Decidir', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-03-opt-d', 'ESFM-MISION-03', 'D', 'Dimensión del Conocer', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-04', 'leng', 'tema-esfm-leng-26', 'esfm-simon-bolivar', 3, 90, 'Un texto dedica 3 páginas a estadísticas de sequía y en el último párrafo concluye: "Por tanto, recuperar las zanjas de infiltración ancestrales es la alternativa más costo-eficiente para el altiplano". ¿Cuál es la tesis central?', 'La tesis se ubica en el cierre: la recuperación de técnicas ancestrales como solución práctica sustentada.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-04-opt-a', 'ESFM-MISION-04', 'A', 'Que las estadísticas de sequía están mal calculadas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-04-opt-b', 'ESFM-MISION-04', 'B', 'Que las zanjas de infiltración ancestrales son la solución viable y eficiente propuesta para mitigar la sequía.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-04-opt-c', 'ESFM-MISION-04', 'C', 'Que el altiplano debe ser abandonado por falta de agua.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-04-opt-d', 'ESFM-MISION-04', 'D', 'Que la tecnología moderna reemplazó por completo a la agricultura.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-06', 'leng', 'tema-esfm-leng-27', 'esfm-simon-bolivar', 3, 90, 'Si estás en la pregunta 15 y no estás seguro de la respuesta pero ya pasaron 2 minutos, ¿qué debes hacer según la estrategia?', 'Aseguras un intento y continuas sumando en las preguntas que sí dominas sin arriesgar el reloj.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-06-opt-a', 'ESFM-MISION-06', 'A', 'Cerrar el sistema y rendirse.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-06-opt-b', 'ESFM-MISION-06', 'B', 'Seleccionar tu mejor deducción, marcar la bandera de revisión y avanzar a las siguientes para asegurar tiempo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-06-opt-c', 'ESFM-MISION-06', 'C', 'Esperar 15 minutos hasta que se te ocurra la fórmula exacta.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-06-opt-d', 'ESFM-MISION-06', 'D', 'Dejar el examen a la mitad.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-07', 'leng', 'tema-esfm-leng-28', 'esfm-simon-bolivar', 3, 90, 'Texto: "La investigación reveló que la mitad de los postulantes no leyó la convocatoria oficial y una cuarta parte no presentó certificados a tiempo". ¿Qué porcentaje en conjunto representa esto?', '50% (la mitad) + 25% (un cuarto) = 75% del universo analizado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-07-opt-a', 'ESFM-MISION-07', 'A', '90%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-07-opt-b', 'ESFM-MISION-07', 'B', '75%', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-07-opt-c', 'ESFM-MISION-07', 'C', '50%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-07-opt-d', 'ESFM-MISION-07', 'D', '25%', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-09', 'leng', 'tema-esfm-leng-29', 'esfm-simon-bolivar', 3, 90, '¿Cuál de los siguientes principios define al Sistema Educativo Plurinacional según la Constitución?', 'La CPE y Ley 070 establecen la educación intracultural, intercultural y plurilingüe en todo el territorio.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-09-opt-a', 'ESFM-MISION-09', 'A', 'Educación arancelada y selectiva por estrato social.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-09-opt-b', 'ESFM-MISION-09', 'B', 'Educación intracultural, intercultural y plurilingüe en todo el sistema.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-09-opt-c', 'ESFM-MISION-09', 'C', 'Enseñanza exclusivamente en lengua extranjera obligatoria.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-09-opt-d', 'ESFM-MISION-09', 'D', 'Administración delegada a empresas multinacionales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-10', 'leng', 'tema-esfm-leng-8', 'esfm-simon-bolivar', 3, 90, 'Texto: "El clima fue desfavorable durante la siembra; no obstante, la aplicación de abono orgánico tradicional permitió una cosecha récord". ¿Cuál fue el factor determinante del éxito?', 'El conector "no obstante" rescata la acción eficaz que superó la dificultad climática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-10-opt-a', 'ESFM-MISION-10', 'A', 'El clima desfavorable.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-10-opt-b', 'ESFM-MISION-10', 'B', 'La aplicación de abono orgánico tradicional.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-10-opt-c', 'ESFM-MISION-10', 'C', 'La importación de semillas químicas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-10-opt-d', 'ESFM-MISION-10', 'D', 'La suspensión de la cosecha.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-12', 'leng', 'tema-esfm-leng-9', 'esfm-simon-bolivar', 3, 90, 'En la experiencia de Warisata fundada en 1931, ¿qué rol cumplía el Parlamento de Amautas?', 'El Parlamento de Amautas garantizaba que la comunidad y los ancianos sabios administraran su propia educación.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-12-opt-a', 'ESFM-MISION-12', 'A', 'Era un tribunal que sancionaba a los maestros con multas de dinero.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-12-opt-b', 'ESFM-MISION-12', 'B', 'Era el órgano de gobierno comunitario y sabios que orientaba y administraba la escuela en asamblea.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-12-opt-c', 'ESFM-MISION-12', 'C', 'Una delegación extranjera enviada desde Europa.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-12-opt-d', 'ESFM-MISION-12', 'D', 'Un grupo de estudiantes de primaria que no asistía a clases.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-14', 'leng', 'tema-esfm-leng-10', 'esfm-simon-bolivar', 3, 90, 'Identifica cuál de las siguientes opciones expresa un hecho objetivo:', 'La fecha y la resolución ministerial son datos verificables y objetivos (hecho).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-14-opt-a', 'ESFM-MISION-14', 'A', 'La novela leída por el curso es la más aburrida del año.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-14-opt-b', 'ESFM-MISION-14', 'B', 'El examen de admisión se llevará a cabo el 24 de enero según la resolución ministerial.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-14-opt-c', 'ESFM-MISION-14', 'C', 'Todos los evaluadores son personas sumamente estrictas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-14-opt-d', 'ESFM-MISION-14', 'D', 'Es injusto que las clases comiencen tan temprano.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-15', 'leng', 'tema-esfm-leng-11', 'esfm-simon-bolivar', 3, 90, '¿Qué órgano del Estado tiene la atribución constitucional de aprobar leyes y ejercer fiscalización nacional?', 'El Órgano Legislativo Plurinacional es el encargado de dictar, abrogar y modificar leyes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-15-opt-a', 'ESFM-MISION-15', 'A', 'Órgano Judicial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-15-opt-b', 'ESFM-MISION-15', 'B', 'Órgano Legislativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-15-opt-c', 'ESFM-MISION-15', 'C', 'Órgano Electoral', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-15-opt-d', 'ESFM-MISION-15', 'D', 'Órgano Ministerial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-17', 'leng', 'tema-esfm-leng-12', 'esfm-simon-bolivar', 3, 90, 'En el texto: "Las comunidades mantuvieron una postura resiliente, adaptando sus cultivos ancestrales a la escasez de lluvia sin abandonar sus tierras", ¿qué significa "resiliente"?', 'Resiliente describe la habilidad de resistir la adversidad y adaptarse positivamente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-17-opt-a', 'ESFM-MISION-17', 'A', 'Incapaz de cambiar o responder.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-17-opt-b', 'ESFM-MISION-17', 'B', 'Con capacidad de sobreponerse a situaciones adversas y adaptarse.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-17-opt-c', 'ESFM-MISION-17', 'C', 'Que rechaza cualquier forma de ayuda.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-17-opt-d', 'ESFM-MISION-17', 'D', 'Agresiva y destructiva.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-18', 'leng', 'tema-esfm-leng-13', 'esfm-simon-bolivar', 3, 90, 'Según la normativa educativa boliviana, ¿cuál es el objetivo central del plurilingüismo en las aulas?', 'El plurilingüismo busca la jerarquización y recuperación de las lenguas originarias en complementariedad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-18-opt-a', 'ESFM-MISION-18', 'A', 'Eliminar el idioma castellano de todas las instituciones públicas.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-18-opt-b', 'ESFM-MISION-18', 'B', 'Recuperar, desarrollar y jerarquizar las lenguas de las naciones y pueblos indígena originarios junto al castellano.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-18-opt-c', 'ESFM-MISION-18', 'C', 'Obligar a todos los bolivianos a hablar exclusivamente inglés.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-18-opt-d', 'ESFM-MISION-18', 'D', 'Impedir la comunicación entre regiones del país.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-19', 'leng', 'tema-esfm-leng-14', 'esfm-simon-bolivar', 3, 90, 'Un alumno interrumpe constantemente la clase con comentarios burlones hacia sus compañeros. ¿Cómo debe proceder el docente con enfoque socioemocional?', 'El abordaje privado y reflexivo permite establecer límites claros sin vulnerar la dignidad del estudiante.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-19-opt-a', 'ESFM-MISION-19', 'A', 'Burlarse del estudiante frente a todo el curso para que sienta vergüenza.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-19-opt-b', 'ESFM-MISION-19', 'B', 'Conversar en privado al terminar la sesión para escuchar sus inquietudes, establecer acuerdos claros de respeto y acompañarlo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-19-opt-c', 'ESFM-MISION-19', 'C', 'Expulsarlo definitivamente del colegio en ese mismo instante sin informe previo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-19-opt-d', 'ESFM-MISION-19', 'D', 'Ignorarlo y dejar que continúe interrumpiendo a los demás.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-20', 'leng', 'tema-esfm-leng-16', 'esfm-simon-bolivar', 3, 90, '¿Qué actitud demuestra una verdadera escucha activa por parte de un educador?', 'La escucha activa combina atención genuina, respeto corporal y confirmación del mensaje sin prejuicios.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-20-opt-a', 'ESFM-MISION-20', 'A', 'Mirar el celular mientras el padre de familia habla.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-20-opt-b', 'ESFM-MISION-20', 'B', 'Prestar atención total, mantener contacto visual respetuoso y parafrasear lo dicho para asegurar la comprensión.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-20-opt-c', 'ESFM-MISION-20', 'C', 'Interrumpir cada dos palabras para imponer su criterio.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-20-opt-d', 'ESFM-MISION-20', 'D', 'Pedir que todo reclamo sea enviado por carta notariada.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-21', 'leng', 'tema-esfm-leng-17', 'esfm-simon-bolivar', 3, 90, '¿Cuál es la responsabilidad principal del maestro al detectar comentarios de burla por el acento lingüístico de un estudiante migrante?', 'El docente es garante de derechos y debe convertir el incidente en una oportunidad pedagógica antirracista.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-21-opt-a', 'ESFM-MISION-21', 'A', 'Reírse junto al grupo para no crear tensión.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-21-opt-b', 'ESFM-MISION-21', 'B', 'Intervenir de inmediato, generar una reflexión colectiva sobre la riqueza plurilingüe del país y frenar cualquier acto de discriminación.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-21-opt-c', 'ESFM-MISION-21', 'C', 'Aconsejarle al estudiante que no vuelva a hablar en clase.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-21-opt-d', 'ESFM-MISION-21', 'D', 'Hacer como si nada hubiera ocurrido.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-22', 'leng', 'tema-esfm-leng-18', 'esfm-simon-bolivar', 3, 90, '¿Qué valor ancestral sustenta la práctica comunitaria de ayudarse mutuamente en las actividades educativas?', 'El Ayni representa la reciprocidad y solidaridad comunitaria viva en las culturas originarias.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-22-opt-a', 'ESFM-MISION-22', 'A', 'Individualismo meritocrático', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-22-opt-b', 'ESFM-MISION-22', 'B', 'Ayni y reciprocidad comunitaria', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-22-opt-c', 'ESFM-MISION-22', 'C', 'Monopolio del conocimiento', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-22-opt-d', 'ESFM-MISION-22', 'D', 'Competencia mercantil', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-23', 'leng', 'tema-esfm-leng-19', 'esfm-simon-bolivar', 3, 90, '¿Cuál es la conducta más adecuada para mantener el autocontrol emocional ante una pregunta que parece confusa?', 'El autocontrol y el desglose analítico permiten resolver la duda con serenidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-23-opt-a', 'ESFM-MISION-23', 'A', 'Entrar en pánico y marcar al azar todas las preguntas restantes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-23-opt-b', 'ESFM-MISION-23', 'B', 'Mantener la calma, respirar profundamente, desglosar el enunciado en datos clave y descartar las opciones ilógicas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-23-opt-c', 'ESFM-MISION-23', 'C', 'Ponerse a llorar en el laboratorio de cómputo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-23-opt-d', 'ESFM-MISION-23', 'D', 'Culpar al docente evaluador en voz alta.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-24', 'leng', 'tema-esfm-leng-20', 'esfm-simon-bolivar', 3, 90, '¿Cuál es el valor ético supremo que debe caracterizar la vocación docente en el marco del Estado Plurinacional?', 'La vocación docente es un servicio a la comunidad fundamentado en la justicia, respeto y honestidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-24-opt-a', 'ESFM-MISION-24', 'A', 'Buscar únicamente el beneficio económico personal a cualquier costo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-24-opt-b', 'ESFM-MISION-24', 'B', 'El compromiso ético, la justicia social y la entrega vocacional al desarrollo integral de la comunidad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-24-opt-c', 'ESFM-MISION-24', 'C', 'Hacer el menor esfuerzo posible durante las horas laborales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-24-opt-d', 'ESFM-MISION-24', 'D', 'Favorecer a familiares en las calificaciones escolares.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-25', 'leng', 'tema-esfm-leng-21', 'esfm-simon-bolivar', 3, 90, 'Según los modelos climáticos, ¿cuál es el efecto de la pérdida de albedo por la tala de bosques?', 'La reducción del albedo incrementa el calor sensible acumulado en la superficie terrestre.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-25-opt-a', 'ESFM-MISION-25', 'A', 'Disminución inmediata de la luz solar en todo el planeta.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-25-opt-b', 'ESFM-MISION-25', 'B', 'Aumento en la absorción de calor en el suelo elevando la temperatura local.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-25-opt-c', 'ESFM-MISION-25', 'C', 'Congelamiento permanente de los ríos de montaña.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-25-opt-d', 'ESFM-MISION-25', 'D', 'Generación espontánea de nevadas en verano.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-27', 'leng', 'tema-esfm-leng-22', 'esfm-simon-bolivar', 3, 90, 'Cuando un docente inicia su clase llevando a los estudiantes al huerto a tocar y observar diferentes tipos de hojas antes de explicar el concepto biológico de fotosíntesis, ¿en qué momento metodológico se encuentra?', 'Partir de la experiencia, el contacto directo con la realidad y la experimentación constituye la Práctica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-27-opt-a', 'ESFM-MISION-27', 'A', 'Momento de la Teoría memorística', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-27-opt-b', 'ESFM-MISION-27', 'B', 'Momento de la Práctica (experimentación y vivencia)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-27-opt-c', 'ESFM-MISION-27', 'C', 'Momento de la Evaluación final', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-27-opt-d', 'ESFM-MISION-27', 'D', 'Momento de la Clausura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-29', 'leng', 'tema-esfm-leng-23', 'esfm-simon-bolivar', 3, 90, 'Al finalizar los 90 minutos de prueba, ¿cuál debe ser la última comprobación indispensable?', 'Asegurar que ninguna pregunta quede sin respuesta maximiza la puntuación final.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-29-opt-a', 'ESFM-MISION-29', 'A', 'Apagar la computadora de golpe.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-29-opt-b', 'ESFM-MISION-29', 'B', 'Verificar que el 100% de las burbujas de la hoja óptica estén marcadas y que las banderitas dudosas hayan sido resueltas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-29-opt-c', 'ESFM-MISION-29', 'C', 'Borrar todas las respuestas para empezar de nuevo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-29-opt-d', 'ESFM-MISION-29', 'D', 'Mirar la pantalla del vecino.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-MISION-30', 'leng', 'tema-esfm-leng-24', 'esfm-simon-bolivar', 3, 90, 'Si aplicas la "Regla del Detective" y la "Estrategia de las 3 Pasadas" en tu examen oficial, ¿cuál será tu mayor fortaleza?', '¡Exacto! Esa combinación de técnica, calma y descarte es la fórmula probada del postulante que aprueba.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-30-opt-a', 'ESFM-MISION-30', 'A', 'Adivinar todas las respuestas al azar sin leer.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-30-opt-b', 'ESFM-MISION-30', 'B', 'Seguridad en la deducción, descarte metódico de trampas y administración eficiente de los 90 minutos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-30-opt-c', 'ESFM-MISION-30', 'C', 'Tardar 20 minutos en la primera pregunta.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-MISION-30-opt-d', 'ESFM-MISION-30', 'D', 'Dejar la mitad de las preguntas sin contestar.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
