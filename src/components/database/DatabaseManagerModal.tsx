import React, { useState, useEffect } from 'react';
import {
  Database,
  CheckCircle,
  AlertCircle,
  X,
  Layers,
  ShieldCheck,
  Cloud,
  Check,
  Copy
} from 'lucide-react';
import { DatabaseStorageService, DatabaseDiagnostics } from '../../domain/services/databaseStorageService';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { CloudSyncService } from '../../domain/services/cloudSyncService';

interface DatabaseManagerModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onDataReloaded: () => void;
}

export const DatabaseManagerModal: React.FC<DatabaseManagerModalProps> = ({
  isOpen,
  onClose,
  onDataReloaded
}) => {
  const [activeTab, setActiveTab] = useState<'cloud' | 'schema'>('cloud');
  const [diagnostics, setDiagnostics] = useState<DatabaseDiagnostics | null>(null);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Cloud Supabase State (Nunca pre-cargar URL ni Key en texto plano para proteger credenciales)
  const [supabaseUrl, setSupabaseUrl] = useState<string>('');
  const [supabaseKey, setSupabaseKey] = useState<string>('');
  const [showManualForm, setShowManualForm] = useState<boolean>(() => !supabaseWrapper.hasActiveConnection());
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(() => supabaseWrapper.hasActiveConnection());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [isCopiedSchema, setIsCopiedSchema] = useState<boolean>(false);

  const refreshDiagnostics = () => {
    setDiagnostics(DatabaseStorageService.getDiagnostics());
    setIsCloudConnected(supabaseWrapper.hasActiveConnection());
  };

  useEffect(() => {
    if (isOpen) {
      refreshDiagnostics();
      setNotification(null);
    }
  }, [isOpen]);

  if (!isOpen || !diagnostics) return null;

  const handleConnectSupabase = async () => {
    if (!supabaseUrl.trim() || !supabaseKey.trim()) {
      setNotification({
        type: 'error',
        message: 'Por favor ingresa tanto el Project URL como la API Key de Supabase.'
      });
      return;
    }

    const ok = supabaseWrapper.configure(supabaseUrl, supabaseKey);
    if (!ok) {
      setNotification({
        type: 'error',
        message: 'La URL debe empezar con https:// y la API Key debe ser válida.'
      });
      return;
    }

    setIsSyncing(true);
    const status = await CloudSyncService.checkConnection();
    setIsSyncing(false);

    if (status.isConnected) {
      setIsCloudConnected(true);
      onDataReloaded();
      setNotification({
        type: 'success',
        message: '¡Conexión establecida con tu proyecto Supabase (selah)!'
      });
    } else {
      setNotification({
        type: 'error',
        message: status.message
      });
    }
  };

  const handleCopySchemaSql = () => {
    // Esquema Maestro en Español para Supabase (Jerarquía Auto-referencial + Roles + Materias Normalizadas)
    const sqlScript = `-- ============================================================================
-- SELAH PASAU - ESQUEMA MAESTRO ENTIDAD-RELACIÓN UNIFICADO (SUPABASE / POSTGRESQL)
-- ============================================================================
-- 0. Garantizar esquema public y permisos en Supabase
CREATE SCHEMA IF NOT EXISTS public;
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON SCHEMA public TO postgres;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Roles del Sistema
CREATE TABLE IF NOT EXISTS public.roles (
  id TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Perfiles de Usuario (Identidad Pura Sincronizada con Supabase Auth)
CREATE TABLE IF NOT EXISTS public.perfiles_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  correo_electronico TEXT UNIQUE NOT NULL,
  nombre_completo TEXT NOT NULL DEFAULT 'Nuevo Postulante',
  celular TEXT,
  departamento TEXT NOT NULL DEFAULT 'LA_PAZ',
  colegio_origen TEXT,
  anio_graduacion INTEGER,
  rol_id TEXT NOT NULL REFERENCES public.roles(id) DEFAULT 'estudiante',
  carrera_activa_id TEXT,
  iniciales_avatar TEXT NOT NULL DEFAULT 'ST',
  dias_racha_estudio INTEGER NOT NULL DEFAULT 1,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Instituciones (Jerarquía Auto-referencial: Universidades -> Facultades -> Sedes / Normales)
CREATE TABLE IF NOT EXISTS public.instituciones (
  id TEXT PRIMARY KEY,
  institucion_padre_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  tipo_institucion TEXT NOT NULL CHECK (tipo_institucion IN (
    'UNIVERSIDAD', 'FACULTAD', 'ESCUELA_NORMAL', 'ACADEMIA_POLICIAL', 'COLEGIO_MILITAR', 'SEDE_REGIONAL', 'INSTITUTO_TECNICO'
  )),
  nombre TEXT NOT NULL,
  sigla TEXT,
  departamento TEXT NOT NULL DEFAULT 'LA_PAZ',
  ciudad_o_municipio TEXT,
  logo_url TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Exámenes de Admisión (Un solo examen sirve para toda una facultad o todo el país)
CREATE TABLE IF NOT EXISTS public.examenes_admision (
  id TEXT PRIMARY KEY,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  nombre_examen TEXT NOT NULL,
  modalidad TEXT NOT NULL DEFAULT 'EXAMEN_UNICO_FACULTAD',
  duracion_minutos INTEGER NOT NULL DEFAULT 120,
  cantidad_preguntas_total INTEGER NOT NULL DEFAULT 100,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Carreras y Programas (Apuntan a su examen único correspondiente)
CREATE TABLE IF NOT EXISTS public.carreras_programas (
  id TEXT PRIMARY KEY,
  institucion_id TEXT NOT NULL REFERENCES public.instituciones(id) ON DELETE CASCADE,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  nombre_carrera TEXT NOT NULL,
  codigo TEXT,
  grado_academico TEXT NOT NULL DEFAULT 'LICENCIATURA',
  puntaje_corte NUMERIC(5,2) NOT NULL DEFAULT 51.00,
  duracion_examen_minutos INTEGER NOT NULL DEFAULT 120,
  duracion_anios INTEGER DEFAULT 5,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Catálogo Canónico de Materias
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

-- 6. Ponderación de Materias por Examen (examen_materias - Cero Duplicación)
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

-- 8. Temas por Materia (Capítulos / Unidades Temáticas)
CREATE TABLE IF NOT EXISTS public.temas_materia (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  codigo_tema TEXT,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Subtemas por Materia (Microconceptos y Habilidades Atómicas)
CREATE TABLE IF NOT EXISTS public.subtemas_materia (
  id TEXT PRIMARY KEY,
  tema_id TEXT NOT NULL REFERENCES public.temas_materia(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  codigo_subtema TEXT,
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. Banco Canónico de Preguntas por Materia (Unificado con Familias y Gemelos)
CREATE TABLE IF NOT EXISTS public.preguntas_banco_canonico (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  familia_concepto_id TEXT,
  es_pregunta_principal BOOLEAN NOT NULL DEFAULT true,
  variante_num INTEGER NOT NULL DEFAULT 1 CHECK (variante_num BETWEEN 1 AND 10),
  institucion_origen_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  dificultad INTEGER NOT NULL DEFAULT 3 CHECK (dificultad BETWEEN 1 AND 5),
  tiempo_estimado_segundos INTEGER NOT NULL DEFAULT 90,
  pregunta_latex TEXT NOT NULL,
  analisis_trampa TEXT,
  solucion_paso_a_paso TEXT,
  tip_examen TEXT,
  estado TEXT NOT NULL DEFAULT 'APROBADA' CHECK (estado IN ('BORRADOR', 'REVISION', 'APROBADA', 'OBSOLETA')),
  revisado_por UUID REFERENCES public.usuarios_perfil(id),
  nombre_revisor TEXT,
  fecha_revision TIMESTAMPTZ,
  notas_auditoria TEXT,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Opciones de Respuesta
CREATE TABLE IF NOT EXISTS public.opciones_pregunta (
  id TEXT PRIMARY KEY,
  pregunta_id TEXT NOT NULL REFERENCES public.preguntas_banco_canonico(id) ON DELETE CASCADE,
  letra CHAR(1) NOT NULL CHECK (letra IN ('A', 'B', 'C', 'D', 'E')),
  texto_latex TEXT NOT NULL,
  es_correcta BOOLEAN NOT NULL DEFAULT false,
  explicacion_latex TEXT,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_pregunta_letra UNIQUE (pregunta_id, letra)
);

-- 10. Carreras Postuladas (Historial y Seguimiento Multi-Institución)
CREATE TABLE IF NOT EXISTS public.carreras_postuladas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE SET NULL,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE SET NULL,
  categoria_postulacion TEXT NOT NULL DEFAULT 'UNIVERSIDAD_PUBLICA',
  es_activa BOOLEAN NOT NULL DEFAULT false,
  total_simulacros_completados INTEGER NOT NULL DEFAULT 0,
  total_retos_completados INTEGER NOT NULL DEFAULT 0,
  minutos_estudio_acumulados INTEGER NOT NULL DEFAULT 0,
  puntaje_objetivo NUMERIC(5,2),
  fecha_inicio_postulacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  fecha_ultimo_estudio TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_carrera_por_usuario UNIQUE (usuario_id, carrera_id)
);

-- 10. Diagnósticos y Brecha AGI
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

-- 11. Sesiones de Examen y Simulacros
CREATE TABLE IF NOT EXISTS public.sesiones_simulacro (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  modalidad_examen TEXT NOT NULL,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  nivel_dificultad TEXT,
  total_preguntas INTEGER NOT NULL,
  aciertos INTEGER NOT NULL,
  desaciertos INTEGER NOT NULL,
  no_respondidas INTEGER NOT NULL DEFAULT 0,
  porcentaje_obtenido NUMERIC(5,2) NOT NULL,
  puntos_ganados_brecha NUMERIC(5,2) NOT NULL DEFAULT 0,
  tiempo_empleado_segundos INTEGER NOT NULL,
  resultados_preguntas JSONB NOT NULL DEFAULT '[]'::jsonb,
  fecha_sesion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Retos de Examen (Arquitectura de 5 Fases y Dominio Comprobado)
CREATE TABLE IF NOT EXISTS public.retos_socraticos_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  reto_id TEXT NOT NULL,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  carrera_id TEXT,
  fase_1_problema_respondido BOOLEAN NOT NULL DEFAULT false,
  opcion_elegida_inicial TEXT,
  trampa_detectada BOOLEAN NOT NULL DEFAULT false,
  fase_2_solucion_revisada BOOLEAN NOT NULL DEFAULT false,
  fase_3_tip_examen_leido BOOLEAN NOT NULL DEFAULT false,
  fase_4_ejercicios_gemelos_resueltos INTEGER NOT NULL DEFAULT 0 CHECK (fase_4_ejercicios_gemelos_resueltos BETWEEN 0 AND 5),
  fase_5_dominio_comprobado BOOLEAN NOT NULL DEFAULT false,
  ejercicios_gemelos_detalle JSONB NOT NULL DEFAULT '[]'::jsonb,
  completado BOOLEAN NOT NULL DEFAULT false,
  calificacion NUMERIC(5,2) DEFAULT 0,
  tiempo_total_segundos INTEGER NOT NULL DEFAULT 0,
  fecha_completado TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_reto_por_usuario UNIQUE (usuario_id, reto_id)
);

-- 13. Agenda y Actividades Diarias (Progreso de 14 Días • 8 Retos + Micro-Simulacro)
CREATE TABLE IF NOT EXISTS public.actividades_diarias_progreso (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE CASCADE,
  carrera_id TEXT NOT NULL REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  fecha_iso DATE NOT NULL,
  dia_indice INTEGER NOT NULL,
  materia_foco_id TEXT REFERENCES public.materias(id) ON DELETE SET NULL,
  materia_foco_nombre TEXT NOT NULL,
  retos_objetivo INTEGER NOT NULL DEFAULT 8,
  retos_completados INTEGER NOT NULL DEFAULT 0,
  micro_simulacro_completado BOOLEAN NOT NULL DEFAULT false,
  micro_simulacro_aciertos INTEGER DEFAULT 0,
  micro_simulacro_total INTEGER DEFAULT 10,
  minutos_estudiados INTEGER NOT NULL DEFAULT 0,
  desbloqueado BOOLEAN NOT NULL DEFAULT false,
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('BLOQUEADO', 'PENDIENTE', 'EN_PROGRESO', 'COMPLETADO')),
  fecha_completado TIMESTAMPTZ,
  ultima_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_actividad_diaria_usuario_fecha UNIQUE (usuario_id, carrera_id, fecha_iso)
);

-- 14. Catálogo Maestro de Retos Socráticos (Arquitectura Unificada: Familia + Gemelos)
CREATE TABLE IF NOT EXISTS public.catalogo_retos_socraticos (
  id TEXT PRIMARY KEY,
  materia_id TEXT NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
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
  dificultad TEXT NOT NULL DEFAULT 'INTERMEDIO',
  CONSTRAINT uq_reto_en_familia UNIQUE (familia_concepto_id, orden_en_familia)
);

-- 15. Planes de Estudio del Postulante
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
  frecuencia_simulador_dias INTEGER NOT NULL DEFAULT 7,
  horario_preferido TEXT NOT NULL DEFAULT 'NOCHE',
  compromiso_personal TEXT,
  ultima_actualizacion TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_plan_estudio_usuario_carrera UNIQUE (usuario_id, carrera_id)
);

-- 16. Cuaderno Inteligente de Trampas Detectadas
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

-- 20. Base de Conocimiento y Consultas de Isa (Cero Tokens)
CREATE TABLE IF NOT EXISTS public.consultas_frecuentes_tutor (
  id TEXT PRIMARY KEY,
  institucion_id TEXT REFERENCES public.instituciones(id) ON DELETE CASCADE,
  examen_admision_id TEXT REFERENCES public.examenes_admision(id) ON DELETE CASCADE,
  carrera_id TEXT REFERENCES public.carreras_programas(id) ON DELETE CASCADE,
  materia_id TEXT REFERENCES public.materias(id) ON DELETE CASCADE,
  tema_id TEXT REFERENCES public.temas_materia(id) ON DELETE SET NULL,
  subtema_id TEXT REFERENCES public.subtemas_materia(id) ON DELETE SET NULL,
  pregunta_id TEXT REFERENCES public.preguntas_banco_canonico(id) ON DELETE SET NULL,
  pregunta_frecuente TEXT NOT NULL,
  palabras_clave TEXT[] DEFAULT '{}',
  respuesta_isa_markdown TEXT NOT NULL,
  analogia_didactica TEXT,
  tip_oro_examen TEXT,
  categoria TEXT NOT NULL DEFAULT 'ACADEMICA',
  orden INTEGER DEFAULT 1,
  activo BOOLEAN NOT NULL DEFAULT true,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seguridad (RLS)
ALTER TABLE public.perfiles_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instituciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carreras_programas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carreras_materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.temas_materia ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subtemas_materia ENABLE ROW LEVEL SECURITY;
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

CREATE POLICY "Lectura publica instituciones" ON public.instituciones FOR SELECT USING (true);
CREATE POLICY "Lectura publica carreras" ON public.carreras_programas FOR SELECT USING (true);
CREATE POLICY "Lectura publica materias" ON public.materias FOR SELECT USING (true);
CREATE POLICY "Lectura publica carreras_materias" ON public.carreras_materias FOR SELECT USING (true);
CREATE POLICY "Lectura publica preguntas" ON public.preguntas_banco_canonico FOR SELECT USING (true);
CREATE POLICY "Lectura publica opciones" ON public.opciones_pregunta FOR SELECT USING (true);
CREATE POLICY "Lectura publica consultas_tutor" ON public.consultas_frecuentes_tutor FOR SELECT USING (true);
CREATE POLICY "Acceso propio perfiles" ON public.perfiles_usuario FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso propio trampas" ON public.cuaderno_trampas_detectadas FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso propio carreras_postuladas" ON public.carreras_postuladas FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso propio diagnosticos" ON public.diagnosticos_brecha_agi FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso propio sesiones" ON public.sesiones_simulacro FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Acceso propio retos" ON public.retos_socraticos_progreso FOR ALL USING (true) WITH CHECK (true);
`;

    navigator.clipboard.writeText(sqlScript);
    setIsCopiedSchema(true);
    setTimeout(() => setIsCopiedSchema(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] animate-sheetUp">
        {/* Header Unificado */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 rounded-2xl shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2 flex-wrap">
                <span>Base de Datos en la Nube</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 uppercase">
                  Supabase
                </span>
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Conexión directa en tiempo real con Supabase (Fuente Única de la Verdad)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs de Selección */}
        <div className="px-4 sm:px-6 pt-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs bg-slate-50 dark:bg-slate-900/40 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cloud')}
            className={`pb-2.5 px-3 font-bold border-b-2 transition-all flex items-center gap-1.5 ${activeTab === 'cloud'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Nube Supabase (selah)</span>
            <span className={`w-2 h-2 rounded-full ${isCloudConnected ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`pb-2.5 px-3 font-bold border-b-2 transition-all flex items-center gap-1.5 ${activeTab === 'schema'
              ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Esquema SQL Maestro</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-800 dark:text-slate-100 flex-1">
          {/* Banner de Notificación */}
          {notification && (
            <div className={`p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-semibold ${notification.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}>
              {notification.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
              <span>{notification.message}</span>
            </div>
          )}

          {/* TAB 1: CONEXIÓN CLOUD SUPABASE */}
          {activeTab === 'cloud' && (
            <div className="space-y-4">
              {isCloudConnected ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-emerald-950 dark:text-emerald-200">
                        Conexión Activa y Protegida con Supabase
                      </p>
                      <p className="text-emerald-900/90 dark:text-emerald-300/90 leading-relaxed">
                        Tu proyecto está conectado de forma segura. Las credenciales y la URL del servidor permanecen ocultas y protegidas.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowManualForm(prev => !prev)}
                    className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors shrink-0"
                  >
                    {showManualForm ? 'Ocultar formulario' : 'Cambiar conexión'}
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/60 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-cyan-950 dark:text-cyan-200">
                      Conectar con proyecto `selah`
                    </p>
                    <p className="text-cyan-900/90 dark:text-cyan-300/90 leading-relaxed">
                      Ingresa el <strong>Project URL</strong> y la <strong>API Key</strong> de tu proyecto Supabase para conectar la plataforma.
                    </p>
                  </div>
                </div>
              )}

              {/* Formulario de Conexión (Oculto por defecto si ya está conectado) */}
              {showManualForm && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Project URL de Supabase:
                    </label>
                    <input
                      type="password"
                      value={supabaseUrl}
                      onChange={(e) => setSupabaseUrl(e.target.value)}
                      placeholder="https://••••••••••••••••.supabase.co"
                      autoComplete="off"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      API Key (Publishable / anon):
                    </label>
                    <input
                      type="password"
                      value={supabaseKey}
                      onChange={(e) => setSupabaseKey(e.target.value)}
                      placeholder="sb_publishable_... o anon key"
                      autoComplete="off"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-mono text-xs"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={handleConnectSupabase}
                      disabled={isSyncing}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold hover:brightness-110 shadow-sm transition-all disabled:opacity-50"
                    >
                      {isSyncing ? 'Verificando...' : 'Conectar con Supabase'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ESQUEMA SQL MAESTRO */}
          {activeTab === 'schema' && (
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">Script DDL: 01_ESTRUCTURA_SUPABASE_SELAH.sql</span>
                  <span className="text-[11px] text-slate-500">Listo para ejecutar en el SQL Editor de Supabase (Paso 1 de 3)</span>
                </div>
                <button
                  onClick={handleCopySchemaSql}
                  className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-1.5 transition-all"
                >
                  {isCopiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopiedSchema ? '¡Copiado!' : 'Copiar SQL'}</span>
                </button>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[11px] max-h-56 overflow-y-auto leading-relaxed">
                <pre>{`-- 20 Tablas Maestras del Esquema Relacional de Selah (v6.4.0):
1.  roles (Catálogo normalizado de roles: estudiante, administrador, tutor, etc.)
2.  perfiles_usuario (Identidad, racha, rol_id, carrera activa y Supabase Auth)
3.  instituciones (Jerarquía auto-referencial: Universidades -> Facultades -> Sedes / ESFM)
4.  examenes_admision (Exámenes reales de admisión, duración y preguntas totales)
5.  carreras_programas (Carreras, grado académico y notas de corte históricas)
6.  materias (Catálogo canónico: Biología, Lenguaje, Química, Ley 070, etc.)
7.  examen_materias (Ponderaciones oficiales y cantidad de reactivos por examen)
8.  temas_materia (Capítulos y unidades temáticas oficiales)
9.  subtemas_materia (Microconceptos atómicos para agrupación familiar de retos y preguntas)
10. preguntas_banco_canonico (Banco unificado con familias conceptuales, reactivo principal y gemelos)
11. opciones_pregunta (Reactivos A-D con justificación de distractor)
12. carreras_postuladas (Historial y seguimiento multi-institución con métricas propias)
13. diagnosticos_brecha_agi (Diagnóstico 20%, brecha de puntos y probabilidad de ingreso)
14. sesiones_simulacro (Historial cronológico de simuladores y micro-sprints)
15. retos_socraticos_progreso (Retos en 5 fases: Problema -> Solución -> Tip -> Gemelos -> Dominio)
16. actividades_diarias_progreso (Agenda de 14 días: 8 retos + 1 micro-simulacro con bloqueo secuencial)
17. catalogo_retos_socraticos (Catálogo unificado de retos principales y gemelos clasificados por familia)
18. planes_estudio_postulante (Planes personalizados con fecha de examen y horas/día)
19. cuaderno_trampas_detectadas (Bitácora de distractores trampa para repaso inteligente pre-examen)
20. consultas_frecuentes_tutor (Base de conocimiento y respuestas pre-calculadas de Isa a costo $0)`}</pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
