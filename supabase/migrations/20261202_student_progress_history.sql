-- ============================================================================
-- SELAH BOLIVIA — MIGRACIÓN: HISTORIAL DE AVANCE POR FECHA (MI AVANCE)
-- 100% EN ESPAÑOL · Registra cada simulacro, diagnóstico, sprint, revancha o
-- arena con fecha, puntaje, meta de corte y desglose por materia.
-- Ejecutar en el SQL Editor de Supabase (después de 20261202_auth_roles_planes_qr.sql)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.historial_avance_estudiante (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL,
  institucion_id TEXT,
  tipo_actividad TEXT NOT NULL CHECK (
    tipo_actividad IN ('SIMULACRO', 'DIAGNOSTICO', 'REVANCHA', 'SPRINT', 'ARENA')
  ),
  puntaje_porcentaje NUMERIC(5, 2) NOT NULL CHECK (puntaje_porcentaje BETWEEN 0 AND 100),
  puntaje_corte NUMERIC(5, 2),
  respuestas_correctas INTEGER NOT NULL DEFAULT 0 CHECK (respuestas_correctas >= 0),
  total_preguntas INTEGER NOT NULL DEFAULT 0 CHECK (total_preguntas >= 0),
  duracion_segundos INTEGER NOT NULL DEFAULT 0 CHECK (duracion_segundos >= 0),
  desglose_materias JSONB NOT NULL DEFAULT '{}'::jsonb,
  notas TEXT,
  registrado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_historial_avance_usuario_carrera_fecha
  ON public.historial_avance_estudiante (usuario_id, carrera_id, registrado_en DESC);

CREATE INDEX IF NOT EXISTS idx_historial_avance_usuario_fecha
  ON public.historial_avance_estudiante (usuario_id, registrado_en DESC);

-- Seguridad Row Level Security (RLS)
ALTER TABLE public.historial_avance_estudiante ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "historial_avance_lectura_propia" ON public.historial_avance_estudiante;
CREATE POLICY "historial_avance_lectura_propia"
  ON public.historial_avance_estudiante
  FOR SELECT
  USING (
    auth.uid() = usuario_id
    OR public.obtener_rol_usuario_actual() = 'ADMIN'
  );

DROP POLICY IF EXISTS "historial_avance_insercion_propia" ON public.historial_avance_estudiante;
CREATE POLICY "historial_avance_insercion_propia"
  ON public.historial_avance_estudiante
  FOR INSERT
  WITH CHECK (auth.uid() = usuario_id);

DROP POLICY IF EXISTS "historial_avance_eliminacion_propia" ON public.historial_avance_estudiante;
CREATE POLICY "historial_avance_eliminacion_propia"
  ON public.historial_avance_estudiante
  FOR DELETE
  USING (auth.uid() = usuario_id);
