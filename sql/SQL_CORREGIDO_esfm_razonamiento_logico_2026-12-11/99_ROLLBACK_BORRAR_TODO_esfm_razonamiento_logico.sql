-- ============================================================================
-- ROLLBACK / BORRADO TOTAL DE MATERIA — Razonamiento Lógico Matemático (ESFM) (esfm_razonamiento_logico)
-- Generado: 2026-12-11T16:23:30.951Z
-- ADVERTENCIA: Elimina TODAS las capas de ESTA materia.
-- ============================================================================
BEGIN;

DELETE FROM public.consultas_frecuentes_tutor WHERE materia_id = 'esfm_razonamiento_logico';
DELETE FROM public.catalogo_retos_socraticos WHERE materia_id = 'esfm_razonamiento_logico' AND reto_padre_id IS NOT NULL;
DELETE FROM public.catalogo_retos_socraticos WHERE materia_id = 'esfm_razonamiento_logico';
DELETE FROM public.opciones_pregunta WHERE pregunta_id IN (SELECT id FROM public.preguntas_banco_canonico WHERE materia_id = 'esfm_razonamiento_logico');
DELETE FROM public.preguntas_banco_canonico WHERE materia_id = 'esfm_razonamiento_logico';
DELETE FROM public.lecturas_base WHERE materia_id = 'esfm_razonamiento_logico';
DELETE FROM public.libros_bibliografia_oficial WHERE materia_id = 'esfm_razonamiento_logico';
DELETE FROM public.subtemas_materia WHERE tema_id IN (SELECT id FROM public.temas_materia WHERE materia_id = 'esfm_razonamiento_logico');
DELETE FROM public.temas_materia WHERE materia_id = 'esfm_razonamiento_logico';

COMMIT;