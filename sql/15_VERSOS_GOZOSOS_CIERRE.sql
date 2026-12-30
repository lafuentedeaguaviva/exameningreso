-- ============================================================================
-- MIGRACIÓN 15: VERSOS BÍBLICOS GOZOSOS DE CIERRE (ADMIN + ESTUDIANTES)
-- Idempotente y segura (CREATE TABLE IF NOT EXISTS + RLS por rol admin)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.versos_gozosos_cierre (
  id TEXT PRIMARY KEY,
  frase TEXT NOT NULL,
  cita_biblica TEXT NOT NULL,
  saludo_hebreo TEXT NOT NULL,
  menciona_yeshua BOOLEAN NOT NULL DEFAULT FALSE,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  orden INTEGER NOT NULL DEFAULT 0,
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_versos_gozosos_activo_orden
  ON public.versos_gozosos_cierre (activo, orden ASC, id ASC);

ALTER TABLE public.versos_gozosos_cierre ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'versos_gozosos_cierre' AND policyname = 'versos_gozosos_select_public_or_admin'
  ) THEN
    CREATE POLICY versos_gozosos_select_public_or_admin
      ON public.versos_gozosos_cierre
      FOR SELECT
      TO anon, authenticated
      USING (
        activo = TRUE
        OR EXISTS (
          SELECT 1
          FROM public.perfiles_usuario p
          WHERE p.id = auth.uid()
            AND LOWER(COALESCE(p.rol_id, '')) IN ('admin', 'administrador', 'superadmin', 'docente', 'revisor')
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'versos_gozosos_cierre' AND policyname = 'versos_gozosos_insert_admin'
  ) THEN
    CREATE POLICY versos_gozosos_insert_admin
      ON public.versos_gozosos_cierre
      FOR INSERT
      TO authenticated
      WITH CHECK (
        EXISTS (
          SELECT 1
          FROM public.perfiles_usuario p
          WHERE p.id = auth.uid()
            AND LOWER(COALESCE(p.rol_id, '')) IN ('admin', 'administrador', 'superadmin')
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'versos_gozosos_cierre' AND policyname = 'versos_gozosos_update_admin'
  ) THEN
    CREATE POLICY versos_gozosos_update_admin
      ON public.versos_gozosos_cierre
      FOR UPDATE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1
          FROM public.perfiles_usuario p
          WHERE p.id = auth.uid()
            AND LOWER(COALESCE(p.rol_id, '')) IN ('admin', 'administrador', 'superadmin')
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1
          FROM public.perfiles_usuario p
          WHERE p.id = auth.uid()
            AND LOWER(COALESCE(p.rol_id, '')) IN ('admin', 'administrador', 'superadmin')
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'versos_gozosos_cierre' AND policyname = 'versos_gozosos_delete_admin'
  ) THEN
    CREATE POLICY versos_gozosos_delete_admin
      ON public.versos_gozosos_cierre
      FOR DELETE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1
          FROM public.perfiles_usuario p
          WHERE p.id = auth.uid()
            AND LOWER(COALESCE(p.rol_id, '')) IN ('admin', 'administrador', 'superadmin')
        )
      );
  END IF;
END $$;
