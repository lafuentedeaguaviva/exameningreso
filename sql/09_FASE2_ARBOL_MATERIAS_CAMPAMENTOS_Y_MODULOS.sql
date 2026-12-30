-- ============================================================================
-- SELAH PASAU - 09. FASE 2: ÁRBOL DE MATERIAS, CAMPAMENTOS SECUENCIALES Y
--                           ENTITLEMENTS POR MÓDULO (ESTILO PLATZI)
-- 100% ADITIVO E IDEMPOTENTE (NO ROMPE NINGUNA TABLA NI CONSULTA DE ADMISIÓN)
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. JERARQUÍA AUTO-REFERENCIAL EN public.materias (Macro -> Rama/Submateria)
-- ============================================================================
ALTER TABLE public.materias
  ADD COLUMN IF NOT EXISTS materia_padre_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS nivel_jerarquia SMALLINT NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS disponible_campamentos BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS orden_visual INTEGER NOT NULL DEFAULT 10;

CREATE INDEX IF NOT EXISTS idx_materias_padre ON public.materias(materia_padre_id);

-- Garantizar que las 5 Macro-Materias padre (nivel 1) existan antes de insertar sus ramas hijas
INSERT INTO public.materias (
  id, nombre, codigo, area_conocimiento, color_hex, icono,
  materia_padre_id, nivel_jerarquia, disponible_campamentos, orden_visual
) VALUES
  ('mat', 'Matemáticas', 'MAT', 'CIENCIAS_EXACTAS', '#F59E0B', 'Calculator', NULL, 1, true, 1),
  ('fis', 'Física', 'FIS', 'CIENCIAS_EXACTAS', '#8B5CF6', 'Zap', NULL, 1, true, 2),
  ('qui', 'Química', 'QUI', 'CIENCIAS_SALUD', '#EC4899', 'FlaskConical', NULL, 1, true, 3),
  ('bio', 'Biología', 'BIO', 'CIENCIAS_SALUD', '#10B981', 'Dna', NULL, 1, true, 4),
  ('leng', 'Lenguaje y Comunicación', 'LEN', 'HUMANIDADES', '#3B82F6', 'BookOpen', NULL, 1, true, 5)
ON CONFLICT (id) DO NOTHING;

-- Semillas de Ramas Hoja (nivel_jerarquia = 2) vinculadas a sus Macro-Materias
INSERT INTO public.materias (
  id, nombre, codigo, area_conocimiento, color_hex, icono,
  materia_padre_id, nivel_jerarquia, disponible_campamentos, orden_visual
) VALUES
  -- Escuela de Matemáticas (hijas de 'mat')
  ('mat_aritmetica', 'Aritmética', 'MAT-ARI', 'CIENCIAS_EXACTAS', '#F59E0B', 'Calculator', 'mat', 2, true, 10),
  ('mat_algebra', 'Álgebra', 'MAT-ALG', 'CIENCIAS_EXACTAS', '#EA580C', 'Variable', 'mat', 2, true, 20),
  ('mat_geometria', 'Geometría', 'MAT-GEO', 'CIENCIAS_EXACTAS', '#D97706', 'Shapes', 'mat', 2, true, 30),
  ('mat_trigonometria', 'Trigonometría', 'MAT-TRI', 'CIENCIAS_EXACTAS', '#B45309', 'Triangle', 'mat', 2, true, 40),
  ('mat_funciones', 'Funciones y Precálculo', 'MAT-FUN', 'CIENCIAS_EXACTAS', '#CA8A04', 'TrendingUp', 'mat', 2, true, 50),
  ('mat_razonamiento', 'Razonamiento Lógico Matemático', 'MAT-RAZ', 'CIENCIAS_EXACTAS', '#FACC15', 'Cpu', 'mat', 2, true, 60),

  -- Escuela de Ciencias Exactas: Física (hijas de 'fis')
  ('fis_magnitudes', 'Magnitudes y Vectores', 'FIS-MAG', 'CIENCIAS_EXACTAS', '#8B5CF6', 'Compass', 'fis', 2, true, 10),
  ('fis_cinematica', 'Cinemática (MRU y MRUV)', 'FIS-CIN', 'CIENCIAS_EXACTAS', '#7C3AED', 'Gauge', 'fis', 2, true, 20),
  ('fis_dinamica', 'Estática, Dinámica y Energía', 'FIS-DIN', 'CIENCIAS_EXACTAS', '#6D28D9', 'Zap', 'fis', 2, true, 30),
  ('fis_fluidos_termo', 'Fluidos y Termodinámica', 'FIS-FLU', 'CIENCIAS_EXACTAS', '#5B21B6', 'Flame', 'fis', 2, true, 40),
  ('fis_electricidad_optica', 'Electricidad y Óptica', 'FIS-ELE', 'CIENCIAS_EXACTAS', '#4C1D95', 'Lightbulb', 'fis', 2, true, 50),

  -- Escuela de Ciencias Exactas: Química (hijas de 'qui')
  ('qui_atomo_enlaces', 'Átomo, Tabla Periódica y Enlaces', 'QUI-ATO', 'CIENCIAS_SALUD', '#EC4899', 'Atom', 'qui', 2, true, 10),
  ('qui_nomenclatura', 'Nomenclatura Inorgánica', 'QUI-NOM', 'CIENCIAS_SALUD', '#DB2777', 'FlaskConical', 'qui', 2, true, 20),
  ('qui_estequiometria', 'Estequiometría y Soluciones', 'QUI-EST', 'CIENCIAS_SALUD', '#BE185D', 'Scale', 'qui', 2, true, 30),
  ('qui_organica', 'Química Orgánica', 'QUI-ORG', 'CIENCIAS_SALUD', '#9D174D', 'Hexagon', 'qui', 2, true, 40),
  ('qui_gases_ph', 'Gases Ideales, Equilibrio y pH', 'QUI-GAS', 'CIENCIAS_SALUD', '#831843', 'Wind', 'qui', 2, true, 50),

  -- Escuela de Lectura y Vida: Biología (hijas de 'bio')
  ('bio_celular', 'Célula y Bioenergética', 'BIO-CEL', 'CIENCIAS_SALUD', '#10B981', 'Microscope', 'bio', 2, true, 10),
  ('bio_genetica', 'Genética y Biología Molecular', 'BIO-GEN', 'CIENCIAS_SALUD', '#059669', 'Dna', 'bio', 2, true, 20),
  ('bio_anatomia', 'Anatomía y Fisiología Humana', 'BIO-ANA', 'CIENCIAS_SALUD', '#047857', 'Activity', 'bio', 2, true, 30),
  ('bio_ecologia', 'Ecología, Evolución y Taxonomía', 'BIO-ECO', 'CIENCIAS_SALUD', '#065F46', 'Leaf', 'bio', 2, true, 40),

  -- Escuela de Lectura y Vida: Lenguaje (hijas de 'leng')
  ('leng_ortografia', 'Ortografía, Tildación y Gramática', 'LEN-ORT', 'HUMANIDADES', '#3B82F6', 'PenTool', 'leng', 2, true, 10),
  ('leng_comprension', 'Comprensión Lectora Escolar', 'LEN-COM', 'HUMANIDADES', '#2563EB', 'BookOpen', 'leng', 2, true, 20),
  ('leng_razonamiento_verbal', 'Razonamiento Verbal y Conectores', 'LEN-RAZ', 'HUMANIDADES', '#1D4ED8', 'MessageSquare', 'leng', 2, true, 30)
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  codigo = EXCLUDED.codigo,
  area_conocimiento = EXCLUDED.area_conocimiento,
  color_hex = EXCLUDED.color_hex,
  icono = EXCLUDED.icono,
  materia_padre_id = EXCLUDED.materia_padre_id,
  nivel_jerarquia = EXCLUDED.nivel_jerarquia,
  disponible_campamentos = EXCLUDED.disponible_campamentos,
  orden_visual = EXCLUDED.orden_visual;

-- ============================================================================
-- 2. SECUENCIALIDAD CURRICULAR EN temas_materia Y NIVEL ESCOLAR EN PREGUNTAS
-- ============================================================================
ALTER TABLE public.temas_materia
  ADD COLUMN IF NOT EXISTS tema_prerrequisito_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS umbral_desbloqueo_pct SMALLINT NOT NULL DEFAULT 70,
  ADD COLUMN IF NOT EXISTS nivel_escolar TEXT NOT NULL DEFAULT 'PREUNIVERSITARIO'
    CHECK (nivel_escolar IN ('SECUNDARIA_BASICA', 'SECUNDARIA_MEDIA', 'PREUNIVERSITARIO'));

ALTER TABLE public.preguntas_banco_canonico
  ADD COLUMN IF NOT EXISTS nivel_escolar TEXT NOT NULL DEFAULT 'PREUNIVERSITARIO'
    CHECK (nivel_escolar IN ('SECUNDARIA_BASICA', 'SECUNDARIA_MEDIA', 'PREUNIVERSITARIO'));

CREATE INDEX IF NOT EXISTS idx_temas_prerrequisito ON public.temas_materia(tema_prerrequisito_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_nivel_escolar ON public.preguntas_banco_canonico(nivel_escolar);

-- ============================================================================
-- 3. CATÁLOGO DE CAMPAMENTOS / RUTAS SECUENCIALES (ESTILO PLATZI)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.campamentos_rutas (
  id TEXT PRIMARY KEY,
  escuela_id TEXT NOT NULL CHECK (escuela_id IN ('ESC_MATEMATICAS', 'ESC_FISICA', 'ESC_QUIMICA', 'ESC_LECTURA_VIDA')),
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  grado_sugerido TEXT,
  duracion_semanas SMALLINT NOT NULL DEFAULT 4,
  es_secuencial BOOLEAN NOT NULL DEFAULT true,
  icono TEXT DEFAULT 'Sparkles',
  color_hex TEXT DEFAULT '#10B981',
  orden_visual INTEGER NOT NULL DEFAULT 10,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.campamentos_rutas (
  id, escuela_id, materia_id, nombre, descripcion, grado_sugerido, duracion_semanas, es_secuencial, icono, color_hex, orden_visual
) VALUES
  ('camp-mat-aritmetica', 'ESC_MATEMATICAS', 'mat_aritmetica', 'Campamento de Aritmética desde Cero', 'Operaciones combinadas, fracciones, MCM/MCD, regla de tres, porcentajes y notación científica.', '1° a 3° Sec.', 4, true, 'Calculator', '#F59E0B', 10),
  ('camp-mat-algebra', 'ESC_MATEMATICAS', 'mat_algebra', 'Campamento de Álgebra y Factorización', 'Polinomios, productos notables, ecuaciones lineales, factorización, sistemas 2×2 y logaritmos.', '2° a 5° Sec.', 4, true, 'Variable', '#EA580C', 20),
  ('camp-mat-geometria', 'ESC_MATEMATICAS', 'mat_geometria', 'Campamento de Geometría Plana y Analítica', 'Ángulos, Pitágoras, semejanza, áreas, circunferencia, volúmenes y plano cartesiano.', '3° a 6° Sec.', 4, true, 'Shapes', '#D97706', 30),
  ('camp-mat-trigonometria', 'ESC_MATEMATICAS', 'mat_trigonometria', 'Campamento de Trigonometría', 'Grados/radianes, SOHCAHTOA, ángulos notables, identidades y Ley de Senos/Cosenos.', '4° a 6° Sec.', 4, true, 'Triangle', '#B45309', 40),
  ('camp-fis-magnitudes', 'ESC_FISICA', 'fis_magnitudes', '1. Fundamentos, Unidades y Vectores', 'Conversión SI, escalares vs. vectores 1D, resultante perpendicular (Pitágoras) y descomposición Fx/Fy.', '3° Sec.', 3, true, 'Compass', '#A78BFA', 5),
  ('camp-fis-cinematica', 'ESC_FISICA', 'fis_cinematica', '2. Cinemática: MRU, MRUV y Caída Libre', 'Distancia vs. desplazamiento, MRU (km/h ↔ m/s), MRUV acelerado, caída libre y tiro vertical.', '3° a 4° Sec.', 4, true, 'Gauge', '#8B5CF6', 10),
  ('camp-fis-dinamica', 'ESC_FISICA', 'fis_dinamica', '3. Estática, Dinámica y Energía', 'Peso/tensión, 2da Ley de Newton, rozamiento, trabajo/potencia, Ec/Ep y conservación de energía.', '4° a 5° Sec.', 4, true, 'Zap', '#7C3AED', 20),
  ('camp-fis-fluidos-termo', 'ESC_FISICA', 'fis_fluidos_termo', '4. Fluidos y Termodinámica', 'Densidad, presión en sólidos, hidrostática (P = ρgh), Pascal/Arquímedes, °C ↔ K y calor sensible.', '5° Sec.', 4, true, 'Flame', '#6D28D9', 25),
  ('camp-fis-fluidos-elec', 'ESC_FISICA', 'fis_electricidad_optica', '5. Electricidad, Circuitos y Óptica', 'Ley de Coulomb, Ley de Ohm (V = IR), circuitos serie/paralelo, potencia eléctrica y reflexión.', '5° a 6° Sec.', 4, true, 'Lightbulb', '#5B21B6', 30),
  ('camp-qui-atomo', 'ESC_QUIMICA', 'qui_atomo_enlaces', '1. Materia, Átomo, Tabla Periódica y Enlaces', 'Estados de la materia, mezclas, estructura atómica (Z y A), Tabla Periódica/octeto y enlaces iónico/covalente.', '3° Sec.', 3, true, 'Atom', '#F472B6', 5),
  ('camp-qui-inorganica', 'ESC_QUIMICA', 'qui_nomenclatura', '2. Nomenclatura Inorgánica y Reacciones', 'Estados de oxidación, óxidos/hidróxidos/ácidos/sales, tipos de reacciones y balanceo por tanteo.', '3° a 4° Sec.', 4, true, 'FlaskConical', '#EC4899', 10),
  ('camp-qui-estequiometria', 'ESC_QUIMICA', 'qui_estequiometria', '3. Estequiometría y Soluciones', 'Masa molar, conversión gramos ↔ moles, proporción mol–mol y concentración molar (M = n/V).', '4° a 5° Sec.', 4, true, 'Scale', '#DB2777', 20),
  ('camp-qui-gases-ph', 'ESC_QUIMICA', 'qui_gases_ph', '4. Gases Ideales, Equilibrio y pH', 'Leyes de Boyle y Charles, gases ideales (PV = nRT), escala pH/pOH y neutralización ácido–base.', '5° Sec.', 4, true, 'Wind', '#BE185D', 25),
  ('camp-qui-organica-fisico', 'ESC_QUIMICA', 'qui_organica', '5. Química Orgánica y Biomoléculas', 'Tetravalencia del carbono, prefijos IUPAC, alcanos/alquenos/alquinos, grupos funcionales y biomoléculas.', '5° a 6° Sec.', 4, true, 'Hexagon', '#9D174D', 30),
  ('camp-bio-ecologia', 'ESC_LECTURA_VIDA', 'bio_ecologia', '1. Ecología, Taxonomía y Evolución', 'Niveles de organización biológica, cadenas tróficas, los 5 reinos y Selección Natural (Darwin).', '1° a 3° Sec.', 3, true, 'Leaf', '#34D399', 5),
  ('camp-bio-escolar', 'ESC_LECTURA_VIDA', 'bio_celular', '2. Biología Celular y Bioenergética', 'Célula procariota vs. eucariota, organelos, fotosíntesis/ATP y división celular (mitosis y meiosis).', '2° a 4° Sec.', 4, true, 'Microscope', '#10B981', 10),
  ('camp-bio-genetica-anat', 'ESC_LECTURA_VIDA', 'bio_genetica', '3. Genética y Biología Molecular', 'ADN, genes y cromosomas (2n/n), transcripción a ARN, Cuadro de Punnett y herencia ABO/sexual.', '4° a 5° Sec.', 4, true, 'Dna', '#059669', 20),
  ('camp-bio-anatomia', 'ESC_LECTURA_VIDA', 'bio_anatomia', '4. Anatomía y Fisiología Humana', 'Osteología (huesos), sistemas circulatorio/respiratorio, digestivo/excretor (nefrona) y nervioso/endocrino.', '5° a 6° Sec.', 4, true, 'Activity', '#047857', 30)
ON CONFLICT (id) DO UPDATE SET
  escuela_id = EXCLUDED.escuela_id,
  materia_id = EXCLUDED.materia_id,
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion,
  grado_sugerido = EXCLUDED.grado_sugerido,
  duracion_semanas = EXCLUDED.duracion_semanas,
  es_secuencial = EXCLUDED.es_secuencial,
  orden_visual = EXCLUDED.orden_visual;

-- ============================================================================
-- 4. PROGRESO SECUENCIAL POR TEMA (CANDADO CURRICULAR DE CAMPAMENTOS)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.progreso_temas_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  tema_id TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'BLOQUEADO' CHECK (estado IN ('BLOQUEADO', 'DISPONIBLE', 'EN_PROGRESO', 'DOMINADO')),
  mejor_puntaje_pct NUMERIC(5,2) NOT NULL DEFAULT 0,
  desbloqueado_por_suficiencia BOOLEAN NOT NULL DEFAULT false,
  intentos INTEGER NOT NULL DEFAULT 0,
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_progreso_usuario_tema UNIQUE (usuario_id, tema_id)
);

-- Si ya existía con FK estricta a temas_materia, la liberamos para permitir temas y laboratorios de Campamentos
ALTER TABLE public.progreso_temas_usuario
  DROP CONSTRAINT IF EXISTS progreso_temas_usuario_tema_id_fkey;

-- ============================================================================
-- 5. ENTITLEMENTS POR MÓDULO (AISLAMIENTO POR COMPRA: CAMPAMENTOS vs INGRESO)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.usuario_modulos_acceso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  modulo_id TEXT NOT NULL CHECK (modulo_id IN ('INGRESO_UNIVERSITARIO', 'CAMPAMENTOS')),
  plan_code TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'ACTIVA' CHECK (estado IN ('ACTIVA', 'PENDIENTE_PAGO', 'VENCIDA')),
  fecha_inicio TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_expiracion TIMESTAMPTZ,
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_usuario_modulo UNIQUE (usuario_id, modulo_id)
);

-- RLS para las 3 tablas nuevas
ALTER TABLE public.campamentos_rutas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progreso_temas_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usuario_modulos_acceso ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Lectura publica campamentos" ON public.campamentos_rutas;
CREATE POLICY "Lectura publica campamentos"
  ON public.campamentos_rutas FOR SELECT USING (true);

DROP POLICY IF EXISTS "Acceso propio progreso_temas" ON public.progreso_temas_usuario;
CREATE POLICY "Acceso propio progreso_temas"
  ON public.progreso_temas_usuario FOR ALL
  USING (auth.uid() = usuario_id OR auth.uid() IS NULL)
  WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "Acceso propio usuario_modulos" ON public.usuario_modulos_acceso;
CREATE POLICY "Acceso propio usuario_modulos"
  ON public.usuario_modulos_acceso FOR ALL
  USING (auth.uid() = usuario_id OR auth.uid() IS NULL)
  WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);

COMMIT;
