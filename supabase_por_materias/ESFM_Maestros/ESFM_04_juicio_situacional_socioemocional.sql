-- ============================================================================
-- SELAH SUPABASE: JUICIO SITUACIONAL Y HABILIDADES SOCIOEMOCIONALES (ESFM)
-- Código de Materia: 'psi' | Total Reactivos: 15
-- ============================================================================

BEGIN;

-- 1. SUBTEMAS DE JUICIO SITUACIONAL Y HABILIDADES SOCIOEMOCIONALES (ESFM)
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-1', 'psi', 'Juicio Situacional / Autorregulación y Ética Docente', 'T1', 1)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-2', 'psi', 'Juicio Situacional / Detección y Apoyo Psicosocial', 'T2', 2)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-3', 'psi', 'Juicio Situacional / Diagnóstico Pedagógico', 'T3', 3)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-4', 'psi', 'Juicio Situacional / Diversidad Lingüística y Cultural', 'T4', 4)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-5', 'psi', 'Juicio Situacional / Empatía y Comunidad', 'T5', 5)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-6', 'psi', 'Juicio Situacional / Gestión de la Resiliencia Frente al Fracaso', 'T6', 6)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-7', 'psi', 'Juicio Situacional / Gestión del Clima de Aula', 'T7', 7)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-8', 'psi', 'Juicio Situacional / Inclusión de Estudiantes con Discapacidad', 'T8', 8)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-9', 'psi', 'Juicio Situacional / Inclusión y Neurodiversidad', 'T9', 9)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-10', 'psi', 'Juicio Situacional / Liderazgo Pedagógico Comunitario', 'T10', 10)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-11', 'psi', 'Juicio Situacional / Manejo del Estrés y Trabajo en Equipo', 'T11', 11)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-12', 'psi', 'Juicio Situacional / Mediación de Conflictos', 'T12', 12)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-13', 'psi', 'Juicio Situacional / Mediación de Conflictos de Género', 'T13', 13)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-14', 'psi', 'Juicio Situacional / Vinculación Escuela-Comunidad', 'T14', 14)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;
INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)
VALUES ('tema-esfm-psi-15', 'psi', 'Juicio Situacional / Vocación y Ética Profesional', 'T15', 15)
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

-- 2. PREGUNTAS Y OPCIONES (15 reactivos)
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-001', 'psi', 'tema-esfm-psi-7', 'esfm-bolivia', 3, 90, 'La persona postulante se encuentra a cargo del último curso de secundaria. Durante una sesión de revisión para los exámenes de ingreso universitario, un estudiante que generalmente tiene buen desempeño comienza a criticar abiertamente la metodología de enseñanza, afirmando que es ''anticuada e inútil''. Otros estudiantes empiezan a mostrar signos de acuerdo, generando un ambiente de tensión colectiva. El estudiante agrega: ''Con esta forma de enseñar, ninguno de nosotros va a pasar el examen''. Ante esta situación, ¿cuál sería la respuesta más apropiada para manejar la tensión?', 'El juicio situacional docente valora la autorregulación emocional, la asertividad y la capacidad de transformar un momento de tensión en una oportunidad formativa de diálogo y escucha activa, canalizando la ansiedad del grupo hacia acuerdos pedagógicos compartidos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-001-opt-a', 'HS-JS-001', 'A', 'Escuchar con serenidad el malestar del estudiante, validar su preocupación por el examen y abrir un espacio constructivo para consensuar ajustes metodológicos', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-001-opt-b', 'HS-JS-001', 'B', 'Expulsar al estudiante del aula de inmediato para preservar la autoridad frente al grupo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-001-opt-c', 'HS-JS-001', 'C', 'Ignorar el reclamo y continuar con la explicación fingiendo que no ocurrió nada', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-001-opt-d', 'HS-JS-001', 'D', 'Desafiar al estudiante a dictar la clase para evidenciar su falta de preparación', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-002', 'psi', 'tema-esfm-psi-3', 'esfm-bolivia', 3, 90, 'Durante una jornada de observación en un colegio rural multigrado, la persona postulante nota que los estudiantes de diferentes edades muestran dificultades para trabajar en equipo. El director ofrece acceso a las planificaciones de aula y a los registros de evaluación diagnóstica de los últimos tres meses. Como futura maestra o futuro maestro interesado en su formación, ¿cuál sería la acción más pertinente para comprender mejor esta situación?', 'Muestra iniciativa investigativa, comprensión pedagógica de la diversidad en aulas multigrado y capacidad para diseñar estrategias colaborativas multinivel sustentadas en datos de evaluación diagnóstica y observación contextual.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-002-opt-a', 'HS-JS-002', 'A', 'Analizar los diagnósticos previos y observar directamente las dinámicas de interacción entre estudiantes para diseñar actividades cooperativas adaptadas a las distintas edades', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-002-opt-b', 'HS-JS-002', 'B', 'Separar definitivamente a los estudiantes por edades impidiendo cualquier contacto o actividad grupal entre ellos', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-002-opt-c', 'HS-JS-002', 'C', 'Delegar la planificación íntegra de las clases y la resolución de las dinámicas grupales a los padres de familia', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-002-opt-d', 'HS-JS-002', 'D', 'Suspender las actividades grupales y limitarse a copiado individual en pizarra para evitar desorden', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-003', 'psi', 'tema-esfm-psi-5', 'esfm-bolivia', 3, 90, 'Durante una reunión de padres de familia, un padre expresa con gran emotividad su preocupación porque su hijo, quien presenta dificultades de aprendizaje, no está recibiendo suficiente apoyo. Mientras expone su situación, varios padres comienzan a mostrar señales de impaciencia. Como maestra o maestro a cargo de la reunión, ¿cuál sería la estrategia más apropiada para manejar esta situación?', 'Equilibra la contención empática individual con la gestión ordenada y respetuosa del grupo, garantizando un seguimiento pedagógico personalizado y reforzando la alianza entre la escuela, la familia y la comunidad bajo principios de inclusión.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-003-opt-a', 'HS-JS-003', 'A', 'Acoger empáticamente la inquietud del padre, calmar al grupo recordando la importancia de cada estudiante y acordar una entrevista personalizada para revisar el plan de apoyo pedagógico', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-003-opt-b', 'HS-JS-003', 'B', 'Cortar la intervención del padre recordándole bruscamente que el tiempo de la asamblea comunitaria es limitado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-003-opt-c', 'HS-JS-003', 'C', 'Pedir a los demás padres de familia que voten si el estudiante con dificultades debe permanecer en la escuela o ser retirado', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-003-opt-d', 'HS-JS-003', 'D', 'Evitar responder y derivar toda la responsabilidad a la dirección distrital sin ofrecer seguimiento escolar', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-004', 'psi', 'tema-esfm-psi-12', 'esfm-bolivia', 3, 90, 'Durante una reunión de docentes para planificar el proyecto interdisciplinario anual, surge un conflicto entre dos colegas con enfoques pedagógicos diferentes: la profesora de Ciencias Sociales propone un proyecto basado en la investigación histórica con énfasis en el análisis crítico de fuentes, mientras que el profesor de Matemática defiende un proyecto centrado en estadísticas y modelado matemático de fenómenos sociales. La discusión se torna tensa, con argumentos que cuestionan la relevancia de cada propuesta. Como maestra o maestro que busca mediar este desacuerdo, ¿cuál sería la estrategia más adecuada para gestionar el conflicto?', 'Promueve la mediación constructiva y la interdisciplinariedad real, reconociendo el valor complementario de ambas áreas de conocimiento para enriquecer la experiencia de aprendizaje y consolidar una cultura de trabajo colegiado.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-004-opt-a', 'HS-JS-004', 'A', 'Facilitar un diálogo reflexivo identificando puntos de encuentro para integrar el análisis histórico cualitativo con los modelos cuantitativos en un proyecto articulado', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-004-opt-b', 'HS-JS-004', 'B', 'Tomar partido por el docente con mayor antigüedad en la unidad educativa y desestimar la propuesta del otro', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-004-opt-c', 'HS-JS-004', 'C', 'Cancelar el proyecto interdisciplinario y sugerir que cada materia trabaje de forma aislada sin articulación curricular', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-004-opt-d', 'HS-JS-004', 'D', 'Elevar una queja formal a la dirección solicitando sanciones disciplinarias para ambos colegas por discutir en reunión', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-005', 'psi', 'tema-esfm-psi-9', 'esfm-bolivia', 3, 90, 'Durante una sesión de trabajo en grupo en cuarto de primaria, un estudiante con diagnóstico de TEA (Trastorno del Espectro Autista) manifiesta incomodidad ante los ruidos fuertes y la proximidad física de sus compañeros. Un grupo de estudiantes comienza a burlarse de sus reacciones, imitando sus movimientos y aumentando deliberadamente el volumen de voz. La persona postulante, en su rol de maestra o maestro a cargo, observa la situación. ¿Cuál sería la intervención más adecuada en ese momento?', 'Prioriza la protección inmediata y el bienestar del estudiante vulnerable, aplicando una disciplina formativa y restaurativa orientada a la empatía y la no discriminación en el marco de la educación inclusiva y los derechos estudiantiles.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-005-opt-a', 'HS-JS-005', 'A', 'Intervenir de inmediato para frenar las burlas, brindar contención al estudiante con TEA, y generar un espacio reflexivo formativo sobre respeto, empatía y neurodiversidad con el grupo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-005-opt-b', 'HS-JS-005', 'B', 'Ignorar la conducta de los compañeros considerando que son simples ''juegos de niños'' que pasarán con el tiempo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-005-opt-c', 'HS-JS-005', 'C', 'Retirar permanentemente al estudiante con TEA del aula ordinaria y aislarlo en otra sala para evitar molestias', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-005-opt-d', 'HS-JS-005', 'D', 'Gritar a los agresores y aplicar castigos punitivos severos sin explicarles las razones éticas ni formativas de la falta', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-006', 'psi', 'tema-esfm-psi-4', 'esfm-bolivia', 3, 90, 'En una unidad educativa periurbana, un estudiante recién trasladado de una comunidad quechua-hablante muestra timidez extrema y se niega a participar oralmente en clase por temor a que sus compañeros se burlen de su acento. ¿Cuál es la estrategia socioemocional y pedagógica más pertinente por parte del docente?', 'Fomenta la seguridad emocional y el sentido de pertenencia mediante el enfoque intracultural e intercultural, reconociendo la diversidad lingüística de Bolivia como una fortaleza pedagógica y erradicando prejuicios discriminatorios.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-006-opt-a', 'HS-JS-006', 'A', 'Promover un clima de valoración de la riqueza plurilingüe del país, brindar refuerzo positivo a sus intervenciones y coordinar actividades bilingües donde su lengua materna sea reconocida como un saber valioso', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-006-opt-b', 'HS-JS-006', 'B', 'Exigirle que hable únicamente en castellano estándar bajo advertencia de disminuir su nota en expresión oral', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-006-opt-c', 'HS-JS-006', 'C', 'Ignorar su silencio y eximirlo de toda participación durante todo el año escolar para no incomodarlo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-006-opt-d', 'HS-JS-006', 'D', 'Pedir a un compañero que hable y responda siempre por él en todas las evaluaciones', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-007', 'psi', 'tema-esfm-psi-1', 'esfm-bolivia', 3, 90, 'Durante la aplicación de un examen trimestral, el maestro observa que dos estudiantes están intercambiando hojas con respuestas. Al verse descubiertos, uno de ellos reacciona de manera desafiante acusando al docente de ''tenerle mala fe''. ¿Cuál es la respuesta profesional más adecuada?', 'Demuestra autorregulación emocional y asertividad pedagógica. Resuelve la falta con firmeza ética pero sin humillación pública, protegiendo el clima de concentración del aula y transformando el incidente en una oportunidad de reflexión moral.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-007-opt-a', 'HS-JS-007', 'A', 'Mantener la calma y el tono neutro, retirar discretamente las pruebas para evitar alteración del grupo, y dialogar al finalizar la clase de manera privada sobre la honestidad académica y las consecuencias formativas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-007-opt-b', 'HS-JS-007', 'B', 'Gritar al estudiante frente a todo el curso para demostrar quién tiene la autoridad en el aula', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-007-opt-c', 'HS-JS-007', 'C', 'Romper el examen en pedazos de forma visible y expulsar a los estudiantes sin derecho a réplica', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-007-opt-d', 'HS-JS-007', 'D', 'Hacer la vista gorda para evitar confrontaciones desagradables que puedan escalar a la dirección', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-008', 'psi', 'tema-esfm-psi-11', 'esfm-bolivia', 3, 90, 'Al cierre del ciclo escolar, la carga de llenado de registros pedagógicos y organización de ferias socioproductivas genera un clima de irritabilidad y desánimo generalizado en el plantel docente. Varios colegas manifiestan querer abandonar los proyectos comunitarios. Como integrante del equipo docente, ¿cuál es la actitud más constructiva?', 'Refleja resiliencia, empatía hacia el equipo y proactividad para encontrar soluciones organizativas y tecnológicas que mitiguen el estrés laboral docente, preservando los compromisos pedagógicos con la comunidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-008-opt-a', 'HS-JS-008', 'A', 'Proponer una redistribución colaborativa de tareas, compartir herramientas digitales que agilicen el llenado de datos y generar pausas de contención y apoyo mutuo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-008-opt-b', 'HS-JS-008', 'B', 'Sumarse a las quejas colectivas y promover la suspensión intempestiva de todas las actividades escolares', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-008-opt-c', 'HS-JS-008', 'C', 'Desentenderse de los colegas y apresurarse en entregar solo el trabajo personal sin interactuar con nadie', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-008-opt-d', 'HS-JS-008', 'D', 'Confrontar a los colegas cansados acusándolos de falta de vocación docente y compromiso social', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-009', 'psi', 'tema-esfm-psi-2', 'esfm-bolivia', 3, 90, 'Una estudiante que habitualmente era participativa y sociable comienza a mostrar un descenso abrupto en su rendimiento escolar, aislamiento durante los recreos y signos de fatiga constante. Al preguntarle qué sucede, rompe en llanto sin lograr articular palabra. ¿Cuál es el procedimiento socioemocional y protocolar más adecuado?', 'Aplica primeros auxilios psicológicos básicos (contención empática y escucha activa respetuosa) combinados con la responsabilidad institucional y ética del docente de activar los mecanismos de protección integral a la infancia y adolescencia.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-009-opt-a', 'HS-JS-009', 'A', 'Brindar contención emocional inmediata en un entorno seguro y confidencial, escucharla sin juzgar ni presionar, y activar los canales de apoyo psicopedagógico institucional según la normativa vigente', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-009-opt-b', 'HS-JS-009', 'B', 'Presionarla en ese mismo instante para que confiese todo lo que le pasa antes de permitirle volver a clases', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-009-opt-c', 'HS-JS-009', 'C', 'Minimizar su llanto diciéndole que no sea exagerada y que debe concentrarse exclusivamente en sus estudios', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-009-opt-d', 'HS-JS-009', 'D', 'Comentar el caso abiertamente con sus compañeros de curso para que ellos averigüen qué le ocurre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-010', 'psi', 'tema-esfm-psi-10', 'esfm-bolivia', 3, 90, 'Durante la elección del gobierno estudiantil, dos frentes conformados por estudiantes entran en una disputa hostil con acusaciones en redes sociales y amenazas de agresiones físicas en la salida del colegio. Como docente asesor, ¿cuál es la mejor intervención?', 'Valora la mediación formativa de conflictos, aprovechando el ejercicio democrático estudiantil para desarrollar habilidades ciudadanas de tolerancia, debate racional y construcción de acuerdos pacíficos.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-010-opt-a', 'HS-JS-010', 'A', 'Convocar a los líderes de ambos frentes a una mesa de mediación y diálogo asertivo, orientando el debate hacia propuestas programáticas y estableciendo un pacto de respeto mutuo y convivencia democrática', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-010-opt-b', 'HS-JS-010', 'B', 'Cancelar inmediatamente las elecciones y prohibir toda representación estudiantil en la escuela', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-010-opt-c', 'HS-JS-010', 'C', 'Dejar que los estudiantes resuelvan sus diferencias por su cuenta para que ''aprendan de la política real''', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-010-opt-d', 'HS-JS-010', 'D', 'Elegir arbitrariamente al frente ganador basándose en afinidad personal para terminar con el conflicto rápido', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-011', 'psi', 'tema-esfm-psi-8', 'esfm-bolivia', 3, 90, 'A inicio de gestión, se incorpora al aula una estudiante con discapacidad visual parcial. Un grupo de estudiantes manifiesta su inquietud porque consideran que el ritmo de la clase ''se retrasará'' por esperar a su compañera. ¿Cómo debe intervenir el docente?', 'La educación inclusiva promueve la sensibilización comunitaria y el aprendizaje colaborativo. Ajustar los recursos y fomentar la empatía desactiva prejuicios y garantiza el derecho a una educación con equidad.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-011-opt-a', 'HS-JS-011', 'A', 'Desarrollar una dinámica de sensibilización sobre empatía e inclusión, adaptar los recursos visuales y promover un sistema de apoyo solidario rotativo entre pares', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-011-opt-b', 'HS-JS-011', 'B', 'Aislar a la estudiante en una mesa al fondo del aula con tareas totalmente diferentes para no interferir con el resto', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-011-opt-c', 'HS-JS-011', 'C', 'Sugerir a la familia que traslade a la estudiante a un centro especial fuera de la educación regular', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-011-opt-d', 'HS-JS-011', 'D', 'Ignorar los comentarios de los estudiantes y continuar la clase sin realizar ninguna adaptación de materiales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-012', 'psi', 'tema-esfm-psi-6', 'esfm-bolivia', 3, 90, 'Tras recibir los resultados insatisfactorios de una evaluación de razonamiento matemático, varios estudiantes muestran frustración, rompen sus cuadernos y afirman que ''nunca serán buenos para el estudio''. ¿Cuál es la retroalimentación socioemocional más adecuada?', 'Promueve la mentalidad de crecimiento y la resiliencia cognitiva. Validar la emoción y resignificar el error fortalece la autoeficacia y la persistencia académica en los estudiantes.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-012-opt-a', 'HS-JS-012', 'A', 'Validar su emoción de frustración, resignificar el error como una fuente de aprendizaje y diseñar una sesión de análisis de estrategias de resolución colectiva', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-012-opt-b', 'HS-JS-012', 'B', 'Confirmar su opinión diciéndoles que la matemática requiere talentos innatos que no todos poseen', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-012-opt-c', 'HS-JS-012', 'C', 'Castigarlos con doble tarea para que aprendan a valorar la calificación obtenida', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-012-opt-d', 'HS-JS-012', 'D', 'Ocultar las calificaciones y aprobar a todos para evitar malestares emocionales', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-013', 'psi', 'tema-esfm-psi-14', 'esfm-bolivia', 3, 90, 'Al planificar un Proyecto Sociocomunitario Productivo (PSP) sobre manejo de residuos y huertos escolares, las autoridades de la comunidad expresan desconfianza hacia la propuesta por considerarla ''ajena a sus costumbres agrícolas''. ¿Qué postura debe asumir el maestro?', 'Demuestra humildad pedagógica y capacidad de diálogo intercultural. El modelo educativo sociocomunitario productivo exige la articulación horizontal entre saberes comunitarios y conocimientos escolares.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-013-opt-a', 'HS-JS-013', 'A', 'Reunirse con las autoridades y abuelos de la comunidad para dialogar con respeto, escuchar sus saberes tradicionales e integrar sus prácticas agrícolas ancestrales al proyecto escolar', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-013-opt-b', 'HS-JS-013', 'B', 'Imponer el proyecto apelando a la autoridad técnica del Ministerio de Educación sin consultar a la comunidad', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-013-opt-c', 'HS-JS-013', 'C', 'Cancelar el huerto escolar y restringir la enseñanza a contenidos teóricos de laboratorio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-013-opt-d', 'HS-JS-013', 'D', 'Acusar a las autoridades comunitarias de obstaculizar la modernización pedagógica ante la dirección', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-014', 'psi', 'tema-esfm-psi-13', 'esfm-bolivia', 3, 90, 'En la clase de educación física y deportes, un grupo de varones excluye a sus compañeras del uso de la cancha de fútbol alegando que ''el fútbol es solo para hombres'' y que ellas deben ir a jugar a un rincón. ¿Cuál es la intervención formativa más pertinente?', 'Actúa de manera asertiva contra los estereotipos y la discriminación de género, promoviendo espacios de convivencia deportiva basados en el respeto mutuo, la equidad y la integración.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-014-opt-a', 'HS-JS-014', 'A', 'Detener el juego, reflexionar con todo el curso sobre igualdad de oportunidades y derechos, y organizar partidos mixtos con reglas equitativas consensuadas', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-014-opt-b', 'HS-JS-014', 'B', 'Aceptar el pedido de los varones y ordenar a las mujeres que jueguen voleibol en otro espacio', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-014-opt-c', 'HS-JS-014', 'C', 'Suspender definitivamente la práctica de deportes para todo el curso durante el resto del trimestre', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-014-opt-d', 'HS-JS-014', 'D', 'Ignorar la exclusión argumentando que son preferencias naturales de juego entre géneros', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)
VALUES ('HS-JS-015', 'psi', 'tema-esfm-psi-15', 'esfm-bolivia', 3, 90, 'Un postulante a maestro es asignado para su práctica pedagógica a una comunidad alejada con escasos servicios básicos. Algunos familiares le recomiendan buscar influencias para solicitar un cambio a una ciudad capital. ¿Cuál es la reflexión ética y profesional que mejor fundamenta su decisión vocacional?', 'La vocación docente en el marco de la formación de maestros del Estado Plurinacional de Bolivia se fundamenta en el compromiso social, la despatriarcalización, la equidad territorial y el servicio a las comunidades más necesitadas.', 'APROBADA')
ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-015-opt-a', 'HS-JS-015', 'A', 'Asumir la asignación con compromiso social y vocación transformadora, reconociendo que los contextos rurales y vulnerables son donde la labor docente cobra su mayor impacto emancipador y formativo', true)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-015-opt-b', 'HS-JS-015', 'B', 'Buscar influencias personales para evadir la responsabilidad rural a cualquier costo', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-015-opt-c', 'HS-JS-015', 'C', 'Asistir a la comunidad rural únicamente a firmar asistencia sin involucrarse con los estudiantes', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;
INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)
VALUES ('HS-JS-015-opt-d', 'HS-JS-015', 'D', 'Abandonar la carrera docente considerando que la educación solo debe ejercerse en centros urbanos confortables', false)
ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;

COMMIT;
