-- ============================================================================
-- SELAH SUPABASE: CONOCIMIENTOS GENERALES Y LEY 070 (ESFM)
-- Código de Materia: 'his_bol' | Total Reactivos: 111
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE CONOCIMIENTOS GENERALES Y LEY 070 (ESFM)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-1', 'his_bol', 'Biología', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-2', 'his_bol', 'Filosofía', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-3', 'his_bol', 'Física', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-4', 'his_bol', 'Geografía', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-5', 'his_bol', 'Historia de Bolivia', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-6', 'his_bol', 'Lenguaje y Literatura', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-7', 'his_bol', 'Ley 070 Avelino Siñani y Realidad del País', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-8', 'his_bol', 'Matemática', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-9', 'his_bol', 'Psicología', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-10', 'his_bol', 'Química', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-his_bol-11', 'his_bol', 'Técnica Tecnológica', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (111 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-001', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'Un cuerpo se desplaza en línea recta recorriendo distancias iguales en intervalos de tiempo iguales. Desde la cinemática, ¿qué característica define este tipo de movimiento?', 'En el movimiento rectilíneo uniforme (MRU), la velocidad permanece constante tanto en magnitud como en dirección, lo que implica que el cuerpo recorre distancias iguales en tiempos iguales. Desde la cinemática, este tipo de movimiento se caracteriza por una aceleración nula, ya que no hay cambio en la velocidad. El MRU constituye un modelo básico que permite analizar el movimiento sin considerar fuerzas que modifiquen la rapidez del cuerpo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-001-opt-a', 'CG-FIS-001', 'A', 'Velocidad constante y aceleración nula a lo largo de toda la trayectoria', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-001-opt-b', 'CG-FIS-001', 'B', 'Aceleración constante positiva proporcional a la distancia recorrida', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-001-opt-c', 'CG-FIS-001', 'C', 'Rapidez variable con aceleración tangencial constante', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-001-opt-d', 'CG-FIS-001', 'D', 'Velocidad media nula con vector desplazamiento continuo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-002', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En física, la aceleración es una magnitud fundamental para describir el movimiento. ¿Qué expresa correctamente el concepto de aceleración?', 'La aceleración es una magnitud vectorial que mide la variación de la velocidad con respecto al tiempo, ya sea en magnitud, dirección o sentido. Esto significa que un cuerpo puede estar acelerado, aunque mantenga una rapidez constante si cambia de dirección. La aceleración permite comprender cómo evolucionan los movimientos y es clave para analizar situaciones donde actúan fuerzas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-002-opt-a', 'CG-FIS-002', 'A', 'La variación del vector velocidad con respecto al tiempo transcurrido', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-002-opt-b', 'CG-FIS-002', 'B', 'La distancia total recorrida dividida entre el cuadrado del tiempo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-002-opt-c', 'CG-FIS-002', 'C', 'La masa de un cuerpo multiplicada por la distancia recorrida', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-002-opt-d', 'CG-FIS-002', 'D', 'El cambio en la posición de una partícula manteniendo la rapidez fija', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-003', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'Un objeto cae verticalmente bajo la acción exclusiva de la gravedad, despreciando la resistencia del aire. ¿Qué tipo de movimiento describe esta situación?', 'La caída libre es un ejemplo de movimiento uniformemente acelerado, ya que el objeto experimenta una aceleración constante debida a la gravedad. En este tipo de movimiento, la velocidad cambia de manera uniforme con el tiempo. Este modelo permite describir matemáticamente el movimiento vertical y comprender la influencia de la gravedad en los cuerpos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-003-opt-a', 'CG-FIS-003', 'A', 'Movimiento rectilíneo uniformemente acelerado con aceleración constante g', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-003-opt-b', 'CG-FIS-003', 'B', 'Movimiento rectilíneo uniforme con velocidad constante de caída', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-003-opt-c', 'CG-FIS-003', 'C', 'Movimiento con aceleración nula y energía potencial constante', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-003-opt-d', 'CG-FIS-003', 'D', 'Movimiento oscilatorio amortiguado por la gravedad local', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-004', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'La primera ley de Newton establece una condición fundamental sobre el estado de movimiento de los cuerpos. ¿Qué afirma esta ley?', 'La primera ley de Newton, también llamada ley de la inercia, establece que un cuerpo conserva su estado de reposo o de movimiento rectilíneo uniforme mientras la fuerza neta que actúa sobre él sea cero. Este principio introduce la idea de que no se necesita una fuerza para mantener el movimiento, sino para modificarlo, corrigiendo concepciones intuitivas erróneas sobre el movimiento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-004-opt-a', 'CG-FIS-004', 'A', 'Un cuerpo conserva su estado de reposo o movimiento rectilíneo uniforme si la fuerza neta externa es nula', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-004-opt-b', 'CG-FIS-004', 'B', 'La fuerza aplicada sobre un cuerpo es proporcional al producto de su masa por su aceleración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-004-opt-c', 'CG-FIS-004', 'C', 'A toda fuerza de acción le corresponde una reacción de igual magnitud y sentido idéntico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-004-opt-d', 'CG-FIS-004', 'D', 'Todo cuerpo en movimiento tiende naturalmente al reposo absoluto sin importar las fuerzas aplicadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-005', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'La inercia es una propiedad fundamental de la materia. ¿Cómo se define correctamente?', 'La inercia es la propiedad que tienen los cuerpos de oponerse a cambios en su estado de reposo o de movimiento. Cuanto mayor es la masa de un cuerpo, mayor es su inercia. Este concepto está directamente relacionado con la primera ley de Newton y permite comprender por qué los objetos no modifican espontáneamente su movimiento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-005-opt-a', 'CG-FIS-005', 'A', 'La propiedad de los cuerpos de oponerse a modificaciones en su estado de reposo o de movimiento', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-005-opt-b', 'CG-FIS-005', 'B', 'La atracción gravitatoria que ejerce la Tierra sobre la masa de los objetos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-005-opt-c', 'CG-FIS-005', 'C', 'La fuerza de fricción que detiene el desplazamiento en superficies rugosas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-005-opt-d', 'CG-FIS-005', 'D', 'La cantidad de energía térmica almacenada en la estructura molecular', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-006', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'Según la segunda ley de Newton, la aceleración que adquiere un cuerpo depende de:', 'La segunda ley de Newton establece que la aceleración de un cuerpo es directamente proporcional a la fuerza neta que actúa sobre él e inversamente proporcional a su masa. Matemáticamente se expresa como F = m·a. Este principio permite cuantificar cómo las fuerzas modifican el movimiento y constituye una base esencial para el análisis dinámico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-006-opt-a', 'CG-FIS-006', 'A', 'La fuerza neta que actúa sobre él de forma directa y de su masa de forma inversa', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-006-opt-b', 'CG-FIS-006', 'B', 'La velocidad inicial multiplicada por la densidad del material', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-006-opt-c', 'CG-FIS-006', 'C', 'El volumen del cuerpo y la gravedad del planeta exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-006-opt-d', 'CG-FIS-006', 'D', 'La energía cinética transferida dividida entre el tiempo al cuadrado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-007', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En el estudio de la dinámica, la Física analiza las causas que producen cambios en el movimiento de los cuerpos y en su forma. En este marco, ¿cuál de las siguientes opciones define de manera más adecuada el concepto de fuerza, considerando su efecto sobre los cuerpos y su papel en la explicación de los fenómenos físicos?', 'Desde la Física, la fuerza se entiende como una interacción entre cuerpos que tiene la capacidad de modificar su estado de movimiento —provocando aceleraciones, cambios de dirección o variaciones de rapidez— o de producir deformaciones en su estructura. Este concepto se fundamenta en las leyes de Newton, que establecen que los cambios en el movimiento no ocurren de manera espontánea, sino como resultado de la acción de fuerzas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-007-opt-a', 'CG-FIS-007', 'A', 'Una interacción entre cuerpos con capacidad de modificar el estado de movimiento o producir deformaciones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-007-opt-b', 'CG-FIS-007', 'B', 'La propiedad interna que acumulan los cuerpos cuando adquieren una velocidad elevada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-007-opt-c', 'CG-FIS-007', 'C', 'Una sustancia invisible que los objetos transmiten durante una colisión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-007-opt-d', 'CG-FIS-007', 'D', 'La energía total que se destruye cuando una masa entra en contacto con otra', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-008', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, '¿En cuál de las siguientes situaciones se realiza trabajo mecánico desde el punto de vista de la Física?', 'El trabajo mecánico se produce cuando una fuerza aplicada sobre un cuerpo genera un desplazamiento en la dirección de la fuerza, lo que da lugar a una transferencia de energía. Si no existe desplazamiento, como ocurre cuando un objeto permanece inmóvil a pesar de la acción de una fuerza, no se realiza trabajo mecánico desde el punto de vista físico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-008-opt-a', 'CG-FIS-008', 'A', 'Cuando una fuerza aplicada sobre un cuerpo produce un desplazamiento en la dirección de la fuerza', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-008-opt-b', 'CG-FIS-008', 'B', 'Cuando se empuja un muro de concreto sin lograr moverlo de su posición', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-008-opt-c', 'CG-FIS-008', 'C', 'Cuando una persona sostiene en reposo una maleta pesada durante media hora', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-008-opt-d', 'CG-FIS-008', 'D', 'Cuando un satélite orbita en el vacío sin aceleración tangencial neta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-009', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En Física, el principio de conservación de la energía permite explicar el comportamiento de los sistemas físicos. Según este principio, ¿cuál de las siguientes afirmaciones es correcta?', 'El principio de conservación de la energía establece que la energía total de un sistema aislado permanece constante, independientemente de los cambios que experimente dicho sistema. En los procesos físicos, la energía puede transformarse entre diferentes formas (como energía potencial, cinética, térmica o eléctrica), pero la cantidad total se mantiene invariable.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-009-opt-a', 'CG-FIS-009', 'A', 'La energía total de un sistema aislado permanece constante y solo se transforma entre diferentes formas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-009-opt-b', 'CG-FIS-009', 'B', 'La energía mecánica se destruye por completo al generarse calor por fricción', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-009-opt-c', 'CG-FIS-009', 'C', 'La energía cinética puede crearse espontáneamente a partir de fuerzas nulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-009-opt-d', 'CG-FIS-009', 'D', 'La energía potencial solo existe en sistemas abiertos sometidos a calor externo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-010', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'Un objeto se mueve sin rozamiento bajo la acción exclusiva de fuerzas conservativas. ¿Qué ocurre con su energía mecánica total?', 'Cuando un sistema está sometido únicamente a fuerzas conservativas, como la fuerza gravitatoria o elástica, la energía mecánica total se conserva. Esto significa que la suma de la energía cinética y la energía potencial permanece constante, aunque cada una pueda variar individualmente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-010-opt-a', 'CG-FIS-010', 'A', 'Permanece constante, conservándose la suma de la energía cinética y potencial', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-010-opt-b', 'CG-FIS-010', 'B', 'Aumenta linealmente a medida que transcurre el tiempo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-010-opt-c', 'CG-FIS-010', 'C', 'Disminuye gradualmente debido a la aceleración de la gravedad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-010-opt-d', 'CG-FIS-010', 'D', 'Se anula periódicamente en cada ciclo de movimiento', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-012', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'Un conductor rectilíneo es recorrido por una corriente eléctrica constante. ¿Qué fenómeno físico se genera alrededor del conductor?', 'Cuando una corriente eléctrica circula por un conductor, se genera un campo magnético en el espacio que lo rodea, según lo establecido por las leyes del electromagnetismo. Este campo tiene forma circular alrededor del conductor y su intensidad depende de la corriente. Este fenómeno demuestra la estrecha relación entre electricidad y magnetismo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-012-opt-a', 'CG-FIS-012', 'A', 'Un campo magnético circular concéntrico alrededor del eje del conductor', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-012-opt-b', 'CG-FIS-012', 'B', 'Un flujo de cargas electrostáticas que anula la resistencia eléctrica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-012-opt-c', 'CG-FIS-012', 'C', 'Un campo gravitatorio perpendicular inducido por los electrones libres', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-012-opt-d', 'CG-FIS-012', 'D', 'Una disminución instantánea de la temperatura en el vacío adyacente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-015', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En el estudio de los circuitos eléctricos, la ley de Ohm permite comprender cómo se relacionan las principales magnitudes eléctricas. ¿Entre cuáles de las siguientes variables establece relación esta ley?', 'La ley de Ohm establece una relación directa entre la diferencia de potencial (voltaje) aplicada a un conductor, la intensidad de corriente que circula por él y la resistencia eléctrica que opone dicho material (V = I·R). Esta relación es un pilar básico para el análisis y diseño de circuitos eléctricos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-015-opt-a', 'CG-FIS-015', 'A', 'Diferencia de potencial (voltaje), intensidad de corriente y resistencia eléctrica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-015-opt-b', 'CG-FIS-015', 'B', 'Capacitancia eléctrica, campo magnético y masa del conductor', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-015-opt-c', 'CG-FIS-015', 'C', 'Fuerza electromotriz, inducción magnética y permeabilidad del vacío', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-015-opt-d', 'CG-FIS-015', 'D', 'Potencia reactiva, impedancia acústica y carga nuclear efectiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-017', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En el estudio de las ondas, el sonido presenta características particulares relacionadas con su forma de propagación. ¿Cómo se clasifica el sonido según el tipo de vibración de las partículas del medio?', 'El sonido es una onda mecánica longitudinal que requiere un medio elástico (sólido, líquido o gaseoso) para propagarse. Las partículas del medio vibran paralelamente a la dirección en la que viaja la onda, generando zonas de compresión y rarefacción periódicas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-017-opt-a', 'CG-FIS-017', 'A', 'Onda mecánica longitudinal, donde las partículas vibran en la misma dirección de propagación', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-017-opt-b', 'CG-FIS-017', 'B', 'Onda electromagnética transversal capaz de propagarse en el vacío', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-017-opt-c', 'CG-FIS-017', 'C', 'Onda gravitatoria de compresión superficial sin necesidad de medio elástico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-017-opt-d', 'CG-FIS-017', 'D', 'Onda estacionaria bidimensional sin transporte de energía', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-019', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, 'En el estudio de los fenómenos térmicos, la Física distingue claramente entre los conceptos de calor y temperatura. Desde esta perspectiva, ¿cómo se define correctamente el calor?', 'En Física, el calor se define como la energía que se transfiere entre dos cuerpos o sistemas debido a una diferencia de temperatura. No se trata de una energía que un cuerpo posea, sino de un proceso de transferencia energética que ocurre espontáneamente desde el cuerpo con mayor temperatura hacia el de menor temperatura hasta alcanzar el equilibrio térmico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-019-opt-a', 'CG-FIS-019', 'A', 'La energía en tránsito transferida entre dos cuerpos debido a una diferencia de temperatura', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-019-opt-b', 'CG-FIS-019', 'B', 'La energía total contenida exclusivamente en los enlaces moleculares de un cuerpo frío', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-019-opt-c', 'CG-FIS-019', 'C', 'La medida directa de la masa promedio de los átomos de una sustancia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-019-opt-d', 'CG-FIS-019', 'D', 'La propiedad física que determina el punto de ebullición absoluto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIS-020', 'his_bol', 'tema-esfm-his_bol-3', 'esfm-bolivia', 3, 90, '¿Cuál es la finalidad principal del uso de un modelo físico en la investigación y enseñanza de las ciencias?', 'Un modelo físico es una representación simplificada de un fenómeno o sistema real que se construye para comprender, explicar y predecir su comportamiento. Los modelos permiten aislar las variables más relevantes y establecer relaciones entre ellas, dejando de lado aspectos secundarios que dificultan el análisis.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-020-opt-a', 'CG-FIS-020', 'A', 'Proporcionar una representación simplificada de un fenómeno real para aislar variables y explicarlo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-020-opt-b', 'CG-FIS-020', 'B', 'Copiar de forma idéntica e infinitamente detallada cada átomo de la realidad física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-020-opt-c', 'CG-FIS-020', 'C', 'Reemplazar los experimentos de laboratorio por simulaciones teóricas sin comprobación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIS-020-opt-d', 'CG-FIS-020', 'D', 'Eliminar el uso de fórmulas matemáticas en la descripción de los fenómenos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-007', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'Las gráficas permiten visualizar relaciones entre variables y analizar comportamientos. Si una gráfica cartesiana muestra una recta horizontal, esto indica que:', 'Una recta horizontal indica que, aunque la variable independiente cambie de valor, la variable dependiente mantiene el mismo valor constante (pendiente m = 0). Interpretar gráficas requiere comprender el significado funcional de su forma geométrica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-007-opt-a', 'CG-MAT-007', 'A', 'La variable dependiente permanece constante sin importar los cambios de la variable independiente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-007-opt-b', 'CG-MAT-007', 'B', 'La pendiente de la recta es infinita e indefinida en todos sus puntos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-007-opt-c', 'CG-MAT-007', 'C', 'Existe una relación directamente proporcional con pendiente unitaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-007-opt-d', 'CG-MAT-007', 'D', 'La función no posee intersección con el eje vertical de las ordenadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-014', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'En el plano cartesiano, una recta pasa por los puntos (0, 2) y (2, 6). ¿Cuál es la pendiente de la recta?', 'La pendiente se calcula como el cociente entre el cambio en y y el cambio en x: m = (y2 - y1) / (x2 - x1). En este caso: (6 - 2) / (2 - 0) = 4 / 2 = 2. Este concepto es esencial para interpretar funciones lineales y gráficos en ciencia y matemática.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-014-opt-a', 'CG-MAT-014', 'A', '2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-014-opt-b', 'CG-MAT-014', 'B', '3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-014-opt-c', 'CG-MAT-014', 'C', '4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-014-opt-d', 'CG-MAT-014', 'D', '1/2', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-015', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'Cuando la pendiente de una recta en una función lineal es negativa, ¿qué relación existe entre las variables representadas?', 'La pendiente representa la razón de cambio entre dos variables. Cuando la pendiente es negativa, existe una relación inversa: a medida que una variable aumenta, la otra disminuye. Gráficamente, esto se observa como una recta descendente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-015-opt-a', 'CG-MAT-015', 'A', 'Relación inversa: a medida que la variable independiente aumenta, la dependiente disminuye', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-015-opt-b', 'CG-MAT-015', 'B', 'Relación directa: ambas variables crecen de forma constante simultáneamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-015-opt-c', 'CG-MAT-015', 'C', 'Relación constante: la variable dependiente no sufre modificación alguna', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-015-opt-d', 'CG-MAT-015', 'D', 'Relación exponencial: el incremento de x duplica exponencialmente a y', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-017', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'La suma de los ángulos internos de un triángulo es una propiedad fundamental de la geometría euclidiana. ¿Cuánto suman los ángulos internos de cualquier triángulo plano?', 'En la geometría euclidiana plana, la suma de los tres ángulos interiores de cualquier triángulo es siempre igual a 180° (o π radianes). Este teorema se deduce a partir del postulado de las paralelas y se aplica para la resolución de múltiples problemas poligonales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-017-opt-a', 'CG-MAT-017', 'A', '180°', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-017-opt-b', 'CG-MAT-017', 'B', '360°', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-017-opt-c', 'CG-MAT-017', 'C', '90°', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-017-opt-d', 'CG-MAT-017', 'D', '270°', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-018', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, '¿Cuál es el valor de x en la ecuación lineal 5x - 10 = 0?', 'Resolver la ecuación implica aislar la variable mediante operaciones inversas: al sumar 10 a ambos lados se obtiene 5x = 10, y al dividir ambos términos entre 5 resulta x = 2. Este procedimiento se basa en el principio de equivalencia de ecuaciones.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-018-opt-a', 'CG-MAT-018', 'A', '2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-018-opt-b', 'CG-MAT-018', 'B', '5', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-018-opt-c', 'CG-MAT-018', 'C', '10', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-018-opt-d', 'CG-MAT-018', 'D', '-2', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-019', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'La matemática es considerada una herramienta fundamental para el desarrollo de las ciencias naturales y sociales. Desde una perspectiva general, ¿por qué es esencial para la ciencia?', 'La matemática proporciona el lenguaje formal y las herramientas conceptuales necesarias para estructurar teorías científicas, construir modelos de fenómenos complejos, analizar estadísticamente evidencias y predecir resultados verificables.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-019-opt-a', 'CG-MAT-019', 'A', 'Porque permite formular modelos cuantitativos rigurosos, analizar datos y expresar leyes con precisión', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-019-opt-b', 'CG-MAT-019', 'B', 'Porque sustituye la necesidad de realizar observaciones o pruebas empíricas en el mundo real', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-019-opt-c', 'CG-MAT-019', 'C', 'Porque garantiza verdades absolutas independientes de las condiciones del universo físico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-019-opt-d', 'CG-MAT-019', 'D', 'Porque se limita a clasificar nombres de fenómenos sin relacionar variables', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-MAT-020', 'his_bol', 'tema-esfm-his_bol-8', 'esfm-bolivia', 3, 90, 'A diferencia de las ciencias experimentales, la matemática se construye a partir de un sistema axiomático deductivo. ¿Qué caracteriza a este método?', 'El método axiomático deductivo establece proposiciones iniciales evidentes (axiomas o postulados) y términos primitivos, a partir de los cuales se derivan lógicamente proposiciones verdaderas llamadas teoremas, garantizando la consistencia interna del conocimiento matemático.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-020-opt-a', 'CG-MAT-020', 'A', 'Se parte de axiomas y definiciones aceptadas, deduciendo teoremas mediante razonamientos lógicos formales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-020-opt-b', 'CG-MAT-020', 'B', 'Requiere la validación mediante encuestas y experimentos de laboratorio repetidos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-020-opt-c', 'CG-MAT-020', 'C', 'Modifica sus principios básicos cada vez que cambia el instrumental de medición', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-MAT-020-opt-d', 'CG-MAT-020', 'D', 'Depende exclusivamente de la intuición perceptual de cada investigador', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-001', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿En qué región del átomo se encuentra concentrada la mayor parte de su masa, considerando la distribución de protones, neutrones y electrones?', 'La mayor parte de la masa del átomo se encuentra concentrada en el núcleo, ya que allí se localizan los protones y neutrones, partículas subatómicas con una masa significativamente mayor (unas 1836 veces) que la de los electrones que orbitan en la periferia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-001-opt-a', 'CG-QUI-001', 'A', 'En el núcleo atómico, donde se localizan los protones y neutrones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-001-opt-b', 'CG-QUI-001', 'B', 'En la nube electrónica periférica externa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-001-opt-c', 'CG-QUI-001', 'C', 'Distribuida uniformemente en todo el volumen atómico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-001-opt-d', 'CG-QUI-001', 'D', 'En los niveles de energía cuánticos más alejados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-003', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, 'Considerando la composición del núcleo atómico, ¿en qué condición dos átomos del mismo elemento se denominan isótopos?', 'Los isótopos son átomos de un mismo elemento químico que poseen el mismo número de protones en el núcleo (mismo Z), por lo que conservan las mismas propiedades químicas, pero difieren en su número de neutrones y consecuentemente en su número másico A.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-003-opt-a', 'CG-QUI-003', 'A', 'Poseen el mismo número de protones (número atómico Z) pero diferente número de neutrones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-003-opt-b', 'CG-QUI-003', 'B', 'Tienen diferente número de protones pero idéntica masa atómica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-003-opt-c', 'CG-QUI-003', 'C', 'Comparten el mismo número de electrones pero difieren en la carga eléctrica total', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-003-opt-d', 'CG-QUI-003', 'D', 'Presentan diferente configuración electrónica en su nivel de valencia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-005', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cómo se denominan aquellos elementos que presentan propiedades intermedias entre los metales y los no metales?', 'Los metaloides son elementos con propiedades físicas y químicas intermedias entre metales y no metales. Poseen cierto brillo pero son frágiles, y su conductividad eléctrica moderada les confiere comportamiento semiconductor, clave en electrónica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-005-opt-a', 'CG-QUI-005', 'A', 'Metaloides o semimetales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-005-opt-b', 'CG-QUI-005', 'B', 'Gases nobles o inertes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-005-opt-c', 'CG-QUI-005', 'C', 'Metales alcalinotérreos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-005-opt-d', 'CG-QUI-005', 'D', 'Halógenos electropositivos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-006', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la causa termodinámica principal que impulsa la formación de un enlace químico entre átomos?', 'El enlace químico se forma como resultado de la interacción entre electrones de valencia y núcleos de los átomos. Cuando el balance de fuerzas conduce a una disminución de la energía total del sistema, se alcanza una configuración más estable.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-006-opt-a', 'CG-QUI-006', 'A', 'Alcanzar una configuración electrónica de menor energía potencial y mayor estabilidad', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-006-opt-b', 'CG-QUI-006', 'B', 'Aumentar al máximo la repulsión coulómbica entre núcleos adyacentes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-006-opt-c', 'CG-QUI-006', 'C', 'Destruir masa nuclear para liberar fotones de radiación gamma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-006-opt-d', 'CG-QUI-006', 'D', 'Eliminar por completo los electrones de valencia del sistema', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-008', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Qué información proporciona la fórmula química de un compuesto respecto a los átomos que lo constituyen?', 'La fórmula química de un compuesto indica el tipo de elementos presentes y la proporción en la que sus átomos se combinan. Esta representación simbólica es esencial para comprender la composición de la materia y realizar cálculos estequiométricos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-008-opt-a', 'CG-QUI-008', 'A', 'Identifica los tipos de elementos presentes y la proporción estequiométrica en que se combinan', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-008-opt-b', 'CG-QUI-008', 'B', 'Indica exclusivamente el estado de agregación físico y la temperatura de fusión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-008-opt-c', 'CG-QUI-008', 'C', 'Describe la velocidad a la que reacciona el compuesto frente al calor', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-008-opt-d', 'CG-QUI-008', 'D', 'Señala el número exacto de protones contenidos en un gramo de masa pura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-009', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la característica principal que define a una sustancia pura?', 'Una sustancia pura se caracteriza por poseer una composición química definida y constante (elemento o compuesto), manteniendo propiedades físicas y químicas constantes (como densidad o punto de ebullición) que no se alteran ni separan por métodos físicos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-009-opt-a', 'CG-QUI-009', 'A', 'Posee una composición química fija y definida, y no puede separarse en partes más simples por métodos físicos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-009-opt-b', 'CG-QUI-009', 'B', 'Está compuesta por al menos tres elementos combinados en proporciones variables', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-009-opt-c', 'CG-QUI-009', 'C', 'Presenta múltiples fases visibles que se disuelven mediante agitación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-009-opt-d', 'CG-QUI-009', 'D', 'Carece de puntos de ebullición y fusión específicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-010', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la característica que permite identificar a una mezcla homogénea?', 'Las mezclas homogéneas se caracterizan por presentar una composición uniforme en toda su extensión y una sola fase visible (como en soluciones acuosas), donde las sustancias están distribuidas homogéneamente a nivel molecular o iónico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-010-opt-a', 'CG-QUI-010', 'A', 'Presenta una composición uniforme en toda su extensión y una sola fase visual perceptible', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-010-opt-b', 'CG-QUI-010', 'B', 'Permite distinguir claramente a simple vista la interfaz entre sus componentes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-010-opt-c', 'CG-QUI-010', 'C', 'Sus sustancias se combinan formando nuevos enlaces iónicos irreversibles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-010-opt-d', 'CG-QUI-010', 'D', 'Solo se puede formar entre dos metales en estado de plasma', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-012', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Qué establece la ley de conservación de la masa (Lavoisier) respecto a las reacciones químicas?', 'La ley de conservación de la masa establece que en una reacción química la masa total de los reactivos es igual a la de los productos. Los átomos no se crean ni se destruyen, sino que se reorganizan mediante la ruptura y formación de nuevos enlaces.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-012-opt-a', 'CG-QUI-012', 'A', 'La masa total de los reactivos es exactamente igual a la masa total de los productos obtenidos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-012-opt-b', 'CG-QUI-012', 'B', 'La masa de los productos siempre es menor por la pérdida natural de electrones libres', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-012-opt-c', 'CG-QUI-012', 'C', 'El volumen de los gases reactivos se duplica espontáneamente al formarse enlaces', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-012-opt-d', 'CG-QUI-012', 'D', 'Los átomos pesados se destruyen para generar nuevos elementos livianos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-013', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, 'En el estudio de las soluciones acuosas, ¿qué magnitud cuantifica el grado de acidez o basicidad de una solución?', 'El pH es una escala logarítmica que mide la concentración de protones (H+ o H3O+) en solución acuosa. Permite determinar si un medio es ácido (pH < 7), neutro (pH = 7) o básico (pH > 7), regulando multitud de procesos biológicos y químicos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-013-opt-a', 'CG-QUI-013', 'A', 'El pH, que mide el logaritmo negativo de la concentración de iones hidrógeno o protones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-013-opt-b', 'CG-QUI-013', 'B', 'La constante de Faraday en función del volumen molar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-013-opt-c', 'CG-QUI-013', 'C', 'El número de Avogadro aplicado a los solutos neutros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-013-opt-d', 'CG-QUI-013', 'D', 'El calor latente de vaporización del disolvente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-015', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, 'En el estudio de la Química orgánica, ¿por qué elementos químicos están formados exclusivamente los hidrocarburos?', 'Los hidrocarburos son compuestos orgánicos formados exclusivamente por carbono e hidrógeno. Constituyen la base de alcanos, alquenos y alquinos, siendo piezas angulares de los combustibles fósiles y de la síntesis petroquímica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-015-opt-a', 'CG-QUI-015', 'A', 'Únicamente por átomos de carbono e hidrógeno', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-015-opt-b', 'CG-QUI-015', 'B', 'Por carbono, hidrógeno y oxígeno en proporciones fijas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-015-opt-c', 'CG-QUI-015', 'C', 'Por nitrógeno, azufre y cadenas de carbono fosforado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-015-opt-d', 'CG-QUI-015', 'D', 'Por silicio y compuestos halogenados metálicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-018', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la fórmula química correcta del ácido sulfúrico?', 'El ácido sulfúrico es un oxácido formado por dos átomos de hidrógeno, uno de azufre y cuatro de oxígeno, representado por H2SO4. Esta proporción refleja la unión de dos protones con el anión poliatómico sulfato (SO4^2-).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-018-opt-a', 'CG-QUI-018', 'A', 'H2SO4', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-018-opt-b', 'CG-QUI-018', 'B', 'H2SO3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-018-opt-c', 'CG-QUI-018', 'C', 'HClO4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-018-opt-d', 'CG-QUI-018', 'D', 'H3PO4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-019', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la fórmula química del cloruro de sodio, conocido comúnmente como sal de mesa?', 'El cloruro de sodio es un compuesto iónico binario formado por el catión sodio (Na+) y el anión cloruro (Cl-) en una proporción estequiométrica 1:1, formando una red cristalina eléctricamente neutra de fórmula empírica NaCl.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-019-opt-a', 'CG-QUI-019', 'A', 'NaCl', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-019-opt-b', 'CG-QUI-019', 'B', 'NaClO3', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-019-opt-c', 'CG-QUI-019', 'C', 'Na2Cl', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-019-opt-d', 'CG-QUI-019', 'D', 'KCl', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-QUI-020', 'his_bol', 'tema-esfm-his_bol-10', 'esfm-bolivia', 3, 90, '¿Cuál es la fórmula química del dióxido de carbono, gas clave en la respiración celular y en el efecto invernadero?', 'El dióxido de carbono es un compuesto molecular lineal formado por un átomo de carbono enlazado doblemente a dos átomos de oxígeno (CO2). Es un compuesto fundamental en el ciclo biológico del carbono y en la dinámica atmosférica terrestre.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-020-opt-a', 'CG-QUI-020', 'A', 'CO2', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-020-opt-b', 'CG-QUI-020', 'B', 'CO', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-020-opt-c', 'CG-QUI-020', 'C', 'C2O', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-QUI-020-opt-d', 'CG-QUI-020', 'D', 'CH4', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-001', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'Considerando la posición geográfica de Bolivia en el continente sudamericano, ¿qué rasgo define con mayor precisión su ubicación geopolítica y física?', 'Bolivia se localiza en la región central de América del Sur, articulando tres grandes macroregiones naturales: los Andes, la Amazonía y el Chaco. Esta ubicación continental explica su notable diversidad ecológica y cultural, así como su condición mediterránea con extensas fronteras compartidas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-001-opt-a', 'CG-GEO-001', 'A', 'Su posición central en Sudamérica, articulando espacios de transición entre los Andes, la Amazonía y el Chaco', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-001-opt-b', 'CG-GEO-001', 'B', 'Su localización marítima insular en el extremo sur del cono austral', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-001-opt-c', 'CG-GEO-001', 'C', 'Su aislamiento geográfico absoluto al encontrarse íntegramente en la cuenca polar ártica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-001-opt-d', 'CG-GEO-001', 'D', 'Su condición de territorio plano y homogéneo sin cadenas montañosas de relieve', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-002', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'En la organización territorial de los Estados, la división político-administrativa cumple un rol fundamental para la gestión pública. Desde el enfoque geográfico, ¿cuál es su finalidad principal?', 'La división político-administrativa organiza el espacio en departamentos, provincias y municipios con el propósito de descentralizar la administración estatal, optimizar la provisión de servicios y coordinar la planificación territorial institucional.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-002-opt-a', 'CG-GEO-002', 'A', 'Organizar el territorio en unidades administrativas para facilitar la planificación y la gestión pública de servicios', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-002-opt-b', 'CG-GEO-002', 'B', 'Impedir la circulación libre de ciudadanos entre provincias mediante aduanas internas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-002-opt-c', 'CG-GEO-002', 'C', 'Modificar artificialmente las fronteras de los países limítrofes cada año', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-002-opt-d', 'CG-GEO-002', 'D', 'Uniformar el clima y la vegetación de todas las regiones del país', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-003', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Qué proceso geodinámico explica el origen y la continua elevación de la Cordillera de los Andes en Sudamérica?', 'La Cordillera de los Andes es fruto de un proceso orogénico activo originado por la subducción de la placa oceánica de Nazca bajo la placa continental Sudamericana, provocando intensas deformaciones corticales, sismos y vulcanismo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-003-opt-a', 'CG-GEO-003', 'A', 'La convergencia y subducción tectónica de la placa de Nazca debajo de la placa Sudamericana', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-003-opt-b', 'CG-GEO-003', 'B', 'La separación divergente entre la placa Antártica y la placa Pacífica central', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-003-opt-c', 'CG-GEO-003', 'C', 'La acumulación milenaria de sedimentos eólicos en el lecho marino ecuatorial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-003-opt-d', 'CG-GEO-003', 'D', 'El colapso gravitacional de cráteres de impacto de meteoritos arcaicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-005', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Cómo se define correctamente el proceso geomorfológico de erosión en la corteza terrestre?', 'La erosión es un proceso exógeno mediante el cual agentes como corrientes fluviales, vientos, glaciares y gravedad desgastan y transportan rocas y sedimentos, modelando progresivamente el relieve terrestre antes de su fase de sedimentación.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-005-opt-a', 'CG-GEO-005', 'A', 'El desgaste, desprendimiento y transporte de materiales de la superficie por agentes como agua, viento o gravedad', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-005-opt-b', 'CG-GEO-005', 'B', 'La elevación vertical de bloques continentales por fuerzas magmáticas profundas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-005-opt-c', 'CG-GEO-005', 'C', 'La solidificación superficial de la lava volcánica en zonas litorales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-005-opt-d', 'CG-GEO-005', 'D', 'El enfriamiento del vapor atmosférico al formar cristales de nieve', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-007', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'En la clasificación de los recursos naturales, ¿qué característica distingue a los recursos renovables?', 'Los recursos renovables (como bosques, agua y biomasa) pueden recuperarse naturalmente en lapsos compatibles con la vida humana, siempre que la tasa de aprovechamiento no supere la capacidad de regeneración y resiliencia del ecosistema.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-007-opt-a', 'CG-GEO-007', 'A', 'Su capacidad de regenerarse de manera natural en periodos relativamente cortos si se gestionan sosteniblemente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-007-opt-b', 'CG-GEO-007', 'B', 'Su agotamiento inmediato e irreversible tras el primer ciclo de extracción humana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-007-opt-c', 'CG-GEO-007', 'C', 'Su origen exclusivo en minerales pesados extraídos de profundidades geológicas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-007-opt-d', 'CG-GEO-007', 'D', 'Su condición de recursos artificiales creados íntegramente mediante síntesis química en laboratorio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-008', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Qué expresa el indicador demográfico de densidad poblacional?', 'La densidad de población mide la concentración humana por unidad de superficie territorial (habitantes por kilómetro cuadrado), permitiendo identificar desequilibrios espaciales, presión sobre recursos y patrones de asentamiento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-008-opt-a', 'CG-GEO-008', 'A', 'La relación cuantitativa entre el número de habitantes y la superficie territorial que ocupan (hab/km²)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-008-opt-b', 'CG-GEO-008', 'B', 'El porcentaje exacto de personas que habitan exclusivamente en capitales departamentales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-008-opt-c', 'CG-GEO-008', 'C', 'El promedio de edad de la población económicamente activa en un censo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-008-opt-d', 'CG-GEO-008', 'D', 'La tasa anual de crecimiento vegetativo restando la mortalidad infantil', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-009', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Cuál de las siguientes actividades corresponde de manera directa al sector primario de la economía?', 'El sector primario engloba las actividades dedicadas a la obtención de materias primas y alimentos directamente del medio natural (agricultura, ganadería, pesca, silvicultura y minería extractiva), sirviendo de base a la industria secundaria y terciaria.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-009-opt-a', 'CG-GEO-009', 'A', 'La agricultura y la extracción directa de recursos de la naturaleza sin transformación fabril', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-009-opt-b', 'CG-GEO-009', 'B', 'La fabricación de componentes microelectrónicos en plantas industriales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-009-opt-c', 'CG-GEO-009', 'C', 'La comercialización minorista y los servicios de intermediación bancaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-009-opt-d', 'CG-GEO-009', 'D', 'El desarrollo de software educativo y plataformas de telemedicina', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-010', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'La deforestación es una problemática ambiental con múltiples repercusiones territoriales. Desde la geografía física y ecológica, ¿cuál es su consecuencia inmediata?', 'La eliminación de bosques altera la capacidad de infiltración del suelo, reduce la evapotranspiración vegetal, incrementa la erosión hídrica superficial y libera carbono almacenado, repercutiendo de manera crítica en los microclimas regionales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-010-opt-a', 'CG-GEO-010', 'A', 'La pérdida de cobertura vegetal, degradación de suelos y alteración del ciclo hidrológico local', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-010-opt-b', 'CG-GEO-010', 'B', 'La expansión automática de los glaciares de montaña en zonas cálidas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-010-opt-c', 'CG-GEO-010', 'C', 'El enfriamiento repentino de la atmósfera por aumento del calor latente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-010-opt-d', 'CG-GEO-010', 'D', 'La purificación acelerada de las aguas freáticas subterráneas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-011', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'Para localizar con precisión cualquier punto en la superficie terrestre se utiliza el sistema de coordenadas geográficas. ¿Cuáles son sus dos magnitudes angulares básicas?', 'La latitud (medida en grados norte o sur desde el Ecuador) y la longitud (medida en grados este u oeste desde el meridiano de Greenwich) conforman la red geométrica cartesiana de paralelos y meridianos para la ubicación espacial.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-011-opt-a', 'CG-GEO-011', 'A', 'Latitud (distancia angular respecto al Ecuador) y Longitud (distancia angular respecto a Greenwich)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-011-opt-b', 'CG-GEO-011', 'B', 'Altitud barométrica y rumbo magnético de la brújula', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-011-opt-c', 'CG-GEO-011', 'C', 'Escala gráfica horizontal y declinación solar cenital', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-011-opt-d', 'CG-GEO-011', 'D', 'Ángulo cenital y radio medio del elipsoide terrestre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-014', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Cuál de los siguientes recursos naturales de Bolivia es considerado un recurso energético fósil estratégico para la economía nacional?', 'El gas natural es un recurso energético fósil estratégico para Bolivia por su aporte a la matriz energética interna, la recaudación fiscal vía regalías e IDH y las relaciones comerciales con países vecinos como Brasil y Argentina.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-014-opt-a', 'CG-GEO-014', 'A', 'El gas natural', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-014-opt-b', 'CG-GEO-014', 'B', 'El estaño aluvial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-014-opt-c', 'CG-GEO-014', 'C', 'La madera de castaña', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-014-opt-d', 'CG-GEO-014', 'D', 'El carbonato de sodio marino', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-015', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'Desde los enfoques de la geografía contemporánea, ¿cómo se define el concepto de espacio geográfico?', 'El espacio geográfico no es un mero sustrato biológico o geológico, sino una realidad histórica y socialmente construida donde se entrelazan elementos físicos con relaciones económicas, políticas y culturales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-015-opt-a', 'CG-GEO-015', 'A', 'Una construcción social y dinámica producto de la interacción permanente entre naturaleza y sociedad', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-015-opt-b', 'CG-GEO-015', 'B', 'Un contenedor físico pasivo e inmutable ajeno a la acción humana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-015-opt-c', 'CG-GEO-015', 'C', 'Una abstracción puramente matemática sin correlato con la vida de los pueblos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-015-opt-d', 'CG-GEO-015', 'D', 'La superficie territorial de un Estado antes de ser descubierta o habitada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-019', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, 'Desde la geografía física, ¿cuál es el factor astronómico y espacial determinante que establece las grandes zonas climáticas de la Tierra?', 'La forma esférica de la Tierra y la inclinación de su eje provocan que los rayos solares incidan perpendicularmente en el ecuador y oblicuamente hacia los polos; la latitud determina así la distribución térmica global.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-019-opt-a', 'CG-GEO-019', 'A', 'La latitud, que determina el ángulo de incidencia de la radiación solar sobre la superficie', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-019-opt-b', 'CG-GEO-019', 'B', 'La longitud respecto al meridiano cero durante los solsticios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-019-opt-c', 'CG-GEO-019', 'C', 'La variación mensual en la composición de gases de la troposfera alta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-019-opt-d', 'CG-GEO-019', 'D', 'La velocidad del viento catabático en las cumbres montañosas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-GEO-020', 'his_bol', 'tema-esfm-his_bol-4', 'esfm-bolivia', 3, 90, '¿Cuál de los siguientes fenómenos es consecuencia directa del movimiento de rotación de la Tierra sobre su propio eje?', 'El movimiento de rotación de la Tierra alrededor de su eje de oeste a este origina la alternancia de periodos de luz y oscuridad (día y noche) y la delimitación de los husos horarios mundiales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-020-opt-a', 'CG-GEO-020', 'A', 'La alternancia sucesiva del día y la noche en un ciclo aproximado de 24 horas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-020-opt-b', 'CG-GEO-020', 'B', 'La sucesión de las cuatro estaciones climáticas anuales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-020-opt-c', 'CG-GEO-020', 'C', 'La variación de las fases lunares a lo largo de un mes sinódico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-GEO-020-opt-d', 'CG-GEO-020', 'D', 'La deriva de las placas tectónicas continentales hacia el norte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-001', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Durante la adolescencia, los estudiantes muestran mayor capacidad para analizar situaciones complejas, formular hipótesis y reflexionar sobre conceptos abstractos. Desde la teoría del desarrollo cognitivo, este tipo de pensamiento corresponde a:', 'Según Jean Piaget, en la etapa de las operaciones formales (iniciada en la pubertad) el pensamiento se emancipa de lo concreto e inmediato, permitiendo el razonamiento hipotético-deductivo, el manejo de abstracciones y la reflexión metacognitiva.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-001-opt-a', 'CG-PSI-001', 'A', 'La etapa de las operaciones formales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-001-opt-b', 'CG-PSI-001', 'B', 'La etapa preoperacional simbólica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-001-opt-c', 'CG-PSI-001', 'C', 'La etapa sensoriomotora refleja', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-001-opt-d', 'CG-PSI-001', 'D', 'La etapa de fijación asociativa concreta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-003', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Cuando un estudiante retiene temporalmente información inmediata mientras resuelve un cálculo mental o sigue instrucciones complejas, ¿qué sistema de memoria está operando?', 'La memoria de trabajo es el sistema encargado de retener y manipular información durante breves periodos mientras se realizan tareas cognitivas complejas como la comprensión lectora o el razonamiento matemático.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-003-opt-a', 'CG-PSI-003', 'A', 'La memoria de trabajo u operativa', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-003-opt-b', 'CG-PSI-003', 'B', 'La memoria a largo plazo procedimental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-003-opt-c', 'CG-PSI-003', 'C', 'La memoria sensorial ecoica residual', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-003-opt-d', 'CG-PSI-003', 'D', 'La memoria implícita refleja', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-004', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Cuando una persona se involucra en una actividad académica motivada por el disfrute intrínseco, la curiosidad y la satisfacción de aprender por sí misma, se manifiesta principalmente:', 'La motivación intrínseca surge del interés genuino, la curiosidad y el valor que el sujeto encuentra en la propia tarea, propiciando aprendizajes significativos y autonomía sin depender exclusivamente de premios o castigos externos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-004-opt-a', 'CG-PSI-004', 'A', 'Motivación intrínseca', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-004-opt-b', 'CG-PSI-004', 'B', 'Motivación extrínseca instrumental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-004-opt-c', 'CG-PSI-004', 'C', 'Condicionamiento aversivo vicario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-004-opt-d', 'CG-PSI-004', 'D', 'Desamparo aprendido compensatorio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-005', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Cuando un estudiante incrementa la frecuencia de una conducta académica tras recibir una felicitación, reconocimiento o calificación positiva, se manifiesta el principio de:', 'El reforzamiento positivo es el principio conductista que explica cómo la presentación de un estímulo favorable tras una conducta aumenta la probabilidad de que dicha conducta se repita en el futuro.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-005-opt-a', 'CG-PSI-005', 'A', 'Reforzamiento positivo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-005-opt-b', 'CG-PSI-005', 'B', 'Castigo negativo contingente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-005-opt-c', 'CG-PSI-005', 'C', 'Extinción conductual espontánea', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-005-opt-d', 'CG-PSI-005', 'D', 'Inhibición retroactiva proactiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-007', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Cuando una persona interpreta una situación a partir de sus experiencias previas, creencias, expectativas y contexto sociocultural, se pone en juego un proceso que va más allá de la captación sensorial pura. Este proceso se denomina:', 'La percepción implica la organización, interpretación activa y atribución de significado a los datos sensoriales a partir del bagaje cognitivo, afectivo y cultural del individuo, diferenciándose de la simple sensación fisiológica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-007-opt-a', 'CG-PSI-007', 'A', 'Percepción', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-007-opt-b', 'CG-PSI-007', 'B', 'Sensación pasiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-007-opt-c', 'CG-PSI-007', 'C', 'Reflejo involuntario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-007-opt-d', 'CG-PSI-007', 'D', 'Habituación sensorial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-008', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'En la convivencia escolar, reconocer las propias emociones, comprender su origen y regularlas adecuadamente para favorecer el aprendizaje se vincula con el concepto de:', 'La inteligencia emocional engloba la autoconciencia, la autorregulación emocional, la empatía y las destrezas interpersonales, constituyendo un factor clave en la salud mental, el clima de aula y el rendimiento escolar.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-008-opt-a', 'CG-PSI-008', 'A', 'Inteligencia emocional', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-008-opt-b', 'CG-PSI-008', 'B', 'Cociente intelectual abstracto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-008-opt-c', 'CG-PSI-008', 'C', 'Aptitud visoespacial diferencial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-008-opt-d', 'CG-PSI-008', 'D', 'Pensamiento convergente rígido', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-009', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Desde la perspectiva psicoanalítica clásica formulada por Freud, ¿qué concepto designa los procesos y contenidos mentales que no son accesibles a la conciencia pero determinan la conducta?', 'El inconsciente es la instancia psíquica central de la teoría freudiana donde residen deseos reprimidos, impulsos y recuerdos que escapan al control voluntario pero ejercen una influencia motora y afectiva en la personalidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-009-opt-a', 'CG-PSI-009', 'A', 'El inconsciente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-009-opt-b', 'CG-PSI-009', 'B', 'El esquema cognitivo formal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-009-opt-c', 'CG-PSI-009', 'C', 'El reflejo condicionado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-009-opt-d', 'CG-PSI-009', 'D', 'El umbral de excitación sensorial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-011', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, '¿Qué proceso cognitivo permite filtrar estímulos irrelevantes del entorno para focalizar la energía mental en una tarea prioritaria?', 'La atención selectiva es la capacidad cognitiva que permite concentrar la actividad mental en estímulos relevantes mientras se inhiben distractores sensoriales o cognitivos concurrentes, condición necesaria para el aprendizaje.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-011-opt-a', 'CG-PSI-011', 'A', 'La atención selectiva', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-011-opt-b', 'CG-PSI-011', 'B', 'La amnesia anterógrada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-011-opt-c', 'CG-PSI-011', 'C', 'La alucinación perceptiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-011-opt-d', 'CG-PSI-011', 'D', 'La catarsis emocional', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-015', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Según David Ausubel, ¿cómo se denomina el aprendizaje en el cual los nuevos contenidos se anclan y relacionan de forma sustancial con los conocimientos previos del estudiante?', 'El aprendizaje significativo ocurre cuando una información novedosa se conecta con conceptos preexistentes (''subsunsores'') en la estructura cognitiva del aprendiz, promoviendo comprensión duradera y transferencia a nuevas situaciones.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-015-opt-a', 'CG-PSI-015', 'A', 'Aprendizaje significativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-015-opt-b', 'CG-PSI-015', 'B', 'Aprendizaje memorístico repetitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-015-opt-c', 'CG-PSI-015', 'C', 'Condicionamiento clásico involuntario', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-015-opt-d', 'CG-PSI-015', 'D', 'Adquisición incidental subliminal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-PSI-020', 'his_bol', 'tema-esfm-his_bol-9', 'esfm-bolivia', 3, 90, 'Desde la psicología pedagógica contemporánea, ¿cómo debe ser valorado el error cometido por el estudiante durante su proceso de aprendizaje?', 'El error en el enfoque constructivista es una ventana al razonamiento del aprendiz. Permite diagnosticar esquemas previos y generar desequilibrios cognitivos fecundos que favorecen la reelaboración activa del conocimiento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-020-opt-a', 'CG-PSI-020', 'A', 'Como una fuente informativa constructiva que revela las hipótesis y estrategias del estudiante para reorientar la enseñanza', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-020-opt-b', 'CG-PSI-020', 'B', 'Como un fracaso cognitivo definitivo que amerita sanciones punitivas inmediatas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-020-opt-c', 'CG-PSI-020', 'C', 'Como un síntoma exclusivo de desinterés o falta de inteligencia innata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-PSI-020-opt-d', 'CG-PSI-020', 'D', 'Como una desviación que debe ignorarse para no perjudicar la autoestima', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-001', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'La Filosofía se distingue de otros campos del saber por su forma particular de abordar los problemas fundamentales de la existencia, el conocimiento y la realidad. ¿Cuál de las siguientes características define mejor la actividad filosófica?', 'La actividad filosófica se define por su carácter reflexivo, crítico y racional frente a los problemas fundamentales de la existencia. Interroga los cimientos mismos de lo que se asume como verdad, problematizando prejuicios y abriendo espacios de debate conceptual.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-001-opt-a', 'CG-FIL-001', 'A', 'Su carácter reflexivo, crítico y racional frente a supuestos y fundamentos que se dan por evidentes', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-001-opt-b', 'CG-FIL-001', 'B', 'La acumulación pasiva de dogmas incuestionables basados en tradiciones sagradas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-001-opt-c', 'CG-FIL-001', 'C', 'La comprobación empírica en laboratorio mediante fórmulas algebraicas cerradas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-001-opt-d', 'CG-FIL-001', 'D', 'La elaboración exclusiva de leyes jurídicas para el funcionamiento del Estado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-002', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, '¿Cómo se denomina la rama de la Filosofía que se ocupa específicamente de reflexionar sobre el conocimiento humano, su origen, validez y límites?', 'La epistemología o gnoseología investiga los principios, fundamentos, posibilidades y alcances del conocimiento humano, debatiendo entre posturas como el racionalismo, empirismo y criticismo sobre qué hace verdadero a un saber.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-002-opt-a', 'CG-FIL-002', 'A', 'Epistemología o Teoría del Conocimiento', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-002-opt-b', 'CG-FIL-002', 'B', 'Estética o Teoría del Arte', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-002-opt-c', 'CG-FIL-002', 'C', 'Axiología jurídica formal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-002-opt-d', 'CG-FIL-002', 'D', 'Cosmología cosmológica física', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-003', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'La Filosofía indaga sobre el ''ser en cuanto ser'', aquello que existe y los modos fundamentales en que la realidad se manifiesta. ¿A qué rama de la Filosofía corresponde esta indagación?', 'La ontología es la disciplina filosófica que estudia el ser, la existencia y las categorías esenciales de lo real, buscando comprender los principios fundamentales que constituyen a todo lo existente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-003-opt-a', 'CG-FIL-003', 'A', 'Ontología', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-003-opt-b', 'CG-FIL-003', 'B', 'Retórica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-003-opt-c', 'CG-FIL-003', 'C', 'Pragmática lingüística', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-003-opt-d', 'CG-FIL-003', 'D', 'Lógica proposicional simbólica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-004', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'En la filosofía clásica, Sócrates sostenía que el conocimiento auténtico se alcanza mediante el diálogo y el examen crítico de las propias creencias. ¿Cómo se denomina su método filosófico?', 'La mayéutica (el arte de ''dar a luz'' ideas) es el método socrático en el cual, a través de preguntas guiadas e ironía, el interlocutor descubre sus propias contradicciones y alumbra conceptos verdaderos por sí mismo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-004-opt-a', 'CG-FIL-004', 'A', 'La mayéutica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-004-opt-b', 'CG-FIL-004', 'B', 'La escolástica dogmática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-004-opt-c', 'CG-FIL-004', 'C', 'La deducción cartesiana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-004-opt-d', 'CG-FIL-004', 'D', 'El silogismo experimental', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-008', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'En la filosofía moderna, René Descartes buscó un fundamento indubitable para el conocimiento. ¿Cuál es la fuente privilegiada del saber en el racionalismo cartesiano?', 'Descartes postuló que los sentidos pueden engañarnos y utilizó la duda metódica para encontrar una verdad indudable: ''Cogito, ergo sum'' (Pienso, luego existo), entronizando a la razón autónoma como fuente central del conocimiento.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-008-opt-a', 'CG-FIL-008', 'A', 'La razón y las ideas claras y distintas obtenidas mediante la duda metódica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-008-opt-b', 'CG-FIL-008', 'B', 'La percepción sensorial directa de los cinco sentidos corporales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-008-opt-c', 'CG-FIL-008', 'C', 'La fe religiosa y los textos bíblicos escolásticos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-008-opt-d', 'CG-FIL-008', 'D', 'La costumbre social y las tradiciones históricas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-009', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, '¿Qué corriente filosófica defiende que solo puede considerarse auténtico conocimiento aquel que es comprobable y verificable mediante la observación empírica y la ciencia positiva?', 'El positivismo, fundado por Auguste Comte, sostiene que el único conocimiento válido es el científico, apoyado en hechos empíricamente observables y leyes naturales, rechazando la especulación metafísica.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-009-opt-a', 'CG-FIL-009', 'A', 'El positivismo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-009-opt-b', 'CG-FIL-009', 'B', 'El idealismo platónico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-009-opt-c', 'CG-FIL-009', 'C', 'El fideísmo místico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-009-opt-d', 'CG-FIL-009', 'D', 'El escepticismo pirrónico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-011', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'En la Filosofía moderna, Immanuel Kant propuso una síntesis superadora entre racionalismo y empirismo. Según su planteamiento, ¿cómo se origina el conocimiento?', 'Kant afirmó en su ''Crítica de la razón pura'' que los pensamientos sin contenidos sensibles son vacíos y las intuiciones sin conceptos son ciegas. El conocimiento surge de la conjunción entre la experiencia empírica y las formas a priori de la mente humana.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-011-opt-a', 'CG-FIL-011', 'A', 'Cuando los datos de la experiencia sensible son organizados por las estructuras a priori del entendimiento', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-011-opt-b', 'CG-FIL-011', 'B', 'Exclusivamente por revelación divina sin mediación cognitiva humana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-011-opt-c', 'CG-FIL-011', 'C', 'A partir de impresiones sensoriales pasivas sin intervención de la mente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-011-opt-d', 'CG-FIL-011', 'D', 'Mediante el recuerdo de las ideas puras contempladas en el mundo inteligible', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-012', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, 'Cuando la Filosofía se pregunta ''¿qué es lo bueno?'' buscando fundamentar racionalmente los valores y la acción humana, ¿a qué disciplina pertenece principalmente esta reflexión?', 'La ética reflexiona sobre el bien, el deber, la virtud y la justicia, buscando justificar de manera racional los criterios normativos que orientan las conductas y decisiones en la vida social y personal.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-012-opt-a', 'CG-FIL-012', 'A', 'A la ética', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-012-opt-b', 'CG-FIL-012', 'B', 'A la lógica modal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-012-opt-c', 'CG-FIL-012', 'C', 'A la cosmogonía presocrática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-012-opt-d', 'CG-FIL-012', 'D', 'A la semiótica visual', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-013', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, '¿Qué principio central define al existencialismo formulado por pensadores como Sartre?', 'El existencialismo sostiene que el individuo primero existe, se encuentra en el mundo y luego se define a través de sus actos y decisiones libres, asumiendo la responsabilidad absoluta de su propia existencia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-013-opt-a', 'CG-FIL-013', 'A', 'La existencia precede a la esencia: el ser humano no tiene una naturaleza prefijada y se define por su libertad y elecciones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-013-opt-b', 'CG-FIL-013', 'B', 'La esencia humana está determinada de antemano por el destino astral', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-013-opt-c', 'CG-FIL-013', 'C', 'El ser humano es una máquina biológica carente de conciencia subjetiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-013-opt-d', 'CG-FIL-013', 'D', 'La única realidad válida son los conceptos matemáticos puros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-FIL-020', 'his_bol', 'tema-esfm-his_bol-2', 'esfm-bolivia', 3, 90, '¿Qué cuestión fundamental busca esclarecer el problema filosófico del libre albedrío?', 'El debate del libre albedrío cuestiona si las decisiones humanas son autónomas o derivan de condicionamientos previos (biológicos, sociales, físicos), asunto crucial puesto que sobre la libertad recae la responsabilidad ética y jurídica de los actos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-020-opt-a', 'CG-FIL-020', 'A', 'Si el ser humano es verdaderamente libre para elegir o si sus acciones están causalmente determinadas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-020-opt-b', 'CG-FIL-020', 'B', 'Cómo calcular la velocidad terminal de una partícula en caída libre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-020-opt-c', 'CG-FIL-020', 'C', 'Cuál es la forma óptima de gobernar mediante una monarquía absolutista', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-FIL-020-opt-d', 'CG-FIL-020', 'D', 'Qué tipo de leyes biológicas rigen la fotosíntesis vegetal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-001', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'La Revolución Nacional de 1952 en Bolivia constituyó un proceso de transformación estructural del Estado. ¿Cuál de las siguientes afirmaciones expresa de mejor manera sus medidas fundamentales?', 'La Revolución del 9 de abril de 1952 quebró el poder de los ''barones del estaño'' y los terratenientes tradicionales mediante la nacionalización de las grandes empresas mineras (creación de COMIBOL), la entrega de tierras a campesinos con la Reforma Agraria de 1953 y el sufragio universal que incorporó a la mayoría del país.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-001-opt-a', 'CG-HIS-001', 'A', 'La nacionalización de las minas, la reforma agraria y la instauración del voto universal', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-001-opt-b', 'CG-HIS-001', 'B', 'La privatización de los ferrocarriles y la disolución de los sindicatos mineros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-001-opt-c', 'CG-HIS-001', 'C', 'La restauración del tributo indígena y el restablecimiento de la mita colonial', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-001-opt-d', 'CG-HIS-001', 'D', 'La adopción de una monarquía constitucional tutelada por potencias extranjeras', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-003', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'La civilización de Tiwanaku alcanzó una notable expansión e influencia en los Andes centrales y el altiplano. ¿Qué modelo explica mejor su éxito organizativo?', 'Tiwanaku basó su esplendor en el manejo del archipiélago vertical (control simultáneo de valles, puna y costa), técnicas agrícolas avanzadas (sukakollos o camellones) y un fuerte poder ceremonial que unificó culturalmente una amplia región andina.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-003-opt-a', 'CG-HIS-003', 'A', 'La articulación de autoridad política, control de pisos ecológicos y prestigio religioso integrador', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-003-opt-b', 'CG-HIS-003', 'B', 'El sometimiento militar genocida con ejércitos ecuestres de caballería', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-003-opt-c', 'CG-HIS-003', 'C', 'La construcción de flotas navales de vapor en el lago Titicaca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-003-opt-d', 'CG-HIS-003', 'D', 'El comercio monetario internacional basado en monedas de oro acuñadas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-004', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'Durante la época colonial, ¿qué factor explica principalmente el vertiginoso crecimiento demográfico y la relevancia mundial de la Villa Imperial de Potosí?', 'El hallazgo de plata en el Cerro Rico en 1545 convirtió a Potosí en uno de los mayores centros mineros y urbanos del planeta. La riqueza extraída sostuvo las finanzas de la Corona española mediante el sistema del quinto real y el trabajo forzado de la mita impuesto por el virrey Toledo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-004-opt-a', 'CG-HIS-004', 'A', 'El descubrimiento y explotación intensiva de los yacimientos argentíferos del Cerro Rico apoyados en la mita', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-004-opt-b', 'CG-HIS-004', 'B', 'Su condición de puerto marítimo transoceánico sobre el océano Pacífico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-004-opt-c', 'CG-HIS-004', 'C', 'El desarrollo de una gran industria manufacturera algodonera y textil europea', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-004-opt-d', 'CG-HIS-004', 'D', 'La producción extensiva de cereales para el abastecimiento del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-006', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, '¿Por qué los acontecimientos del 25 de mayo de 1809 en Chuquisaca y del 16 de julio de 1809 en La Paz son considerados hitos tempranos de la independencia sudamericana?', 'Los levantamientos de Chuquisaca y La Paz (con la Junta Tuitiva de Murillo) representaron los primeros movimientos insurreccionales en Hispanoamérica que formularon demandas explícitas de soberanía, autogobierno y ruptura con las autoridades coloniales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-006-opt-a', 'CG-HIS-006', 'A', 'Porque cuestionaron la legitimidad del régimen colonial e instauraron juntas pioneras que promovieron el autogobierno', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-006-opt-b', 'CG-HIS-006', 'B', 'Porque lograron la firma inmediata de tratados de libre comercio con Gran Bretaña', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-006-opt-c', 'CG-HIS-006', 'C', 'Porque proclamaron la anexión incondicional de los Andes a los Estados Unidos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-006-opt-d', 'CG-HIS-006', 'D', 'Porque restablecieron el virreinato del Perú con mayor autoridad sobre las provincias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-008', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'Tras la Guerra de la Independencia, ¿qué característica marcó el orden político y social inicial de la República de Bolivia en 1825?', 'Aunque se declaró formalmente la República independiente y la igualdad jurídica, las estructuras sociales coloniales se mantuvieron: el tributo indígena se renombró como ''contribución indigenal'' y el voto censitario excluyó a analfabetos e indígenas del ejercicio de la ciudadanía plena.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-008-opt-a', 'CG-HIS-008', 'A', 'Fue un Estado controlado por élites criollas que mantuvo la exclusión política y social de las mayorías indígenas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-008-opt-b', 'CG-HIS-008', 'B', 'Se estableció una democracia participativa con plenos derechos de voto para toda la población', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-008-opt-c', 'CG-HIS-008', 'C', 'Se suprimió de inmediato todo tipo de tributo indigenal y propiedad latifundista', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-008-opt-d', 'CG-HIS-008', 'D', 'El poder pasó a ser administrado por un consejo de líderes de las naciones originarias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-011', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, '¿Cuál fue el impacto estructural y geopolítico más trascendente de la Guerra del Pacífico (1879-1884) para Bolivia?', 'La contienda bélica con Chile privó a Bolivia de más de 400 km de costa y de ricos depósitos de salitre, guano y cobre en Antofagasta, condicionando para siempre su inserción comercial marítima y su política exterior.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-011-opt-a', 'CG-HIS-011', 'A', 'La pérdida del departamento del Litoral y la consiguiente condición de mediterraneidad geográfica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-011-opt-b', 'CG-HIS-011', 'B', 'La anexión permanente de territorios en la cuenca del Río de la Plata', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-011-opt-c', 'CG-HIS-011', 'C', 'La desaparición de la minería privada de estaño en el altiplano', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-011-opt-d', 'CG-HIS-011', 'D', 'La firma de una alianza militar permanente con la Corona española', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-019', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'Tras periodos de dictaduras militares recurrentes, en octubre de 1982 Bolivia inició una etapa histórica fundamental. ¿Qué representó este proceso?', 'La asunción al poder de la Unidad Democrática y Popular (UDP) encabezada por Hernán Siles Zuazo puso fin a las dictaduras militares (1964-1982), reinstaurando el estado de derecho, la vigencia del Parlamento y las libertades democráticas fundamentales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-019-opt-a', 'CG-HIS-019', 'A', 'La restitución del orden constitucional y la recuperación de la institucionalidad democrática con Hernán Siles Zuazo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-019-opt-b', 'CG-HIS-019', 'B', 'La disolución de los partidos políticos y el establecimiento de un triunvirato militar definitivo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-019-opt-c', 'CG-HIS-019', 'C', 'La venta total de las empresas estatales a consorcios multinacionales en 1982', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-019-opt-d', 'CG-HIS-019', 'D', 'La creación de la primera constitución federalista de la República', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-HIS-020', 'his_bol', 'tema-esfm-his_bol-5', 'esfm-bolivia', 3, 90, 'En 1994, el Estado boliviano promulgó la Ley 1565 de Reforma Educativa. Desde una perspectiva histórico-pedagógica, ¿cuál fue su eje central más innovador?', 'La Ley 1565 reconoció la naturaleza pluricultural y multilingüe del país, introduciendo formalmente la enseñanza en lenguas originarias (quechua, aymara, guaraní) junto al castellano y el enfoque constructivista en el currículo.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-020-opt-a', 'CG-HIS-020', 'A', 'La incorporación oficial de la educación intercultural y bilingüe en el sistema escolar nacional', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-020-opt-b', 'CG-HIS-020', 'B', 'La prohibición de enseñar lenguas originarias en los colegios de secundaria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-020-opt-c', 'CG-HIS-020', 'C', 'La privatización obligatoria de todas las escuelas rurales del país', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-HIS-020-opt-d', 'CG-HIS-020', 'D', 'El reemplazo de la docencia presencial por transmisiones televisivas exclusivamente', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-001', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'La teoría celular sostiene que la célula constituye la unidad básica de la vida. ¿Qué postulado fundamental valida esta afirmación?', 'La teoría celular (Schleiden, Schwann y Virchow) establece que todos los organismos están compuestos por células, que la célula es la unidad fisiológica y estructural básica con metabolismo propio, y que toda célula proviene de otra preexistente.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-001-opt-a', 'CG-BIO-001', 'A', 'La célula es la estructura viva más pequeña capaz de realizar autónomamente todas las funciones vitales', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-001-opt-b', 'CG-BIO-001', 'B', 'Las células se forman exclusivamente por agregación espontánea de materia inerte sin ancestros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-001-opt-c', 'CG-BIO-001', 'C', 'Solo los animales vertebrados superiores están conformados por tejidos celulares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-001-opt-d', 'CG-BIO-001', 'D', 'Las células son componentes accesorios de los seres vivos pero carecen de metabolismo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-002', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, '¿Cuál es la diferencia estructural fundamental entre una célula eucariota y una célula procariota?', 'Las células procariotas (como las bacterias) tienen su material genético libre en el nucleoide sin envoltura nuclear y carecen de organelos con membrana, mientras que las eucariotas presentan núcleo verdadero compartimentado y organelos especializados (mitocondrias, retículo, Golgi).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-002-opt-a', 'CG-BIO-002', 'A', 'La célula eucariota posee núcleo delimitado por membrana nuclear y organelos citoplasmáticos membranosos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-002-opt-b', 'CG-BIO-002', 'B', 'La célula procariota carece completamente de material genético o ADN', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-002-opt-c', 'CG-BIO-002', 'C', 'La célula eucariota no posee membrana plasmática ni ribosomas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-002-opt-d', 'CG-BIO-002', 'D', 'La célula procariota realiza fotosíntesis en cloroplastos de doble membrana', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-003', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, '¿Cuál es la función metabólica principal de la mitocondria dentro de la célula eucariota?', 'Las mitocondrias son las centrales energéticas celulares: en ellas se llevan a cabo el ciclo de Krebs y la fosforilación oxidativa, oxidando nutrientes para sintetizar trifosfato de adenosina (ATP).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-003-opt-a', 'CG-BIO-003', 'A', 'Generar energía química en forma de ATP mediante la respiración celular aeróbica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-003-opt-b', 'CG-BIO-003', 'B', 'Sintetizar celulosa para la pared celular vegetal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-003-opt-c', 'CG-BIO-003', 'C', 'Empaquetar lípidos para su excreción lisosómica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-003-opt-d', 'CG-BIO-003', 'D', 'Almacenar glucógeno en forma de cristales insolubles', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-004', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, '¿Por qué el ADN cumple una función biológica esencial en todos los organismos vivos?', 'El ácido desoxirribonucleico (ADN) almacena las secuencias de bases nitrogenadas que contienen el código para la síntesis proteica y aseguran la transmisión fiel de caracteres hereditarios a través de la replicación celular.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-004-opt-a', 'CG-BIO-004', 'A', 'Porque almacena y transmite la información genética codificada para la síntesis de proteínas y la herencia', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-004-opt-b', 'CG-BIO-004', 'B', 'Porque actúa como amortiguador térmico dentro de los vasos sanguíneos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-004-opt-c', 'CG-BIO-004', 'C', 'Porque digiere mecánicamente las grasas en el tracto intestinal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-004-opt-d', 'CG-BIO-004', 'D', 'Porque suministra oxígeno directo a las membranas musculares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-006', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, '¿Cuál es la diferencia fundamental entre los procesos de división celular de meiosis y mitosis?', 'La mitosis es un proceso conservador para el crecimiento y reparación tisular en células somáticas (mantiene la dotación 2n), mientras que la meiosis es una división reduccional (pasa de 2n a n) en células germinales con recombinación genética homóloga (crossing-over).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-006-opt-a', 'CG-BIO-006', 'A', 'La meiosis produce cuatro células haploides genéticamente diversas (gametos); la mitosis genera dos células diploides idénticas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-006-opt-b', 'CG-BIO-006', 'B', 'La mitosis duplica el número de cromosomas a una dotación tetraploide en cada ciclo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-006-opt-c', 'CG-BIO-006', 'C', 'La meiosis ocurre exclusivamente en neuronas y células epiteliales somáticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-006-opt-d', 'CG-BIO-006', 'D', 'La mitosis produce gametos para la fecundación sexual cruzada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-008', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'De acuerdo con la propuesta formulada por Charles Darwin, ¿cuál es el mecanismo principal que explica la adaptación y diversidad de las especies?', 'La teoría darwiniana postula que en las poblaciones existe variabilidad natural. Aquellos organismos portadores de variaciones ventajosas frente a las presiones del medio tienen mayor éxito reproductivo diferencial, transmitiendo dichos rasgos a las generaciones siguientes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-008-opt-a', 'CG-BIO-008', 'A', 'La selección natural de variaciones heredables que otorgan ventajas adaptativas de supervivencia y reproducción', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-008-opt-b', 'CG-BIO-008', 'B', 'La herencia forzada de caracteres adquiridos por el uso y desuso de órganos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-008-opt-c', 'CG-BIO-008', 'C', 'La creación simultánea e inmutable de todos los seres vivos en formas definitivas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-008-opt-d', 'CG-BIO-008', 'D', 'La hibridación artificial obligatoria dirigida por laboratorios humanos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-009', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'En la ecología, ¿qué se entiende por comunidad biológica o biocenosis?', 'La comunidad biológica comprende todas las poblaciones bióticas que conviven y se relacionan (depredación, simbiosis, competencia) en un territorio determinado, diferenciándose del ecosistema al no incluir formalmente el biotopo abiótico.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-009-opt-a', 'CG-BIO-009', 'A', 'El conjunto de todas las poblaciones de diferentes especies que coexisten e interactúan en un mismo hábitat', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-009-opt-b', 'CG-BIO-009', 'B', 'El conjunto exclusivo de individuos de una misma especie en un área geográfica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-009-opt-c', 'CG-BIO-009', 'C', 'La suma total de minerales y rocas presentes en la litosfera de una cuenca', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-009-opt-d', 'CG-BIO-009', 'D', 'El clima y la radiación solar considerados de forma aislada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-011', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, '¿Cuál es el rol ecológico fundamental que desempeñan los organismos productores en un ecosistema?', 'Los productores (organismos autótrofos como plantas, algas y cianobacterias) son la base trófica de los ecosistemas terrestres y acuáticos: transforman agua, CO2 y luz en azúcares mediante fotosíntesis, sosteniendo a los consumidores.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-011-opt-a', 'CG-BIO-011', 'A', 'Fijar energía solar o química para transformar materia inorgánica en biomasa orgánica utilizable', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-011-opt-b', 'CG-BIO-011', 'B', 'Consumir carnívoros superiores para regular la población de depredadores', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-011-opt-c', 'CG-BIO-011', 'C', 'Descomponer exclusivamente los restos esqueléticos de mamíferos marinos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-011-opt-d', 'CG-BIO-011', 'D', 'Filtrar la radiación cósmica en las capas altas de la estratosfera', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-015', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'En los organismos pluricelulares, ¿qué concepto biológico describe el mecanismo de regulación coordinada que mantiene el equilibrio dinámico del medio interno?', 'La homeostasis (Claude Bernard, Walter Cannon) es la propiedad de los sistemas vivos de regular activamente sus variables fisiológicas internas (temperatura, pH, glucemia, volumen hídrico) frente a fluctuaciones ambientales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-015-opt-a', 'CG-BIO-015', 'A', 'La homeostasis', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-015-opt-b', 'CG-BIO-015', 'B', 'La hidrólisis gástrica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-015-opt-c', 'CG-BIO-015', 'C', 'La fosforilación oxidativa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-015-opt-d', 'CG-BIO-015', 'D', 'La fotosíntesis anoxigénica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-017', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'En el estudio de las ciencias naturales, ¿a qué alude ampliamente el concepto de biodiversidad?', 'La biodiversidad abarca la riqueza de la vida en todos sus niveles jerárquicos: variabilidad genética intraespecífica, diversidad taxonómica de especies y multiplicidad de comunidades y biomas en el planeta.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-017-opt-a', 'CG-BIO-017', 'A', 'A la variedad total de formas de vida, abarcando la diversidad genética, de especies y de ecosistemas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-017-opt-b', 'CG-BIO-017', 'B', 'Únicamente a la cantidad de cabezas de ganado bovino en pastizales cultivados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-017-opt-c', 'CG-BIO-017', 'C', 'Al porcentaje de superficie forestal talada para proyectos agroindustriales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-017-opt-d', 'CG-BIO-017', 'D', 'A las especies artificiales creadas exclusivamente en jardines botánicos cerrados', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-BIO-020', 'his_bol', 'tema-esfm-his_bol-1', 'esfm-bolivia', 3, 90, 'Desde el concepto biológico formulado por Ernst Mayr, ¿cómo se define a una especie?', 'El concepto biológico de especie se sustenta en el aislamiento reproductivo: una especie es una comunidad de organismos interfértiles aislada reproductivamente de otros grupos biológicos similares.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-020-opt-a', 'CG-BIO-020', 'A', 'Un grupo de poblaciones naturales cuyos individuos pueden cruzarse entre sí y dejar descendencia fértil', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-020-opt-b', 'CG-BIO-020', 'B', 'Un conjunto de seres vivos que comparten exactamente el mismo peso y color de piel', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-020-opt-c', 'CG-BIO-020', 'C', 'Cualquier organismo que habite en una misma región climática sin importar su genética', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-BIO-020-opt-d', 'CG-BIO-020', 'D', 'Una clasificación artificial basada en la utilidad comercial del organismo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-TEC-001', 'his_bol', 'tema-esfm-his_bol-11', 'esfm-bolivia', 3, 90, 'En la estructura interna de una computadora, ¿cuál es el componente encargado de ejecutar instrucciones de programas y coordinar el procesamiento central de datos?', 'La CPU (Central Processing Unit) es el cerebro del computador: contiene la unidad de control y la unidad aritmético-lógica (ALU), ejecutando las instrucciones de código máquina que sostienen el funcionamiento de sistemas y aplicaciones.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-001-opt-a', 'CG-TEC-001', 'A', 'La Unidad Central de Procesamiento (CPU o microprocesador)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-001-opt-b', 'CG-TEC-001', 'B', 'La fuente de alimentación conmutada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-001-opt-c', 'CG-TEC-001', 'C', 'El chasis metálico externo de protección', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-001-opt-d', 'CG-TEC-001', 'D', 'La memoria ROM no modificable de solo lectura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-TEC-002', 'his_bol', 'tema-esfm-his_bol-11', 'esfm-bolivia', 3, 90, 'En el ámbito de las redes informáticas, ¿qué dispositivo permite interconectar diferentes redes y encaminar paquetes de datos hacia su destino a través de la ruta óptima?', 'Un enrutador o router opera en la capa de red (Capa 3 del modelo OSI) analizando direcciones IP y tablas de encaminamiento para dirigir el tráfico de paquetes de datos entre redes locales y redes extensas (WAN/Internet).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-002-opt-a', 'CG-TEC-002', 'A', 'El router (enrutador)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-002-opt-b', 'CG-TEC-002', 'B', 'El teclado ergonómico USB', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-002-opt-c', 'CG-TEC-002', 'C', 'El monitor con tecnología LED', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-002-opt-d', 'CG-TEC-002', 'D', 'El disipador de calor pasivo de aluminio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-TEC-003', 'his_bol', 'tema-esfm-his_bol-11', 'esfm-bolivia', 3, 90, '¿Cuál es la función primordial del software de sistema operativo en un equipo de computación?', 'El sistema operativo (Windows, Linux, macOS) administra los recursos de memoria, procesos, archivos y dispositivos de entrada/salida, sirviendo de puente intermediario entre el hardware y los programas de usuario.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-003-opt-a', 'CG-TEC-003', 'A', 'Administrar y asignar los recursos físicos del hardware y ofrecer una plataforma para las aplicaciones', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-003-opt-b', 'CG-TEC-003', 'B', 'Diseñar afiches gráficos publicitarios de manera automática', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-003-opt-c', 'CG-TEC-003', 'C', 'Limpiar físicamente el polvo de los circuitos electrónicos internos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-003-opt-d', 'CG-TEC-003', 'D', 'Aumentar mecánicamente la velocidad del disco rígido mediante imanes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-TEC-004', 'his_bol', 'tema-esfm-his_bol-11', 'esfm-bolivia', 3, 90, 'En las aplicaciones de hojas de cálculo, ¿cuál es la característica principal que permite automatizar cálculos matemáticos y estadísticos entre celdas?', 'Las hojas de cálculo procesan dinámicamente datos mediante fórmulas que vinculan coordenadas de celdas y aplican operaciones algebraicas y lógicas, actualizando automáticamente los resultados ante cualquier variación de los datos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-004-opt-a', 'CG-TEC-004', 'A', 'El uso de fórmulas y funciones matemáticas predefinidas iniciadas con el signo igual (=)', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-004-opt-b', 'CG-TEC-004', 'B', 'El cambio manual de colores en los bordes de la cuadrícula', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-004-opt-c', 'CG-TEC-004', 'C', 'La inserción obligatoria de imágenes de mapas cartográficos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-004-opt-d', 'CG-TEC-004', 'D', 'El guardado exclusivo de archivos en formato de texto plano sin formato', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-TEC-020', 'his_bol', 'tema-esfm-his_bol-11', 'esfm-bolivia', 3, 90, 'En seguridad digital, una contraseña robusta y segura se caracteriza principalmente por:', 'Una contraseña segura dificulta los ataques de fuerza bruta y diccionario al incrementar su entropía mediante combinaciones variadas de caracteres alfanuméricos y símbolos, evitando datos personales predecibles.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-020-opt-a', 'CG-TEC-020', 'A', 'Combinar letras mayúsculas, minúsculas, números y caracteres especiales con longitud suficiente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-020-opt-b', 'CG-TEC-020', 'B', 'Utilizar únicamente la fecha de nacimiento del usuario para facilitar su recuerdo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-020-opt-c', 'CG-TEC-020', 'C', 'Estar compuesta por secuencias numéricas continuas como ''123456''', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-TEC-020-opt-d', 'CG-TEC-020', 'D', 'Compartirse públicamente en redes sociales para evitar su extravío', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-001', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En la teoría de la comunicación formulada por Roman Jakobson, ¿cuál es la función del lenguaje que se centra principalmente en el referente y en transmitir información objetiva?', 'La función referencial se enfoca en el contexto extralingüístico y los hechos de la realidad exterior, priorizando la claridad conceptual y la objetividad informativa (típica del discurso científico y periodístico).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-001-opt-a', 'CG-LEN-001', 'A', 'Función referencial o representativa', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-001-opt-b', 'CG-LEN-001', 'B', 'Función poética o estética', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-001-opt-c', 'CG-LEN-001', 'C', 'Función metalingüística explicativa', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-001-opt-d', 'CG-LEN-001', 'D', 'Función fática de contacto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-002', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En el análisis gramatical de la oración, ¿cómo se define correctamente el sujeto dentro de la estructura oracional?', 'El sujeto es el constituyente básico oracional que rige la concordancia gramatical con el núcleo verbal en número y persona, representando a la entidad de la que se afirma, niega o describe algo en el predicado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-002-opt-a', 'CG-LEN-002', 'A', 'El sintagma nominal del cual se predica una acción o cualidad y que concuerda en número y persona con el verbo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-002-opt-b', 'CG-LEN-002', 'B', 'La palabra invariable que une dos oraciones subordinadas mediante un nexo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-002-opt-c', 'CG-LEN-002', 'C', 'El complemento que indica obligatoriamente el lugar físico donde ocurre un hecho', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-002-opt-d', 'CG-LEN-002', 'D', 'Cualquier sustantivo que aparezca al final del predicado en voz pasiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-003', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuál es la función morfosintáctica primordial del adjetivo en una oración?', 'El adjetivo se integra al sintagma nominal como modificador directo del sustantivo núcleo, concordando con él en género y número para delimitar, caracterizar o calificar su significado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-003-opt-a', 'CG-LEN-003', 'A', 'Modificar al sustantivo aportando cualidades, propiedades o determinaciones con las que concuerda', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-003-opt-b', 'CG-LEN-003', 'B', 'Sustituir al verbo conjugado en tiempos compuestos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-003-opt-c', 'CG-LEN-003', 'C', 'Enlazar dos proposiciones coordinadas como conjunción distributiva', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-003-opt-d', 'CG-LEN-003', 'D', 'Expresar el tiempo cronológico exacto en que se inició la acción', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-004', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuál es la finalidad principal del uso de la tilde diacrítica en la lengua española?', 'La tilde diacrítica no responde a las reglas fonéticas generales de agudas, llanas o esdrújulas, sino a un criterio distintivo semántico-funcional (por ejemplo: ''él'' pronombre vs. ''el'' artículo; ''dé'' verbo vs. ''de'' preposición).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-004-opt-a', 'CG-LEN-004', 'A', 'Diferenciar palabras que tienen la misma forma gráfica pero distinta función gramatical o significado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-004-opt-b', 'CG-LEN-004', 'B', 'Marcar obligatoriamente la sílaba tónica en todas las palabras esdrújulas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-004-opt-c', 'CG-LEN-004', 'C', 'Señalar el final de un párrafo narrativo extenso', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-004-opt-d', 'CG-LEN-004', 'D', 'Indicar que una vocal debe pronunciarse con timbre nasal agudo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-006', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En la retórica literaria, ¿cómo se denomina la figura expresiva basada en la repetición deliberada de un mismo sonido consonántico para generar efectos rítmicos o acústicos?', 'La aliteración es una figura de dicción que aprovecha la reiteración de determinados fonemas dentro de un verso o cláusula para evocar impresiones sensoriales o potenciar la musicalidad poética.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-006-opt-a', 'CG-LEN-006', 'A', 'La aliteración', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-006-opt-b', 'CG-LEN-006', 'B', 'La hipérbole', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-006-opt-c', 'CG-LEN-006', 'C', 'El oxímoron', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-006-opt-d', 'CG-LEN-006', 'D', 'La antítesis', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-007', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En las oraciones compuestas, ¿cuál es la característica fundamental que define a las proposiciones subordinadas respecto de la proposición principal?', 'Una proposición subordinada carece de autonomía sintáctica independiente y desempeña una función secundaria (sustantiva, adjetiva o adverbial) subordinada a la proposición principal mediante conectores o nexos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-007-opt-a', 'CG-LEN-007', 'A', 'Su dependencia sintáctica y semántica al integrarse como elemento funcional dentro de la proposición principal', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-007-opt-b', 'CG-LEN-007', 'B', 'Su independencia absoluta pudiendo funcionar como oraciones aisladas sin nexos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-007-opt-c', 'CG-LEN-007', 'C', 'Su exigencia de tener un sujeto plural en tiempo pretérito', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-007-opt-d', 'CG-LEN-007', 'D', 'La ausencia total de un verbo conjugado en su estructura', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-008', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En el lenguaje literario, ¿en qué consiste la metáfora como recurso tropológico?', 'La metáfora identifica un término real con uno evocado o imaginario sobre la base de una analogía implícita (identidad figurada), prescindiendo de partículas comparativas como ''como'' o ''semejante a''.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-008-opt-a', 'CG-LEN-008', 'A', 'En la traslación de significado entre dos realidades por semejanza analógica sin usar nexos comparativos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-008-opt-b', 'CG-LEN-008', 'B', 'En la exageración desmedida de las cualidades de un objeto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-008-opt-c', 'CG-LEN-008', 'C', 'En la descripción técnica y literal de procesos biológicos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-008-opt-d', 'CG-LEN-008', 'D', 'En el ordenamiento alfabético estricto de las estrofas poéticas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-009', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En la lingüística del texto, ¿a qué aspecto fundamental alude el concepto de coherencia textual?', 'La coherencia es la propiedad textual que atañe a la dimensión semántica profunda: asegura que los enunciados compartan un tema común, sigan un orden comprensible y no presenten contradicciones lógicas internas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-009-opt-a', 'CG-LEN-009', 'A', 'A la organización lógica y significativa de las ideas que garantiza la unidad temática global del texto', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-009-opt-b', 'CG-LEN-009', 'B', 'Al tipo de letra y espaciado interlineal seleccionado en el procesador', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-009-opt-c', 'CG-LEN-009', 'C', 'Al número de páginas y párrafos que contiene un volumen impreso', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-009-opt-d', 'CG-LEN-009', 'D', 'A la inclusión forzada de rimas consonantes al final de cada frase', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-010', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuál es el rasgo definitorio del ensayo como género discursivo literario y académico?', 'El ensayo se distingue por su enfoque analítico y ensayístico: combina rigor conceptual, libertad estructural y la voz subjetiva del autor para defender puntos de vista mediante argumentos reflexivos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-010-opt-a', 'CG-LEN-010', 'A', 'Es un texto en prosa reflexivo y argumentativo donde el autor expone una tesis personal fundamentada', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-010-opt-b', 'CG-LEN-010', 'B', 'Es una composición lírica en verso libre destinada exclusivamente al canto coral', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-010-opt-c', 'CG-LEN-010', 'C', 'Es una narración fantástica con animales parlantes que incluye moraleja explícita', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-010-opt-d', 'CG-LEN-010', 'D', 'Es un manual reglamentario de procedimientos administrativos obligatorios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-014', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuál es la función sintáctica primordial de la coma (,) en la escritura del español?', 'La coma articula la estructura oracional, permitiendo aislar aclaraciones, ordenar series de elementos análogos y estructurar proposiciones subordinadas, evitando confusiones semánticas en la lectura.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-014-opt-a', 'CG-LEN-014', 'A', 'Organizar el discurso, delimitar incisos, vocativos y enumeraciones, y evitar ambigüedades interpretativas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-014-opt-b', 'CG-LEN-014', 'B', 'Señalar el cierre definitivo de un capítulo bibliográfico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-014-opt-c', 'CG-LEN-014', 'C', 'Indicar que la siguiente palabra debe escribirse en mayúscula obligatoria', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-014-opt-d', 'CG-LEN-014', 'D', 'Separar proposiciones opuestas sin guardar ninguna relación sintáctica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-016', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, 'En la producción textual, ¿mediante qué recursos lingüísticos se logra principalmente la cohesión formal entre enunciados?', 'La cohesión es el conjunto de mecanismos superficiales y sintácticos que enlazan gramaticalmente las oraciones del texto, guiando al lector a través de transiciones lógicas claras y evitando redundancias innecesarias.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-016-opt-a', 'CG-LEN-016', 'A', 'Conectores lógicos, pronombres anafóricos, elipsis y mecanismos de recurrencia léxica', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-016-opt-b', 'CG-LEN-016', 'B', 'Dibujos ilustrativos insertados al margen del folio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-016-opt-c', 'CG-LEN-016', 'C', 'La repetición exacta y mecánica del mismo sustantivo en todas las líneas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-016-opt-d', 'CG-LEN-016', 'D', 'El cambio aleatorio de idiomas dentro del mismo párrafo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-017', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuándo se considera que una palabra es polisémica en el léxico español?', 'La polisemia ocurre cuando un término manifiesta múltiples acepciones vinculadas entre sí por un núcleo conceptual común o extensión figurada (como ''pie'' de persona, de montaña o de página), activadas según el contexto.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-017-opt-a', 'CG-LEN-017', 'A', 'Cuando un mismo significante posee varios significados emparentados por analogía o extensión', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-017-opt-b', 'CG-LEN-017', 'B', 'Cuando dos palabras distintas suenan igual pero tienen etimologías completamente inconexas', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-017-opt-c', 'CG-LEN-017', 'C', 'Cuando una palabra solo puede utilizarse en una única disciplina técnica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-017-opt-d', 'CG-LEN-017', 'D', 'Cuando carece de sílaba tónica y requiere acento prosódico auxiliar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-018', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Cuál es la finalidad comunicativa principal de un texto argumentativo?', 'El texto argumentativo tiene una clara orientación pragmática: su propósito es influir en la perspectiva del lector o auditorio, defendiendo una tesis mediante premisas lógicas, datos sustentatorios y contrargumentación.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-018-opt-a', 'CG-LEN-018', 'A', 'Convencer o persuadir al receptor sobre una tesis o postura mediante razones, pruebas y argumentos válidos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-018-opt-b', 'CG-LEN-018', 'B', 'Relatar cronológicamente aventuras ficticias en orden estrictamente temporal', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-018-opt-c', 'CG-LEN-018', 'C', 'Brindar instrucciones paso a paso para armar un artefacto electrodoméstico', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-018-opt-d', 'CG-LEN-018', 'D', 'Presentar definiciones enciclopédicas desprovistas de opinión o valoración', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-019', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Qué autor es considerado un exponente central del indigenismo en la literatura boliviana del siglo XX por su obra de denuncia social ''Raza de Bronce''?', 'Alcides Arguedas es la figura fundacional del indigenismo narrativo en Bolivia. Su novela ''Raza de Bronce'' (1919) denunció vigorosamente las condiciones de servidumbre, pongueaje y explotación de los comunarios aymaras frente a los hacendados feudales.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-019-opt-a', 'CG-LEN-019', 'A', 'Alcides Arguedas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-019-opt-b', 'CG-LEN-019', 'B', 'Franz Tamayo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-019-opt-c', 'CG-LEN-019', 'C', 'Jaime Saenz', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-019-opt-d', 'CG-LEN-019', 'D', 'Gabriel René Moreno', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('CG-LEN-020', 'his_bol', 'tema-esfm-his_bol-6', 'esfm-bolivia', 3, 90, '¿Qué autor boliviano es reconocido por una obra poética y narrativa profundamente introspectiva, mística y vinculada a la experiencia urbana y marginal de La Paz?', 'Jaime Saenz (autor de ''Felipe Delgado'', ''La noche'' e ''Imágenes paceñas'') es uno de los escritores más singulares de la literatura boliviana, célebre por su lírica introspectiva que aborda la muerte, la bohemia, los aparapitas y el paisaje nocturnal de La Paz.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-020-opt-a', 'CG-LEN-020', 'A', 'Jaime Saenz', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-020-opt-b', 'CG-LEN-020', 'B', 'Ricardo Jaimes Freyre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-020-opt-c', 'CG-LEN-020', 'C', 'Adela Zamudio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('CG-LEN-020-opt-d', 'CG-LEN-020', 'D', 'Óscar Alfaro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LEY-001', 'his_bol', 'tema-esfm-his_bol-7', 'esfm-simon-bolivar', 4, 90, 'Según la Ley 070 "Avelino Siñani - Elizardo Pérez", ¿cuál de las siguientes es una base fundamental de la educación boliviana?', 'Confundir las bases del Código de la Educación de 1955 o la Ley 1565 con las bases de la Ley 070 actual.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-001-opt-a', 'ESFM-LEY-001', 'A', 'Es descolonizadora, liberadora, revolucionaria, antiimperialista y despatriarcalizadora.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-001-opt-b', 'ESFM-LEY-001', 'B', 'Es de doctrina católica obligatoria, monolingüe castellana y privatizadora.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-001-opt-c', 'ESFM-LEY-001', 'C', 'Es de financiamiento exclusivo mediante donaciones de organismos internacionales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-001-opt-d', 'ESFM-LEY-001', 'D', 'Es elitista y selectiva en función del estrato socioeconómico de la familia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LEY-002', 'his_bol', 'tema-esfm-his_bol-7', 'esfm-simon-bolivar', 4, 90, '¿Cuáles son los 4 campos de saberes y conocimientos que estructuran el Currículo del Sistema Educativo Plurinacional?', 'Mencionar las áreas disciplinares tradicionales de la primaria tradicional en lugar de los 4 Campos Sociocomunitarios.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-002-opt-a', 'ESFM-LEY-002', 'A', 'Cosmos y Pensamiento, Vida Tierra Territorio, Comunidad y Sociedad, Ciencia Tecnología y Producción.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-002-opt-b', 'ESFM-LEY-002', 'B', 'Matemáticas, Lenguaje, Ciencias Naturales y Ciencias Sociales.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-002-opt-c', 'ESFM-LEY-002', 'C', 'Física, Química, Biología y Filosofía exclusivamente.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-002-opt-d', 'ESFM-LEY-002', 'D', 'Humanidades, Tecnología, Deportes y Artes.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LEY-003', 'his_bol', 'tema-esfm-his_bol-7', 'esfm-simon-bolivar', 4, 90, '¿Quiénes fueron Avelino Siñani y Elizardo Pérez en la historia de la educación boliviana?', 'Asignarles cargos ministeriales gubernamentales cuando su obra fue una gesta social y comunitaria nacida en el ayllu.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-003-opt-a', 'ESFM-LEY-003', 'A', 'Fundadores de la Escuela Ayllu de Warisata en 1931, pionera de la educación comunitaria y productiva indígena.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-003-opt-b', 'ESFM-LEY-003', 'B', 'Ministros de educación durante la Guerra del Pacífico en 1879.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-003-opt-c', 'ESFM-LEY-003', 'C', 'Presidentes de la República fundadores de la Universidad Mayor de San Andrés.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-003-opt-d', 'ESFM-LEY-003', 'D', 'Autores de la letra y música del Himno Nacional de Bolivia.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('ESFM-LEY-004', 'his_bol', 'tema-esfm-his_bol-7', 'esfm-simon-bolivar', 4, 90, '¿Cuál es la diferencia fundamental entre INTRACULTURALIDAD e INTERCULTURALIDAD en el Sistema Educativo Plurinacional?', 'Confundir el prefijo "intra" (hacia adentro, identidad propia) con "inter" (entre culturas distintas).', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-004-opt-a', 'ESFM-LEY-004', 'A', 'La intraculturalidad fortalece la propia identidad cultural originaria; la interculturalidad promueve el diálogo simétrico entre culturas.', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-004-opt-b', 'ESFM-LEY-004', 'B', 'La intraculturalidad es para la ciudad y la interculturalidad es solo para el campo.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-004-opt-c', 'ESFM-LEY-004', 'C', 'Son términos exactamente idénticos sin distinción pedagógica en la norma.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('ESFM-LEY-004-opt-d', 'ESFM-LEY-004', 'D', 'La interculturalidad implica olvidar las raíces propias para asimilar la cultura foránea dominante.', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
