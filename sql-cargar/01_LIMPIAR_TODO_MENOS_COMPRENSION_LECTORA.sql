-- ============================================================================
-- 01. LIMPIEZA GENERAL EN SUPABASE (PRESERVANDO SOLO COMPRENSIÓN LECTORA ESFM)
-- Fecha: 2026-12-20
--
-- QUÉ HACE:
--   Elimina todos los registros de preguntas, opciones, lecturas, libros,
--   temas, subtemas, retos socráticos y FAQs de CUALQUIER materia EXCEPTO
--   'esfm_comprension_lectora'.
--
-- QUÉ PRESERVA INTACTO:
--   - Todo lo perteneciente a 'esfm_comprension_lectora' (299 preguntas,
--     opciones, 10 lecturas, 2 libros, 10 temas, 10 subtemas, 299 retos, 96 FAQs).
--   - Catálogos estructurales: tipos_institucion, instituciones, materias,
--     examenes_admision, perfiles_usuario y roles.
-- ============================================================================

BEGIN;

-- 1. FAQs del tutor IA (todo menos comprensión lectora)
DELETE FROM public.consultas_frecuentes_tutor
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

-- 2. Retos socráticos / Mashal (hijos primero por auto-referencia, luego padres)
DELETE FROM public.catalogo_retos_socraticos
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora'
  AND reto_padre_id IS NOT NULL;

DELETE FROM public.catalogo_retos_socraticos
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

-- 3. Opciones de respuesta de preguntas que NO son de comprensión lectora
DELETE FROM public.opciones_pregunta
WHERE pregunta_id IN (
  SELECT id
  FROM public.preguntas_banco_canonico
  WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora'
);

-- 4. Preguntas del banco canónico que NO son de comprensión lectora
DELETE FROM public.preguntas_banco_canonico
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

-- 5. Lecturas base que NO son de comprensión lectora
DELETE FROM public.lecturas_base
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

-- 6. Libros de bibliografía oficial que NO son de comprensión lectora
DELETE FROM public.libros_bibliografia_oficial
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

-- 7. Subtemas y temas que NO son de comprensión lectora
DELETE FROM public.subtemas_materia
WHERE tema_id IN (
  SELECT id
  FROM public.temas_materia
  WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora'
);

DELETE FROM public.temas_materia
WHERE materia_id IS DISTINCT FROM 'esfm_comprension_lectora';

COMMIT;

-- ============================================================================
-- VERIFICACIÓN POST-LIMPIEZA (debe quedar únicamente esfm_comprension_lectora)
-- ============================================================================
SELECT 'preguntas_banco_canonico' AS tabla, materia_id, estado, COUNT(*) AS total
FROM public.preguntas_banco_canonico
GROUP BY materia_id, estado
UNION ALL
SELECT 'lecturas_base', materia_id, '-', COUNT(*)
FROM public.lecturas_base
GROUP BY materia_id
UNION ALL
SELECT 'temas_materia', materia_id, '-', COUNT(*)
FROM public.temas_materia
GROUP BY materia_id
UNION ALL
SELECT 'catalogo_retos_socraticos', materia_id, '-', COUNT(*)
FROM public.catalogo_retos_socraticos
GROUP BY materia_id
UNION ALL
SELECT 'consultas_frecuentes_tutor', materia_id, '-', COUNT(*)
FROM public.consultas_frecuentes_tutor
GROUP BY materia_id
ORDER BY tabla, materia_id;
