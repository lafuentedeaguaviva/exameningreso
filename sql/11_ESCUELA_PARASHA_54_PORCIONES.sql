-- ============================================================================
-- SELAH PASAU - 11. ESCUELA DE PARASHÁ (5 LIBROS DE LA TORÁ · 54 PARASHOT)
--                   Con 7 Aliyot, Haftará y Brit Hadashá
-- Migración 100% aditiva e idempotente (ejecutar después de 10_ESCUELAS)
-- ============================================================================

BEGIN;

-- 1. Macro-materia Parashá + sus 5 Libros (Ramas)
INSERT INTO public.materias (
  id, nombre, codigo, area_conocimiento, color_hex, icono,
  materia_padre_id, nivel_jerarquia, disponible_campamentos, orden_visual
) VALUES
  ('parasha', 'Escuela de Parashá (Torá, Haftará y Brit Hadashá)', 'PAR', 'HUMANIDADES', '#D97706', 'BookOpen', NULL, 1, true, 80),
  ('parasha_bereshit', 'Parashá: Bereshit (Génesis)', 'PAR-BER', 'HUMANIDADES', '#D97706', 'BookOpen', 'parasha', 2, true, 10),
  ('parasha_shemot', 'Parashá: Shemot (Éxodo)', 'PAR-SHE', 'HUMANIDADES', '#B45309', 'BookOpen', 'parasha', 2, true, 20),
  ('parasha_vayikra', 'Parashá: Vayikrá (Levítico)', 'PAR-VAY', 'HUMANIDADES', '#92400E', 'BookOpen', 'parasha', 2, true, 30),
  ('parasha_bamidbar', 'Parashá: Bamidbar (Números)', 'PAR-BAM', 'HUMANIDADES', '#78350F', 'BookOpen', 'parasha', 2, true, 40),
  ('parasha_devarim', 'Parashá: Devarim (Deuteronomio)', 'PAR-DEV', 'HUMANIDADES', '#A16207', 'BookOpen', 'parasha', 2, true, 50)
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  materia_padre_id = EXCLUDED.materia_padre_id,
  nivel_jerarquia = EXCLUDED.nivel_jerarquia,
  disponible_campamentos = EXCLUDED.disponible_campamentos,
  orden_visual = EXCLUDED.orden_visual;

-- 2. Ampliar CHECK de escuelas en public.campamentos_rutas para incluir ESC_PARASHA
ALTER TABLE public.campamentos_rutas
  DROP CONSTRAINT IF EXISTS campamentos_rutas_escuela_id_check;

ALTER TABLE public.campamentos_rutas
  ADD CONSTRAINT campamentos_rutas_escuela_id_check
  CHECK (escuela_id IN (
    'ESC_MATEMATICAS', 'ESC_FISICA', 'ESC_QUIMICA', 'ESC_LECTURA_VIDA',
    'ESC_LENGUAJE', 'ESC_IDIOMAS', 'ESC_HEBREO', 'ESC_PARASHA'
  ));

-- 3. Desactivar el campamento antiguo único si existía, reemplazado por los 5 Libros completos
UPDATE public.campamentos_rutas
  SET activo = false
  WHERE id = 'camp-heb-parasha';

-- 4. Los 5 Campamentos de los 5 Libros de la Torá (54 Parashot completas)
INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion, grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual, activo
) VALUES
  ('camp-parasha-bereshit', 'ESC_PARASHA', 'parasha_bereshit', 'Libro 1: Bereshit / Génesis (12 Parashot)', 'De Bereshit a Vayejí: 7 Aliyot diarias, Haftará, Brit Hadashá y conexión mesiánica.', '1° a 6° Sec.', 12, true, 'BookOpen', '#D97706', 10, true),
  ('camp-parasha-shemot', 'ESC_PARASHA', 'parasha_shemot', 'Libro 2: Shemot / Éxodo (11 Parashot)', 'De Shemot a Pekudei: liberación de Egipto, Pésaj, Sinaí, Tabernáculo, Aliyot y Brit Hadashá.', '1° a 6° Sec.', 11, true, 'BookOpen', '#B45309', 20, true),
  ('camp-parasha-vayikra', 'ESC_PARASHA', 'parasha_vayikra', 'Libro 3: Vayikrá / Levítico (10 Parashot)', 'De Vayikrá a Bejukotai: santidad, Yom Kipur, las 7 Fiestas (Moadim), Aliyot y Brit Hadashá.', '1° a 6° Sec.', 10, true, 'BookOpen', '#92400E', 30, true),
  ('camp-parasha-bamidbar', 'ESC_PARASHA', 'parasha_bamidbar', 'Libro 4: Bamidbar / Números (10 Parashot)', 'De Bamidbar a Masei: travesía por el desierto, Bendición Sacerdotal, Aliyot y Brit Hadashá.', '1° a 6° Sec.', 10, true, 'BookOpen', '#78350F', 40, true),
  ('camp-parasha-devarim', 'ESC_PARASHA', 'parasha_devarim', 'Libro 5: Devarim / Deuteronomio (11 Parashot)', 'De Devarim a Vezot HaBerajá: el Shemá, Jazak veEmatz, Cántico de Moisés, Aliyot y Brit Hadashá.', '1° a 6° Sec.', 11, true, 'BookOpen', '#A16207', 50, true)
ON CONFLICT (id) DO UPDATE SET
  escuela_id = EXCLUDED.escuela_id,
  materia_id = EXCLUDED.materia_id,
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  duracion_semanas = EXCLUDED.duracion_semanas,
  orden_visual = EXCLUDED.orden_visual,
  activo = true;

COMMIT;
