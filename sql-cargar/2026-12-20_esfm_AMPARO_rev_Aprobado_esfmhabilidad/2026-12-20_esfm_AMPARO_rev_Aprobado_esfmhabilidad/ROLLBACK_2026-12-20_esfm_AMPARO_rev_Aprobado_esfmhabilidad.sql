-- ============================================================================
-- SCRIPT TRANSACCIONAL DE ROLLBACK / ELIMINACIÓN SEGURA — SELAH BOLIVIA
-- ARCHIVO ROLLBACK: ROLLBACK_2026-12-20_esfm_AMPARO_rev_Aprobado_esfmhabilidad.sql
-- MATERIA: esfm_habilidades_socioemocionales (60 preguntas, 60 retos, 18 FAQs)
-- ============================================================================
BEGIN;

DELETE FROM public.consultas_frecuentes_tutor WHERE materia_id = 'esfm_habilidades_socioemocionales';
DELETE FROM public.catalogo_retos_socraticos WHERE materia_id = 'esfm_habilidades_socioemocionales' AND reto_padre_id IS NOT NULL;
DELETE FROM public.catalogo_retos_socraticos WHERE materia_id = 'esfm_habilidades_socioemocionales';
DELETE FROM public.opciones_pregunta WHERE pregunta_id IN (SELECT id FROM public.preguntas_banco_canonico WHERE materia_id = 'esfm_habilidades_socioemocionales');
DELETE FROM public.preguntas_banco_canonico WHERE materia_id = 'esfm_habilidades_socioemocionales';
DELETE FROM public.subtemas_materia WHERE tema_id IN (SELECT id FROM public.temas_materia WHERE materia_id = 'esfm_habilidades_socioemocionales');
DELETE FROM public.temas_materia WHERE materia_id = 'esfm_habilidades_socioemocionales';

COMMIT;
