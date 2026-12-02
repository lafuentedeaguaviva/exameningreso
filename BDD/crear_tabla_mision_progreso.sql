-- ============================================================================
-- TABLA DE PERSISTENCIA DE MISIONES / CÁPSULAS DIDÁCTICAS POR ESTUDIANTE
-- Permite que el progreso de cada cadete / estudiante se guarde en la nube
-- y esté disponible en cualquier celular, tablet o computadora.
-- ============================================================================

CREATE TABLE IF NOT EXISTS academico_mision_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  institucion_id TEXT NOT NULL DEFAULT 'militar', -- 'militar', 'esfm', 'policia'
  mision_dia INT NOT NULL,                        -- Día de la misión (1 a 30)
  ciclo INT NOT NULL DEFAULT 1,                   -- Ronda de entrenamiento
  completada BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_completada TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_usuario_mision UNIQUE (usuario_id, institucion_id, ciclo, mision_dia)
);

-- Índices para consultas instantáneas
CREATE INDEX IF NOT EXISTS idx_mision_progreso_usuario ON academico_mision_progreso(usuario_id, institucion_id, ciclo);

-- Habilitar RLS (Seguridad a Nivel de Fila)
ALTER TABLE academico_mision_progreso ENABLE ROW LEVEL SECURITY;

-- Política de lectura: El estudiante solo lee su propio progreso
CREATE POLICY "Estudiantes pueden ver su propio progreso de misiones"
ON academico_mision_progreso
FOR SELECT
TO authenticated
USING (auth.uid() = usuario_id);

-- Política de inserción: El estudiante solo inserta su propio progreso
CREATE POLICY "Estudiantes pueden guardar su propio progreso de misiones"
ON academico_mision_progreso
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = usuario_id);

-- Política de actualización: El estudiante solo actualiza su propio progreso
CREATE POLICY "Estudiantes pueden actualizar su propio progreso de misiones"
ON academico_mision_progreso
FOR UPDATE
TO authenticated
USING (auth.uid() = usuario_id);
