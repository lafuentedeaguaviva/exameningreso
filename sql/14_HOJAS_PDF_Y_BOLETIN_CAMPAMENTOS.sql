-- ============================================================================
-- MIGRACIÓN 14: HOJAS PDF IMPRIMIBLES + HISTORIAL DE CALIFICACIONES POR USUARIO
-- Idempotente y segura (CREATE TABLE IF NOT EXISTS + RLS por usuario_id)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.campamentos_hojas_pdf (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  codigo TEXT NOT NULL,
  tema_id TEXT NOT NULL,
  tema_titulo TEXT NOT NULL,
  campamento_nombre TEXT NOT NULL,
  items_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  ultima_nota_pct INTEGER,
  ultimos_aciertos INTEGER,
  respuestas_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  fecha_comprobacion TIMESTAMPTZ,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_campamentos_hojas_usuario_codigo UNIQUE (usuario_id, codigo)
);

-- Migración incremental idempotente para bases ya creadas
ALTER TABLE public.campamentos_hojas_pdf
  ADD COLUMN IF NOT EXISTS respuestas_json JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE INDEX IF NOT EXISTS idx_camp_hojas_usuario_tema
  ON public.campamentos_hojas_pdf (usuario_id, tema_id, fecha_creacion DESC);

ALTER TABLE public.campamentos_hojas_pdf ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_hojas_pdf' AND policyname = 'camp_hojas_select_own'
  ) THEN
    CREATE POLICY camp_hojas_select_own ON public.campamentos_hojas_pdf
      FOR SELECT USING (auth.uid() = usuario_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_hojas_pdf' AND policyname = 'camp_hojas_insert_own'
  ) THEN
    CREATE POLICY camp_hojas_insert_own ON public.campamentos_hojas_pdf
      FOR INSERT WITH CHECK (auth.uid() = usuario_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_hojas_pdf' AND policyname = 'camp_hojas_update_own'
  ) THEN
    CREATE POLICY camp_hojas_update_own ON public.campamentos_hojas_pdf
      FOR UPDATE USING (auth.uid() = usuario_id) WITH CHECK (auth.uid() = usuario_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_hojas_pdf' AND policyname = 'camp_hojas_delete_own'
  ) THEN
    CREATE POLICY camp_hojas_delete_own ON public.campamentos_hojas_pdf
      FOR DELETE USING (auth.uid() = usuario_id);
  END IF;
END $$;

-- ----------------------------------------------------------------------------
-- Tabla de Historial de Calificaciones y Evolución (Temas + Exámenes Finales)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.campamentos_historial_notas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL CHECK (tipo IN ('TEMA', 'EXAMEN_FINAL')),
  campamento_id TEXT NOT NULL,
  tema_id TEXT,
  nota_pct INTEGER NOT NULL,
  aciertos INTEGER NOT NULL DEFAULT 0,
  total_ejercicios INTEGER NOT NULL DEFAULT 1,
  aprobado BOOLEAN NOT NULL DEFAULT FALSE,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_camp_historial_usuario_tipo
  ON public.campamentos_historial_notas (usuario_id, tipo, campamento_id, fecha_creacion ASC);

ALTER TABLE public.campamentos_historial_notas ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_historial_notas' AND policyname = 'camp_hist_select_own'
  ) THEN
    CREATE POLICY camp_hist_select_own ON public.campamentos_historial_notas
      FOR SELECT USING (auth.uid() = usuario_id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'campamentos_historial_notas' AND policyname = 'camp_hist_insert_own'
  ) THEN
    CREATE POLICY camp_hist_insert_own ON public.campamentos_historial_notas
      FOR INSERT WITH CHECK (auth.uid() = usuario_id);
  END IF;
END $$;
