-- ============================================================================
-- SELAH PASAU - 01. ESTRUCTURA Y DDL MAESTRO PARA SUPABASE (POSTGRESQL 15+)
-- Proyecto: selah
-- Arquitectura: Jerarquía Auto-referencial + Tipos Normalizados + IA Isa Blindada ($0 Tokens)
-- Idioma: 100% Español (SOLO ESTRUCTURA DDL - CERO SEMILLAS)
-- Versión: 7.0.0 (28 Tablas Maestras — Libros, Distractores, OMR, Fatiga, Revancha, Arena Competitiva, SOS e IA Isa)
-- Secuencia Oficial Limpia:
--   Paso 1 -> 01_ESTRUCTURA_SUPABASE_SELAH.sql
--   Paso 2 -> 02_SEMILLAS_CONFIGURACION_SELAH.sql
--   Paso 3 -> 03_BANCO_PREGUNTAS_OFICIALES_SELAH.sql
--   Paso 4 -> 04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql
-- ============================================================================

-- 0. GARANTIZAR EXISTENCIA DEL ESQUEMA PUBLIC Y PERMISOS DE SUPABASE
CREATE SCHEMA IF NOT EXISTS public;
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON SCHEMA public TO postgres;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO postgres, anon, authenticated, service_role;

-- Habilitar extensiones requeridas para UUIDs y Criptografía
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 0. LIMPIEZA TOTAL IDEMPOTENTE (ORDEN ESTRICTO DE DEPENDENCIAS)
-- ============================================================================
DROP VIEW IF EXISTS public.perfiles_postulante CASCADE;
DROP TABLE IF EXISTS public.perfiles_postulante CASCADE;

DROP TABLE IF EXISTS public.participaciones_simulacro_competitivo CASCADE;
DROP TABLE IF EXISTS public.eventos_simulacro_competitivo CASCADE;
DROP TABLE IF EXISTS public.sos_tareas_historial CASCADE;
DROP TABLE IF EXISTS public.sos_tareas_cache CASCADE;
DROP TABLE IF EXISTS public.buzon_dudas_pendientes_ia CASCADE;
DROP TABLE IF EXISTS public.consultas_frecuentes_tutor CASCADE;
DROP TABLE IF EXISTS public.cuaderno_trampas_detectadas CASCADE;
DROP TABLE IF EXISTS public.catalogo_retos_socraticos CASCADE;
DROP TABLE IF EXISTS public.banco_ejercicios_gemelos CASCADE;
DROP TABLE IF EXISTS public.actividades_diarias_progreso CASCADE;
DROP TABLE IF EXISTS public.retos_socraticos_progreso CASCADE;
DROP TABLE IF EXISTS public.planes_estudio_postulante CASCADE;
DROP TABLE IF EXISTS public.sesiones_simulacro CASCADE;
DROP TABLE IF EXISTS public.diagnosticos_brecha_agi CASCADE;
DROP TABLE IF EXISTS public.carreras_postuladas CASCADE;
DROP TABLE IF EXISTS public.opciones_pregunta CASCADE;
DROP TABLE IF EXISTS public.preguntas_banco_canonico CASCADE;
DROP TABLE IF EXISTS public.lecturas_base CASCADE;
DROP TABLE IF EXISTS public.libros_bibliografia_oficial CASCADE;
DROP TABLE IF EXISTS public.subtemas_materia CASCADE;
DROP TABLE IF EXISTS public.temas_materia CASCADE;
DROP TABLE IF EXISTS public.examen_materias CASCADE;
DROP TABLE IF EXISTS public.carreras_materias CASCADE;
DROP TABLE IF EXISTS public.materias CASCADE;
DROP TABLE IF EXISTS public.carreras_programas CASCADE;
DROP TABLE IF EXISTS public.examenes_admision CASCADE;
DROP TABLE IF EXISTS public.instituciones CASCADE;
DROP TABLE IF EXISTS public.tipos_institucion CASCADE;
DROP TABLE IF EXISTS public.perfiles_usuario CASCADE;
DROP TABLE IF EXISTS public.roles CASCADE;

-- Tablas heredadas obsoletas de versiones previas
DROP TABLE IF EXISTS public.parent_subscriptions CASCADE;
DROP TABLE IF EXISTS public.simulation_answers CASCADE;
DROP TABLE IF EXISTS public.simulation_sessions CASCADE;
DROP TABLE IF EXISTS public.question_options CASCADE;
DROP TABLE IF EXISTS public.questions CASCADE;
DROP TABLE IF EXISTS public.career_subject_weights CASCADE;
DROP TABLE IF EXISTS public.careers CASCADE;
DROP TABLE IF EXISTS public.institutions CASCADE;

-- ============================================================================
-- 1. TABLA: roles (Catálogo Normalizado de Roles del Sistema)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.roles (
  id TEXT PRIMARY KEY, -- 'estudiante', 'administrador', 'tutor'
  nombre TEXT NOT NULL,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.roles IS 'Catálogo normalizado de roles y permisos de acceso al sistema';

-- ============================================================================
-- 2. TABLA: perfiles_usuario (Identidad Pura Sincronizada con Supabase Auth)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.perfiles_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  correo_electronico TEXT UNIQUE NOT NULL,
  nombre_completo TEXT NOT NULL DEFAULT 'Nuevo Postulante',
  nickname TEXT, -- Pseudónimo competitivo público
  avatar_emoji TEXT NOT NULL DEFAULT '🦅', -- Emoji avatar para la Arena
  ciudad TEXT NOT NULL DEFAULT 'La Paz',
  celular TEXT,
  departamento TEXT NOT NULL DEFAULT 'LA_PAZ',
  colegio_origen TEXT,
  mostrar_colegio_ranking BOOLEAN NOT NULL DEFAULT true,
  anio_graduacion INTEGER,
  rol_id TEXT NOT NULL REFERENCES public.roles(id) DEFAULT 'estudiante',
  carrera_activa_id TEXT, -- Puntero a la carrera activa actual
  codigo_matricula_postulante TEXT,
  iniciales_avatar TEXT NOT NULL DEFAULT 'ST',
  dias_racha_estudio INTEGER NOT NULL DEFAULT 1,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.perfiles_usuario IS 'Perfil de identidad del usuario vinculado a Supabase Auth y normalizado con roles';

-- ============================================================================
-- 3. TABLA: tipos_institucion (Catálogo Normalizado de Tipos de Institución)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.tipos_institucion (
  id TEXT PRIMARY KEY, -- 'UNIVERSIDAD', 'FACULTAD', 'ESCUELA_NORMAL', 'ACADEMIA_POLICIAL', 'COLEGIO_MILITAR', 'SEDE_REGIONAL', 'INSTITUTO_TECNICO'
  nombre TEXT NOT NULL,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.tipos_institucion IS 'Catálogo normalizado de tipos de institución';

-- ============================================================================
-- 4. TABLA: instituciones (Jerarquía Recursiva Auto-referencial)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.instituciones (
  id TEXT PRIMARY KEY,
  institucion_padre_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  tipo_institucion TEXT NOT NULL REFERENCES public.tipos_institucion(id) ON UPDATE CASCADE,
  nombre TEXT NOT NULL,
  sigla TEXT,
  departamento TEXT NOT NULL DEFAULT 'LA_PAZ',
  ciudad_o_municipio TEXT,
  logo_url TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.instituciones IS 'Catálogo jerárquico de universidades, normales, academias, facultades y subsedes de Bolivia';

-- ============================================================================
-- 5. TABLA: examenes_admision (Exámenes Reales Facultativos o Nacionales)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.examenes_admision (
  id TEXT PRIMARY KEY,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  nombre_examen TEXT NOT NULL,
  modalidad TEXT NOT NULL DEFAULT 'EXAMEN_UNICO_FACULTAD' CHECK (modalidad IN (
    'EXAMEN_UNICO_NACIONAL', 'EXAMEN_UNICO_FACULTAD', 'EXAMEN_POR_CARRERA', 'PREFACULTATIVO', 'PSA_DIRECTO', 'ADMISION_ESPECIAL'
  )),
  duracion_minutos INTEGER NOT NULL DEFAULT 120,
  cantidad_preguntas_total INTEGER NOT NULL DEFAULT 100,
  costo_derecho_bs NUMERIC(8,2),
  entidad_financiera_pago TEXT,
  requisitos_resumen TEXT,
  url_convocatoria_oficial TEXT,
  pdf_texto_guia_url TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.examenes_admision IS 'Exámenes reales de admisión compartidos por facultades o a nivel nacional';

-- ============================================================================
-- 6. TABLA: carreras_programas (Carreras Académicas y Especialidades)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.carreras_programas (
  id TEXT PRIMARY KEY,
  institucion_id TEXT NOT NULL REFERENCES public.instituciones(id) ON DELETE CASCADE,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  nombre_carrera TEXT NOT NULL,
  codigo TEXT,
  grado_academico TEXT NOT NULL DEFAULT 'LICENCIATURA' CHECK (grado_academico IN ('LICENCIATURA', 'TECNICO_SUPERIOR')),
  puntaje_corte NUMERIC(5,2) NOT NULL DEFAULT 51.00,
  duracion_examen_minutos INTEGER NOT NULL DEFAULT 120,
  duracion_anios INTEGER DEFAULT 5,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.carreras_programas IS 'Carreras ofertadas vinculadas a su facultad/subsede y examen real de admisión';

-- Vinculación diferida de carrera activa para el perfil del usuario
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_perfiles_carrera_activa'
  ) THEN
    ALTER TABLE public.perfiles_usuario
      ADD CONSTRAINT fk_perfiles_carrera_activa
      FOREIGN KEY (carrera_activa_id)
      REFERENCES public.carreras_programas(id)
      ON DELETE SET NULL;
  END IF;
END $$;

-- ============================================================================
-- 7. TABLA: materias (Catálogo Canónico de Asignaturas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.materias (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  codigo TEXT,
  area_conocimiento TEXT NOT NULL,
  descripcion TEXT,
  color_hex TEXT DEFAULT '#3B82F6',
  icono TEXT DEFAULT 'BookOpen',
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.materias IS 'Catálogo canónico de asignaturas evaluadas en los exámenes de admisión';

-- ============================================================================
-- 8. TABLA: examen_materias (Ponderaciones Oficiales de Materia por Examen)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.examen_materias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  examen_id TEXT NOT NULL REFERENCES public.examenes_admision(id) ON DELETE CASCADE,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  ponderacion_porcentaje NUMERIC(5,2) NOT NULL DEFAULT 25.00,
  cantidad_preguntas_examen INTEGER NOT NULL DEFAULT 25,
  orden_en_examen INTEGER DEFAULT 1,
  es_materia_filtro BOOLEAN NOT NULL DEFAULT false,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_examen_materia UNIQUE (examen_id, materia_id)
);

COMMENT ON TABLE public.examen_materias IS 'Estructura y ponderación porcentual de materias por examen de admisión';

-- ============================================================================
-- 9. TABLA: temas_materia (Capítulos / Unidades Temáticas Oficiales)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.temas_materia (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  codigo_tema TEXT,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.temas_materia IS 'Temario oficial desagregado por unidades o capítulos de admisión';

-- ============================================================================
-- 10. TABLA: subtemas_materia (Microconceptos, Fórmulas Clave y Flashcards)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.subtemas_materia (
  id TEXT PRIMARY KEY,
  tema_id TEXT NOT NULL REFERENCES public.temas_materia(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  codigo_subtema TEXT,
  formula_o_resumen_latex TEXT,
  dato_flashcard_frente TEXT,
  dato_flashcard_reverso TEXT,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.subtemas_materia IS 'Microconceptos atómicos, fórmulas de bolsillo y tarjetas de repaso relámpago por tema';

-- ============================================================================
-- 11. TABLA: libros_bibliografia_oficial (Textos Guía, Libros Base y Leyes)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.libros_bibliografia_oficial (
  id TEXT PRIMARY KEY,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  titulo_libro TEXT NOT NULL,
  autor_o_editorial TEXT,
  edicion_anio TEXT,
  tipo_documento TEXT NOT NULL DEFAULT 'TEXTO_GUIA_OFICIAL' CHECK (tipo_documento IN (
    'TEXTO_GUIA_OFICIAL',
    'LIBRO_BASE',
    'NORMA_LEGAL',
    'COMPENDIO_EXAMENES'
  )),
  pdf_url TEXT,
  es_oficial BOOLEAN NOT NULL DEFAULT true,
  mostrar_como_material_oficial BOOLEAN NOT NULL DEFAULT false,
  carpeta_respaldo TEXT,
  archivo_hash TEXT,
  nombre_archivo_original TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.libros_bibliografia_oficial IS 'Catálogo oficial de libros base, textos prefacultativos, compendios ministeriales y leyes con enlace PDF';

-- ============================================================================
-- 12. TABLA: lecturas_base (Textos y Artículos Compartidos para Comprensión Lectora)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.lecturas_base (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  libro_id TEXT REFERENCES public.libros_bibliografia_oficial(id) ON DELETE SET NULL,
  titulo TEXT NOT NULL,
  contenido_markdown TEXT NOT NULL,
  autor_o_fuente TEXT,
  pagina_referencia TEXT,
  audio_url TEXT,
  tiempo_lectura_segundos INTEGER NOT NULL DEFAULT 180,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.lecturas_base IS 'Artículos científicos, textos literarios o casos extensos compartidos por múltiples preguntas sin duplicar texto';

-- ============================================================================
-- 13. TABLA: preguntas_banco_canonico (Banco Oficial Unificado + Cita de Libro + Estadísticas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.preguntas_banco_canonico (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  lectura_id TEXT REFERENCES public.lecturas_base(id) ON DELETE SET NULL,
  libro_id TEXT REFERENCES public.libros_bibliografia_oficial(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  es_pregunta_principal BOOLEAN NOT NULL DEFAULT true,
  variante_num INTEGER NOT NULL DEFAULT 1 CHECK (variante_num BETWEEN 1 AND 10),
  institucion_origen_id TEXT,
  gestion_examen_origen TEXT,
  fuente_bibliografica TEXT,
  pagina_referencia TEXT,
  cita_norma_legal TEXT,
  dificultad INTEGER NOT NULL DEFAULT 3 CHECK (dificultad BETWEEN 1 AND 5),
  tiempo_estimado_segundos INTEGER NOT NULL DEFAULT 90,
  pregunta_latex TEXT NOT NULL,
  imagen_url TEXT,
  audio_url TEXT,
  analisis_trampa TEXT,
  solucion_paso_a_paso TEXT,
  tip_examen TEXT,
  analogia_mashal TEXT,
  regla_de_oro TEXT,
  pista_salvavidas TEXT,
  veces_respondida INTEGER NOT NULL DEFAULT 0,
  veces_acertada INTEGER NOT NULL DEFAULT 0,
  estado TEXT NOT NULL DEFAULT 'BORRADOR' CHECK (estado IN ('BORRADOR', 'REVISION', 'APROBADA', 'OBSOLETA')),
  revisado_por UUID REFERENCES public.perfiles_usuario(id) ON DELETE SET NULL,
  nombre_revisor TEXT DEFAULT 'Comité Curricular Selah',
  fecha_revision TIMESTAMPTZ DEFAULT now(),
  notas_auditoria TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.preguntas_banco_canonico IS 'Banco canónico unificado con trazabilidad a página de libro/artículo legal, examen real de origen, método Mashal y calibración estadística';

-- ============================================================================
-- 14. TABLA: opciones_pregunta (Incisos y Bolsa Dinámica de Distractores con Nombre)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.opciones_pregunta (
  id TEXT PRIMARY KEY,
  pregunta_id TEXT NOT NULL REFERENCES public.preguntas_banco_canonico(id) ON DELETE CASCADE,
  letra VARCHAR(4) NOT NULL, -- 'A'..'E' estándar, o 'D1'..'D20' para bolsa ampliada de distractores
  texto_latex TEXT NOT NULL,
  imagen_url TEXT,
  es_correcta BOOLEAN NOT NULL DEFAULT false,
  tipo_trampa_cognitiva TEXT, -- ej: 'ERROR_SIGNO', 'CONVERSION_UNIDADES', 'LECTURA_APRESURADA', 'EXTRAPOLACION'
  explicacion_latex TEXT,
  veces_elegida INTEGER NOT NULL DEFAULT 0,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_pregunta_letra UNIQUE (pregunta_id, letra)
);

COMMENT ON TABLE public.opciones_pregunta IS 'Opciones de respuesta y bolsa de distractores etiquetados por tipo de error cognitivo y frecuencia de caída';

-- ============================================================================
-- 15. TABLA: carreras_postuladas (Historial y Seguimiento Multi-Institución)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.carreras_postuladas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  categoria_postulacion TEXT NOT NULL DEFAULT 'UNIVERSIDAD_PUBLICA' CHECK (categoria_postulacion IN (
    'UNIVERSIDAD_PUBLICA', 'NORMAL_DOCENTE', 'SISTEMA_POLICIAL', 'INSTITUTO_MILITAR', 'INSTITUTO_TECNICO'
  )),
  es_activa BOOLEAN NOT NULL DEFAULT false,
  total_simulacros_completados INTEGER NOT NULL DEFAULT 0,
  total_retos_completados INTEGER NOT NULL DEFAULT 0,
  minutos_estudio_acumulados INTEGER NOT NULL DEFAULT 0,
  puntaje_objetivo NUMERIC(5,2),
  fecha_inicio_postulacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_ultimo_estudio TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_carrera_por_usuario UNIQUE (usuario_id, carrera_id)
);

COMMENT ON TABLE public.carreras_postuladas IS 'Historial y métricas de estudio del postulante por cada carrera e institución objetivo';

-- ============================================================================
-- 16. TABLA: diagnosticos_brecha_agi (Motor Algorítmico de Brecha de Ingreso)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.diagnosticos_brecha_agi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  puntaje_corte NUMERIC(5,2) NOT NULL,
  diagnostico_realizado BOOLEAN NOT NULL DEFAULT false,
  puntaje_diagnostico NUMERIC(5,2) NOT NULL DEFAULT 0,
  puntaje_actual NUMERIC(5,2) NOT NULL DEFAULT 0,
  brecha_neta NUMERIC(5,2) NOT NULL DEFAULT 0,
  probabilidad_ingreso NUMERIC(5,2) NOT NULL DEFAULT 0,
  total_refuerzos_completados INTEGER NOT NULL DEFAULT 0,
  desglose_materias JSONB NOT NULL DEFAULT '[]'::jsonb,
  ultima_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_diagnostico_por_usuario_carrera UNIQUE (usuario_id, carrera_id)
);

COMMENT ON TABLE public.diagnosticos_brecha_agi IS 'Cálculo algorítmico de brecha y probabilidad de ingreso por estudiante';

-- ============================================================================
-- 17. TABLA: sesiones_simulacro (Historial Inmutable, Fatiga y Hoja OMR)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sesiones_simulacro (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  modalidad_examen TEXT NOT NULL,
  origen_simulacro TEXT NOT NULL DEFAULT 'DIGITAL' CHECK (origen_simulacro IN (
    'DIGITAL',
    'HOJA_OMR_IMPRESA',
    'REVANCHA_TRAMPAS'
  )),
  codigo_hoja_omr TEXT,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  nivel_dificultad TEXT,
  total_preguntas INTEGER NOT NULL,
  aciertos INTEGER NOT NULL,
  desaciertos INTEGER NOT NULL,
  no_respondidas INTEGER NOT NULL DEFAULT 0,
  porcentaje_obtenido NUMERIC(5,2) NOT NULL,
  puntos_ganados_brecha NUMERIC(5,2) NOT NULL DEFAULT 0,
  tiempo_empleado_segundos INTEGER NOT NULL,
  preguntas_impulsivas_menos_10s INTEGER NOT NULL DEFAULT 0,
  alertas_bloqueo_mas_90s INTEGER NOT NULL DEFAULT 0,
  metricas_fatiga_tramos JSONB NOT NULL DEFAULT '[]'::jsonb,
  resultados_preguntas JSONB NOT NULL DEFAULT '[]'::jsonb,
  fecha_sesion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.sesiones_simulacro IS 'Historial cronológico de evaluaciones digitales, impresas OMR y de revancha con análisis de fatiga por tramos';

-- ============================================================================
-- 18. TABLA: retos_socraticos_progreso (Arquitectura de 5 Fases y Ciclos)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.retos_socraticos_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  reto_id TEXT NOT NULL,
  ciclo_entrenamiento INTEGER NOT NULL DEFAULT 1,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE SET NULL,
  fase_1_problema_respondido BOOLEAN NOT NULL DEFAULT false,
  opcion_elegida_inicial TEXT,
  trampa_detectada BOOLEAN NOT NULL DEFAULT false,
  fase_2_solucion_revisada BOOLEAN NOT NULL DEFAULT false,
  fase_3_tip_examen_leido BOOLEAN NOT NULL DEFAULT false,
  fase_4_ejercicios_gemelos_resueltos INTEGER NOT NULL DEFAULT 0 CHECK (fase_4_ejercicios_gemelos_resueltos BETWEEN 0 AND 5),
  fase_5_dominio_comprobado BOOLEAN NOT NULL DEFAULT false,
  maestria_imparable_5_de_5 BOOLEAN NOT NULL DEFAULT false,
  ejercicios_gemelos_detalle JSONB NOT NULL DEFAULT '[]'::jsonb,
  calificacion NUMERIC(5,2) DEFAULT 0,
  tiempo_total_segundos INTEGER NOT NULL DEFAULT 0,
  completado BOOLEAN NOT NULL DEFAULT false,
  fecha_completado TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_reto_por_usuario UNIQUE (usuario_id, reto_id, ciclo_entrenamiento)
);

COMMENT ON TABLE public.retos_socraticos_progreso IS 'Retos pedagógicos socráticos con seguimiento de 5 fases, dominio 5/5 y soporte multi-ciclo de refuerzo';

-- ============================================================================
-- 19. TABLA: actividades_diarias_progreso (Agenda Secuencial de Estudio)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.actividades_diarias_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  ciclo_entrenamiento INTEGER NOT NULL DEFAULT 1,
  fecha_iso DATE NOT NULL,
  dia_indice INTEGER NOT NULL CHECK (dia_indice BETWEEN 1 AND 365),
  materia_foco_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  materia_foco_nombre TEXT NOT NULL,
  retos_objetivo INTEGER NOT NULL DEFAULT 8,
  retos_completados INTEGER NOT NULL DEFAULT 0,
  flashcards_objetivo INTEGER NOT NULL DEFAULT 10,
  flashcards_completadas BOOLEAN NOT NULL DEFAULT false,
  flashcards_repasadas INTEGER NOT NULL DEFAULT 0,
  micro_simulacro_completado BOOLEAN NOT NULL DEFAULT false,
  micro_simulacro_aciertos INTEGER DEFAULT 0,
  micro_simulacro_total INTEGER DEFAULT 10,
  micro_simulacro_duracion_segundos INTEGER DEFAULT 0,
  revancha_completada BOOLEAN NOT NULL DEFAULT false,
  revancha_trampas_resueltas INTEGER NOT NULL DEFAULT 0,
  simulacro_oficial_completado BOOLEAN NOT NULL DEFAULT false,
  minutos_estudiados INTEGER NOT NULL DEFAULT 0,
  desbloqueado BOOLEAN NOT NULL DEFAULT false,
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('BLOQUEADO', 'PENDIENTE', 'EN_PROGRESO', 'COMPLETADO')),
  fecha_completado TIMESTAMPTZ,
  ultima_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_actividad_diaria_usuario_fecha UNIQUE (usuario_id, carrera_id, fecha_iso)
);

COMMENT ON TABLE public.actividades_diarias_progreso IS 'Progreso diario y secuencial del estudiante (retos + micro-simulacro por materia)';

-- ============================================================================
-- 20. TABLA: catalogo_retos_socraticos (Familias Conceptuales y Gemelos)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.catalogo_retos_socraticos (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  familia_concepto_id TEXT NOT NULL,
  reto_padre_id TEXT REFERENCES public.catalogo_retos_socraticos(id) ON DELETE CASCADE,
  es_reto_principal BOOLEAN NOT NULL DEFAULT true,
  orden_en_familia INTEGER NOT NULL DEFAULT 1 CHECK (orden_en_familia BETWEEN 1 AND 5),
  titulo TEXT NOT NULL,
  enunciado_problema TEXT NOT NULL,
  opciones JSONB NOT NULL DEFAULT '[]'::jsonb,
  opcion_correcta TEXT NOT NULL CHECK (opcion_correcta IN ('A', 'B', 'C', 'D')),
  trampa_tipica TEXT,
  solucion_paso_a_paso TEXT,
  tip_examen TEXT,
  regla_de_oro TEXT,
  analogia_mashal TEXT,
  dificultad TEXT NOT NULL DEFAULT 'INTERMEDIO' CHECK (dificultad IN ('BASICO', 'INTERMEDIO', 'AVANZADO')),
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_reto_en_familia UNIQUE (familia_concepto_id, orden_en_familia)
);

COMMENT ON TABLE public.catalogo_retos_socraticos IS 'Catálogo maestro de Retos Socráticos agrupados por familia conceptual';

-- ============================================================================
-- 21. TABLA: planes_estudio_postulante (Planificación y Dedicación Diaria)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.planes_estudio_postulante (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  carrera_nombre TEXT NOT NULL,
  puntaje_meta NUMERIC(5,2) NOT NULL,
  fecha_examen_meta DATE NOT NULL,
  dias_restantes INTEGER NOT NULL,
  semanas_restantes NUMERIC(5,1) NOT NULL,
  dedicacion_minutos_dia INTEGER NOT NULL DEFAULT 90,
  dias_activos JSONB NOT NULL DEFAULT '["Lun","Mar","Mie","Jue","Vie","Dom"]'::jsonb,
  estrategia_estudio TEXT NOT NULL DEFAULT 'ALTO_ROI_PONDERADO',
  meta_preguntas_dia INTEGER NOT NULL DEFAULT 15,
  meta_mashal_dia INTEGER NOT NULL DEFAULT 5,
  meta_flashcards_dia INTEGER NOT NULL DEFAULT 10,
  incluir_revancha_previa BOOLEAN NOT NULL DEFAULT true,
  frecuencia_simulador_dias INTEGER NOT NULL DEFAULT 7,
  horario_preferido TEXT NOT NULL DEFAULT 'NOCHE',
  compromiso_personal TEXT,
  ultima_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_plan_estudio_usuario_carrera UNIQUE (usuario_id, carrera_id)
);

COMMENT ON TABLE public.planes_estudio_postulante IS 'Planes de estudio personalizados del postulante con cálculo dinámico de fecha de examen';

-- ============================================================================
-- 22. TABLA: cuaderno_trampas_detectadas (Bitácora Inteligente Pre-Examen)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.cuaderno_trampas_detectadas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  reto_id TEXT NOT NULL,
  titulo_reto TEXT NOT NULL,
  familia_concepto_id TEXT,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  materia_nombre TEXT NOT NULL,
  pregunta_latex TEXT NOT NULL,
  opcion_elegida_id TEXT NOT NULL,
  opcion_elegida_texto TEXT NOT NULL,
  opcion_correcta_id TEXT NOT NULL,
  opcion_correcta_texto TEXT NOT NULL,
  explicacion_trampa TEXT NOT NULL,
  regla_de_oro TEXT,
  veces_repasada INTEGER NOT NULL DEFAULT 0,
  fecha_deteccion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_trampa_usuario_reto_opcion UNIQUE (usuario_id, reto_id, opcion_elegida_id)
);

COMMENT ON TABLE public.cuaderno_trampas_detectadas IS 'Registro de distractores trampa en los que cae el estudiante para su repaso pre-examen';

-- ============================================================================
-- 23. TABLA: consultas_frecuentes_tutor (Base Semántica de Isa IA a $0 Tokens)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.consultas_frecuentes_tutor (
  id TEXT PRIMARY KEY,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE CASCADE,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  pregunta_id TEXT REFERENCES public.preguntas_banco_canonico(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  opcion_trampa_letra CHAR(1) CHECK (opcion_trampa_letra IN ('A', 'B', 'C', 'D', 'E')),
  pregunta_frecuente TEXT NOT NULL,
  palabras_clave TEXT[] DEFAULT '{}',
  pista_socratica_sin_spoiler TEXT,
  pasos_guia_socratica JSONB NOT NULL DEFAULT '[]'::jsonb,
  respuesta_isa_markdown TEXT NOT NULL,
  analogia_didactica TEXT,
  tip_oro_examen TEXT,
  categoria TEXT NOT NULL DEFAULT 'ACADEMICA' CHECK (categoria IN (
    'ACADEMICA',
    'TRAMPA_DISTRACTOR',
    'ESTRATEGIA_TIEMPO',
    'CONVOCATORIA_ADMISION',
    'BLOQUEO_SOCIOEMOCIONAL',
    'METODO_ESTUDIO'
  )),
  veces_consultada INTEGER NOT NULL DEFAULT 0,
  votos_util INTEGER NOT NULL DEFAULT 0,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.consultas_frecuentes_tutor IS 'Banco de consultas y respuestas socráticas pre-calculadas de Isa (con pista sin spoiler, pasos socráticos y herencia por familia conceptual)';

-- ============================================================================
-- 24. TABLA: buzon_dudas_pendientes_ia (Aprendizaje Continuo de Preguntas Nuevas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.buzon_dudas_pendientes_ia (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES public.perfiles_usuario(id) ON DELETE SET NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE SET NULL,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  pregunta_id TEXT REFERENCES public.preguntas_banco_canonico(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  texto_consulta_estudiante TEXT NOT NULL,
  contexto_pantalla TEXT,
  frecuencia_reportada INTEGER NOT NULL DEFAULT 1,
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE', 'CURADA_PUBLICADA', 'DESCARTADA')),
  faq_creada_id TEXT REFERENCES public.consultas_frecuentes_tutor(id) ON DELETE SET NULL,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  ultima_aparicion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.buzon_dudas_pendientes_ia IS 'Registra las dudas libres de los estudiantes que Isa aún no tiene pre-calculadas para curaduría administrativa';

-- ============================================================================
-- 25. TABLA: sos_tareas_cache (Escudo de Caché por Hash para SOS Tareas a $0 Repetición)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sos_tareas_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hash_enunciado TEXT UNIQUE NOT NULL,
  modalidad_sos TEXT NOT NULL DEFAULT 'STEM' CHECK (modalidad_sos IN ('STEM', 'REDACCION', 'COMPUTACION')),
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  enunciado_limpio TEXT NOT NULL,
  solucion_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  veces_consultada INTEGER NOT NULL DEFAULT 1,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.sos_tareas_cache IS 'Caché global por hash determinista para reutilizar soluciones de tareas sin volver a gastar tokens';

-- ============================================================================
-- 26. TABLA: sos_tareas_historial (Cuaderno Personal de Prácticas Resueltas)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.sos_tareas_historial (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  modalidad_sos TEXT NOT NULL DEFAULT 'STEM' CHECK (modalidad_sos IN ('STEM', 'REDACCION', 'COMPUTACION')),
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  curso_o_semestre TEXT,
  enunciado_pregunta TEXT NOT NULL,
  imagen_url TEXT,
  solucion_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  guardado_favorito BOOLEAN NOT NULL DEFAULT false,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.sos_tareas_historial IS 'Historial personal de ejercicios y tareas consultadas por el estudiante';

-- ============================================================================
-- 27. TABLA: eventos_simulacro_competitivo (Arena Nacional y Salas con Código — Fuera del Plan)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.eventos_simulacro_competitivo (
  id TEXT PRIMARY KEY,
  codigo_sala TEXT UNIQUE,
  tipo_evento TEXT NOT NULL DEFAULT 'ARENA_NACIONAL' CHECK (tipo_evento IN (
    'ARENA_NACIONAL',
    'SALA_CODIGO_AMIGOS'
  )),
  titulo TEXT NOT NULL,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE SET NULL,
  cupos_habilitados INTEGER NOT NULL DEFAULT 50,
  cantidad_preguntas INTEGER NOT NULL DEFAULT 25,
  duracion_minutos INTEGER NOT NULL DEFAULT 45,
  preguntas_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  fecha_inicio TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_cierre TIMESTAMPTZ,
  creado_por UUID REFERENCES public.perfiles_usuario(id) ON DELETE SET NULL,
  estado TEXT NOT NULL DEFAULT 'ABIERTO' CHECK (estado IN ('PROGRAMADO', 'ABIERTO', 'FINALIZADO')),
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.eventos_simulacro_competitivo IS 'Torneos nacionales sincronizados por carrera/cupo y salas privadas por código entre compañeros (fuera del plan personal)';

-- ============================================================================
-- 28. TABLA: participaciones_simulacro_competitivo (Escalafón por Puntaje y Tiempo)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.participaciones_simulacro_competitivo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id TEXT NOT NULL REFERENCES public.eventos_simulacro_competitivo(id) ON DELETE CASCADE,
  usuario_id UUID REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  alias_publico TEXT NOT NULL,
  iniciales_avatar TEXT NOT NULL DEFAULT 'ST',
  avatar_emoji TEXT NOT NULL DEFAULT '🦅',
  ciudad TEXT NOT NULL DEFAULT 'La Paz',
  colegio TEXT,
  departamento TEXT NOT NULL DEFAULT 'LA_PAZ',
  aciertos INTEGER NOT NULL DEFAULT 0,
  total_preguntas INTEGER NOT NULL DEFAULT 25,
  puntaje_sobre_100 NUMERIC(5,2) NOT NULL DEFAULT 0,
  tiempo_empleado_segundos INTEGER NOT NULL DEFAULT 0,
  dentro_de_cupo BOOLEAN NOT NULL DEFAULT false,
  fecha_entrega TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_participacion_evento_usuario UNIQUE (evento_id, usuario_id)
);

COMMENT ON TABLE public.participaciones_simulacro_competitivo IS 'Escalafón competitivo ordenado por mayor puntaje y menor tiempo de entrega con alias protegido';

-- ============================================================================
-- ÍNDICES DE RENDIMIENTO (Performance Tuning)
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_instituciones_padre ON public.instituciones(institucion_padre_id);
CREATE INDEX IF NOT EXISTS idx_instituciones_tipo ON public.instituciones(tipo_institucion);
CREATE INDEX IF NOT EXISTS idx_carreras_institucion ON public.carreras_programas(institucion_id);
CREATE INDEX IF NOT EXISTS idx_carreras_examen ON public.carreras_programas(examen_admision_id);
CREATE INDEX IF NOT EXISTS idx_examen_materias_examen ON public.examen_materias(examen_id);
CREATE INDEX IF NOT EXISTS idx_examen_materias_materia ON public.examen_materias(materia_id);
CREATE INDEX IF NOT EXISTS idx_libros_materia ON public.libros_bibliografia_oficial(materia_id);
CREATE INDEX IF NOT EXISTS idx_libros_institucion ON public.libros_bibliografia_oficial(institucion_id);
CREATE INDEX IF NOT EXISTS idx_lecturas_materia ON public.lecturas_base(materia_id);
CREATE INDEX IF NOT EXISTS idx_lecturas_tema ON public.lecturas_base(tema_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_materia ON public.preguntas_banco_canonico(materia_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_tema ON public.preguntas_banco_canonico(tema_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_subtema ON public.preguntas_banco_canonico(subtema_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_lectura ON public.preguntas_banco_canonico(lectura_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_libro ON public.preguntas_banco_canonico(libro_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_familia ON public.preguntas_banco_canonico(familia_concepto_id);
CREATE INDEX IF NOT EXISTS idx_preguntas_dificultad ON public.preguntas_banco_canonico(dificultad);
CREATE INDEX IF NOT EXISTS idx_opciones_pregunta ON public.opciones_pregunta(pregunta_id);
CREATE INDEX IF NOT EXISTS idx_carreras_postuladas_usuario ON public.carreras_postuladas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_diagnosticos_brecha_usuario ON public.diagnosticos_brecha_agi(usuario_id);
CREATE INDEX IF NOT EXISTS idx_sesiones_simulacro_usuario ON public.sesiones_simulacro(usuario_id);
CREATE INDEX IF NOT EXISTS idx_retos_usuario ON public.retos_socraticos_progreso(usuario_id);
CREATE INDEX IF NOT EXISTS idx_actividades_diarias_usuario ON public.actividades_diarias_progreso(usuario_id, carrera_id);
CREATE INDEX IF NOT EXISTS idx_actividades_diarias_fecha ON public.actividades_diarias_progreso(fecha_iso);
CREATE INDEX IF NOT EXISTS idx_retos_catalogo_familia ON public.catalogo_retos_socraticos(familia_concepto_id);
CREATE INDEX IF NOT EXISTS idx_retos_catalogo_subtema ON public.catalogo_retos_socraticos(subtema_id);
CREATE INDEX IF NOT EXISTS idx_retos_catalogo_padre ON public.catalogo_retos_socraticos(reto_padre_id);
CREATE INDEX IF NOT EXISTS idx_trampas_usuario ON public.cuaderno_trampas_detectadas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_trampas_materia ON public.cuaderno_trampas_detectadas(materia_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_institucion ON public.consultas_frecuentes_tutor(institucion_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_examen ON public.consultas_frecuentes_tutor(examen_admision_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_carrera ON public.consultas_frecuentes_tutor(carrera_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_materia ON public.consultas_frecuentes_tutor(materia_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_subtema ON public.consultas_frecuentes_tutor(subtema_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_pregunta ON public.consultas_frecuentes_tutor(pregunta_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_familia ON public.consultas_frecuentes_tutor(familia_concepto_id);
CREATE INDEX IF NOT EXISTS idx_consultas_tutor_palabras_gin ON public.consultas_frecuentes_tutor USING GIN (palabras_clave);
CREATE INDEX IF NOT EXISTS idx_buzon_dudas_estado ON public.buzon_dudas_pendientes_ia(estado, frecuencia_reportada DESC);
CREATE INDEX IF NOT EXISTS idx_sos_cache_hash ON public.sos_tareas_cache(hash_enunciado);
CREATE INDEX IF NOT EXISTS idx_sos_historial_usuario ON public.sos_tareas_historial(usuario_id);
CREATE INDEX IF NOT EXISTS idx_eventos_comp_carrera ON public.eventos_simulacro_competitivo(carrera_id, estado);
CREATE INDEX IF NOT EXISTS idx_eventos_comp_sala ON public.eventos_simulacro_competitivo(codigo_sala);
CREATE INDEX IF NOT EXISTS idx_ranking_competitivo_orden ON public.participaciones_simulacro_competitivo(evento_id, puntaje_sobre_100 DESC, tiempo_empleado_segundos ASC);
CREATE INDEX IF NOT EXISTS idx_perfiles_rol ON public.perfiles_usuario(rol_id);
CREATE INDEX IF NOT EXISTS idx_carreras_postuladas_institucion ON public.carreras_postuladas(institucion_id);
CREATE INDEX IF NOT EXISTS idx_carreras_postuladas_examen ON public.carreras_postuladas(examen_admision_id);

-- ============================================================================
-- TRIGGER AUTOMÁTICO PARA SUPABASE AUTH
-- ============================================================================
CREATE OR REPLACE FUNCTION public.gestionar_nuevo_usuario_auth()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.perfiles_usuario (
    id,
    correo_electronico,
    nombre_completo,
    rol_id,
    iniciales_avatar
  ) VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'Estudiante'),
    'estudiante',
    UPPER(SUBSTRING(COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email, 'ST') FROM 1 FOR 2))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_on_auth_user_created ON auth.users;
CREATE TRIGGER trigger_on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.gestionar_nuevo_usuario_auth();

-- ============================================================================
-- POLÍTICAS DE SEGURIDAD (Row Level Security - RLS)
-- ============================================================================
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.perfiles_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tipos_institucion ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instituciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examenes_admision ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carreras_programas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examen_materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.temas_materia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subtemas_materia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.libros_bibliografia_oficial ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lecturas_base ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.preguntas_banco_canonico ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opciones_pregunta ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carreras_postuladas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diagnosticos_brecha_agi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sesiones_simulacro ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.retos_socraticos_progreso ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.actividades_diarias_progreso ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.catalogo_retos_socraticos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.planes_estudio_postulante ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cuaderno_trampas_detectadas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultas_frecuentes_tutor ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buzon_dudas_pendientes_ia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sos_tareas_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sos_tareas_historial ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.eventos_simulacro_competitivo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participaciones_simulacro_competitivo ENABLE ROW LEVEL SECURITY;

-- 1. Catálogo Institucional y Banco Académico: Lectura Pública
CREATE POLICY "Lectura publica roles" ON public.roles FOR SELECT USING (true);
CREATE POLICY "Lectura publica tipos_institucion" ON public.tipos_institucion FOR SELECT USING (true);
CREATE POLICY "Lectura publica instituciones" ON public.instituciones FOR SELECT USING (true);
CREATE POLICY "Lectura publica examenes" ON public.examenes_admision FOR SELECT USING (true);
CREATE POLICY "Lectura publica carreras" ON public.carreras_programas FOR SELECT USING (true);
CREATE POLICY "Lectura publica materias" ON public.materias FOR SELECT USING (true);
CREATE POLICY "Lectura publica examen_materias" ON public.examen_materias FOR SELECT USING (true);
CREATE POLICY "Lectura publica temas_materia" ON public.temas_materia FOR SELECT USING (true);
CREATE POLICY "Lectura publica subtemas_materia" ON public.subtemas_materia FOR SELECT USING (true);
CREATE POLICY "Lectura publica libros_oficiales" ON public.libros_bibliografia_oficial FOR SELECT USING (true);
CREATE POLICY "Lectura publica lecturas_base" ON public.lecturas_base FOR SELECT USING (true);
CREATE POLICY "Lectura publica preguntas" ON public.preguntas_banco_canonico FOR SELECT USING (true);
CREATE POLICY "Lectura publica opciones" ON public.opciones_pregunta FOR SELECT USING (true);
CREATE POLICY "Lectura publica catalogo_retos" ON public.catalogo_retos_socraticos FOR SELECT USING (true);
CREATE POLICY "Lectura publica consultas_tutor" ON public.consultas_frecuentes_tutor FOR SELECT USING (true);
CREATE POLICY "Lectura publica sos_cache" ON public.sos_tareas_cache FOR SELECT USING (true);
CREATE POLICY "Lectura publica eventos_competitivos" ON public.eventos_simulacro_competitivo FOR SELECT USING (true);
CREATE POLICY "Lectura publica ranking_competitivo" ON public.participaciones_simulacro_competitivo FOR SELECT USING (true);

-- 2. Función auxiliar para verificar permiso de administración o curaduría (cuentas_usuario + perfiles_usuario + correo admin)
CREATE OR REPLACE FUNCTION public.es_administrador()
RETURNS BOOLEAN AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN true;
  END IF;
  IF lower(coalesce(auth.jwt() ->> 'email', '')) = 'amparo.lafuente.ayala@gmail.com' THEN
    RETURN true;
  END IF;
  RETURN EXISTS (
    SELECT 1 FROM public.cuentas_usuario
    WHERE id = auth.uid() AND rol IN ('ADMIN', 'REVISOR')
  ) OR EXISTS (
    SELECT 1 FROM public.perfiles_usuario
    WHERE id = auth.uid() AND rol_id IN ('administrador', 'ADMIN', 'REVISOR')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Gestión administrativa del catálogo académico
CREATE POLICY "Admin total roles" ON public.roles FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total tipos_institucion" ON public.tipos_institucion FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total instituciones" ON public.instituciones FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total examenes" ON public.examenes_admision FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total carreras" ON public.carreras_programas FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total materias" ON public.materias FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total examen_materias" ON public.examen_materias FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total temas" ON public.temas_materia FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total subtemas" ON public.subtemas_materia FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total libros" ON public.libros_bibliografia_oficial FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total lecturas" ON public.lecturas_base FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total preguntas" ON public.preguntas_banco_canonico FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total opciones" ON public.opciones_pregunta FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total catalogo_retos" ON public.catalogo_retos_socraticos FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total consultas_tutor" ON public.consultas_frecuentes_tutor FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total buzon_dudas" ON public.buzon_dudas_pendientes_ia FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Admin total sos_cache" ON public.sos_tareas_cache FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Acceso propio sos_historial" ON public.sos_tareas_historial FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);

-- 4. Estudiantes: Acceso a sus propios datos y envío de dudas nuevas a Isa
CREATE POLICY "Insertar dudas propias ia" ON public.buzon_dudas_pendientes_ia FOR INSERT WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Ver dudas propias ia" ON public.buzon_dudas_pendientes_ia FOR SELECT USING (auth.uid() = usuario_id OR auth.uid() IS NULL OR public.es_administrador());
CREATE POLICY "Acceso propio perfiles" ON public.perfiles_usuario FOR ALL USING (auth.uid() = id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio carreras_postuladas" ON public.carreras_postuladas FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio diagnosticos" ON public.diagnosticos_brecha_agi FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio sesiones" ON public.sesiones_simulacro FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio retos" ON public.retos_socraticos_progreso FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio actividades_diarias" ON public.actividades_diarias_progreso FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio planes_estudio" ON public.planes_estudio_postulante FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Acceso propio cuaderno_trampas" ON public.cuaderno_trampas_detectadas FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL);
CREATE POLICY "Crear salas competitivas" ON public.eventos_simulacro_competitivo FOR INSERT WITH CHECK (tipo_evento = 'SALA_CODIGO_AMIGOS' OR public.es_administrador());
CREATE POLICY "Admin total eventos_competitivos" ON public.eventos_simulacro_competitivo FOR ALL USING (public.es_administrador()) WITH CHECK (public.es_administrador());
CREATE POLICY "Registrar participacion competitiva" ON public.participaciones_simulacro_competitivo FOR ALL USING (auth.uid() = usuario_id OR auth.uid() IS NULL OR public.es_administrador()) WITH CHECK (auth.uid() = usuario_id OR auth.uid() IS NULL OR public.es_administrador());

-- 5. Garantizar permisos explícitos sobre todas las tablas, funciones y secuencias creadas
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO postgres, anon, authenticated, service_role;
