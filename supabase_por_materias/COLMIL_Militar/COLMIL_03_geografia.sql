-- ============================================================================
-- SELAH SUPABASE: GEOGRAFÍA DE BOLIVIA Y UNIVERSAL (COLMIL)
-- Código de Materia: 'geo' | Total Reactivos: 233
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE GEOGRAFÍA DE BOLIVIA Y UNIVERSAL (COLMIL)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-1', 'geo', 'Cuencas Hidrogr Ficas De Bolivia', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-2', 'geo', 'Geograf A De Beni Y Pando', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-3', 'geo', 'Geograf A De Bolivia', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-4', 'geo', 'Geograf A De Chuquisaca', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-5', 'geo', 'Geograf A De Cochabamba', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-6', 'geo', 'Geograf A De Oruro Y Lagos', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-7', 'geo', 'Geograf A De Potos', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-8', 'geo', 'Geograf A De Santa Cruz', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-9', 'geo', 'Geograf A De Tarija', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-10', 'geo', 'Geograf A Universal Y Continentes', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-11', 'geo', 'Geograf A Universal Y F Sica', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-12', 'geo', 'Geograf A Y Fronteras', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-geo-13', 'geo', 'Orograf A Nacional', 'T13', 13)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (233 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-333', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál fue la superficie de Bolivia al nacer a la vida independiente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-333-opt-a', 'COLMIL-GEO-333', 'A', 'La superficie era 2.363.769 km2. R.La superficie a ctual es 1.098.581 km2 R.En la zona central de América del sur, entre los meridianos 57° 28'' y 69° 38'' de longitud oriental del meridiano de Green Wich y los paralelos 9° 38'' y 22° 53''. R.La región septentrional. R.La región meridional.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-333-opt-b', 'COLMIL-GEO-333', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-333-opt-c', 'COLMIL-GEO-333', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-333-opt-d', 'COLMIL-GEO-333', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-334', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la Ubicación y Extensión Territorial de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-334-opt-a', 'COLMIL-GEO-334', 'A', 'En la zona central de América, superficie 1.098.581 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-334-opt-b', 'COLMIL-GEO-334', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-334-opt-c', 'COLMIL-GEO-334', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-334-opt-d', 'COLMIL-GEO-334', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-335', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Quién descubrió las ruinas de Tiwanaku?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-335-opt-a', 'COLMIL-GEO-335', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-335-opt-b', 'COLMIL-GEO-335', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-335-opt-c', 'COLMIL-GEO-335', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-335-opt-d', 'COLMIL-GEO-335', 'D', 'Pedro Cieza de León.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-336', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se descubrió las ruinas de Tiwanaku?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-336-opt-a', 'COLMIL-GEO-336', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-336-opt-b', 'COLMIL-GEO-336', 'B', 'Departamento de La Paz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-336-opt-c', 'COLMIL-GEO-336', 'C', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-336-opt-d', 'COLMIL-GEO-336', 'D', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-337', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué son los Suja Kollus?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-337-opt-a', 'COLMIL-GEO-337', 'A', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-337-opt-b', 'COLMIL-GEO-337', 'B', 'Eran de cultivo de las Culturas Andinas. R.Al norte con Brasil al oeste con Perú. R.Al sur con Argentina al este con Brasil y Paraguay', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-337-opt-c', 'COLMIL-GEO-337', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-337-opt-d', 'COLMIL-GEO-337', 'D', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-338', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué superficie se perdió en la guerra del Pacífico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-338-opt-a', 'COLMIL-GEO-338', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-338-opt-b', 'COLMIL-GEO-338', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-338-opt-c', 'COLMIL-GEO-338', 'C', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-338-opt-d', 'COLMIL-GEO-338', 'D', 'Perdió una superficie de 120.000 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-339', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué superficie de terreno se perdió en la guerra del chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-339-opt-a', 'COLMIL-GEO-339', 'A', 'Perdió una superficie 234.000 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-339-opt-b', 'COLMIL-GEO-339', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-339-opt-c', 'COLMIL-GEO-339', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-339-opt-d', 'COLMIL-GEO-339', 'D', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-340', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué zona se perdió con el Paraguay?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-340-opt-a', 'COLMIL-GEO-340', 'A', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-340-opt-b', 'COLMIL-GEO-340', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-340-opt-c', 'COLMIL-GEO-340', 'C', 'Perdió el Chaco Boreal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-340-opt-d', 'COLMIL-GEO-340', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-341', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué área se perdió con el Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-341-opt-a', 'COLMIL-GEO-341', 'A', 'Perdió el Acre con un sup. 490.430 km2. R.Son los agentes Hidroticos, Heulicos y Antropicos. R.Son la Zona Andina Zona Sub Andina Zo na de los Llanos R.Abarca la Cordillera Oriental, El Altiplano, Cordillera Occidental (Departamento La Paz, Oruro, Potosi, Chuquisaca y parte de Cochabamba)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-341-opt-b', 'COLMIL-GEO-341', 'B', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-341-opt-c', 'COLMIL-GEO-341', 'C', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-341-opt-d', 'COLMIL-GEO-341', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-342', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué abarca la zona geográfica Subandina de Bol ivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-342-opt-a', 'COLMIL-GEO-342', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-342-opt-b', 'COLMIL-GEO-342', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-342-opt-c', 'COLMIL-GEO-342', 'C', 'Los contrafuertes andinos, Los Valles y Los Yungas (Dep. de Cochabamba, Chuquisaca, Tarija, Potosi, La Paz, Santa Cruz y Beni) R.Los Llanos Chiquitanos, Moxos, Amazonica y el Parque Chaqueño y la Hilea.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-342-opt-d', 'COLMIL-GEO-342', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-343', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Por qué cordillera está comprendida la Orografía de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-343-opt-a', 'COLMIL-GEO-343', 'A', 'Cordillera Occidental Cordillera Central Cordillera Oriental. (Orografía estudia todos los cerros picos y cordilleras)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-343-opt-b', 'COLMIL-GEO-343', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-343-opt-c', 'COLMIL-GEO-343', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-343-opt-d', 'COLMIL-GEO-343', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-344', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra ubicado el paso del Cóndor?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-344-opt-a', 'COLMIL-GEO-344', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-344-opt-b', 'COLMIL-GEO-344', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-344-opt-c', 'COLMIL-GEO-344', 'C', 'Queda en el departamento de Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-344-opt-d', 'COLMIL-GEO-344', 'D', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-345', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántas secciones se divide la cordillera Occidental?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-345-opt-a', 'COLMIL-GEO-345', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-345-opt-b', 'COLMIL-GEO-345', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-345-opt-c', 'COLMIL-GEO-345', 'C', 'Tiene 3 secciones: Septentrional, Central Y Oriental.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-345-opt-d', 'COLMIL-GEO-345', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-346', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántas secciones se divide la cordillera real u Oriental y cuáles son?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-346-opt-a', 'COLMIL-GEO-346', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-346-opt-b', 'COLMIL-GEO-346', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-346-opt-c', 'COLMIL-GEO-346', 'C', 'Tiene 3 secciones: Septentrion al, Central y Meridional.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-346-opt-d', 'COLMIL-GEO-346', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-347', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántas provincias se divide la ciudad de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-347-opt-a', 'COLMIL-GEO-347', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-347-opt-b', 'COLMIL-GEO-347', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-347-opt-c', 'COLMIL-GEO-347', 'C', 'Se divide en 20 provincias (es el departamento que más provincias tiene)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-347-opt-d', 'COLMIL-GEO-347', 'D', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-348', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué comprende la Cordi llera de Los Andes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-348-opt-a', 'COLMIL-GEO-348', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-348-opt-b', 'COLMIL-GEO-348', 'B', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-348-opt-c', 'COLMIL-GEO-348', 'C', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-348-opt-d', 'COLMIL-GEO-348', 'D', 'Los Países de Argentina, Bolivia, Chile, Colombia, Ecuador, Perú y Venezuela.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-349', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué comprende la Cordillera Real?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-349-opt-a', 'COLMIL-GEO-349', 'A', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-349-opt-b', 'COLMIL-GEO-349', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-349-opt-c', 'COLMIL-GEO-349', 'C', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-349-opt-d', 'COLMIL-GEO-349', 'D', 'Al norte con el nevado Ch aupi Orko, al sur hasta el cerro Zapaleri.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-350', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué comprende la Cordillera Central?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-350-opt-a', 'COLMIL-GEO-350', 'A', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-350-opt-b', 'COLMIL-GEO-350', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-350-opt-c', 'COLMIL-GEO-350', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-350-opt-d', 'COLMIL-GEO-350', 'D', 'Se extiende desde el nudo Almazuga que se encuentra en Colombia hasta la serranía de San Lucas al', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-351', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Sajama?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-351-opt-a', 'COLMIL-GEO-351', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-351-opt-b', 'COLMIL-GEO-351', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-351-opt-c', 'COLMIL-GEO-351', 'C', 'Está en la cord illera oriental en el departamento de Oruro con un altura de 6.542 mts es el más alto de', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-351-opt-d', 'COLMIL-GEO-351', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-352', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Illampu?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-352-opt-a', 'COLMIL-GEO-352', 'A', 'Está ubicado en la cordillera real u oriental en el departamento de La Paz con una altura de 6.421 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-352-opt-b', 'COLMIL-GEO-352', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-352-opt-c', 'COLMIL-GEO-352', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-352-opt-d', 'COLMIL-GEO-352', 'D', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-353', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué caract erísticas tiene el Illimani?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-353-opt-a', 'COLMIL-GEO-353', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-353-opt-b', 'COLMIL-GEO-353', 'B', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-353-opt-c', 'COLMIL-GEO-353', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-353-opt-d', 'COLMIL-GEO-353', 'D', 'Queda en la cordillera real u oriental en La Paz con una altura de 6.042 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-354', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Parinacota?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-354-opt-a', 'COLMIL-GEO-354', 'A', 'Queda en la cordillera occidental departamento de Oruro con 6.132 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-354-opt-b', 'COLMIL-GEO-354', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-354-opt-c', 'COLMIL-GEO-354', 'C', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-354-opt-d', 'COLMIL-GEO-354', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-355', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Huayna Potosi?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-355-opt-a', 'COLMIL-GEO-355', 'A', 'Queda en la cordillera real u occidental departamento de la Paz con 6.088 mts. R.Queda en la cordillera occidental en Potosí con 6.008 mts. R.Cuenca del altiplano, cuenca de la plata, amazonas, la custre o central.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-355-opt-b', 'COLMIL-GEO-355', 'B', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-355-opt-c', 'COLMIL-GEO-355', 'C', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-355-opt-d', 'COLMIL-GEO-355', 'D', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-356', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué ríos comprende la Cuenca del Norte o del Amazonas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-356-opt-a', 'COLMIL-GEO-356', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-356-opt-b', 'COLMIL-GEO-356', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-356-opt-c', 'COLMIL-GEO-356', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-356-opt-d', 'COLMIL-GEO-356', 'D', 'Lago bai pando, Rio Madre de Dios y Rio Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-357', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cómo está comprendida la Cuenca Central o Lacustre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-357-opt-a', 'COLMIL-GEO-357', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-357-opt-b', 'COLMIL-GEO-357', 'B', 'Lago Titicaca, Laguna Colo rada, Lago Poopo, y Rio Desaguadero.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-357-opt-c', 'COLMIL-GEO-357', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-357-opt-d', 'COLMIL-GEO-357', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-358', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué ríos comprende la Cuenca del Sur o de La Plata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-358-opt-a', 'COLMIL-GEO-358', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-358-opt-b', 'COLMIL-GEO-358', 'B', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-358-opt-c', 'COLMIL-GEO-358', 'C', 'Rio Pilcomayo, Rio Paraguay, Rio Bermejo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-358-opt-d', 'COLMIL-GEO-358', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-359', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde está ubicado el Lago Poopó?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-359-opt-a', 'COLMIL-GEO-359', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-359-opt-b', 'COLMIL-GEO-359', 'B', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-359-opt-c', 'COLMIL-GEO-359', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-359-opt-d', 'COLMIL-GEO-359', 'D', 'El lago Poopó está ubicado en Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-360', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los ríos que alimentan el caudal del Titicaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-360-opt-a', 'COLMIL-GEO-360', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-360-opt-b', 'COLMIL-GEO-360', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-360-opt-c', 'COLMIL-GEO-360', 'C', 'El Rio Desaguadero.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-360-opt-d', 'COLMIL-GEO-360', 'D', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-361', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántas provincias de divide el departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-361-opt-a', 'COLMIL-GEO-361', 'A', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-361-opt-b', 'COLMIL-GEO-361', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-361-opt-c', 'COLMIL-GEO-361', 'C', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-361-opt-d', 'COLMIL-GEO-361', 'D', 'El departamento de potosí cuenta con 16 provincias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-362', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué ríos forman el Rio Ma dera?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-362-opt-a', 'COLMIL-GEO-362', 'A', 'Rio Mamore y Rio Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-362-opt-b', 'COLMIL-GEO-362', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-362-opt-c', 'COLMIL-GEO-362', 'C', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-362-opt-d', 'COLMIL-GEO-362', 'D', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-363', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde nace el rio Madre de Dios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-363-opt-a', 'COLMIL-GEO-363', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-363-opt-b', 'COLMIL-GEO-363', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-363-opt-c', 'COLMIL-GEO-363', 'C', 'En la cordillera Occidental (Perú) R.El Rio Amazonas con 7.020 km. R.El Salar de Uyuni y el Salar de Coipasa.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-363-opt-d', 'COLMIL-GEO-363', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-364', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué riqueza encierra el salar de Uyuni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-364-opt-a', 'COLMIL-GEO-364', 'A', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-364-opt-b', 'COLMIL-GEO-364', 'B', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-364-opt-c', 'COLMIL-GEO-364', 'C', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-364-opt-d', 'COLMIL-GEO-364', 'D', 'El Litio.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-365', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la superficie del salar de Uyuni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-365-opt-a', 'COLMIL-GEO-365', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-365-opt-b', 'COLMIL-GEO-365', 'B', 'Tiene una superficie de 12.000km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-365-opt-c', 'COLMIL-GEO-365', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-365-opt-d', 'COLMIL-GEO-365', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-366', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A qué altitud se encuentra el salar de Uyuni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-366-opt-a', 'COLMIL-GEO-366', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-366-opt-b', 'COLMIL-GEO-366', 'B', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-366-opt-c', 'COLMIL-GEO-366', 'C', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-366-opt-d', 'COLMIL-GEO-366', 'D', 'Se encuentra a 3.680 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-367', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Lago Titicaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-367-opt-a', 'COLMIL-GEO-367', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-367-opt-b', 'COLMIL-GEO-367', 'B', 'Es el Lago más alto del mundo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-367-opt-c', 'COLMIL-GEO-367', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-367-opt-d', 'COLMIL-GEO-367', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-368', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Itonamas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-368-opt-a', 'COLMIL-GEO-368', 'A', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-368-opt-b', 'COLMIL-GEO-368', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-368-opt-c', 'COLMIL-GEO-368', 'C', 'En la cuenca Amazónica con', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-368-opt-d', 'COLMIL-GEO-368', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-369', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Madre de Dios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-369-opt-a', 'COLMIL-GEO-369', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-369-opt-b', 'COLMIL-GEO-369', 'B', 'En la cuenca amazónica con 1700 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-369-opt-c', 'COLMIL-GEO-369', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-369-opt-d', 'COLMIL-GEO-369', 'D', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-370', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Lago Poopo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-370-opt-a', 'COLMIL-GEO-370', 'A', 'Es el principal colector de Lago Uru Uru.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-370-opt-b', 'COLMIL-GEO-370', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-370-opt-c', 'COLMIL-GEO-370', 'C', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-370-opt-d', 'COLMIL-GEO-370', 'D', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-371', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el Lago Uru Uru?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-371-opt-a', 'COLMIL-GEO-371', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-371-opt-b', 'COLMIL-GEO-371', 'B', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-371-opt-c', 'COLMIL-GEO-371', 'C', 'Está en Oruro formado por los desbordes del rio Desaguadero.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-371-opt-d', 'COLMIL-GEO-371', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-372', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué caracterís ticas tiene el Salar de Uyuni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-372-opt-a', 'COLMIL-GEO-372', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-372-opt-b', 'COLMIL-GEO-372', 'B', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-372-opt-c', 'COLMIL-GEO-372', 'C', 'El salar de Uyuni tiene LITIO.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-372-opt-d', 'COLMIL-GEO-372', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-373', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué características tiene el salar de Coipasa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-373-opt-a', 'COLMIL-GEO-373', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-373-opt-b', 'COLMIL-GEO-373', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-373-opt-c', 'COLMIL-GEO-373', 'C', 'Tiene una altitud de 3.657 mts sobre el nivel del mar y una superficie de 2.218 km2 y se encuentra en el departamento de Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-373-opt-d', 'COLMIL-GEO-373', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-374', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuen ca se encuentra y cuál es la longitud del rio Abuna?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-374-opt-a', 'COLMIL-GEO-374', 'A', 'En la cuenca Amazónica con 400 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-374-opt-b', 'COLMIL-GEO-374', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-374-opt-c', 'COLMIL-GEO-374', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-374-opt-d', 'COLMIL-GEO-374', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-375', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitus del rio Rapirran?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-375-opt-a', 'COLMIL-GEO-375', 'A', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-375-opt-b', 'COLMIL-GEO-375', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-375-opt-c', 'COLMIL-GEO-375', 'C', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-375-opt-d', 'COLMIL-GEO-375', 'D', 'En la cuenc a Amazónica con 3600 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-376', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Acr e?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-376-opt-a', 'COLMIL-GEO-376', 'A', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-376-opt-b', 'COLMIL-GEO-376', 'B', 'En la cuenca Amazónica con 100 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-376-opt-c', 'COLMIL-GEO-376', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-376-opt-d', 'COLMIL-GEO-376', 'D', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-377', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Beni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-377-opt-a', 'COLMIL-GEO-377', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-377-opt-b', 'COLMIL-GEO-377', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-377-opt-c', 'COLMIL-GEO-377', 'C', 'En la cuenca Amazónica con 980 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-377-opt-d', 'COLMIL-GEO-377', 'D', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-378', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Chapare?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-378-opt-a', 'COLMIL-GEO-378', 'A', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-378-opt-b', 'COLMIL-GEO-378', 'B', 'En la cuenca Amazónica con 380 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-378-opt-c', 'COLMIL-GEO-378', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-378-opt-d', 'COLMIL-GEO-378', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-379', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenc a se encuentra y cuál es la longitud de rio Desaguadero?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-379-opt-a', 'COLMIL-GEO-379', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-379-opt-b', 'COLMIL-GEO-379', 'B', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-379-opt-c', 'COLMIL-GEO-379', 'C', 'En la cuenca Central Lacustre con 360 km.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-379-opt-d', 'COLMIL-GEO-379', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-380', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Itenez?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-380-opt-a', 'COLMIL-GEO-380', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-380-opt-b', 'COLMIL-GEO-380', 'B', 'En la cuenca Amazónica con 600 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-380-opt-c', 'COLMIL-GEO-380', 'C', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-380-opt-d', 'COLMIL-GEO-380', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-381', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Guapore?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-381-opt-a', 'COLMIL-GEO-381', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-381-opt-b', 'COLMIL-GEO-381', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-381-opt-c', 'COLMIL-GEO-381', 'C', 'En la cuenca Amazónica con 200 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-381-opt-d', 'COLMIL-GEO-381', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-382', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Ichilo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-382-opt-a', 'COLMIL-GEO-382', 'A', 'En la cuenca Amazónica con 280 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-382-opt-b', 'COLMIL-GEO-382', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-382-opt-c', 'COLMIL-GEO-382', 'C', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-382-opt-d', 'COLMIL-GEO-382', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-383', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Mamore?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-383-opt-a', 'COLMIL-GEO-383', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-383-opt-b', 'COLMIL-GEO-383', 'B', 'En la cuenca amazónica con 2000km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-383-opt-c', 'COLMIL-GEO-383', 'C', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-383-opt-d', 'COLMIL-GEO-383', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-384', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué superficie tenía el sector de Antofagasta, antes de la perdida territorial?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-384-opt-a', 'COLMIL-GEO-384', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-384-opt-b', 'COLMIL-GEO-384', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-384-opt-c', 'COLMIL-GEO-384', 'C', 'Tenía una superficie de 307 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-384-opt-d', 'COLMIL-GEO-384', 'D', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-385', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿indique las provincias que se divide el departamento de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-385-opt-a', 'COLMIL-GEO-385', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-385-opt-b', 'COLMIL-GEO-385', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-385-opt-c', 'COLMIL-GEO-385', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-385-opt-d', 'COLMIL-GEO-385', 'D', 'El departamento de Santa Cruz tiene 15 provincias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-386', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la lo ngitud de rio Madidi?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-386-opt-a', 'COLMIL-GEO-386', 'A', 'En la cuenca amazónica con 320 km.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-386-opt-b', 'COLMIL-GEO-386', 'B', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-386-opt-c', 'COLMIL-GEO-386', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-386-opt-d', 'COLMIL-GEO-386', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-387', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Parapeti?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-387-opt-a', 'COLMIL-GEO-387', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-387-opt-b', 'COLMIL-GEO-387', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-387-opt-c', 'COLMIL-GEO-387', 'C', 'En la cuenca La Plata con 200 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-387-opt-d', 'COLMIL-GEO-387', 'D', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-388', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Pilcomayo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-388-opt-a', 'COLMIL-GEO-388', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-388-opt-b', 'COLMIL-GEO-388', 'B', 'En la cuenca La Plata Con 700 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-388-opt-c', 'COLMIL-GEO-388', 'C', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-388-opt-d', 'COLMIL-GEO-388', 'D', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-389', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Pirai?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-389-opt-a', 'COLMIL-GEO-389', 'A', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-389-opt-b', 'COLMIL-GEO-389', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-389-opt-c', 'COLMIL-GEO-389', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-389-opt-d', 'COLMIL-GEO-389', 'D', 'En la cuenca amazónica con 280 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-390', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Yacuma?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-390-opt-a', 'COLMIL-GEO-390', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-390-opt-b', 'COLMIL-GEO-390', 'B', 'En la cuenca amazónica con 260 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-390-opt-c', 'COLMIL-GEO-390', 'C', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-390-opt-d', 'COLMIL-GEO-390', 'D', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-391', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué cuenca se encuentra y cuál es la longitud de rio Yata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-391-opt-a', 'COLMIL-GEO-391', 'A', 'En la cuenca amazónica con 480 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-391-opt-b', 'COLMIL-GEO-391', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-391-opt-c', 'COLMIL-GEO-391', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-391-opt-d', 'COLMIL-GEO-391', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-392', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra el rio Lauca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-392-opt-a', 'COLMIL-GEO-392', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-392-opt-b', 'COLMIL-GEO-392', 'B', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-392-opt-c', 'COLMIL-GEO-392', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-392-opt-d', 'COLMIL-GEO-392', 'D', 'Se encuentra en Potosí y pasa a Chile.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-393', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué países abarca el imperio incaico?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-393-opt-a', 'COLMIL-GEO-393', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-393-opt-b', 'COLMIL-GEO-393', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-393-opt-c', 'COLMIL-GEO-393', 'C', 'Abarca Perú, Bolivia, al norte de Chile, Parte de Ecuador y parte de Argentina. R.Tiene un clima Tropical, clima templado, clima estepario, clima nevado.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-393-opt-d', 'COLMIL-GEO-393', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-394', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿E l 29 de enero de 1826 se clarifico la división política de Bolivia gracias a que presidente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-394-opt-a', 'COLMIL-GEO-394', 'A', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-394-opt-b', 'COLMIL-GEO-394', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-394-opt-c', 'COLMIL-GEO-394', 'C', 'José Antonio de Sucre y Alcala. R.Abarca La Paz, Oruro y Potosí, se subdivide en altiplano del sur.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-394-opt-d', 'COLMIL-GEO-394', 'D', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-395', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde nace el rio AMARU MAYU y como es conocido en Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-395-opt-a', 'COLMIL-GEO-395', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-395-opt-b', 'COLMIL-GEO-395', 'B', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-395-opt-c', 'COLMIL-GEO-395', 'C', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-395-opt-d', 'COLMIL-GEO-395', 'D', 'Madre de Dios nace en la cordillera de Villcanota.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-396', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentran las ruinas de Samaipata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-396-opt-a', 'COLMIL-GEO-396', 'A', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-396-opt-b', 'COLMIL-GEO-396', 'B', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-396-opt-c', 'COLMIL-GEO-396', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-396-opt-d', 'COLMIL-GEO-396', 'D', 'Las ruinas de Samaipata se encuentra en Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-397', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué departamentos abarca la amazonia boliviana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-397-opt-a', 'COLMIL-GEO-397', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-397-opt-b', 'COLMIL-GEO-397', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-397-opt-c', 'COLMIL-GEO-397', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-397-opt-d', 'COLMIL-GEO-397', 'D', 'Abarca Santa Cruz, Beni y Pando.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-398', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Que se llama el punto tripartito de Bolivia, Perú y Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-398-opt-a', 'COLMIL-GEO-398', 'A', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-398-opt-b', 'COLMIL-GEO-398', 'B', 'Se llama BOLPEBRA, es un límite entre Bolivia, Perú y Brasil.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-398-opt-c', 'COLMIL-GEO-398', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-398-opt-d', 'COLMIL-GEO-398', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-399', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cómo se llama la reserva más grande d hierro de Bolivia y en qué provincia y departamento se encuentra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-399-opt-a', 'COLMIL-GEO-399', 'A', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-399-opt-b', 'COLMIL-GEO-399', 'B', 'Se llama MUTUN (Santa Cruz, Beni sur)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-399-opt-c', 'COLMIL-GEO-399', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-399-opt-d', 'COLMIL-GEO-399', 'D', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-400', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Indique la principal elevación del departamento de La Paz y altura?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-400-opt-a', 'COLMIL-GEO-400', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-400-opt-b', 'COLMIL-GEO-400', 'B', 'El Illimani con 6.421 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-400-opt-c', 'COLMIL-GEO-400', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-400-opt-d', 'COLMIL-GEO-400', 'D', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-401', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántas regiones se divide el Estado Plurinacional de Bolivia y cuáles son?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-401-opt-a', 'COLMIL-GEO-401', 'A', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-401-opt-b', 'COLMIL-GEO-401', 'B', 'Se divide en región Andina, Subandina y Llanos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-401-opt-c', 'COLMIL-GEO-401', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-401-opt-d', 'COLMIL-GEO-401', 'D', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-402', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la extensión de la Región Andina y por qué lugares está comprendida?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-402-opt-a', 'COLMIL-GEO-402', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-402-opt-b', 'COLMIL-GEO-402', 'B', 'Tiene una extensión de 37.000 km2 y comprende La Paz, Oruro y Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-402-opt-c', 'COLMIL-GEO-402', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-402-opt-d', 'COLMIL-GEO-402', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-403', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la extensión de la Región Sub-Andina y por qué lugares está comprendida?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-403-opt-a', 'COLMIL-GEO-403', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-403-opt-b', 'COLMIL-GEO-403', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-403-opt-c', 'COLMIL-GEO-403', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-403-opt-d', 'COLMIL-GEO-403', 'D', 'Tiene una extensión de 2.500 mts sobre el nivel del mar y tiene un 17% del territorio comprende los Valles y los Yungas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-404', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la extensión de la Región de los Llanos y por qué lugares está comprendida?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-404-opt-a', 'COLMIL-GEO-404', 'A', '59% del territorio la más grande región amazónica plántense y el chaco.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-404-opt-b', 'COLMIL-GEO-404', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-404-opt-c', 'COLMIL-GEO-404', 'C', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-404-opt-d', 'COLMIL-GEO-404', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-405', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el porcentaje en territorio de la Región de la Amazonia y por qué lugares está comprendida?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-405-opt-a', 'COLMIL-GEO-405', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-405-opt-b', 'COLMIL-GEO-405', 'B', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-405-opt-c', 'COLMIL-GEO-405', 'C', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-405-opt-d', 'COLMIL-GEO-405', 'D', '30% del territorio con 824.000 km2 y comprende los departamentos de Santa Cruz, Beni, Pando y parte de Cochabamba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-406', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Indique cuál es el área total de agua del Estado Plurinacional de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-406-opt-a', 'COLMIL-GEO-406', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-406-opt-b', 'COLMIL-GEO-406', 'B', '1098.581 km2, departamentos de Beni, Pando, Santa Cruz, La Paz, Cochabamba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-406-opt-c', 'COLMIL-GEO-406', 'C', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-406-opt-d', 'COLMIL-GEO-406', 'D', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-407', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué institución del Estado está encargada la elaboración de la cartografía Nacional?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-407-opt-a', 'COLMIL-GEO-407', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-407-opt-b', 'COLMIL-GEO-407', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-407-opt-c', 'COLMIL-GEO-407', 'C', 'Instituto Geográfico Militar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-407-opt-d', 'COLMIL-GEO-407', 'D', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-408', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué lugar habitan los Yuracares?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-408-opt-a', 'COLMIL-GEO-408', 'A', 'Habitan en el departamento de Cochabamba y Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-408-opt-b', 'COLMIL-GEO-408', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-408-opt-c', 'COLMIL-GEO-408', 'C', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-408-opt-d', 'COLMIL-GEO-408', 'D', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-409', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué lugar habitan los Wenahayek?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-409-opt-a', 'COLMIL-GEO-409', 'A', 'Habitan en el departamento de Tarija.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-409-opt-b', 'COLMIL-GEO-409', 'B', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-409-opt-c', 'COLMIL-GEO-409', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-409-opt-d', 'COLMIL-GEO-409', 'D', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-410', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el rio más grande del departamento beniano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-410-opt-a', 'COLMIL-GEO-410', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-410-opt-b', 'COLMIL-GEO-410', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-410-opt-c', 'COLMIL-GEO-410', 'C', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-410-opt-d', 'COLMIL-GEO-410', 'D', 'El rio más grande del departamento de Beni, es el Rio Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-411', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la denominada ciudad fluvial, por donde pasan los ríos Beni y Madre de Dios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-411-opt-a', 'COLMIL-GEO-411', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-411-opt-b', 'COLMIL-GEO-411', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-411-opt-c', 'COLMIL-GEO-411', 'C', 'El departamento de Trinidad.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-411-opt-d', 'COLMIL-GEO-411', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-412', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué lugar habitan los moxos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-412-opt-a', 'COLMIL-GEO-412', 'A', 'Habitan en el departamento de Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-412-opt-b', 'COLMIL-GEO-412', 'B', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-412-opt-c', 'COLMIL-GEO-412', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-412-opt-d', 'COLMIL-GEO-412', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-413', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué lugar habitan los chiquitanos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-413-opt-a', 'COLMIL-GEO-413', 'A', 'Habitan en el departamento de Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-413-opt-b', 'COLMIL-GEO-413', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-413-opt-c', 'COLMIL-GEO-413', 'C', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-413-opt-d', 'COLMIL-GEO-413', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-414', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A qué se llamaban las reducciones?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-414-opt-a', 'COLMIL-GEO-414', 'A', 'El termino reducción quiere decir cortar ter reno.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-414-opt-b', 'COLMIL-GEO-414', 'B', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-414-opt-c', 'COLMIL-GEO-414', 'C', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-414-opt-d', 'COLMIL-GEO-414', 'D', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-415', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué son los Yungas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-415-opt-a', 'COLMIL-GEO-415', 'A', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-415-opt-b', 'COLMIL-GEO-415', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-415-opt-c', 'COLMIL-GEO-415', 'C', 'Los yungas es una zona Tropical que se encuentra en la ciudad de La Paz. R.Las zonas agrícolas son: - Zona de los Valles - Zona de los Llanos - Zona Altiplánica. R.Las zonas ganaderas de Bolivia está en los departamentos de Beni, Santa Cruz y Pando.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-415-opt-d', 'COLMIL-GEO-415', 'D', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-416', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué significa Acuifero?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-416-opt-a', 'COLMIL-GEO-416', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-416-opt-b', 'COLMIL-GEO-416', 'B', 'Los Acuíferos son bolsones de agua que se encuentran bajo la superficie de l a tierra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-416-opt-c', 'COLMIL-GEO-416', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-416-opt-d', 'COLMIL-GEO-416', 'D', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-417', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra el acuífero Guarani?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-417-opt-a', 'COLMIL-GEO-417', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-417-opt-b', 'COLMIL-GEO-417', 'B', 'El acuífero guaraní se encuentra en las regiones de Tarija, Chuquisaca y Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-417-opt-c', 'COLMIL-GEO-417', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-417-opt-d', 'COLMIL-GEO-417', 'D', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-418', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra Misicuni?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-418-opt-a', 'COLMIL-GEO-418', 'A', 'El misicuni se encuentra en el departamento de Cochabamba.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-418-opt-b', 'COLMIL-GEO-418', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-418-opt-c', 'COLMIL-GEO-418', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-418-opt-d', 'COLMIL-GEO-418', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-419', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son las provinci as del departamento de Tarija?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-419-opt-a', 'COLMIL-GEO-419', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-419-opt-b', 'COLMIL-GEO-419', 'B', 'El departamento de Tarija cuenta con 6 provincias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-419-opt-c', 'COLMIL-GEO-419', 'C', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-419-opt-d', 'COLMIL-GEO-419', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-420', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué ríos pasan por Tarija y se dirigen a la Hoya del Plata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-420-opt-a', 'COLMIL-GEO-420', 'A', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-420-opt-b', 'COLMIL-GEO-420', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-420-opt-c', 'COLMIL-GEO-420', 'C', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-420-opt-d', 'COLMIL-GEO-420', 'D', 'El Rio Pilcomayo, Rio Bermejo y el Rio Guadalquivir.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-421', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué departamento existen temperaturas extremas en Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-421-opt-a', 'COLMIL-GEO-421', 'A', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-421-opt-b', 'COLMIL-GEO-421', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-421-opt-c', 'COLMIL-GEO-421', 'C', 'En los departamentos de Potosí y Pando.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-421-opt-d', 'COLMIL-GEO-421', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-422', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el departamento que tiene en menor número de provincias?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-422-opt-a', 'COLMIL-GEO-422', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-422-opt-b', 'COLMIL-GEO-422', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-422-opt-c', 'COLMIL-GEO-422', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-422-opt-d', 'COLMIL-GEO-422', 'D', 'El departamento de Pando.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-423', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los ríos principales de la cuenca del Plata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-423-opt-a', 'COLMIL-GEO-423', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-423-opt-b', 'COLMIL-GEO-423', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-423-opt-c', 'COLMIL-GEO-423', 'C', 'El pantanal boliviano se encuen tra en el departamento de Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-423-opt-d', 'COLMIL-GEO-423', 'D', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-424', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué región se encuentra El Bala?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-424-opt-a', 'COLMIL-GEO-424', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-424-opt-b', 'COLMIL-GEO-424', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-424-opt-c', 'COLMIL-GEO-424', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-424-opt-d', 'COLMIL-GEO-424', 'D', 'Se encuentra en la ciudad de La Paz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-425', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué minerales son explotados en el departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-425-opt-a', 'COLMIL-GEO-425', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-425-opt-b', 'COLMIL-GEO-425', 'B', 'Minerales como: La Plata, el Estaño, el Wólfram.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-425-opt-c', 'COLMIL-GEO-425', 'C', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-425-opt-d', 'COLMIL-GEO-425', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-426', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué departamento quedan las po blaciones de Cotagaita, Betanzos y Colquechaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-426-opt-a', 'COLMIL-GEO-426', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-426-opt-b', 'COLMIL-GEO-426', 'B', 'En el departamento de Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-426-opt-c', 'COLMIL-GEO-426', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-426-opt-d', 'COLMIL-GEO-426', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-427', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué otro nombre tiene el cerro de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-427-opt-a', 'COLMIL-GEO-427', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-427-opt-b', 'COLMIL-GEO-427', 'B', 'Es conocido también como Sumaj Orko.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-427-opt-c', 'COLMIL-GEO-427', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-427-opt-d', 'COLMIL-GEO-427', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-428', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra la Mina Portugalete?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-428-opt-a', 'COLMIL-GEO-428', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-428-opt-b', 'COLMIL-GEO-428', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-428-opt-c', 'COLMIL-GEO-428', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-428-opt-d', 'COLMIL-GEO-428', 'D', 'Se encuentra en Atocha - Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-429', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuen tra la Laguna de Gaiba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-429-opt-a', 'COLMIL-GEO-429', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-429-opt-b', 'COLMIL-GEO-429', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-429-opt-c', 'COLMIL-GEO-429', 'C', 'Se encuentra en el departamento de Santa Cruz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-429-opt-d', 'COLMIL-GEO-429', 'D', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-430', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde está situada la laguna de Tarapacaya?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-430-opt-a', 'COLMIL-GEO-430', 'A', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-430-opt-b', 'COLMIL-GEO-430', 'B', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-430-opt-c', 'COLMIL-GEO-430', 'C', 'Se encuentra en el departamento de Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-430-opt-d', 'COLMIL-GEO-430', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-431', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Quiénes fueron los primitivos habitantes de estas tierras mineras de Oruro en las márgenes del rio Desaguadero y el Lago Poopo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-431-opt-a', 'COLMIL-GEO-431', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-431-opt-b', 'COLMIL-GEO-431', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-431-opt-c', 'COLMIL-GEO-431', 'C', 'Los primeros habitantes fueron los Viscachanis.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-431-opt-d', 'COLMIL-GEO-431', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-432', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde queda el rio Tagarete?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-432-opt-a', 'COLMIL-GEO-432', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-432-opt-b', 'COLMIL-GEO-432', 'B', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-432-opt-c', 'COLMIL-GEO-432', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-432-opt-d', 'COLMIL-GEO-432', 'D', 'Que da en el departamento de Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-433', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué lago está situado cerca de la ciudad de Cochabamba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-433-opt-a', 'COLMIL-GEO-433', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-433-opt-b', 'COLMIL-GEO-433', 'B', 'El lago de La Angostura.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-433-opt-c', 'COLMIL-GEO-433', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-433-opt-d', 'COLMIL-GEO-433', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-434', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es depar tamento que tiene más provincias?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-434-opt-a', 'COLMIL-GEO-434', 'A', 'Es el departamento de La Paz. R.El Rio Paraguay, el Rio Pilcomayo, el Rio Bermejo y el Rio Guadalquivir', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-434-opt-b', 'COLMIL-GEO-434', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-434-opt-c', 'COLMIL-GEO-434', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-434-opt-d', 'COLMIL-GEO-434', 'D', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-435', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los ríos principales de la cuenca del Amazonas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-435-opt-a', 'COLMIL-GEO-435', 'A', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-435-opt-b', 'COLMIL-GEO-435', 'B', 'Los principales ríos son el Rio Madera, Rio Mamore y el Rio Madre de Dios.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-435-opt-c', 'COLMIL-GEO-435', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-435-opt-d', 'COLMIL-GEO-435', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-436', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los principales lagos que se encuentran en el altiplano Boliviano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-436-opt-a', 'COLMIL-GEO-436', 'A', 'Los principales lagos son Titicaca, Lago Poopó y Lago Urus.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-436-opt-b', 'COLMIL-GEO-436', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-436-opt-c', 'COLMIL-GEO-436', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-436-opt-d', 'COLMIL-GEO-436', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-437', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la superficie del lago Titicaca en la parte boliviana?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-437-opt-a', 'COLMIL-GEO-437', 'A', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-437-opt-b', 'COLMIL-GEO-437', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-437-opt-c', 'COLMIL-GEO-437', 'C', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-437-opt-d', 'COLMIL-GEO-437', 'D', 'La superficie del lago Titicaca es de 8.372 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-438', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál era la extensión del Departamento del Litoral?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-438-opt-a', 'COLMIL-GEO-438', 'A', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-438-opt-b', 'COLMIL-GEO-438', 'B', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-438-opt-c', 'COLMIL-GEO-438', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-438-opt-d', 'COLMIL-GEO-438', 'D', 'El litoral tenía una extensión de 120.000 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-439', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuantos Kms2 de territorio patrio se perdieron en la Guerra del Acre?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-439-opt-a', 'COLMIL-GEO-439', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-439-opt-b', 'COLMIL-GEO-439', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-439-opt-c', 'COLMIL-GEO-439', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-439-opt-d', 'COLMIL-GEO-439', 'D', 'Se perdieron 439.700 km2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-440', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué primitivos selváticos poblaban antiguamente las regiones benianas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-440-opt-a', 'COLMIL-GEO-440', 'A', 'Habitaban los Cabineños - Moseteñez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-440-opt-b', 'COLMIL-GEO-440', 'B', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-440-opt-c', 'COLMIL-GEO-440', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-440-opt-d', 'COLMIL-GEO-440', 'D', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-441', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué población indígena habita en las cercanías de la ciudad de Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-441-opt-a', 'COLMIL-GEO-441', 'A', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-441-opt-b', 'COLMIL-GEO-441', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-441-opt-c', 'COLMIL-GEO-441', 'C', 'Habitan los Tinkus.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-441-opt-d', 'COLMIL-GEO-441', 'D', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-442', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué superficie tiene el Departamento de Chuquisaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-442-opt-a', 'COLMIL-GEO-442', 'A', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-442-opt-b', 'COLMIL-GEO-442', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-442-opt-c', 'COLMIL-GEO-442', 'C', 'Tiene una superficie de', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-442-opt-d', 'COLMIL-GEO-442', 'D', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-443', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A qué ciudad se la denomina la ciudad de los cuatro nombres?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-443-opt-a', 'COLMIL-GEO-443', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-443-opt-b', 'COLMIL-GEO-443', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-443-opt-c', 'COLMIL-GEO-443', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-443-opt-d', 'COLMIL-GEO-443', 'D', 'Se lo denomina al departamento de Chuquisaca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-444', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los cerros custodios de la capital?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-444-opt-a', 'COLMIL-GEO-444', 'A', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-444-opt-b', 'COLMIL-GEO-444', 'B', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-444-opt-c', 'COLMIL-GEO-444', 'C', 'El Cerro Churuquella, Cerro Chuquisaca, Cerro Oropeza y Cerro Sucre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-444-opt-d', 'COLMIL-GEO-444', 'D', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-445', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué superficie tiene el departamento de Cochabamba?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-445-opt-a', 'COLMIL-GEO-445', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-445-opt-b', 'COLMIL-GEO-445', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-445-opt-c', 'COLMIL-GEO-445', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-445-opt-d', 'COLMIL-GEO-445', 'D', 'Cochabamba tiene una superficie de 55.631 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-446', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la extensión de su superficie del Departamento de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-446-opt-a', 'COLMIL-GEO-446', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-446-opt-b', 'COLMIL-GEO-446', 'B', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-446-opt-c', 'COLMIL-GEO-446', 'C', 'Santa Cruz tiene una superficie de 370.621 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-446-opt-d', 'COLMIL-GEO-446', 'D', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-447', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En la provincia o´ Connor se encuentra un poblado conocido como el poblado de los 4 nombres cual es este poblado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-447-opt-a', 'COLMIL-GEO-447', 'A', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-447-opt-b', 'COLMIL-GEO-447', 'B', 'El poblado de Villa de San Bernardo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-447-opt-c', 'COLMIL-GEO-447', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-447-opt-d', 'COLMIL-GEO-447', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-448', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la altitud nivel medio del mar de la ciudad de Tarija?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-448-opt-a', 'COLMIL-GEO-448', 'A', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-448-opt-b', 'COLMIL-GEO-448', 'B', 'La altitud es 1.876 mts. Sobre el nivel del mar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-448-opt-c', 'COLMIL-GEO-448', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-448-opt-d', 'COLMIL-GEO-448', 'D', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-449', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué afluentes recibe el Rio Madre de Dios?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-449-opt-a', 'COLMIL-GEO-449', 'A', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-449-opt-b', 'COLMIL-GEO-449', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-449-opt-c', 'COLMIL-GEO-449', 'C', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-449-opt-d', 'COLMIL-GEO-449', 'D', 'Rio Manu, Rio Inanbari.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-450', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuántas provincias, municipios y cantones tiene el Departamento de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-450-opt-a', 'COLMIL-GEO-450', 'A', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-450-opt-b', 'COLMIL-GEO-450', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-450-opt-c', 'COLMIL-GEO-450', 'C', 'El departamento de La Paz cuenta con 20 provincias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-450-opt-d', 'COLMIL-GEO-450', 'D', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-451', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Indique usted cual es la extensión total de territorio perdido?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-451-opt-a', 'COLMIL-GEO-451', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-451-opt-b', 'COLMIL-GEO-451', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-451-opt-c', 'COLMIL-GEO-451', 'C', 'Una extensión de', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-451-opt-d', 'COLMIL-GEO-451', 'D', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-452', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, 'En el gobierno de Melgarejo ¿Cuántos kilómetros de territorio se entregaron al Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-452-opt-a', 'COLMIL-GEO-452', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-452-opt-b', 'COLMIL-GEO-452', 'B', 'Se entregaron 50.730 km2.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-452-opt-c', 'COLMIL-GEO-452', 'C', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-452-opt-d', 'COLMIL-GEO-452', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-453', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la montaña más alta del departamento de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-453-opt-a', 'COLMIL-GEO-453', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-453-opt-b', 'COLMIL-GEO-453', 'B', 'La montaña Illimani.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-453-opt-c', 'COLMIL-GEO-453', 'C', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-453-opt-d', 'COLMIL-GEO-453', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-454', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué fecha declaro la UNESCO, a la ciudad de Sucre patrimonio cultural de la humanidad?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-454-opt-a', 'COLMIL-GEO-454', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-454-opt-b', 'COLMIL-GEO-454', 'B', 'La UNESCO declaro a Chuquisaca como patrimonio cultural de la humanidad el 13 de diciembre de', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-454-opt-c', 'COLMIL-GEO-454', 'C', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-454-opt-d', 'COLMIL-GEO-454', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-455', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '146. ¿Sucre la capital de Bolivia se encuentra a que altura sobre el nivel del mar?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-455-opt-a', 'COLMIL-GEO-455', 'A', 'Sucre se encuentra a 2.790 mts sobre el nivel del mar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-455-opt-b', 'COLMIL-GEO-455', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-455-opt-c', 'COLMIL-GEO-455', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-455-opt-d', 'COLMIL-GEO-455', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-456', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la capital llamada "perla del Acre"?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-456-opt-a', 'COLMIL-GEO-456', 'A', 'Ese nombre recibe el departamento de Cobija.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-456-opt-b', 'COLMIL-GEO-456', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-456-opt-c', 'COLMIL-GEO-456', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-456-opt-d', 'COLMIL-GEO-456', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-457', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Mencione los actuales límites de Bolivia con el Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-457-opt-a', 'COLMIL-GEO-457', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-457-opt-b', 'COLMIL-GEO-457', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-457-opt-c', 'COLMIL-GEO-457', 'C', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-457-opt-d', 'COLMIL-GEO-457', 'D', 'Comienza en Bolpebra sigue por el Rio Acre, Rio Chipamanu, Rio Abuna, Rio Madera, Rio Beni y Rio Mamore.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-458', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Mencione las principales poblaciones limítrofes de Bolivia y el Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-458-opt-a', 'COLMIL-GEO-458', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-458-opt-b', 'COLMIL-GEO-458', 'B', 'Cobija, Fortin Nanaw, Villa Bella, San Matias, Puerto Gutierrez.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-458-opt-c', 'COLMIL-GEO-458', 'C', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-458-opt-d', 'COLMIL-GEO-458', 'D', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-459', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Identificar los hitos actuales entre Argentina y Bolivia de acuerdo al Tratado Eduardo Diez de Medina – Horacio Carrillo del 9 de Julio de 1925?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-459-opt-a', 'COLMIL-GEO-459', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-459-opt-b', 'COLMIL-GEO-459', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-459-opt-c', 'COLMIL-GEO-459', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-459-opt-d', 'COLMIL-GEO-459', 'D', 'Cerro Zapaleri, Cerro Panizo, Cerro Malpaso, Cerro Bermejo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-460', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Explique cuando se estableció los límites actuales con el Paraguay?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-460-opt-a', 'COLMIL-GEO-460', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-460-opt-b', 'COLMIL-GEO-460', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-460-opt-c', 'COLMIL-GEO-460', 'C', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovereca, hasta bahía negra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-460-opt-d', 'COLMIL-GEO-460', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-461', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuáles son los hitos establecidos en los límites actuales con el Paraguay?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-461-opt-a', 'COLMIL-GEO-461', 'A', 'Puesto Esmeralda, Puesto la estrella, Cerro Ustariz, Hito Chovoreca, hasta bahía negra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-461-opt-b', 'COLMIL-GEO-461', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-461-opt-c', 'COLMIL-GEO-461', 'C', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-461-opt-d', 'COLMIL-GEO-461', 'D', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-462', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la importancia de los asentamientos humanos en las fronteras?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-462-opt-a', 'COLMIL-GEO-462', 'A', 'La importancia de los asentamientos humanos en las fronteras era Centrar Soberania.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-462-opt-b', 'COLMIL-GEO-462', 'B', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-462-opt-c', 'COLMIL-GEO-462', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-462-opt-d', 'COLMIL-GEO-462', 'D', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-463', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Determine cuáles son las principales cuencas de Bolivia y cuales las sub-cuencas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-463-opt-a', 'COLMIL-GEO-463', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-463-opt-b', 'COLMIL-GEO-463', 'B', 'Las principales cuencas son: Cuenca del Altiplano Cuenca de la Plata. Cuenca amazónica. Las principales Sub-Cuencas son: Amazonas.- Sub cuenca Rio Acre, Sub cuenca Rio Abuna, sub cuenca Rio Mamore, sub cuenca Rio Beni. De la Plata.- Sub Cuenca Rio Paraguay, Sub Cuenca Rio Bermejo, Sub Cuenca Rio Pilcomayo. Altiplano.- Sub Cuenca Lago Titicaca, Sub Cuenca Rio Desaguadero, Sub Cuenca Lago Poopo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-463-opt-c', 'COLMIL-GEO-463', 'C', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-463-opt-d', 'COLMIL-GEO-463', 'D', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-464', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En cuántos Departamentos, Provincias, Municipios y Cantones de divide Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-464-opt-a', 'COLMIL-GEO-464', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-464-opt-b', 'COLMIL-GEO-464', 'B', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-464-opt-c', 'COLMIL-GEO-464', 'C', 'Bolivia se divide en 9 departamentos, 112 provincias y 339 municipios.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-464-opt-d', 'COLMIL-GEO-464', 'D', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-465', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuántas Provincias, Municipios y Cantones tiene el Departamento de La Paz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-465-opt-a', 'COLMIL-GEO-465', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-465-opt-b', 'COLMIL-GEO-465', 'B', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-465-opt-c', 'COLMIL-GEO-465', 'C', 'La Paz cuenta con 20 provincias y 5 secciones.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-465-opt-d', 'COLMIL-GEO-465', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-466', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cómo se divide Políticamente y Administrativamente el Estado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-466-opt-a', 'COLMIL-GEO-466', 'A', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-466-opt-b', 'COLMIL-GEO-466', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-466-opt-c', 'COLMIL-GEO-466', 'C', 'Políticamente Bolivia se divide en 9 Departamentos, 112 Provincias, 339 Municipios, 311 Secciones,', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-466-opt-d', 'COLMIL-GEO-466', 'D', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-467', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, 'Cantones y 968 Localidades. Administrativamente Bolivia se divide en Gobernadores, Sub Gobernadores y Alcaldes.', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-467-opt-a', 'COLMIL-GEO-467', 'A', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-467-opt-b', 'COLMIL-GEO-467', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-467-opt-c', 'COLMIL-GEO-467', 'C', 'Los sistemas hidrográficos que existen en Bolivia son Ríos, Lagos y Lagunas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-467-opt-d', 'COLMIL-GEO-467', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-468', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentran La poblaciones de Guarayos e Iximas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-468-opt-a', 'COLMIL-GEO-468', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-468-opt-b', 'COLMIL-GEO-468', 'B', 'Se encuentran en los Departamentos de Santa Cruz y Beni.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-468-opt-c', 'COLMIL-GEO-468', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-468-opt-d', 'COLMIL-GEO-468', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-469', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Las serranías que bordean los Valles Cruceños son?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-469-opt-a', 'COLMIL-GEO-469', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-469-opt-b', 'COLMIL-GEO-469', 'B', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-469-opt-c', 'COLMIL-GEO-469', 'C', 'La serranía de Caparus, Serranía de San Lorenzo, Serranía de Corrales, Serranía de Santiago.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-469-opt-d', 'COLMIL-GEO-469', 'D', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-470', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la principal Industria del Departamento de Santa Cruz?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-470-opt-a', 'COLMIL-GEO-470', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-470-opt-b', 'COLMIL-GEO-470', 'B', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-470-opt-c', 'COLMIL-GEO-470', 'C', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-470-opt-d', 'COLMIL-GEO-470', 'D', 'La principal industria de Santa Cruz es la Industria Agrícola.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-471', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué departamento se encontraba la Provincia de Litoral?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-471-opt-a', 'COLMIL-GEO-471', 'A', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-471-opt-b', 'COLMIL-GEO-471', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-471-opt-c', 'COLMIL-GEO-471', 'C', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-471-opt-d', 'COLMIL-GEO-471', 'D', 'El Litoral de encontraba en el departamento de Oruro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-472', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué provincia se encuentran los manantiales del Silala?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-472-opt-a', 'COLMIL-GEO-472', 'A', 'Se encuentra en Nor lipes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-472-opt-b', 'COLMIL-GEO-472', 'B', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-472-opt-c', 'COLMIL-GEO-472', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-472-opt-d', 'COLMIL-GEO-472', 'D', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-473', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué departamento se encuentra las mayores reservas gasíferas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-473-opt-a', 'COLMIL-GEO-473', 'A', 'Las mayores reservas gasíferas se encuentran en el departamento de Tarija.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-473-opt-b', 'COLMIL-GEO-473', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-473-opt-c', 'COLMIL-GEO-473', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-473-opt-d', 'COLMIL-GEO-473', 'D', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-474', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿En qué región de encuentra el parque Nacional Ulla Ulla?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-474-opt-a', 'COLMIL-GEO-474', 'A', 'El Parque Ulla Ulla se encuentra en la provincia Franz Tamayo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-474-opt-b', 'COLMIL-GEO-474', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-474-opt-c', 'COLMIL-GEO-474', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-474-opt-d', 'COLMIL-GEO-474', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-475', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué porcentaje abarca la región amazónica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-475-opt-a', 'COLMIL-GEO-475', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-475-opt-b', 'COLMIL-GEO-475', 'B', 'La región Amazónica abarca un porcentaje de 29% la más extensa en la amazonia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-475-opt-c', 'COLMIL-GEO-475', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-475-opt-d', 'COLMIL-GEO-475', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-476', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuen tra el Parque Nacional Eduardo Abaroa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-476-opt-a', 'COLMIL-GEO-476', 'A', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-476-opt-b', 'COLMIL-GEO-476', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-476-opt-c', 'COLMIL-GEO-476', 'C', 'El parque Nacional Eduardo Abaroa se encuentra en el departamento de Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-476-opt-d', 'COLMIL-GEO-476', 'D', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-477', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué población está alrededor del Lago Titicaca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-477-opt-a', 'COLMIL-GEO-477', 'A', 'Se encuentra la población Aymara - Urus.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-477-opt-b', 'COLMIL-GEO-477', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-477-opt-c', 'COLMIL-GEO-477', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-477-opt-d', 'COLMIL-GEO-477', 'D', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-478', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es la ubicación de BOLPABRA?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-478-opt-a', 'COLMIL-GEO-478', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-478-opt-b', 'COLMIL-GEO-478', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-478-opt-c', 'COLMIL-GEO-478', 'C', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-478-opt-d', 'COLMIL-GEO-478', 'D', 'La ubic ación de BOLPABRA es en Perú - Brasil es un municipio de Bolivia.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-479', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué explota la mina San Cristóbal?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-479-opt-a', 'COLMIL-GEO-479', 'A', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-479-opt-b', 'COLMIL-GEO-479', 'B', 'La mina de San Cristóbal explota Oro.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-479-opt-c', 'COLMIL-GEO-479', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-479-opt-d', 'COLMIL-GEO-479', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-480', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentr an los yacimientos más grandes de hierro?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-480-opt-a', 'COLMIL-GEO-480', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-480-opt-b', 'COLMIL-GEO-480', 'B', 'Los yacimientos más grandes de hierro se encuentran En el MUTUN.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-480-opt-c', 'COLMIL-GEO-480', 'C', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-480-opt-d', 'COLMIL-GEO-480', 'D', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-481', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué mineral se explota del cerro rico de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-481-opt-a', 'COLMIL-GEO-481', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-481-opt-b', 'COLMIL-GEO-481', 'B', 'Del Cerro Rico de Potosí se explota el mineral de "La Plata".', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-481-opt-c', 'COLMIL-GEO-481', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-481-opt-d', 'COLMIL-GEO-481', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-482', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Por qué es conocido Uyuni com o la hija predilecta de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-482-opt-a', 'COLMIL-GEO-482', 'A', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-482-opt-b', 'COLMIL-GEO-482', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-482-opt-c', 'COLMIL-GEO-482', 'C', 'El 7 de julio de 1983 por decreto supremo 19645, el presidente Hernando Siles Suazo nombro hija predilecta por los aportes de su gente a la Guerra del Chaco. R.Bolivia se encuentr a entre la Cuenca Andina y la Cuenca Amazónica.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-482-opt-d', 'COLMIL-GEO-482', 'D', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-483', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué porcentaje abarca la región Andina?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-483-opt-a', 'COLMIL-GEO-483', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-483-opt-b', 'COLMIL-GEO-483', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-483-opt-c', 'COLMIL-GEO-483', 'C', 'La región Andina abarca un porcentaje de 28%.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-483-opt-d', 'COLMIL-GEO-483', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-484', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué porcentaje abarca la región subandina?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-484-opt-a', 'COLMIL-GEO-484', 'A', 'La región Sub - Andina abarca un porcentaje de 17% valles de los yungas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-484-opt-b', 'COLMIL-GEO-484', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-484-opt-c', 'COLMIL-GEO-484', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-484-opt-d', 'COLMIL-GEO-484', 'D', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-485', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Qué porcentaje abarca la región de los Llanos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-485-opt-a', 'COLMIL-GEO-485', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-485-opt-b', 'COLMIL-GEO-485', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-485-opt-c', 'COLMIL-GEO-485', 'C', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-485-opt-d', 'COLMIL-GEO-485', 'D', 'La región de los Llanos abarca un porcentaje de 59% región amazónica, platense y el Gran Chaco. R.El macizo chiquitano se encuentra en el departamento de Santa Cruz. R.Los sistemas Hidrográficos de Bolivia son Cuenca del Amazonas, Cuenca de la Plata y Cuenca Altiplánica. R.El idioma oficial de Bolivia es el quechua, aymara y el castellano. R.La forma de gobierno de Bolivia es Unita rio Representativo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-486', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuántos Kms abarca la totalidad de las fronteras de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-486-opt-a', 'COLMIL-GEO-486', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-486-opt-b', 'COLMIL-GEO-486', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-486-opt-c', 'COLMIL-GEO-486', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-486-opt-d', 'COLMIL-GEO-486', 'D', 'Las fronteras abarca una totalidad de 6.834 km R.Es el tiempo Universal Coordinado (UTC - 4). R.La Sede de Gobierno se encuentra en La Paz.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-487', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿D esde qué año se ha hallado evidencias de ocupación humana en Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-487-opt-a', 'COLMIL-GEO-487', 'A', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-487-opt-b', 'COLMIL-GEO-487', 'B', 'Desde hace 2.000 años antes de cristo.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-487-opt-c', 'COLMIL-GEO-487', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-487-opt-d', 'COLMIL-GEO-487', 'D', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-488', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿D esde qué año Bolivia cambia de Republica a Estado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-488-opt-a', 'COLMIL-GEO-488', 'A', 'Estado Plurinacional, 9 departamentos, 112 provincias, 339 municipios, 311 Secciones, 1384 Cantones y 968 Localidades. Con Argentina 302 km Con Brasil 750 km Con Chile 20 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-488-opt-b', 'COLMIL-GEO-488', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-488-opt-c', 'COLMIL-GEO-488', 'C', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-488-opt-d', 'COLMIL-GEO-488', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-489', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde termina el límite fronterizo actual entre Bolivia Paraguay?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-489-opt-a', 'COLMIL-GEO-489', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-489-opt-b', 'COLMIL-GEO-489', 'B', 'El límite fronterizo entre Bolivia- Paraguay termina en Rio Paraguay.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-489-opt-c', 'COLMIL-GEO-489', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-489-opt-d', 'COLMIL-GEO-489', 'D', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-490', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde comienza el límite fronterizo actual entre Bolivia Paraguay?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-490-opt-a', 'COLMIL-GEO-490', 'A', 'El límite fronterizo entre Bolivia-Paraguay comienza en Puerto Esmeralda.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-490-opt-b', 'COLMIL-GEO-490', 'B', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-490-opt-c', 'COLMIL-GEO-490', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-490-opt-d', 'COLMIL-GEO-490', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-491', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el clima en la zona de los llanos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-491-opt-a', 'COLMIL-GEO-491', 'A', 'La zona de los llanos tiene un clima Tropical.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-491-opt-b', 'COLMIL-GEO-491', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-491-opt-c', 'COLMIL-GEO-491', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-491-opt-d', 'COLMIL-GEO-491', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-492', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el clima en la zona del altiplano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-492-opt-a', 'COLMIL-GEO-492', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-492-opt-b', 'COLMIL-GEO-492', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-492-opt-c', 'COLMIL-GEO-492', 'C', 'La zona del altiplano tiene un clima frígido.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-492-opt-d', 'COLMIL-GEO-492', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-493', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Cuál es el clima en la zona del chaco?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-493-opt-a', 'COLMIL-GEO-493', 'A', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-493-opt-b', 'COLMIL-GEO-493', 'B', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-493-opt-c', 'COLMIL-GEO-493', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-493-opt-d', 'COLMIL-GEO-493', 'D', 'La zona del chaco tiene un clima de altas temperaturas secas. Con Peru 1047 km Con Brasil 3423 km Con Argentina 773 km Con Paraguay 700 km Con Chile 850 km', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-494', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra la caleta Vitor?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-494-opt-a', 'COLMIL-GEO-494', 'A', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-494-opt-b', 'COLMIL-GEO-494', 'B', 'La Caleta Vitor se encuentra en Talcahuano, región Bio Bio (Chile)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-494-opt-c', 'COLMIL-GEO-494', 'C', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-494-opt-d', 'COLMIL-GEO-494', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-495', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde comienza el límite fronterizo actual entre Bolivia Argentina?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-495-opt-a', 'COLMIL-GEO-495', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-495-opt-b', 'COLMIL-GEO-495', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-495-opt-c', 'COLMIL-GEO-495', 'C', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-495-opt-d', 'COLMIL-GEO-495', 'D', 'El límite fronterizo entre Bolivia - Argentina comienza en el Cerro Zapaleri.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-496', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde termina el límite fronterizo actual entre Bolivia Argentina?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-496-opt-a', 'COLMIL-GEO-496', 'A', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-496-opt-b', 'COLMIL-GEO-496', 'B', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-496-opt-c', 'COLMIL-GEO-496', 'C', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-496-opt-d', 'COLMIL-GEO-496', 'D', 'El límite fronterizo entre Bolivia - Argentina termina en Esmeralda.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-497', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde comienza el límite fronterizo actual entre Bolivia Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-497-opt-a', 'COLMIL-GEO-497', 'A', 'El límite fronterizo entre Bolivia - Brasil comienza en Bolpeb ra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-497-opt-b', 'COLMIL-GEO-497', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-497-opt-c', 'COLMIL-GEO-497', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-497-opt-d', 'COLMIL-GEO-497', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-498', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde termina el límite fronterizo actual entre Bolivia Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-498-opt-a', 'COLMIL-GEO-498', 'A', 'El límite fronterizo entre Bolivia – Brasil termina en Bahía Negra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-498-opt-b', 'COLMIL-GEO-498', 'B', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-498-opt-c', 'COLMIL-GEO-498', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-498-opt-d', 'COLMIL-GEO-498', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-499', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde termina el límite fronterizo actual entre Bolivia Chile?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-499-opt-a', 'COLMIL-GEO-499', 'A', 'El límite fronterizo entre Bolivia - Chile termina en Cerro Zapaleri.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-499-opt-b', 'COLMIL-GEO-499', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-499-opt-c', 'COLMIL-GEO-499', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-499-opt-d', 'COLMIL-GEO-499', 'D', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-500', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde comienza el límite fronterizo actual entre Bolivia Chile?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-500-opt-a', 'COLMIL-GEO-500', 'A', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-500-opt-b', 'COLMIL-GEO-500', 'B', 'El límite fronterizo entre Bolivia - Chile comienza en Choquecota. R.El límite fronterizo entre Bolivia-Perú termina en frontera tripartita entre Bolivia Perú y Chile.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-500-opt-c', 'COLMIL-GEO-500', 'C', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-500-opt-d', 'COLMIL-GEO-500', 'D', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-501', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿Dónde comienza el límite fronterizo actual entre Bolivia Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-501-opt-a', 'COLMIL-GEO-501', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-501-opt-b', 'COLMIL-GEO-501', 'B', 'El límite fronterizo entre Bolivia-Perú comienza en fortín bolpebre.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-501-opt-c', 'COLMIL-GEO-501', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-501-opt-d', 'COLMIL-GEO-501', 'D', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-502', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A cuántos metros sobre el nivel del mar se encuentra la región andina en el sudoeste de Bolivia?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-502-opt-a', 'COLMIL-GEO-502', 'A', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-502-opt-b', 'COLMIL-GEO-502', 'B', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-502-opt-c', 'COLMIL-GEO-502', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-502-opt-d', 'COLMIL-GEO-502', 'D', 'La región andina en el sudoeste de Bolivia se encuentra a 6.962 mts sobre el nivel del mar.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-503', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A cuántos metros sobre el nivel del mar se encuentra la región subandina en el centro sur de?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-503-opt-a', 'COLMIL-GEO-503', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-503-opt-b', 'COLMIL-GEO-503', 'B', 'La región Sub-Andina en el centro sur de Bolivia se encuentra a 2.500 mts.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-503-opt-c', 'COLMIL-GEO-503', 'C', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-503-opt-d', 'COLMIL-GEO-503', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-504', 'geo', 'tema-colmil-geo-3', 'colmil-bolivia', 3, 90, '¿A cuántos metros sobre el nivel del mar se encuentra la región de los llanos en el noroeste de?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-504-opt-a', 'COLMIL-GEO-504', 'A', 'La región de los Llanos en el noroeste de Bolivia se encuentra a 400 mts. 212. ¿En que se divide la biodiversidad de especies? R.La biodiversidad se divide en Seres Vivos, Animales, Vegetales o plantas. GEOGRAFIA UNIVERSAL', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-504-opt-b', 'COLMIL-GEO-504', 'B', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-504-opt-c', 'COLMIL-GEO-504', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-504-opt-d', 'COLMIL-GEO-504', 'D', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-505', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué se entiende por rotación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-505-opt-a', 'COLMIL-GEO-505', 'A', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-505-opt-b', 'COLMIL-GEO-505', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-505-opt-c', 'COLMIL-GEO-505', 'C', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-505-opt-d', 'COLMIL-GEO-505', 'D', 'Rotación.- es cuando la tierra da vueltas sobre su propio eje, la tierra tarda 24hrs en hacer su rotación, esto da origen al día y a la noche.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-506', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué se entiende por traslación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-506-opt-a', 'COLMIL-GEO-506', 'A', 'Traslación.- es cuando la tierra gira alrededor del sol en forma constante, la tierra tarda 365 dias en dar una vuelta completa alrededor del sol y esto originan las estaciones del año.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-506-opt-b', 'COLMIL-GEO-506', 'B', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-506-opt-c', 'COLMIL-GEO-506', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-506-opt-d', 'COLMIL-GEO-506', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-507', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuántos continentes está dividido el planeta tierra?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-507-opt-a', 'COLMIL-GEO-507', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-507-opt-b', 'COLMIL-GEO-507', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-507-opt-c', 'COLMIL-GEO-507', 'C', 'La tierra está dividida en 5 continentes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-507-opt-d', 'COLMIL-GEO-507', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-508', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién construyo el Canal de Panamá?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-508-opt-a', 'COLMIL-GEO-508', 'A', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-508-opt-b', 'COLMIL-GEO-508', 'B', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-508-opt-c', 'COLMIL-GEO-508', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-508-opt-d', 'COLMIL-GEO-508', 'D', 'El canal de Panamá fue construido por el país de Estados Unidos de América.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-509', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién trazo la primera Carta Geográfica del Continente Americano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-509-opt-a', 'COLMIL-GEO-509', 'A', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-509-opt-b', 'COLMIL-GEO-509', 'B', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-509-opt-c', 'COLMIL-GEO-509', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-509-opt-d', 'COLMIL-GEO-509', 'D', 'Martin Waldsee Muller.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-510', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es la Cordillera más larga del Mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-510-opt-a', 'COLMIL-GEO-510', 'A', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-510-opt-b', 'COLMIL-GEO-510', 'B', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-510-opt-c', 'COLMIL-GEO-510', 'C', 'La cordillera más larga del mundo es la Cordillera de Los Andes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-510-opt-d', 'COLMIL-GEO-510', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-511', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es la cordillera más importante de Europa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-511-opt-a', 'COLMIL-GEO-511', 'A', 'La cordillera más importante de Europa es Los Alpes.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-511-opt-b', 'COLMIL-GEO-511', 'B', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-511-opt-c', 'COLMIL-GEO-511', 'C', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-511-opt-d', 'COLMIL-GEO-511', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-512', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el desierto más grande del Mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-512-opt-a', 'COLMIL-GEO-512', 'A', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-512-opt-b', 'COLMIL-GEO-512', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-512-opt-c', 'COLMIL-GEO-512', 'C', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-512-opt-d', 'COLMIL-GEO-512', 'D', 'El desierto de Sahara.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-513', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Por qué el Mar Muerto lleva esta denominación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-513-opt-a', 'COLMIL-GEO-513', 'A', 'Se llama porque prácticamente no tiene vida, solo algunas algas el motivo es la cantidad de sales que contiene.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-513-opt-b', 'COLMIL-GEO-513', 'B', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-513-opt-c', 'COLMIL-GEO-513', 'C', '850 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-513-opt-d', 'COLMIL-GEO-513', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-514', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es la montaña más alta del mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-514-opt-a', 'COLMIL-GEO-514', 'A', 'El Everest.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-514-opt-b', 'COLMIL-GEO-514', 'B', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-514-opt-c', 'COLMIL-GEO-514', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-514-opt-d', 'COLMIL-GEO-514', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-515', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Dónde se en cuentra las cataratas de Iguazu?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-515-opt-a', 'COLMIL-GEO-515', 'A', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-515-opt-b', 'COLMIL-GEO-515', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-515-opt-c', 'COLMIL-GEO-515', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-515-opt-d', 'COLMIL-GEO-515', 'D', 'Se encuentra entre la provincia Argentina de Misiones y el estado brasileño de Paraná.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-516', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿En qué país se encuentra las Cataratas del Niagara?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-516-opt-a', 'COLMIL-GEO-516', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-516-opt-b', 'COLMIL-GEO-516', 'B', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-516-opt-c', 'COLMIL-GEO-516', 'C', 'Se encuentra en la zona noroeste de América del Norte, en la frontera de Los E stados Unidos y Canadá.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-516-opt-d', 'COLMIL-GEO-516', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-517', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿En qué país se encuentra la montaña más alta del mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-517-opt-a', 'COLMIL-GEO-517', 'A', 'Se encuentra en La India, Butan, China, Nepal.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-517-opt-b', 'COLMIL-GEO-517', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-517-opt-c', 'COLMIL-GEO-517', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-517-opt-d', 'COLMIL-GEO-517', 'D', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-518', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuáles son las dos islas más importantes del mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-518-opt-a', 'COLMIL-GEO-518', 'A', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-518-opt-b', 'COLMIL-GEO-518', 'B', 'Australia y Sumatra.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-518-opt-c', 'COLMIL-GEO-518', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-518-opt-d', 'COLMIL-GEO-518', 'D', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-519', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el Lago Artificial más grande del Mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-519-opt-a', 'COLMIL-GEO-519', 'A', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-519-opt-b', 'COLMIL-GEO-519', 'B', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-519-opt-c', 'COLMIL-GEO-519', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-519-opt-d', 'COLMIL-GEO-519', 'D', 'El Lago Itaipu (Brasil - Paraguay)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-520', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuántos océanos existen en el mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-520-opt-a', 'COLMIL-GEO-520', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-520-opt-b', 'COLMIL-GEO-520', 'B', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-520-opt-c', 'COLMIL-GEO-520', 'C', 'Existen 5 Océanos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-520-opt-d', 'COLMIL-GEO-520', 'D', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-521', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿D e dónde provienen los nombres de los Océanos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-521-opt-a', 'COLMIL-GEO-521', 'A', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-521-opt-b', 'COLMIL-GEO-521', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-521-opt-c', 'COLMIL-GEO-521', 'C', 'Río Guaporé o Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-521-opt-d', 'COLMIL-GEO-521', 'D', 'Provienen del Griego Atlas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-522', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién descubrió el Rio Amazonas y que países abarca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-522-opt-a', 'COLMIL-GEO-522', 'A', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-522-opt-b', 'COLMIL-GEO-522', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-522-opt-c', 'COLMIL-GEO-522', 'C', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-522-opt-d', 'COLMIL-GEO-522', 'D', 'Descubrió Francisco de Orellana y abarca Perú, Bolivia, Brasil.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-523', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién descubrió el Rio de la Plata y donde se encuentra este rio?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-523-opt-a', 'COLMIL-GEO-523', 'A', 'Descubrió el Piloto Mayor Juan Díaz de Solís.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-523-opt-b', 'COLMIL-GEO-523', 'B', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-523-opt-c', 'COLMIL-GEO-523', 'C', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-523-opt-d', 'COLMIL-GEO-523', 'D', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-524', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Dónde está situado el lugar denominado el Valle de la Muerte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-524-opt-a', 'COLMIL-GEO-524', 'A', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-524-opt-b', 'COLMIL-GEO-524', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-524-opt-c', 'COLMIL-GEO-524', 'C', 'El valle de la muerte está situad o en Los Yungas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-524-opt-d', 'COLMIL-GEO-524', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-525', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el rio más largo del mundo y donde desemboca?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-525-opt-a', 'COLMIL-GEO-525', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-525-opt-b', 'COLMIL-GEO-525', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-525-opt-c', 'COLMIL-GEO-525', 'C', 'El Rio Amazonas, y desemboca en el océano Atlántico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-525-opt-d', 'COLMIL-GEO-525', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-526', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Por qué el Mar Rojo lleva esta denominación?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-526-opt-a', 'COLMIL-GEO-526', 'A', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-526-opt-b', 'COLMIL-GEO-526', 'B', 'Por los efectos de los rayos solares refleja rayos rojos. R.El mar Índico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-526-opt-c', 'COLMIL-GEO-526', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-526-opt-d', 'COLMIL-GEO-526', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-527', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama el viento local del Norte de los Alpes seco y huracanado?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-527-opt-a', 'COLMIL-GEO-527', 'A', 'Se llama Tifón.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-527-opt-b', 'COLMIL-GEO-527', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-527-opt-c', 'COLMIL-GEO-527', 'C', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-527-opt-d', 'COLMIL-GEO-527', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-528', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿En qué rio vierte sus aguas el Manzanares?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-528-opt-a', 'COLMIL-GEO-528', 'A', 'En el Rio Tayo (España)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-528-opt-b', 'COLMIL-GEO-528', 'B', 'Río Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-528-opt-c', 'COLMIL-GEO-528', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-528-opt-d', 'COLMIL-GEO-528', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-529', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Dónde se encuentra Pichincha?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-529-opt-a', 'COLMIL-GEO-529', 'A', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-529-opt-b', 'COLMIL-GEO-529', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-529-opt-c', 'COLMIL-GEO-529', 'C', 'Se encuentra en Potosí.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-529-opt-d', 'COLMIL-GEO-529', 'D', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-530', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, 'En la región de los grandes lagos americanos. ¿Cuál es el que está más al Norte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-530-opt-a', 'COLMIL-GEO-530', 'A', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-530-opt-b', 'COLMIL-GEO-530', 'B', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-530-opt-c', 'COLMIL-GEO-530', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-530-opt-d', 'COLMIL-GEO-530', 'D', 'El Lago Titicaca.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-531', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama la fase lunar Luna Nueva?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-531-opt-a', 'COLMIL-GEO-531', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-531-opt-b', 'COLMIL-GEO-531', 'B', 'Se llama fase Naciente.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-531-opt-c', 'COLMIL-GEO-531', 'C', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-531-opt-d', 'COLMIL-GEO-531', 'D', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-532', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué nombre recibe el punto de la Elíptica más cercana al sol?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-532-opt-a', 'COLMIL-GEO-532', 'A', 'Es llamado verano.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-532-opt-b', 'COLMIL-GEO-532', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-532-opt-c', 'COLMIL-GEO-532', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-532-opt-d', 'COLMIL-GEO-532', 'D', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-533', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el primer país del mundo productor de Plata?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-533-opt-a', 'COLMIL-GEO-533', 'A', 'Es el país de México.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-533-opt-b', 'COLMIL-GEO-533', 'B', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-533-opt-c', 'COLMIL-GEO-533', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-533-opt-d', 'COLMIL-GEO-533', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-534', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama la línea que une puntos de igual profundidad en los mares?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-534-opt-a', 'COLMIL-GEO-534', 'A', 'Se llama ISOLINEA.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-534-opt-b', 'COLMIL-GEO-534', 'B', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-534-opt-c', 'COLMIL-GEO-534', 'C', 'Nevado Illimani', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-534-opt-d', 'COLMIL-GEO-534', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-535', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿D e qué rio es afluente el JABALÓ N?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-535-opt-a', 'COLMIL-GEO-535', 'A', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-535-opt-b', 'COLMIL-GEO-535', 'B', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-535-opt-c', 'COLMIL-GEO-535', 'C', 'Salar de Uyuni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-535-opt-d', 'COLMIL-GEO-535', 'D', 'España es afluente del Rio Guadiana.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-536', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qui én fue el primero que alcanzo el Polo Norte en 1909?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-536-opt-a', 'COLMIL-GEO-536', 'A', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-536-opt-b', 'COLMIL-GEO-536', 'B', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-536-opt-c', 'COLMIL-GEO-536', 'C', 'Fue Robert Peary.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-536-opt-d', 'COLMIL-GEO-536', 'D', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-537', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿En qué sierra nace el Guadalquivir?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-537-opt-a', 'COLMIL-GEO-537', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-537-opt-b', 'COLMIL-GEO-537', 'B', 'Nace en Tarija.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-537-opt-c', 'COLMIL-GEO-537', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-537-opt-d', 'COLMIL-GEO-537', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-538', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama una especie de cuadricula que forman los Meridianos y Paralelos?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-538-opt-a', 'COLMIL-GEO-538', 'A', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-538-opt-b', 'COLMIL-GEO-538', 'B', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-538-opt-c', 'COLMIL-GEO-538', 'C', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-538-opt-d', 'COLMIL-GEO-538', 'D', 'Se llaman Husos.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-539', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué significa el Meridian o d Greenwich?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-539-opt-a', 'COLMIL-GEO-539', 'A', 'Es una línea imaginaria que une los polos y divide la tierra en dos circunferencias.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-539-opt-b', 'COLMIL-GEO-539', 'B', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-539-opt-c', 'COLMIL-GEO-539', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-539-opt-d', 'COLMIL-GEO-539', 'D', 'Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-540', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué significa la línea del Ecuador?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-540-opt-a', 'COLMIL-GEO-540', 'A', 'Es plano imaginario que divide la tierra en 2 hemisferios norte y sur.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-540-opt-b', 'COLMIL-GEO-540', 'B', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-540-opt-c', 'COLMIL-GEO-540', 'C', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-540-opt-d', 'COLMIL-GEO-540', 'D', 'Cerro Rico de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-541', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama el conjunto de tierras cuya s aguas van al mismo Mar?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-541-opt-a', 'COLMIL-GEO-541', 'A', 'Son llamadas Cuencas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-541-opt-b', 'COLMIL-GEO-541', 'B', 'Río Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-541-opt-c', 'COLMIL-GEO-541', 'C', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-541-opt-d', 'COLMIL-GEO-541', 'D', '1.098.581 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-542', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué ríos pasan por Huelva formando una es pecie de Península?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-542-opt-a', 'COLMIL-GEO-542', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-542-opt-b', 'COLMIL-GEO-542', 'B', 'Rio Everest', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-542-opt-c', 'COLMIL-GEO-542', 'C', 'Zona Subandina o Valles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-542-opt-d', 'COLMIL-GEO-542', 'D', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-543', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién descubrió Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-543-opt-a', 'COLMIL-GEO-543', 'A', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-543-opt-b', 'COLMIL-GEO-543', 'B', 'Nevado Huayna Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-543-opt-c', 'COLMIL-GEO-543', 'C', 'El comandante militar Pedro Alvares Cabral.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-543-opt-d', 'COLMIL-GEO-543', 'D', 'Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-544', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿En tre qué países hace frontera el Rio Grande del Norte?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-544-opt-a', 'COLMIL-GEO-544', 'A', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-544-opt-b', 'COLMIL-GEO-544', 'B', 'Río Mamoré', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-544-opt-c', 'COLMIL-GEO-544', 'C', 'Cordillera Oriental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-544-opt-d', 'COLMIL-GEO-544', 'D', 'CEPRA', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-545', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cómo se llama el Puerto de la Capital del Perú?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-545-opt-a', 'COLMIL-GEO-545', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-545-opt-b', 'COLMIL-GEO-545', 'B', 'Puerto Callao.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-545-opt-c', 'COLMIL-GEO-545', 'C', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-545-opt-d', 'COLMIL-GEO-545', 'D', '3.423 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-546', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Quién mandaba la expedición que exploro el Amazonas?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-546-opt-a', 'COLMIL-GEO-546', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-546-opt-b', 'COLMIL-GEO-546', 'B', 'Francisco de Orellana.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-546-opt-c', 'COLMIL-GEO-546', 'C', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-546-opt-d', 'COLMIL-GEO-546', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-547', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el túnel más largo del Mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-547-opt-a', 'COLMIL-GEO-547', 'A', 'Cuenca del Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-547-opt-b', 'COLMIL-GEO-547', 'B', 'Cordillera Occidental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-547-opt-c', 'COLMIL-GEO-547', 'C', 'El túnel San Gotardo alcanza 57 km de longitud. (ITALIA)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-547-opt-d', 'COLMIL-GEO-547', 'D', 'Cuenca del Desaguadero', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-548', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Qué nombre recibe la disminución del caudal de los Ríos en Verano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-548-opt-a', 'COLMIL-GEO-548', 'A', 'Régimen Fluvial.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-548-opt-b', 'COLMIL-GEO-548', 'B', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-548-opt-c', 'COLMIL-GEO-548', 'C', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-548-opt-d', 'COLMIL-GEO-548', 'D', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-549', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál de estas ciudades está más al norte en Chile? ¿Santiago, Valdivia, Iquique, Antofagasta y Concepción?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-549-opt-a', 'COLMIL-GEO-549', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-549-opt-b', 'COLMIL-GEO-549', 'B', '1.265.188 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-549-opt-c', 'COLMIL-GEO-549', 'C', 'Lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-549-opt-d', 'COLMIL-GEO-549', 'D', 'La Ciudad de Antofagasta.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-550', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es el Lago más Profundo del Mundo?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-550-opt-a', 'COLMIL-GEO-550', 'A', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-550-opt-b', 'COLMIL-GEO-550', 'B', 'El Lago Baikal (Asia)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-550-opt-c', 'COLMIL-GEO-550', 'C', 'Nevado Sajama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-550-opt-d', 'COLMIL-GEO-550', 'D', 'Río Beni', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-551', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Dónde está el Yacimiento más importante de Oro?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-551-opt-a', 'COLMIL-GEO-551', 'A', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-551-opt-b', 'COLMIL-GEO-551', 'B', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-551-opt-c', 'COLMIL-GEO-551', 'C', '2.363.769 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-551-opt-d', 'COLMIL-GEO-551', 'D', 'En Sudáfrica Up Vaa River', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-552', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿A qué rio se une el Amazonas en la Isla de Narajó?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-552-opt-a', 'COLMIL-GEO-552', 'A', 'Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-552-opt-b', 'COLMIL-GEO-552', 'B', 'Zona de los Llanos u Oriente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-552-opt-c', 'COLMIL-GEO-552', 'C', 'Cuenca Altiplánica o Endorreica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-552-opt-d', 'COLMIL-GEO-552', 'D', 'Al Antártico.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('COLMIL-GEO-553', 'geo', 'tema-colmil-geo-11', 'colmil-bolivia', 3, 90, '¿Cuál es la montaña más alta de Sud América?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-553-opt-a', 'COLMIL-GEO-553', 'A', 'Montaña Aconcagua (Argentina)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-553-opt-b', 'COLMIL-GEO-553', 'B', 'Zona Andina o Altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-553-opt-c', 'COLMIL-GEO-553', 'C', 'Cuenca del Amazonas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('COLMIL-GEO-553-opt-d', 'COLMIL-GEO-553', 'D', '1.047 km', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-001', 'geo', 'tema-colmil-geo-12', 'colmil-bolivia', 3, 90, '¿Con qué superficie territorial total nació Bolivia a la vida independiente en 1825 y cuál es su extensión territorial actual? (Guía de Admisión)', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-001-opt-a', 'MIL-GEO-001', 'A', 'Nació con 2.363.769 km² y su superficie actual es de 1.098.581 km²', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-001-opt-b', 'MIL-GEO-001', 'B', 'Nació con 1.500.000 km² y su superficie actual es de 1.000.000 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-001-opt-c', 'MIL-GEO-001', 'C', 'Nació con 3.000.000 km² y su superficie actual es de 1.200.000 km²', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-001-opt-d', 'MIL-GEO-001', 'D', 'Nació con 1.098.581 km² y no sufrió modificaciones limítrofes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-002', 'geo', 'tema-colmil-geo-1', 'colmil-bolivia', 3, 90, '¿Cuáles son las tres grandes cuencas hidrográficas en las que se divide el territorio boliviano?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-002-opt-a', 'MIL-GEO-002', 'A', 'Cuenca del Amazonas (Norte), Cuenca del Plata (Sur) y Cuenca Cerrada o Endorreica (Altiplano)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-002-opt-b', 'MIL-GEO-002', 'B', 'Cuenca del Pacífico, Cuenca del Atlántico y Cuenca del Orinoco', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-002-opt-c', 'MIL-GEO-002', 'C', 'Cuenca del Desaguadero, Cuenca del Pilcomayo y Cuenca del Bermejo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-002-opt-d', 'MIL-GEO-002', 'D', 'Cuenca Oriental, Cuenca Occidental y Cuenca del Chaco', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-003', 'geo', 'tema-colmil-geo-13', 'colmil-bolivia', 3, 90, '¿Cuál es la cumbre o elevación orográfica más alta del territorio boliviano y en qué departamento se ubica?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-003-opt-a', 'MIL-GEO-003', 'A', 'Nevado Sajama (6.542 m s.n.m.), en el departamento de Oruro', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-003-opt-b', 'MIL-GEO-003', 'B', 'Nevado Illimani (6.462 m s.n.m.), en el departamento de La Paz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-003-opt-c', 'MIL-GEO-003', 'C', 'Cerro Rico (4.824 m s.n.m.), en el departamento de Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-003-opt-d', 'MIL-GEO-003', 'D', 'Nevado Huayna Potosí (6.088 m s.n.m.), en el departamento de Cochabamba', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-004', 'geo', 'tema-colmil-geo-4', 'colmil-bolivia', 3, 90, 'En la geografía física del departamento de Chuquisaca, la capital constitucional Sucre se asienta en los valles interandinos sobre la cabecera de la cuenca del:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-004-opt-a', 'MIL-GEO-004', 'A', 'Río Cachimayo (afluente de la Cuenca del Plata vía Río Pilcomayo)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-004-opt-b', 'MIL-GEO-004', 'B', 'Río Mamoré (Cuenca del Amazonas)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-004-opt-c', 'MIL-GEO-004', 'C', 'Río Desaguadero (Cuenca Lacustre)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-004-opt-d', 'MIL-GEO-004', 'D', 'Río Beni (Cuenca del Norte)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-005', 'geo', 'tema-colmil-geo-7', 'colmil-bolivia', 3, 90, '¿Cuál es el salar continuo y alto más grande del planeta ubicado en el sudoeste del departamento de Potosí?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-005-opt-a', 'MIL-GEO-005', 'A', 'Salar de Uyuni (con más de 10.500 km² de costra salina y reservas estratégicas de litio)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-005-opt-b', 'MIL-GEO-005', 'B', 'Salar de Coipasa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-005-opt-c', 'MIL-GEO-005', 'C', 'Salar de Atacama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-005-opt-d', 'MIL-GEO-005', 'D', 'Salar de Chiguana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-006', 'geo', 'tema-colmil-geo-8', 'colmil-bolivia', 3, 90, 'El departamento de Santa Cruz es el más extenso de Bolivia. ¿Cuáles son sus dos provincias biogeográficas y fisiográficas dominantes?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-006-opt-a', 'MIL-GEO-006', 'A', 'La Llanura Chaco-Beniana y el Escudo Precámbrico Brasileño (Chiquitanía)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-006-opt-b', 'MIL-GEO-006', 'B', 'La Puna Árida y los Valles Mesotérmicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-006-opt-c', 'MIL-GEO-006', 'C', 'El Macizo Andino y la Cordillera Real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-006-opt-d', 'MIL-GEO-006', 'D', 'La Selva de Yungas y el Lago Poopó', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-007', 'geo', 'tema-colmil-geo-5', 'colmil-bolivia', 3, 90, '¿Cómo se denomina la imponente cordillera que delimita el valle central de Cochabamba por el norte y noroeste?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-007-opt-a', 'MIL-GEO-007', 'A', 'Cordillera del Tunari', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-007-opt-b', 'MIL-GEO-007', 'B', 'Cordillera de Apolobamba', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-007-opt-c', 'MIL-GEO-007', 'C', 'Serranía de San Simón', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-007-opt-d', 'MIL-GEO-007', 'D', 'Cordillera de los Frailes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-008', 'geo', 'tema-colmil-geo-9', 'colmil-bolivia', 3, 90, 'En la geografía económica y energética de Tarija, ¿en qué provincia fisiográfica y geográfica se concentran los megacampos gasíferos de San Alberto y Margarita?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-008-opt-a', 'MIL-GEO-008', 'A', 'La faja Subandina del Gran Chaco (Serranías de Aguaragüe y Caipipendi)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-008-opt-b', 'MIL-GEO-008', 'B', 'El Valle Central de San Lorenzo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-008-opt-c', 'MIL-GEO-008', 'C', 'La Cordillera de Sama', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-008-opt-d', 'MIL-GEO-008', 'D', 'El Altiplano de Yunchará', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-009', 'geo', 'tema-colmil-geo-2', 'colmil-bolivia', 3, 90, 'El departamento de Pando se caracteriza por su clima cálido y selva húmeda tropical. ¿Qué dos grandes ríos internacionales sirven de límite natural con Brasil?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-009-opt-a', 'MIL-GEO-009', 'A', 'Río Acre (norte) y Río Abuná (noreste)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-009-opt-b', 'MIL-GEO-009', 'B', 'Río Paraguay y Río Pilcomayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-009-opt-c', 'MIL-GEO-009', 'C', 'Río Guaporé y Río Iténez', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-009-opt-d', 'MIL-GEO-009', 'D', 'Río Mauri y Río Lauca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-010', 'geo', 'tema-colmil-geo-10', 'colmil-bolivia', 3, 90, 'En Geografía Universal (Contenido Mínimo Oficial), ¿cuál es el océano más extenso y profundo del planeta?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-010-opt-a', 'MIL-GEO-010', 'A', 'Océano Pacífico (cubre más de 165 millones de km² y alberga la Fosa de las Marianas)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-010-opt-b', 'MIL-GEO-010', 'B', 'Océano Atlántico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-010-opt-c', 'MIL-GEO-010', 'C', 'Océano Índico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-010-opt-d', 'MIL-GEO-010', 'D', 'Océano Glacial Ártico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-011', 'geo', 'tema-colmil-geo-12', 'colmil-bolivia', 3, 90, '¿Cuál es el país vecino con el cual Bolivia comparte su frontera terrestre y fluvial más extensa?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-011-opt-a', 'MIL-GEO-011', 'A', 'Brasil (3.423 km de límite internacional)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-011-opt-b', 'MIL-GEO-011', 'B', 'Perú (1.071 km)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-011-opt-c', 'MIL-GEO-011', 'C', 'Argentina (832 km)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-011-opt-d', 'MIL-GEO-011', 'D', 'Paraguay (750 km)', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-GEO-012', 'geo', 'tema-colmil-geo-6', 'colmil-bolivia', 3, 90, 'El Lago Poopó, receptor histórico de las aguas del Lago Titicaca a través del río Desaguadero, se ubica enteramente en el departamento de:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-012-opt-a', 'MIL-GEO-012', 'A', 'Oruro', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-012-opt-b', 'MIL-GEO-012', 'B', 'La Paz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-012-opt-c', 'MIL-GEO-012', 'C', 'Potosí', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-GEO-012-opt-d', 'MIL-GEO-012', 'D', 'Cochabamba', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
