-- ============================================================================
-- MIGRACIÓN 13: PLAN HERMANOS (CUPONES INDEPENDIENTES) + PLANES CAMPAMENTOS
-- Regla de oro: 1 cuenta = 1 estudiante (nunca mezclar aprendizajes entre hermanos).
-- 100% Aditivo e Idempotente. Ejecutar después de 09, 10, 11 y 12.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.cupones_hermanos (
  codigo TEXT PRIMARY KEY,
  comprador_usuario_id UUID NOT NULL,
  comprador_email TEXT NOT NULL,
  orden_pago_id TEXT NULL,
  plan_otorgado TEXT NOT NULL DEFAULT 'CAMPAMENTO_VERANO_69',
  modulo_otorgado TEXT NOT NULL DEFAULT 'CAMPAMENTOS',
  estado TEXT NOT NULL DEFAULT 'DISPONIBLE' CHECK (estado IN ('DISPONIBLE', 'CANJEADO')),
  canjeado_por_usuario_id UUID NULL,
  canjeado_por_email TEXT NULL,
  fecha_canje TIMESTAMPTZ NULL,
  fecha_expiracion TIMESTAMPTZ NOT NULL,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cupones_hermanos_comprador
  ON public.cupones_hermanos (comprador_usuario_id);

ALTER TABLE public.cupones_hermanos ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'cupones_hermanos' AND policyname = 'cupones_hermanos_select_auth'
  ) THEN
    CREATE POLICY cupones_hermanos_select_auth
      ON public.cupones_hermanos
      FOR SELECT
      TO authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'cupones_hermanos' AND policyname = 'cupones_hermanos_insert_buyer'
  ) THEN
    CREATE POLICY cupones_hermanos_insert_buyer
      ON public.cupones_hermanos
      FOR INSERT
      TO authenticated
      WITH CHECK (comprador_usuario_id = auth.uid());
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'cupones_hermanos' AND policyname = 'cupones_hermanos_redeem_other'
  ) THEN
    CREATE POLICY cupones_hermanos_redeem_other
      ON public.cupones_hermanos
      FOR UPDATE
      TO authenticated
      USING (estado = 'DISPONIBLE' AND comprador_usuario_id <> auth.uid())
      WITH CHECK (estado = 'CANJEADO' AND canjeado_por_usuario_id = auth.uid());
  END IF;
END $$;
