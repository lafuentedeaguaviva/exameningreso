-- ============================================================================
-- proyectoedu.cloud — MIGRACIÓN:
-- 1) Estado por defecto 'REVISION' en preguntas_banco_canonico
-- 2) Separación pedagógica: 'NIVELACION' vs 'EXAMEN_OFICIAL' vs 'AMBOS'
-- 3) Vinculación exacta por examen: examen_admision_id (las actuales = ESFM Oficial)
-- 4) Dominio por Tema/Subtema + Memoria anti-repetición por pregunta
-- 100% EN ESPAÑOL · Ejecutar en el SQL Editor de Supabase
-- ============================================================================

-- 1. ESTADO POR DEFECTO 'REVISION', 'uso_pedagogico' Y 'examen_admision_id'
DO $$
DECLARE
  v_esfm_exam_id TEXT;
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'preguntas_banco_canonico'
  ) THEN
    -- Nuevas preguntas siempre entran como 'REVISION' hasta que el Revisor las apruebe
    ALTER TABLE public.preguntas_banco_canonico
      ALTER COLUMN estado SET DEFAULT 'REVISION';

    -- Clasificación de uso pedagógico:
    --   'EXAMEN_OFICIAL' -> Preguntas de exámenes pasados / calibre oficial (usadas en Simulador Oficial)
    --   'NIVELACION'     -> Ejercicios previos de menor dificultad (Dif. 1-2) para entrenar antes del examen
    --   'AMBOS'          -> Práctica avanzada
    ALTER TABLE public.preguntas_banco_canonico
      ADD COLUMN IF NOT EXISTS uso_pedagogico TEXT NOT NULL DEFAULT 'EXAMEN_OFICIAL'
      CHECK (uso_pedagogico IN ('NIVELACION', 'EXAMEN_OFICIAL', 'AMBOS'));

    -- Vinculación exacta al examen oficial (permite compartir materias entre universidades sin mezclar preguntas)
    ALTER TABLE public.preguntas_banco_canonico
      ADD COLUMN IF NOT EXISTS examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL;

    -- Todas las preguntas existentes hasta ahora son de ESFM y de EXAMEN_OFICIAL
    SELECT id INTO v_esfm_exam_id
    FROM public.examenes_admision
    WHERE LOWER(id) LIKE '%esfm%' OR LOWER(nombre_examen) LIKE '%esfm%'
    ORDER BY id ASC
    LIMIT 1;

    UPDATE public.preguntas_banco_canonico
    SET
      uso_pedagogico = 'EXAMEN_OFICIAL',
      examen_admision_id = COALESCE(examen_admision_id, v_esfm_exam_id)
    WHERE examen_admision_id IS NULL;

    CREATE INDEX IF NOT EXISTS idx_preguntas_estado_uso_examen_materia
      ON public.preguntas_banco_canonico (estado, uso_pedagogico, examen_admision_id, materia_id, dificultad);
  END IF;
END $$;

-- 2. TABLA DE DOMINIO POR TEMA Y SUBTEMA (ESCALERA DE DIFICULTAD DEL ESTUDIANTE)
CREATE TABLE IF NOT EXISTS public.dominio_temas_estudiante (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL,
  materia_id TEXT NOT NULL,
  materia_nombre TEXT NOT NULL,
  tema_id TEXT NOT NULL,
  tema_nombre TEXT NOT NULL,
  subtema_id TEXT,
  subtema_nombre TEXT,
  nivel_escalera INTEGER NOT NULL DEFAULT 1 CHECK (nivel_escalera BETWEEN 1 AND 3),
  porcentaje_dominio NUMERIC(5, 2) NOT NULL DEFAULT 0 CHECK (porcentaje_dominio BETWEEN 0 AND 100),
  intentos_totales INTEGER NOT NULL DEFAULT 0 CHECK (intentos_totales >= 0),
  aciertos_totales INTEGER NOT NULL DEFAULT 0 CHECK (aciertos_totales >= 0),
  ultima_practica_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (usuario_id, carrera_id, materia_id, tema_id, subtema_id)
);

CREATE INDEX IF NOT EXISTS idx_dominio_temas_usuario_carrera
  ON public.dominio_temas_estudiante (usuario_id, carrera_id, porcentaje_dominio ASC);

ALTER TABLE public.dominio_temas_estudiante ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "dominio_temas_lectura_propia" ON public.dominio_temas_estudiante;
CREATE POLICY "dominio_temas_lectura_propia"
  ON public.dominio_temas_estudiante
  FOR SELECT
  USING (
    auth.uid() = usuario_id
    OR public.obtener_rol_usuario_actual() = 'ADMIN'
  );

DROP POLICY IF EXISTS "dominio_temas_escritura_propia" ON public.dominio_temas_estudiante;
CREATE POLICY "dominio_temas_escritura_propia"
  ON public.dominio_temas_estudiante
  FOR ALL
  USING (auth.uid() = usuario_id)
  WITH CHECK (auth.uid() = usuario_id);

-- 3. MEMORIA ANTI-REPETICIÓN POR PREGUNTA RESPONDIDA
CREATE TABLE IF NOT EXISTS public.historial_preguntas_estudiante (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL,
  materia_id TEXT NOT NULL,
  pregunta_id TEXT NOT NULL,
  tema_nombre TEXT,
  subtema_nombre TEXT,
  dificultad INTEGER NOT NULL DEFAULT 3 CHECK (dificultad BETWEEN 1 AND 5),
  veces_vista INTEGER NOT NULL DEFAULT 1 CHECK (veces_vista >= 0),
  veces_acertada INTEGER NOT NULL DEFAULT 0 CHECK (veces_acertada >= 0),
  ultimo_acierto BOOLEAN NOT NULL DEFAULT FALSE,
  ultima_vez_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (usuario_id, pregunta_id)
);

CREATE INDEX IF NOT EXISTS idx_historial_preguntas_usuario_materia
  ON public.historial_preguntas_estudiante (usuario_id, materia_id, ultimo_acierto, veces_acertada);

ALTER TABLE public.historial_preguntas_estudiante ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "historial_preguntas_lectura_propia" ON public.historial_preguntas_estudiante;
CREATE POLICY "historial_preguntas_lectura_propia"
  ON public.historial_preguntas_estudiante
  FOR SELECT
  USING (
    auth.uid() = usuario_id
    OR public.obtener_rol_usuario_actual() = 'ADMIN'
  );

DROP POLICY IF EXISTS "historial_preguntas_escritura_propia" ON public.historial_preguntas_estudiante;
CREATE POLICY "historial_preguntas_escritura_propia"
  ON public.historial_preguntas_estudiante
  FOR ALL
  USING (auth.uid() = usuario_id)
  WITH CHECK (auth.uid() = usuario_id);
