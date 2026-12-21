-- ============================================================================
-- SELAH PASAU - 08. COLUMNA plan_confirmado EN planes_estudio_postulante
-- Migración 100% aditiva e idempotente (compatible con versiones previas)
-- ============================================================================

ALTER TABLE public.planes_estudio_postulante
  ADD COLUMN IF NOT EXISTS plan_confirmado BOOLEAN NOT NULL DEFAULT true;

COMMENT ON COLUMN public.planes_estudio_postulante.plan_confirmado
  IS 'Indica si el estudiante confirmó su compromiso en el Paso 6 del plan de estudio';
