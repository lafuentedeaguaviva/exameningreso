-- ============================================================================
-- TABLAS PARA EL MÓDULO SOS TAREAS (REFUERZO ESCOLAR Y UNIVERSITARIO)
-- Incluye: Historial por Estudiante y Caché Inteligente para Ahorro de Tokens
-- ============================================================================

-- 1. Tabla de Caché Global (Ahorro del 60-80% de tokens de IA)
CREATE TABLE IF NOT EXISTS public.escolar_tareas_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hash_enunciado TEXT UNIQUE NOT NULL,      -- Hash normalizado del problema o documento
  modalidad_sos TEXT NOT NULL DEFAULT 'stem', -- 'stem', 'redaccion', 'computacion'
  materia TEXT NOT NULL,                    -- 'Matemáticas', 'Física', 'Química', 'Programación', 'Lenguaje'
  enunciado_limpio TEXT NOT NULL,
  solucion_json JSONB NOT NULL,             -- Estructura didáctica con manzanas / código / citas
  veces_consultada INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tareas_cache_hash ON public.escolar_tareas_cache(hash_enunciado);
CREATE INDEX IF NOT EXISTS idx_tareas_cache_modalidad ON public.escolar_tareas_cache(modalidad_sos);

-- 2. Tabla de Historial Personal del Estudiante ("Mi Cuaderno de Tareas")
CREATE TABLE IF NOT EXISTS public.escolar_tareas_historial (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  modalidad_sos TEXT NOT NULL DEFAULT 'stem', -- 'stem', 'redaccion', 'computacion'
  materia TEXT NOT NULL,                    -- 'Matemáticas', 'Física', 'Química', 'Programación', etc.
  curso TEXT NOT NULL,                      -- '5_secundaria', '1_universitario'
  enunciado_pregunta TEXT NOT NULL,
  imagen_url TEXT,                          -- Si subió foto
  solucion_json JSONB NOT NULL,
  guardado_favorito BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tareas_historial_usuario ON public.escolar_tareas_historial(usuario_id, materia);
CREATE INDEX IF NOT EXISTS idx_tareas_historial_modalidad ON public.escolar_tareas_historial(usuario_id, modalidad_sos);

-- 3. Habilitar Seguridad a Nivel de Fila (RLS)
ALTER TABLE public.escolar_tareas_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escolar_tareas_historial ENABLE ROW LEVEL SECURITY;

-- Políticas de Caché: Todos los usuarios autenticados pueden leer la caché compartida
DROP POLICY IF EXISTS "Lectura de caché compartida" ON public.escolar_tareas_cache;
CREATE POLICY "Lectura de caché compartida"
ON public.escolar_tareas_cache FOR SELECT TO authenticated
USING (true);

DROP POLICY IF EXISTS "Inserción en caché compartida" ON public.escolar_tareas_cache;
CREATE POLICY "Inserción en caché compartida"
ON public.escolar_tareas_cache FOR INSERT TO authenticated
WITH CHECK (true);

-- Políticas de Historial: El alumno solo ve y guarda su propio historial
DROP POLICY IF EXISTS "Alumnos ven sus propias tareas" ON public.escolar_tareas_historial;
CREATE POLICY "Alumnos ven sus propias tareas"
ON public.escolar_tareas_historial FOR SELECT TO authenticated
USING (auth.uid() = usuario_id);

DROP POLICY IF EXISTS "Alumnos guardan sus propias tareas" ON public.escolar_tareas_historial;
CREATE POLICY "Alumnos guardan sus propias tareas"
ON public.escolar_tareas_historial FOR INSERT TO authenticated
WITH CHECK (auth.uid() = usuario_id);

-- Permisos
GRANT SELECT, INSERT, UPDATE ON public.escolar_tareas_cache TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.escolar_tareas_historial TO authenticated;
