-- ============================================================================
-- MIGRACIÓN 16: SINCRONIZACIÓN COMPLETA DE LOS 81 CAMPAMENTOS (8 ESCUELAS)
-- Alinea public.campamentos_rutas en Supabase con DEFAULT_CAMP_ROUTES del frontend.
-- 100% Aditivo e Idempotente. Ejecutar después de 09, 10, 11 y 12.
-- ============================================================================

BEGIN;

ALTER TABLE public.campamentos_rutas
  DROP CONSTRAINT IF EXISTS campamentos_rutas_escuela_id_check;

ALTER TABLE public.campamentos_rutas
  ADD CONSTRAINT campamentos_rutas_escuela_id_check
  CHECK (escuela_id IN (
    'ESC_MATEMATICAS', 'ESC_FISICA', 'ESC_QUIMICA', 'ESC_LECTURA_VIDA',
    'ESC_LENGUAJE', 'ESC_IDIOMAS', 'ESC_HEBREO', 'ESC_PARASHA'
  ));

UPDATE public.campamentos_rutas
  SET activo = false
  WHERE id = 'camp-heb-parasha';

INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion,
  grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual, activo
) VALUES
  ('camp-mat-basicas', 'ESC_MATEMATICAS', 'mat_basicas', '1. Suma y Resta', 'Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja −1) y problemas reales.', '4° a 5° Prim.', 3, true, 'PlusCircle', '#10B981', 1, true),
  ('camp-mat-mult-div', 'ESC_MATEMATICAS', 'mat_basicas', '2. Multiplicación y División', 'Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones.', '4° a 6° Prim.', 3, true, 'Divide', '#059669', 2, true),
  ('camp-mat-fracciones', 'ESC_MATEMATICAS', 'mat_aritmetica', '3. Fracciones desde Cero', 'Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones.', '5° Prim. a 1° Sec.', 4, true, 'PieChart', '#14B8A6', 3, true),
  ('camp-mat-decimales', 'ESC_MATEMATICAS', 'mat_decimales', '4. Decimales sin Errores', 'Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división.', '5° Prim. a 1° Sec.', 4, true, 'Hash', '#F97316', 4, true),
  ('camp-mat-porcentajes', 'ESC_MATEMATICAS', 'mat_decimales', '5. Porcentajes y Vida Real', 'Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual.', '6° Prim. a 2° Sec.', 3, true, 'Percent', '#FB923C', 5, true),
  ('camp-mat-unidades', 'ESC_MATEMATICAS', 'mat_unidades', '6. Sistemas de Unidades', 'Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s).', '6° Prim. a 3° Sec.', 4, true, 'Ruler', '#EAB308', 6, true),
  ('camp-mat-regla-tres', 'ESC_MATEMATICAS', 'mat_regla_tres', '7. Regla de Tres y Proporcionalidad', 'Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.', '1° a 3° Sec.', 4, true, 'Scale', '#D97706', 7, true),
  ('camp-mat-aritmetica', 'ESC_MATEMATICAS', 'mat_aritmetica', '8. Aritmética de Secundaria', 'Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica.', '1° a 2° Sec.', 4, true, 'Calculator', '#F59E0B', 8, true),
  ('camp-mat-algebra', 'ESC_MATEMATICAS', 'mat_algebra', '9. Álgebra Básica y Polinomios', 'Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios.', '2° a 3° Sec.', 4, true, 'Variable', '#EA580C', 9, true),
  ('camp-mat-factorizacion', 'ESC_MATEMATICAS', 'mat_algebra', '10. Productos Notables y Factorización I (Casos I–IV)', 'Factor común, agrupación, binomio al cuadrado, trinomio cuadrado perfecto y diferencia de cuadrados.', '2° a 4° Sec.', 4, true, 'Grid', '#C2410C', 10, true),
  ('camp-mat-factorizacion-2', 'ESC_MATEMATICAS', 'mat_algebra', '11. Factorización II: Trinomios, Cubos y Ruffini', 'Trinomio x²+bx+c, Aspa Simple, suma y diferencia de cubos y Regla de Ruffini paso a paso.', '3° a 5° Sec.', 4, true, 'Layers', '#B45309', 11, true),
  ('camp-mat-ecuaciones', 'ESC_MATEMATICAS', 'mat_algebra', '12. Ecuaciones (1° y 2° Grado)', 'Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas.', '2° a 5° Sec.', 4, true, 'Equal', '#9A3412', 12, true),
  ('camp-mat-sistemas', 'ESC_MATEMATICAS', 'mat_algebra', '13. Sistemas de Ecuaciones 2×2', 'Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas.', '3° a 5° Sec.', 4, true, 'Layers', '#7C2D12', 13, true),
  ('camp-mat-geometria', 'ESC_MATEMATICAS', 'mat_geometria', '14. Geometría Plana', 'Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia.', '2° a 5° Sec.', 4, true, 'Shapes', '#D97706', 14, true),
  ('camp-mat-geo-espacio', 'ESC_MATEMATICAS', 'mat_geometria', '15. Geometría del Espacio (3D)', 'Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total.', '3° a 6° Sec.', 4, true, 'Box', '#B45309', 15, true),
  ('camp-mat-estadistica', 'ESC_MATEMATICAS', 'mat_razonamiento', '16. Estadística y Probabilidad', 'Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango.', '2° a 5° Sec.', 3, true, 'BarChart3', '#0EA5E9', 16, true),
  ('camp-mat-trigonometria', 'ESC_MATEMATICAS', 'mat_trigonometria', '17. Trigonometría 1: Fundamentos', 'Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes.', '4° a 5° Sec.', 4, true, 'Triangle', '#92400E', 17, true),
  ('camp-mat-trig-2', 'ESC_MATEMATICAS', 'mat_trigonometria', '18. Trigonometría 2: Identidades y Leyes', 'Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.', '5° a 6° Sec.', 4, true, 'Compass', '#78350F', 18, true),
  ('camp-mat-funciones-log', 'ESC_MATEMATICAS', 'mat_funciones', '19. Funciones: Dominio, Recta, Parábola y Exponencial', 'Evaluación y dominio, función lineal (y=mx+b), parábola/vértice y función exponencial.', '5° a 6° Sec.', 3, true, 'TrendingUp', '#6366F1', 19, true),
  ('camp-mat-logaritmos', 'ESC_MATEMATICAS', 'mat_funciones', '20. Logaritmos y Ecuaciones Logarítmicas', 'Definición de logaritmo, propiedades (producto/cociente/potencia), cambio de base y ecuaciones.', '5° a 6° Sec.', 3, true, 'Calculator', '#4F46E5', 20, true),
  ('camp-mat-finanzas', 'ESC_MATEMATICAS', 'mat_razonamiento', '21. Educación Financiera Escolar', 'Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple.', '5° Prim. a 3° Sec.', 3, true, 'Wallet', '#10B981', 21, true),
  ('camp-fis-magnitudes', 'ESC_FISICA', 'fis_magnitudes', '1. Medidas de Longitud y Tiempo', 'Paso a paso: km a m, metros a cm/mm, minutos a segundos y horas a segundos.', '1° a 2° Sec.', 2, true, 'Ruler', '#A78BFA', 5, true),
  ('camp-fis-masa-volumen', 'ESC_FISICA', 'fis_magnitudes', '2. Medidas de Masa y Volumen', 'Uno por uno: kg a gramos, toneladas, Litros a mililitros y metros cúbicos (m³).', '1° a 2° Sec.', 2, true, 'Beaker', '#9333EA', 6, true),
  ('camp-fis-despejes-notacion', 'ESC_FISICA', 'fis_magnitudes', '3. Masa vs. Peso, Notación y Despejes', 'Diferencia entre kg y Newtons, potencias de 10 positivas, negativas y despejes.', '2° a 3° Sec.', 3, true, 'Scale', '#8B5CF6', 7, true),
  ('camp-fis-vectores', 'ESC_FISICA', 'fis_magnitudes', '4. Vectores desde Cero: Flechas y Pitágoras', 'Escalares vs. vectores 1D, Pitágoras 2D, descomposición Fx/Fy y suma por componentes.', '3° Sec.', 3, true, 'Compass', '#7C3AED', 9, true),
  ('camp-fis-cinematica', 'ESC_FISICA', 'fis_cinematica', '5. Cinemática I: MRU (Velocidad Constante)', 'Distancia vs. desplazamiento, hallar distancia, hallar velocidad/tiempo y factor 3.6.', '3° Sec.', 3, true, 'Gauge', '#6D28D9', 11, true),
  ('camp-fis-mruv', 'ESC_FISICA', 'fis_cinematica', '6. Cinemática II: MRUV y Aceleración', 'Qué es acelerar, velocidad final, distancia acelerada (½at²) y frenado.', '3° a 4° Sec.', 3, true, 'FastForward', '#5B21B6', 13, true),
  ('camp-fis-parabolico', 'ESC_FISICA', 'fis_cinematica', '7. Cinemática III: Caída Libre y Tiro Vertical', 'Gravedad g = 10 m/s², tiempo de subida, tiempo de vuelo y altura máxima.', '4° Sec.', 3, true, 'ArrowDownUp', '#4C1D95', 15, true),
  ('camp-fis-tiro-parabolico', 'ESC_FISICA', 'fis_cinematica', '8. Cinemática IV: Movimiento Parabólico', 'Tiro horizontal desde mesas/aviones y tiro oblicuo con ángulo (vx y vy).', '4° Sec.', 2, true, 'Target', '#4338CA', 17, true),
  ('camp-fis-dinamica', 'ESC_FISICA', 'fis_dinamica', '9. Estática, Leyes de Newton y Plano Inclinado', 'Equilibrio (ΣF = 0), 2da Ley de Newton (F = m·a), fricción y descomposición en rampas.', '4° a 5° Sec.', 4, true, 'Zap', '#6366F1', 20, true),
  ('camp-fis-energia', 'ESC_FISICA', 'fis_dinamica', '10. Trabajo, Potencia y Energía Mecánica', 'Trabajo (J), Potencia (W) por separado, Ec/Ep y Conservación de la Energía.', '4° a 5° Sec.', 3, true, 'BatteryCharging', '#3B82F6', 22, true),
  ('camp-fis-fluidos-termo', 'ESC_FISICA', 'fis_fluidos_termo', '11. Fluidos: Densidad, Presión y Pascal', 'Densidad (ρ = m/V), presión en sólidos, hidrostática (P = ρgh), Pascal y Arquímedes.', '5° Sec.', 4, true, 'Droplets', '#0284C7', 25, true),
  ('camp-fis-termodinamica', 'ESC_FISICA', 'fis_fluidos_termo', '12. Calor, Temperatura y Gases Ideales', 'Escalas °C ↔ Kelvin, calor sensible (Q = m·c·ΔT) y Leyes de Boyle y Charles.', '5° Sec.', 3, true, 'Flame', '#EA580C', 27, true),
  ('camp-fis-fluidos-elec', 'ESC_FISICA', 'fis_electricidad_optica', '13. Electricidad y Circuitos en Casa', 'Ley de Coulomb, Ley de Ohm (V = IR), circuitos serie/paralelo y consumo eléctrico en Bs.', '5° a 6° Sec.', 4, true, 'Lightbulb', '#D97706', 30, true),
  ('camp-fis-ondas-optica', 'ESC_FISICA', 'fis_electricidad_optica', '14. Ondas, Sonido y Óptica Geométrica', 'Velocidad de onda (v = λ·f), sonido y Ley de Reflexión en espejos planos.', '6° Sec.', 2, true, 'Waves', '#0D9488', 32, true),
  ('camp-qui-atomo', 'ESC_QUIMICA', 'qui_atomo_enlaces', '1. Materia, Mezclas y Cambios de Estado', 'Sustancias puras vs. mezclas, estados de la materia y cambios físicos vs. químicos.', '1° a 2° Sec.', 2, true, 'FlaskConical', '#06B6D4', 5, true),
  ('camp-qui-estructura-tabla', 'ESC_QUIMICA', 'qui_atomo_enlaces', '2. El Átomo, Tabla Periódica y Enlaces', 'Protones/neutrones (Z, A), grupos/periodos, regla del octeto y enlaces iónico/covalente.', '2° a 3° Sec.', 3, true, 'Atom', '#0891B2', 7, true),
  ('camp-qui-inorganica', 'ESC_QUIMICA', 'qui_nomenclatura', '3. Nomenclatura I: Valencias, Óxidos y Bases', 'Regla del cero, Óxidos Básicos (Metal+O), Anhídridos (No Metal+O) e Hidróxidos (−OH).', '3° Sec.', 3, true, 'TestTube2', '#0E7490', 10, true),
  ('camp-qui-acidos-sales', 'ESC_QUIMICA', 'qui_nomenclatura', '4. Nomenclatura II: Ácidos Hidrácidos, Oxácidos y Sales', 'Ácidos sin oxígeno (HCl), ácidos con oxígeno (H₂SO₄) y sales binarias/oxisales.', '3° a 4° Sec.', 3, true, 'FlaskRound', '#155E75', 12, true),
  ('camp-qui-reacciones', 'ESC_QUIMICA', 'qui_nomenclatura', '5. Reacciones y Balanceo Químico', 'Tipos de reacciones, balanceo por tanteo y conservación de la masa (Lavoisier).', '3° a 4° Sec.', 3, true, 'Sparkles', '#164E63', 14, true),
  ('camp-qui-estequiometria', 'ESC_QUIMICA', 'qui_estequiometria', '6. Estequiometría I: Masa Molar, Moles y Avogadro', 'Masa molar (g/mol), gramos → moles, moles → gramos y número de Avogadro.', '4° Sec.', 3, true, 'Scale', '#0284C7', 16, true),
  ('camp-qui-estequiometria-reacciones', 'ESC_QUIMICA', 'qui_estequiometria', '7. Estequiometría II: Mol–Mol, Masa–Masa y Limitante', 'Proporción mol–mol, cálculos gramo–gramo paso a paso y reactivo limitante.', '4° a 5° Sec.', 3, true, 'Calculator', '#0369A1', 18, true),
  ('camp-qui-soluciones', 'ESC_QUIMICA', 'qui_estequiometria', '8. Soluciones, Porcentaje y Molaridad', 'Soluto y solvente (% m/m), concentración molar (M = n/V) y diluciones (C₁V₁ = C₂V₂).', '4° a 5° Sec.', 3, true, 'Droplet', '#075985', 20, true),
  ('camp-qui-gases-ph', 'ESC_QUIMICA', 'qui_gases_ph', '9. Leyes de los Gases Ideales', 'Ley de Boyle (P–V), Ley de Charles (V–T en Kelvin) y ecuación PV = nRT.', '5° Sec.', 3, true, 'Wind', '#2563EB', 22, true),
  ('camp-qui-acidos-ph', 'ESC_QUIMICA', 'qui_gases_ph', '10. Ácidos, Bases, pH y Neutralización', 'Escala de pH (0–14), relación pH + pOH = 14 y neutralización Ácido + Base → Sal + Agua.', '5° Sec.', 3, true, 'Flame', '#1D4ED8', 25, true),
  ('camp-qui-organica-fisico', 'ESC_QUIMICA', 'qui_organica', '11. Química Orgánica: Carbono e Hidrocarburos', 'Tetravalencia y prefijos IUPAC, alcanos, alquenos/alquinos y fórmulas semidesarrolladas.', '5° a 6° Sec.', 3, true, 'Hexagon', '#0D9488', 28, true),
  ('camp-qui-grupos-bio', 'ESC_QUIMICA', 'qui_organica', '12. Grupos Funcionales y Biomoléculas', 'Alcoholes (−OH), aldehídos/cetonas, ácidos carboxílicos (−COOH) y biomoléculas.', '6° Sec.', 3, true, 'Dna', '#0F766E', 30, true),
  ('camp-bio-ecologia', 'ESC_LECTURA_VIDA', 'bio_ecologia', '1. Ecología, Taxonomía y Evolución', 'Niveles de organización biológica, cadenas tróficas, los 5 reinos y Selección Natural (Darwin).', '1° a 3° Sec.', 3, true, 'Leaf', '#34D399', 5, true),
  ('camp-bio-escolar', 'ESC_LECTURA_VIDA', 'bio_celular', '2. Biología Celular, Membrana y Bioenergética', 'Célula procariota vs. eucariota, organelos, membrana/transporte y fotosíntesis/ATP.', '2° a 4° Sec.', 4, true, 'Microscope', '#10B981', 10, true),
  ('camp-bio-reproduccion', 'ESC_LECTURA_VIDA', 'bio_celular', '3. División Celular y Reproducción', 'Mitosis, meiosis (gametos 2n → n) y reproducción asexual vs. sexual.', '3° a 4° Sec.', 3, true, 'Sparkles', '#0D9488', 15, true),
  ('camp-bio-genetica-anat', 'ESC_LECTURA_VIDA', 'bio_genetica', '4. Genética y Biología Molecular', 'ADN, genes y cromosomas (2n/n), transcripción a ARN, Cuadro de Punnett y herencia ABO/sexual.', '4° a 5° Sec.', 4, true, 'Dna', '#059669', 20, true),
  ('camp-bio-anatomia', 'ESC_LECTURA_VIDA', 'bio_anatomia', '5. Anatomía I: Huesos, Circulación y Digestión', 'Osteología (huesos), sistemas circulatorio/respiratorio y digestivo/excretor (nefrona).', '5° a 6° Sec.', 4, true, 'Activity', '#047857', 25, true),
  ('camp-bio-sistemas-control', 'ESC_LECTURA_VIDA', 'bio_anatomia', '6. Anatomía II: Control Nervioso, Endocrino e Inmune', 'Neurona y sinapsis, hormonas y glándulas, y defensas del sistema inmunológico.', '5° a 6° Sec.', 3, true, 'Shield', '#065F46', 30, true),
  ('camp-bio-botanica-micro', 'ESC_LECTURA_VIDA', 'bio_ecologia', '7. Botánica, Hongos y Microbiología (Virus vs. Bacterias)', 'Xilema y floema, flor y polinización, reino Fungi/Protistas y virus vs. bacterias.', '3° a 5° Sec.', 4, true, 'Leaf', '#15803D', 35, true),
  ('camp-bio-bioquimica-salud', 'ESC_LECTURA_VIDA', 'bio_genetica', '8. Bioquímica, Biotecnología y Salud Pública', 'Biomoléculas y enzimas, ciclo celular y traducción, PCR/CRISPR y vectores de salud.', '5° a 6° Sec.', 4, true, 'Dna', '#047857', 40, true),
  ('camp-leng-ortografia', 'ESC_LENGUAJE', 'leng_ortografia', '1. Sílabas, Tildación y Diacrítica', 'Diptongo/hiato, agudas/graves/esdrújulas, tildación especial (monosílabos, -mente) y tilde diacrítica.', '1° a 4° Sec.', 3, true, 'PenTool', '#3B82F6', 10, true),
  ('camp-leng-grafemas-puntuacion', 'ESC_LENGUAJE', 'leng_ortografia', '2. Ortografía de Letras y Homófonos', 'Reglas B/V, C/S/Z/X, G/J/H/R/RR/LL/Y, homófonos trampa y palabras juntas o separadas (porque/sino).', '2° a 4° Sec.', 4, true, 'Edit3', '#0EA5E9', 15, true),
  ('camp-leng-puntuacion-estilo', 'ESC_LENGUAJE', 'leng_ortografia', '3. Puntuación, Mayúsculas y Abreviaturas', 'Coma/punto/punto y coma, dos puntos/comillas/raya, mayúsculas vs. minúsculas, siglas y números.', '2° a 5° Sec.', 3, true, 'Feather', '#0284C7', 20, true),
  ('camp-leng-gramatica', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', '4. Gramática I: Sustantivo, Adjetivo y Pronombre', 'Sustantivo y artículo, adjetivo calificativo y grados, determinantes y pronombres personales/posesivos/relativos.', '2° a 5° Sec.', 3, true, 'BookOpen', '#1D4ED8', 25, true),
  ('camp-leng-verbos', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', '5. Gramática II: El Verbo, Adverbio y Nexos', 'Tiempos verbales, modos (Indicativo/Subjuntivo/Imperativo), verboides, adverbios invariables, preposiciones y conjunciones.', '2° a 5° Sec.', 4, true, 'Zap', '#3730A3', 30, true),
  ('camp-leng-sintaxis-base', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', '6. Gramática III: Concordancia y Oración Simple', 'Concordancia nominal/verbal, sujeto (expreso/tácito/compuesto), predicado nominal vs. verbal, voz pasiva y OD/OI/CC.', '3° a 6° Sec.', 4, true, 'Target', '#4338CA', 35, true),
  ('camp-leng-sintaxis', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', '7. Gramática IV: Oración Compuesta y Subordinación', 'Oración simple vs. coordinada, yuxtapuestas, subordinadas sustantivas/adjetivas (cuyo) y subordinadas adverbiales.', '4° a 6° Sec.', 4, true, 'Layers', '#4F46E5', 40, true),
  ('camp-leng-conectores', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', '8. Redacción, Vicios y Comprensión Lectora', 'Conectores lógicos, vicios de redacción (dequeísmo/redundancia), sinónimos/analogías e inferencia.', '3° a 6° Sec.', 4, true, 'MessageSquare', '#2563EB', 45, true),
  ('camp-eng-a1', 'ESC_IDIOMAS', 'eng_a1', '1. Inglés A1: Desde Cero (Audio 🔊)', 'Verb To Be, artículos a/an/the, Present Simple (do/does), vocabulario y have/frecuencia.', '1° a 3° Sec.', 4, true, 'Volume2', '#0EA5E9', 10, true),
  ('camp-eng-a1-plus', 'ESC_IDIOMAS', 'eng_a1', '2. Inglés A1+: Acciones, Existencia y Habilidades (Audio 🔊)', 'Present Continuous (-ing), There is/are, Wh-Questions, can/can''t y decir la hora.', '2° a 4° Sec.', 3, true, 'Sparkles', '#06B6D4', 15, true),
  ('camp-eng-a2', 'ESC_IDIOMAS', 'eng_a2', '3. Inglés A2: Pasado, Preposiciones y Futuro (Audio 🔊)', 'Was/Were y regulares (-ed), irregulares con didn''t, pirámide in/on/at y going to vs. will.', '3° a 5° Sec.', 4, true, 'MessageCircle', '#0284C7', 20, true),
  ('camp-eng-b1', 'ESC_IDIOMAS', 'eng_b1', '4. Inglés B1: Modales, Present Perfect y Condicionales (Audio 🔊)', 'Modales (should, must, can), comparativos, falsos amigos, Present Perfect y condicionales.', '5° a 6° Sec.', 4, true, 'Globe', '#0369A1', 30, true),
  ('camp-eng-b1-plus', 'ESC_IDIOMAS', 'eng_b1', '5. Inglés B1+: Voz Pasiva, Phrasal Verbs y Conectores (Audio 🔊)', 'Passive Voice (is made/was built), phrasal verbs, conectores lógicos y relative clauses.', '5° a 6° Sec.', 4, true, 'Layers', '#075985', 35, true),
  ('camp-eng-b2', 'ESC_IDIOMAS', 'eng_b1', '6. Inglés B2: Second Conditional, Reported Speech y Reading (Audio 🔊)', 'Second Conditional (would), used to vs. -ing/to, Reported Speech y comprensión lectora B2.', '6° Sec. / PreU', 4, true, 'Award', '#0C4A6E', 40, true),
  ('camp-heb-alefbet', 'ESC_HEBREO', 'heb_alefbet', '1. Hebreo Bíblico: Alef-Bet Letra por Letra (Audio 🔊)', 'Las 22 letras de derecha a izquierda (א–ת con Gematria), 5 Sofit y letras Begadkefat.', '1° a 6° Sec.', 5, true, 'Sparkles', '#6366F1', 10, true),
  ('camp-heb-niqqud', 'ESC_HEBREO', 'heb_niqqud', '2. Hebreo: Niqqud, Shevá y Kamatz Katan (Audio 🔊)', 'Vocales Niqqud, Shevá, lectura real y reglas Daat Mikrá (Kamatz Katan, Maqqef, Dagesh Jazak).', '1° a 6° Sec.', 4, true, 'BookOpen', '#4F46E5', 20, true),
  ('camp-heb-vocab', 'ESC_HEBREO', 'heb_vocab', '3. Hebreo: Vocabulario, Prefijos y Plurales (Audio 🔊)', 'Saludos modernos y bíblicos, prefijos הַ/וְ/בְּ/לְ y plurales -im/-ot.', '2° a 6° Sec.', 4, true, 'Volume2', '#4338CA', 30, true),
  ('camp-heb-raices', 'ESC_HEBREO', 'heb_vocab', '4. Hebreo: Raíces (Shoresh), Números y Berajot (Audio 🔊)', 'Raíces de 3 letras, números del 1 al 10 y bendiciones/frases clave de la Torá.', '2° a 6° Sec.', 3, true, 'Star', '#3730A3', 40, true),
  ('camp-heb-biblico-tiempos', 'ESC_HEBREO', 'heb_vocab', '5. Hebreo Bíblico I: Vav Conversivo, Smijut y Tiempos (Audio 🔊)', 'Vav HaHipuj (וַיֹּאמֶר / וְהָיָה), sufijos posesivos, Estado Constructo (Smijut) y Qatal/Yiqtol.', '3° a 6° Sec.', 4, true, 'Scroll', '#312E81', 50, true),
  ('camp-heb-binyanim', 'ESC_HEBREO', 'heb_vocab', '6. Hebreo Bíblico II: Los 7 Binyanim del Verbo (Audio 🔊)', 'Pa’al (Qal) vs. Nif’al, Pi’el vs. Hif’il y Hitpa’el reflexivo en raíces del Tanaj.', '4° a 6° Sec.', 4, true, 'Layers', '#1E1B4B', 60, true),
  ('camp-heb-daat-mikra', 'ESC_HEBREO', 'heb_parasha', '7. Lectura Daat Mikrá: Teamim, Paralelismo y Tanaj (Audio 🔊)', 'Acentos masoréticos (Etnajtá, Sof Pasuk), paralelismo poético, semántica bíblica y lectura del Tanaj.', '4° a 6° Sec.', 4, true, 'BookOpen', '#4338CA', 70, true),
  ('camp-parasha-bereshit', 'ESC_PARASHA', 'parasha_bereshit', 'Libro 1: Bereshit / Génesis (12 Parashot)', 'De Bereshit a Vayejí: 7 Aliyot diarias, Haftará, Brit Hadashá y conexión mesiánica.', '1° a 6° Sec.', 12, true, 'BookOpen', '#D97706', 10, true),
  ('camp-parasha-shemot', 'ESC_PARASHA', 'parasha_shemot', 'Libro 2: Shemot / Éxodo (11 Parashot)', 'De Shemot a Pekudei: liberación de Egipto, Pésaj, Sinaí, Tabernáculo, Aliyot, Haftará y Brit Hadashá.', '1° a 6° Sec.', 11, true, 'BookOpen', '#B45309', 20, true),
  ('camp-parasha-vayikra', 'ESC_PARASHA', 'parasha_vayikra', 'Libro 3: Vayikrá / Levítico (10 Parashot)', 'De Vayikrá a Bejukotai: santidad, Yom Kipur, las 7 Fiestas (Moadim), Aliyot, Haftará y Brit Hadashá.', '1° a 6° Sec.', 10, true, 'BookOpen', '#92400E', 30, true),
  ('camp-parasha-bamidbar', 'ESC_PARASHA', 'parasha_bamidbar', 'Libro 4: Bamidbar / Números (10 Parashot)', 'De Bamidbar a Masei: travesía por el desierto, Bendición Sacerdotal, Estrella de Jacob, Aliyot y Brit Hadashá.', '1° a 6° Sec.', 10, true, 'BookOpen', '#78350F', 40, true),
  ('camp-parasha-devarim', 'ESC_PARASHA', 'parasha_devarim', 'Libro 5: Devarim / Deuteronomio (11 Parashot)', 'De Devarim a Vezot HaBerajá: el Shemá, Jazak veEmatz, Cántico de Moisés, Aliyot, Haftará y Brit Hadashá.', '1° a 6° Sec.', 11, true, 'BookOpen', '#A16207', 50, true)
ON CONFLICT (id) DO UPDATE SET
  escuela_id = EXCLUDED.escuela_id,
  materia_id = EXCLUDED.materia_id,
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  grado_sugerido = EXCLUDED.grado_sugerido,
  duracion_semanas = EXCLUDED.duracion_semanas,
  es_secuencial = EXCLUDED.es_secuencial,
  icono = EXCLUDED.icono,
  color_hex = EXCLUDED.color_hex,
  orden_visual = EXCLUDED.orden_visual,
  activo = true;

COMMIT;
