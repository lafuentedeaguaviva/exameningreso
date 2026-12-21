-- ============================================================================
-- MIGRACIÓN 12: 3 NUEVOS CAMPAMENTOS EN ESCUELA DE MATEMÁTICAS
-- (Decimales y Porcentajes, Sistemas de Unidades, Regla de Tres y Proporcionalidad)
-- 100% Aditivo e Idempotente. Ejecutar después de 09, 10 y 11.
-- ============================================================================

-- 1. Ramas hijas adicionales de Matemáticas ('mat')
INSERT INTO public.materias (
  id, nombre, codigo, materia_padre_id, nivel_jerarquia,
  disponible_campamentos, color_hex, icono, orden_visual, activo
)
VALUES
  ('mat_decimales', 'Decimales, Fracciones y Porcentajes', 'MAT-DEC', 'mat', 2, true, '#F97316', 'Percent', 12, true),
  ('mat_unidades', 'Sistemas de Unidades y Conversiones', 'MAT-UNI', 'mat', 2, true, '#EAB308', 'Ruler', 14, true),
  ('mat_regla_tres', 'Regla de Tres y Proporcionalidad', 'MAT-R3', 'mat', 2, true, '#D97706', 'Scale', 16, true)
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  codigo = EXCLUDED.codigo,
  materia_padre_id = EXCLUDED.materia_padre_id,
  nivel_jerarquia = EXCLUDED.nivel_jerarquia,
  disponible_campamentos = EXCLUDED.disponible_campamentos,
  color_hex = EXCLUDED.color_hex,
  icono = EXCLUDED.icono,
  orden_visual = EXCLUDED.orden_visual,
  activo = true;

-- 2. Rutas de Campamentos en ESC_MATEMATICAS
INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion,
  grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual, activo
)
VALUES
  (
    'camp-mat-decimales',
    'ESC_MATEMATICAS',
    'mat_decimales',
    'Decimales, Fracciones y Porcentajes',
    'Cuadrículas decimales 10×10, suma/resta alineando la coma, multiplicación, división y descuentos reales.',
    '6° Prim. a 2° Sec.',
    4,
    true,
    'Percent',
    '#F97316',
    12,
    true
  ),
  (
    'camp-mat-unidades',
    'ESC_MATEMATICAS',
    'mat_unidades',
    'Sistemas de Unidades y Conversiones',
    'Escalera métrica (km a mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s).',
    '1° a 4° Sec.',
    4,
    true,
    'Ruler',
    '#EAB308',
    14,
    true
  ),
  (
    'camp-mat-regla-tres',
    'ESC_MATEMATICAS',
    'mat_regla_tres',
    'Regla de Tres y Proporcionalidad',
    'Razones, regla de tres directa, inversa (obreros/días), compuesta, repartos proporcionales y escalas.',
    '1° a 4° Sec.',
    4,
    true,
    'Scale',
    '#D97706',
    16,
    true
  )
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  grado_sugerido = EXCLUDED.grado_sugerido,
  duracion_semanas = EXCLUDED.duracion_semanas,
  icono = EXCLUDED.icono,
  color_hex = EXCLUDED.color_hex,
  orden_visual = EXCLUDED.orden_visual,
  activo = true;
