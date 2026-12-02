-- ============================================================================
-- SELAH SUPABASE: PSICOTÉCNICO: DOMINÓ Y ROTACIONES (COLMIL)
-- Código de Materia: 'psi' | Total Reactivos: 3
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE PSICOTÉCNICO: DOMINÓ Y ROTACIONES (COLMIL)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-psi-1', 'psi', 'Matrices Progresivas', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-psi-2', 'psi', 'Rotaciones Espaciales', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-colmil-psi-3', 'psi', 'Series De Domin', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (3 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-PSI-001', 'psi', 'tema-colmil-psi-2', 'colmil-bolivia', 3, 90, 'Una figura geométrica asimétrica orientada hacia el Norte gira 90° en sentido horario y posteriormente 180°. ¿Cuál es su orientación final respecto a la posición inicial?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-001-opt-a', 'MIL-PSI-001', 'A', 'Hacia el Oeste (giro acumulado de 270°)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-001-opt-b', 'MIL-PSI-001', 'B', 'Hacia el Este', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-001-opt-c', 'MIL-PSI-001', 'C', 'Hacia el Sur', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-001-opt-d', 'MIL-PSI-001', 'D', 'Vuelve al Norte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-PSI-002', 'psi', 'tema-colmil-psi-3', 'colmil-bolivia', 3, 90, 'En la serie cíclica de dominó militar: [4] ➔ [5] ➔ [6] ➔ [?]. ¿Qué valor sigue reglamentariamente?', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-002-opt-a', 'MIL-PSI-002', 'A', '0 (Blanca)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-002-opt-b', 'MIL-PSI-002', 'B', '7', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-002-opt-c', 'MIL-PSI-002', 'C', '1', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-002-opt-d', 'MIL-PSI-002', 'D', '4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('MIL-PSI-003', 'psi', 'tema-colmil-psi-1', 'colmil-bolivia', 3, 90, 'Si una fila de matrices presenta: [Círculo blanco] ➔ [Círculo con punto central] ➔ [Círculo completamente negro]. La regla de progresión evaluada es:', 'Tacha los distractores que exageran o introducen datos inventados.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-003-opt-a', 'MIL-PSI-003', 'A', 'Incremento progresivo de densidad de sombreado interno', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-003-opt-b', 'MIL-PSI-003', 'B', 'Reducción de tamaño del diámetro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-003-opt-c', 'MIL-PSI-003', 'C', 'Giro angular constante', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('MIL-PSI-003-opt-d', 'MIL-PSI-003', 'D', 'Multiplicación aleatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
