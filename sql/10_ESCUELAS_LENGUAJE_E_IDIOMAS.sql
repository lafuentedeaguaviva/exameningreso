-- ============================================================================
-- SELAH PASAU - 10. ESCUELA DE LENGUAJE/ORTOGRAFÍA Y ESCUELA DE IDIOMAS
--                   (INGLÉS CEFR A1-B1 + HEBREO BÍBLICO Y MODERNO)
-- Migración 100% aditiva e idempotente (ejecutar después de 09_FASE2)
-- ============================================================================

BEGIN;

-- 1. Macro-materias Inglés y Hebreo + sus Ramas Hoja
INSERT INTO public.materias (
  id, nombre, codigo, area_conocimiento, color_hex, icono,
  materia_padre_id, nivel_jerarquia, disponible_campamentos, orden_visual
) VALUES
  ('eng', 'Idiomas (Inglés CEFR)', 'ENG', 'HUMANIDADES', '#0EA5E9', 'Globe', NULL, 1, true, 60),
  ('eng_a1', 'Inglés A1 — Desde Cero', 'ENG-A1', 'HUMANIDADES', '#0284C7', 'Volume2', 'eng', 2, true, 10),
  ('eng_a2', 'Inglés A2 — Conversación y Tiempos', 'ENG-A2', 'HUMANIDADES', '#0369A1', 'MessageCircle', 'eng', 2, true, 20),
  ('eng_b1', 'Inglés B1 — Modales y Lectura', 'ENG-B1', 'HUMANIDADES', '#075985', 'BookOpen', 'eng', 2, true, 30),
  ('heb', 'Idiomas (Hebreo Bíblico y Moderno)', 'HEB', 'HUMANIDADES', '#6366F1', 'BookOpen', NULL, 1, true, 70),
  ('heb_alefbet', 'Hebreo: Alef-Bet y Letras Sofit', 'HEB-ALF', 'HUMANIDADES', '#4F46E5', 'Sparkles', 'heb', 2, true, 10),
  ('heb_niqqud', 'Hebreo: Niqqud y Lectura', 'HEB-NIQ', 'HUMANIDADES', '#4338CA', 'BookOpen', 'heb', 2, true, 20),
  ('heb_vocab', 'Hebreo: Vocabulario Bíblico y Moderno', 'HEB-VOC', 'HUMANIDADES', '#3730A3', 'Volume2', 'heb', 2, true, 30),
  ('heb_parasha', 'Parashá Bíblica (Torá y Raíces)', 'HEB-PAR', 'HUMANIDADES', '#312E81', 'BookOpen', 'heb', 2, true, 40)
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  materia_padre_id = EXCLUDED.materia_padre_id,
  nivel_jerarquia = EXCLUDED.nivel_jerarquia,
  disponible_campamentos = EXCLUDED.disponible_campamentos,
  orden_visual = EXCLUDED.orden_visual;

-- 2. Ampliar CHECK de escuelas en public.campamentos_rutas
ALTER TABLE public.campamentos_rutas
  DROP CONSTRAINT IF EXISTS campamentos_rutas_escuela_id_check;

ALTER TABLE public.campamentos_rutas
  ADD CONSTRAINT campamentos_rutas_escuela_id_check
  CHECK (escuela_id IN (
    'ESC_MATEMATICAS', 'ESC_FISICA', 'ESC_QUIMICA', 'ESC_LECTURA_VIDA', 'ESC_LENGUAJE', 'ESC_IDIOMAS', 'ESC_HEBREO'
  ));

-- 3. Semillas de Campamentos: Lenguaje/Ortografía (2) + Idiomas Inglés (3) + Hebreo (3)
INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion, grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual
) VALUES
  ('camp-leng-ortografia', 'ESC_LENGUAJE', 'leng_ortografia', 'Ortografía y Tildación sin Errores', 'Agudas, graves, esdrújulas, tilde diacrítica, homófonos trampa y reglas B/V/C/S/Z/G/J.', '1° a 4° Sec.', 4, true, 'PenTool', '#3B82F6', 10),
  ('camp-leng-conectores', 'ESC_LENGUAJE', 'leng_razonamiento_verbal', 'Redacción, Conectores y Razonamiento Verbal', 'Conectores lógicos de causa/contraste/consecuencia, sinónimos y analogías verbales.', '3° a 6° Sec.', 4, true, 'MessageSquare', '#2563EB', 20),
  ('camp-eng-a1', 'ESC_IDIOMAS', 'eng_a1', 'Inglés A1: Desde Cero (con Audio 🔊)', 'Verbo To Be, rutinas en Present Simple (do/does) y vocabulario esencial con pronunciación.', '1° a 3° Sec.', 4, true, 'Volume2', '#0EA5E9', 10),
  ('camp-eng-a2', 'ESC_IDIOMAS', 'eng_a2', 'Inglés A2: Pasado y Preposiciones (Audio 🔊)', 'Verbos irregulares en Past Simple, preguntas/negaciones con did y pirámide in/on/at.', '3° a 5° Sec.', 4, true, 'MessageCircle', '#0284C7', 20),
  ('camp-eng-b1', 'ESC_IDIOMAS', 'eng_b1', 'Inglés B1: Modales y Listening (Audio 🔊)', 'Verbos modales (should, must, can), falsos amigos y comprensión auditiva.', '5° a 6° Sec.', 4, true, 'Globe', '#0369A1', 30),
  ('camp-heb-alefbet', 'ESC_HEBREO', 'heb_alefbet', 'Hebreo 1: Alef-Bet y Letras Sofit (Audio 🔊)', 'Las 22 letras de derecha a izquierda, las 5 letras finales Sofit y trampas visuales (ב/כ, ה/ח).', '1° a 6° Sec.', 4, true, 'Sparkles', '#6366F1', 10),
  ('camp-heb-niqqud', 'ESC_HEBREO', 'heb_niqqud', 'Hebreo 2: Niqqud y Lectura Real (Audio 🔊)', 'Vocales Niqqud, Dagesh y lectura de palabras reales (Shalom, Selah, Emet, Mashal).', '1° a 6° Sec.', 4, true, 'BookOpen', '#4F46E5', 20),
  ('camp-heb-vocab', 'ESC_HEBREO', 'heb_vocab', 'Hebreo 3: Bíblico, Moderno y Prefijos (Audio 🔊)', 'Saludos cotidianos (Boker Tov, Todá Rabá), palabras bíblicas (Bereshit, Ruaj) y prefijos הַ/וְ/בְּ/לְ.', '2° a 6° Sec.', 4, true, 'Volume2', '#4338CA', 30),
  ('camp-heb-parasha', 'ESC_HEBREO', 'heb_parasha', 'Parashá Bíblica: Torá y Términos Clave (Audio 🔊)', 'Los 5 libros de la Torá en hebreo, las 54 Parashot semanales, Bereshit/Shemot/Yitró y raíces esenciales.', '1° a 6° Sec.', 6, true, 'BookOpen', '#3730A3', 40)
ON CONFLICT (id) DO UPDATE SET
  escuela_id = EXCLUDED.escuela_id,
  materia_id = EXCLUDED.materia_id,
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  grado_sugerido = EXCLUDED.grado_sugerido,
  orden_visual = EXCLUDED.orden_visual;

COMMIT;
