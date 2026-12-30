-- ============================================================================
-- MIGRACIÓN 12 (ACTUALIZADA): ESCUELA DE MATEMÁTICAS COMPLETA (19 CAMPAMENTOS)
-- 4° Primaria a 6° Secundaria (Suma/Resta hasta Funciones y Educación Financiera)
-- 100% Aditivo e Idempotente. Ejecutar después de 09, 10 y 11.
-- ============================================================================

BEGIN;

-- 1. Ramas hijas adicionales de Matemáticas ('mat')
INSERT INTO public.materias (
  id, nombre, codigo, area_conocimiento, materia_padre_id, nivel_jerarquia,
  disponible_campamentos, color_hex, icono, orden_visual
)
VALUES
  ('mat_basicas', 'Operaciones Básicas (+, −, ×, ÷)', 'MAT-BAS', 'CIENCIAS_EXACTAS', 'mat', 2, true, '#10B981', 'Calculator', 5),
  ('mat_decimales', 'Decimales y Porcentajes', 'MAT-DEC', 'CIENCIAS_EXACTAS', 'mat', 2, true, '#F97316', 'Percent', 12),
  ('mat_unidades', 'Sistemas de Unidades y Conversiones', 'MAT-UNI', 'CIENCIAS_EXACTAS', 'mat', 2, true, '#EAB308', 'Ruler', 14),
  ('mat_regla_tres', 'Regla de Tres y Proporcionalidad', 'MAT-R3', 'CIENCIAS_EXACTAS', 'mat', 2, true, '#D97706', 'Scale', 16)
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  codigo = EXCLUDED.codigo,
  area_conocimiento = EXCLUDED.area_conocimiento,
  materia_padre_id = EXCLUDED.materia_padre_id,
  nivel_jerarquia = EXCLUDED.nivel_jerarquia,
  disponible_campamentos = EXCLUDED.disponible_campamentos,
  color_hex = EXCLUDED.color_hex,
  icono = EXCLUDED.icono,
  orden_visual = EXCLUDED.orden_visual;

-- 2. Catálogo completo y ordenado de los 19 Campamentos en ESC_MATEMATICAS
INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion,
  grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual, activo
)
VALUES
  ('camp-mat-basicas', 'ESC_MATEMATICAS', 'mat_basicas', '1. Suma y Resta', 'Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja −1) y problemas reales.', '4° a 5° Prim.', 3, true, 'Calculator', '#10B981', 1, true),
  ('camp-mat-mult-div', 'ESC_MATEMATICAS', 'mat_basicas', '2. Multiplicación y División', 'Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones.', '4° a 6° Prim.', 3, true, 'Calculator', '#059669', 2, true),
  ('camp-mat-fracciones', 'ESC_MATEMATICAS', 'mat_aritmetica', '3. Fracciones desde Cero', 'Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones.', '5° Prim. a 1° Sec.', 4, true, 'PieChart', '#14B8A6', 3, true),
  ('camp-mat-decimales', 'ESC_MATEMATICAS', 'mat_decimales', '4. Decimales sin Errores', 'Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división.', '5° Prim. a 1° Sec.', 4, true, 'Percent', '#F97316', 4, true),
  ('camp-mat-porcentajes', 'ESC_MATEMATICAS', 'mat_decimales', '5. Porcentajes y Vida Real', 'Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual.', '6° Prim. a 2° Sec.', 3, true, 'Percent', '#FB923C', 5, true),
  ('camp-mat-unidades', 'ESC_MATEMATICAS', 'mat_unidades', '6. Sistemas de Unidades', 'Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s).', '6° Prim. a 3° Sec.', 4, true, 'Ruler', '#EAB308', 6, true),
  ('camp-mat-regla-tres', 'ESC_MATEMATICAS', 'mat_regla_tres', '7. Regla de Tres y Proporcionalidad', 'Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.', '1° a 3° Sec.', 4, true, 'Scale', '#D97706', 7, true),
  ('camp-mat-aritmetica', 'ESC_MATEMATICAS', 'mat_aritmetica', '8. Aritmética de Secundaria', 'Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica.', '1° a 2° Sec.', 4, true, 'Calculator', '#F59E0B', 8, true),
  ('camp-mat-algebra', 'ESC_MATEMATICAS', 'mat_algebra', '9. Álgebra Básica y Polinomios', 'Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios.', '2° a 3° Sec.', 4, true, 'Variable', '#EA580C', 9, true),
  ('camp-mat-factorizacion', 'ESC_MATEMATICAS', 'mat_algebra', '10. Factorización y Productos Notables', 'Factor común, binomio al cuadrado, diferencia de cuadrados, trinomio x²+bx+c y Aspa Simple.', '2° a 4° Sec.', 4, true, 'Variable', '#C2410C', 10, true),
  ('camp-mat-ecuaciones', 'ESC_MATEMATICAS', 'mat_algebra', '11. Ecuaciones (1° y 2° Grado)', 'Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas.', '2° a 5° Sec.', 4, true, 'Scale', '#9A3412', 11, true),
  ('camp-mat-sistemas', 'ESC_MATEMATICAS', 'mat_algebra', '12. Sistemas de Ecuaciones 2×2', 'Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas.', '3° a 5° Sec.', 4, true, 'Grid', '#7C2D12', 12, true),
  ('camp-mat-geometria', 'ESC_MATEMATICAS', 'mat_geometria', '13. Geometría Plana', 'Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia.', '2° a 5° Sec.', 4, true, 'Shapes', '#D97706', 13, true),
  ('camp-mat-estadistica', 'ESC_MATEMATICAS', 'mat_razonamiento', '14. Estadística y Probabilidad', 'Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango.', '2° a 5° Sec.', 3, true, 'BarChart', '#0EA5E9', 14, true),
  ('camp-mat-geo-espacio', 'ESC_MATEMATICAS', 'mat_geometria', '15. Geometría del Espacio (3D)', 'Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total.', '3° a 6° Sec.', 4, true, 'Box', '#B45309', 15, true),
  ('camp-mat-trigonometria', 'ESC_MATEMATICAS', 'mat_trigonometria', '16. Trigonometría 1: Fundamentos', 'Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes.', '4° a 5° Sec.', 4, true, 'Triangle', '#92400E', 16, true),
  ('camp-mat-trig-2', 'ESC_MATEMATICAS', 'mat_trigonometria', '17. Trigonometría 2: Identidades y Leyes', 'Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.', '5° a 6° Sec.', 4, true, 'Compass', '#78350F', 17, true),
  ('camp-mat-funciones-log', 'ESC_MATEMATICAS', 'mat_funciones', '18. Funciones y Logaritmos', 'Evaluación y dominio, función lineal (y=mx+b), parábola/vértice, logaritmos y propiedades.', '5° a 6° Sec.', 4, true, 'TrendingUp', '#6366F1', 18, true),
  ('camp-mat-finanzas', 'ESC_MATEMATICAS', 'mat_razonamiento', '19. Educación Financiera Escolar', 'Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple.', '5° Prim. a 3° Sec.', 3, true, 'Coins', '#10B981', 19, true)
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
