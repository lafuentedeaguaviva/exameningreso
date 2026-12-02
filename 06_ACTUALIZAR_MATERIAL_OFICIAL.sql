-- ============================================================================
-- MIGRACIÓN NO DESTRUCTIVA: COLUMNAS DE MATERIAL OFICIAL EN libros_bibliografia_oficial
-- Ejecutar en Supabase -> SQL Editor (no borra ningún dato existente).
-- ============================================================================
BEGIN;

ALTER TABLE public.libros_bibliografia_oficial
  ADD COLUMN IF NOT EXISTS es_oficial BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE public.libros_bibliografia_oficial
  ADD COLUMN IF NOT EXISTS mostrar_como_material_oficial BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.libros_bibliografia_oficial
  ADD COLUMN IF NOT EXISTS carpeta_respaldo TEXT;

ALTER TABLE public.libros_bibliografia_oficial
  ADD COLUMN IF NOT EXISTS archivo_hash TEXT;

ALTER TABLE public.libros_bibliografia_oficial
  ADD COLUMN IF NOT EXISTS nombre_archivo_original TEXT;

-- Índice ligero para acelerar la consulta del botón "Material Oficial"
CREATE INDEX IF NOT EXISTS idx_libros_material_oficial_visible
  ON public.libros_bibliografia_oficial (institucion_id, es_oficial, mostrar_como_material_oficial)
  WHERE activo = true;

-- Índice de huella digital SHA-256 para evitar recargas duplicadas del mismo libro
CREATE INDEX IF NOT EXISTS idx_libros_archivo_hash
  ON public.libros_bibliografia_oficial (archivo_hash)
  WHERE archivo_hash IS NOT NULL;

COMMIT;
