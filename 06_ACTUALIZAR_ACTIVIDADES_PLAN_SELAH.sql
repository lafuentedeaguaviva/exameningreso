-- ============================================================================
-- SELAH PASAU - 06. MIGRACIÓN SEGURA (SIN BORRAR DATOS)
-- Incorpora seguimiento de Flashcards 5s y Simulacro de Revancha en el Plan
-- y en el progreso diario de actividades.
-- ============================================================================

ALTER TABLE public.actividades_diarias_progreso
  ADD COLUMN IF NOT EXISTS flashcards_objetivo INTEGER NOT NULL DEFAULT 10,
  ADD COLUMN IF NOT EXISTS flashcards_completadas BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS flashcards_repasadas INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS revancha_completada BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS revancha_trampas_resueltas INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS simulacro_oficial_completado BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.planes_estudio_postulante
  ADD COLUMN IF NOT EXISTS meta_flashcards_dia INTEGER NOT NULL DEFAULT 10,
  ADD COLUMN IF NOT EXISTS incluir_revancha_previa BOOLEAN NOT NULL DEFAULT true;
