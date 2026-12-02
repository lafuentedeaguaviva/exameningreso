-- ============================================================================
-- SELAH PASAU - 05. UTILIDAD OPCIONAL: VACIADO DE DATOS SEMILLA (v7.0.0)
-- Proyecto: selah
-- Propósito: Vacía únicamente las filas de las tablas manteniendo intacta
--            la estructura de las 28 tablas maestras (útil si deseas recargar
--            desde cero sin borrar las tablas).
-- ============================================================================

DO $$
DECLARE
  tbl_name text;
  tables_to_truncate text[] := ARRAY[
    'participaciones_simulacro_competitivo',
    'eventos_simulacro_competitivo',
    'sos_tareas_historial',
    'sos_tareas_cache',
    'buzon_dudas_pendientes_ia',
    'consultas_frecuentes_tutor',
    'cuaderno_trampas_detectadas',
    'catalogo_retos_socraticos',
    'actividades_diarias_progreso',
    'retos_socraticos_progreso',
    'planes_estudio_postulante',
    'sesiones_simulacro',
    'diagnosticos_brecha_agi',
    'carreras_postuladas',
    'opciones_pregunta',
    'preguntas_banco_canonico',
    'lecturas_base',
    'libros_bibliografia_oficial',
    'subtemas_materia',
    'temas_materia',
    'examen_materias',
    'carreras_programas',
    'examenes_admision',
    'materias',
    'instituciones',
    'tipos_institucion'
  ];
BEGIN
  FOREACH tbl_name IN ARRAY tables_to_truncate
  LOOP
    IF EXISTS (
      SELECT 1 FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name = tbl_name
    ) THEN
      EXECUTE format('TRUNCATE TABLE public.%I CASCADE;', tbl_name);
      RAISE NOTICE 'Tabla public.% limpiada con éxito.', tbl_name;
    END IF;
  END LOOP;
END $$;

SELECT 'Limpieza completada con éxito.' AS resultado;
