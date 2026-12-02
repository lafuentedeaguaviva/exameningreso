-- ============================================================================
-- SELAH BOLIVIA — MIGRACIÓN: AUTH, ROLES (ESTUDIANTE / REVISOR / ADMIN),
-- PLANES (INCL. PASE HASTA FEBRERO) Y VERIFICACIÓN AUTOMÁTICA DE PAGOS QR SIN NIT
-- 100% EN ESPAÑOL · Ejecutar en el SQL Editor de Supabase
-- ============================================================================

-- 1. TABLA DE PLANES DE SUSCRIPCIÓN
CREATE TABLE IF NOT EXISTS public.planes_suscripcion (
  codigo TEXT PRIMARY KEY,
  nombre TEXT NOT NULL,
  lema TEXT NOT NULL,
  precio_bob NUMERIC(10, 2) NOT NULL,
  modalidad_cobro TEXT NOT NULL CHECK (modalidad_cobro IN ('GRATIS', 'MENSUAL', 'PAGO_UNICO_FECHA_FIJA')),
  fecha_vencimiento_fija TIMESTAMPTZ,
  duracion_dias INTEGER,
  beneficios JSONB NOT NULL DEFAULT '[]'::jsonb,
  es_destacado BOOLEAN NOT NULL DEFAULT FALSE,
  esta_activo BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.planes_suscripcion (
  codigo, nombre, lema, precio_bob, modalidad_cobro, fecha_vencimiento_fija, duracion_dias, beneficios, es_destacado
)
VALUES
  (
    'GRATIS',
    'Plan Explorador',
    'Empieza gratis y mide tu nivel actual',
    0.00,
    'GRATIS',
    NULL,
    NULL,
    '["1 simulacro diagnóstico completo", "Hasta 15 preguntas diarias de práctica", "Explorador de 89 carreras y temarios oficiales", "Acceso desde celular o computadora"]'::jsonb,
    FALSE
  ),
  (
    'MENSUAL_35',
    'Plan Mensual',
    'Flexibilidad total mes a mes por 30 días',
    35.00,
    'MENSUAL',
    NULL,
    30,
    '["Banco completo de preguntas oficiales", "Simulacros ilimitados cronometrados", "Tutor IA socrático y plan diario personalizado", "Activación automática en segundos por QR"]'::jsonb,
    FALSE
  ),
  (
    'PASE_FEBRERO_79',
    'Pase Temporada hasta Febrero',
    'Un solo pago único · Acceso total hasta el 28 de febrero',
    79.00,
    'PAGO_UNICO_FECHA_FIJA',
    '2027-02-28T23:59:59-04:00',
    NULL,
    '["Acceso total sin cobros recurrentes hasta el 28 de febrero", "Todos los bancos oficiales (ESFM, UMSA, COLMIL, ANAPOL y más)", "Simulacros ilimitados + Arena Competitiva semanal", "Tutor IA socrático y plan diario personalizado", "Activación automática en segundos por QR"]'::jsonb,
    TRUE
  )
ON CONFLICT (codigo) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  lema = EXCLUDED.lema,
  precio_bob = EXCLUDED.precio_bob,
  modalidad_cobro = EXCLUDED.modalidad_cobro,
  fecha_vencimiento_fija = EXCLUDED.fecha_vencimiento_fija,
  duracion_dias = EXCLUDED.duracion_dias,
  beneficios = EXCLUDED.beneficios,
  es_destacado = EXCLUDED.es_destacado;

-- 2. CUENTAS DE USUARIO CON ROLES Y SUSCRIPCIÓN (VINCULADA A auth.users)
CREATE TABLE IF NOT EXISTS public.cuentas_usuario (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  correo_electronico TEXT NOT NULL,
  nombre_completo TEXT NOT NULL DEFAULT 'Postulante proyectoedu.cloud',
  rol TEXT NOT NULL DEFAULT 'ESTUDIANTE' CHECK (rol IN ('ESTUDIANTE', 'REVISOR', 'ADMIN')),
  codigo_plan TEXT NOT NULL DEFAULT 'GRATIS' REFERENCES public.planes_suscripcion(codigo),
  estado_plan TEXT NOT NULL DEFAULT 'ACTIVA' CHECK (estado_plan IN ('ACTIVA', 'PENDIENTE_PAGO', 'VENCIDA')),
  plan_vence_en TIMESTAMPTZ,
  telefono_e164 TEXT,
  departamento TEXT DEFAULT 'LA_PAZ',
  carrera_objetivo_id TEXT,
  url_avatar TEXT,
  diagnostico_gratis_usado BOOLEAN NOT NULL DEFAULT FALSE,
  prueba_dia_1_inicio TIMESTAMPTZ,
  prueba_dia_1_carrera_id TEXT,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Asegurar columnas de prueba Día 1 si la tabla ya existía
ALTER TABLE public.cuentas_usuario ADD COLUMN IF NOT EXISTS diagnostico_gratis_usado BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.cuentas_usuario ADD COLUMN IF NOT EXISTS prueba_dia_1_inicio TIMESTAMPTZ;
ALTER TABLE public.cuentas_usuario ADD COLUMN IF NOT EXISTS prueba_dia_1_carrera_id TEXT;

CREATE INDEX IF NOT EXISTS idx_cuentas_usuario_rol ON public.cuentas_usuario(rol);
CREATE INDEX IF NOT EXISTS idx_cuentas_usuario_correo ON public.cuentas_usuario(correo_electronico);

-- Trigger automático al registrarse por Correo o Google OAuth
CREATE OR REPLACE FUNCTION public.manejar_nuevo_usuario_auth()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_correo TEXT := LOWER(COALESCE(NEW.email, ''));
  v_es_admin_principal BOOLEAN := (v_correo = 'amparo.lafuente.ayala@gmail.com');
BEGIN
  INSERT INTO public.cuentas_usuario (
    id, correo_electronico, nombre_completo, url_avatar, rol, codigo_plan, estado_plan
  )
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'name',
      SPLIT_PART(COALESCE(NEW.email, 'Postulante'), '@', 1)
    ),
    NEW.raw_user_meta_data->>'avatar_url',
    CASE WHEN v_es_admin_principal THEN 'ADMIN' ELSE 'ESTUDIANTE' END,
    CASE WHEN v_es_admin_principal THEN 'PASE_FEBRERO_79' ELSE 'GRATIS' END,
    'ACTIVA'
  )
  ON CONFLICT (id) DO UPDATE SET
    correo_electronico = EXCLUDED.correo_electronico,
    rol = CASE WHEN v_es_admin_principal THEN 'ADMIN' ELSE public.cuentas_usuario.rol END,
    url_avatar = COALESCE(EXCLUDED.url_avatar, public.cuentas_usuario.url_avatar),
    fecha_actualizacion = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS trg_crear_cuenta_usuario_auth ON auth.users;
CREATE TRIGGER trg_crear_cuenta_usuario_auth
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.manejar_nuevo_usuario_auth();

-- Función auxiliar para consultar el rol actual sin recursión de RLS
CREATE OR REPLACE FUNCTION public.obtener_rol_usuario_actual()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((SELECT rol FROM public.cuentas_usuario WHERE id = auth.uid()), 'ESTUDIANTE');
$$;

-- 3. CONFIGURACIÓN DEL QR DE COBRO (SIN NIT)
CREATE TABLE IF NOT EXISTS public.configuracion_pago_qr (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  nombre_titular TEXT NOT NULL DEFAULT 'Titular proyectoedu.cloud',
  nombre_banco TEXT NOT NULL DEFAULT 'BCP / Banco Unión / Yape Bolivia',
  url_imagen_qr TEXT NOT NULL DEFAULT '',
  whatsapp_soporte_e164 TEXT NOT NULL DEFAULT '+59170000000',
  minutos_expiracion_orden INTEGER NOT NULL DEFAULT 25,
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.configuracion_pago_qr (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

-- 4. ÓRDENES DE PAGO QR CON CENTAVOS ÚNICOS
CREATE TABLE IF NOT EXISTS public.ordenes_pago_qr (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  correo_usuario TEXT NOT NULL,
  nombre_usuario TEXT NOT NULL,
  codigo_plan TEXT NOT NULL REFERENCES public.planes_suscripcion(codigo),
  monto_base_bob NUMERIC(10, 2) NOT NULL,
  centavos_unicos INTEGER NOT NULL CHECK (centavos_unicos BETWEEN 1 AND 99),
  monto_esperado_bob NUMERIC(10, 2) NOT NULL,
  codigo_referencia TEXT NOT NULL UNIQUE,
  estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE', 'REVISION_MANUAL', 'PAGADO', 'EXPIRADO', 'RECHAZADO')),
  expira_en TIMESTAMPTZ NOT NULL,
  nombre_pagador TEXT,
  paquete_app_banco TEXT,
  texto_notificacion_crudo TEXT,
  nota_comprobante TEXT,
  verificado_por TEXT CHECK (verificado_por IN ('WEBHOOK_ANDROID', 'ADMIN_MANUAL')),
  verificado_en TIMESTAMPTZ,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ordenes_qr_estado_monto ON public.ordenes_pago_qr(estado, monto_esperado_bob);
CREATE INDEX IF NOT EXISTS idx_ordenes_qr_usuario ON public.ordenes_pago_qr(usuario_id, fecha_creacion DESC);

-- 5. BITÁCORA DE NOTIFICACIONES RECIBIDAS DESDE EL CELULAR ANDROID
CREATE TABLE IF NOT EXISTS public.bitacora_notificaciones_qr (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre_paquete TEXT,
  titulo TEXT,
  cuerpo TEXT NOT NULL,
  monto_detectado_bob NUMERIC(10, 2),
  referencia_detectada TEXT,
  orden_coincidente_id UUID REFERENCES public.ordenes_pago_qr(id) ON DELETE SET NULL,
  estado_coincidencia TEXT NOT NULL DEFAULT 'SIN_COINCIDENCIA' CHECK (estado_coincidencia IN ('EMPAREDADO', 'SIN_COINCIDENCIA', 'IGNORADO')),
  recibido_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. COLUMNAS DE AUDITORÍA PARA REVISORES EN TABLA DE PREGUNTAS (SI EXISTE)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'preguntas_banco_canonico'
  ) THEN
    ALTER TABLE public.preguntas_banco_canonico ADD COLUMN IF NOT EXISTS nombre_revisor TEXT;
    ALTER TABLE public.preguntas_banco_canonico ADD COLUMN IF NOT EXISTS fecha_revision TIMESTAMPTZ;
    ALTER TABLE public.preguntas_banco_canonico ADD COLUMN IF NOT EXISTS notas_auditoria TEXT;
  END IF;
END $$;

-- 7. SEGURIDAD ROW LEVEL SECURITY (RLS)
ALTER TABLE public.planes_suscripcion ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cuentas_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuracion_pago_qr ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ordenes_pago_qr ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bitacora_notificaciones_qr ENABLE ROW LEVEL SECURITY;

-- Planes: lectura pública para la Landing Page
DROP POLICY IF EXISTS "planes_lectura_publica" ON public.planes_suscripcion;
CREATE POLICY "planes_lectura_publica" ON public.planes_suscripcion
  FOR SELECT USING (esta_activo = TRUE);

DROP POLICY IF EXISTS "planes_admin_total" ON public.planes_suscripcion;
CREATE POLICY "planes_admin_total" ON public.planes_suscripcion
  FOR ALL USING (public.obtener_rol_usuario_actual() = 'ADMIN');

-- Cuentas de usuario: cada usuario ve/edita la suya (sin cambiar rol ni plan), Admin ve y edita todas
DROP POLICY IF EXISTS "cuentas_lectura_propia" ON public.cuentas_usuario;
CREATE POLICY "cuentas_lectura_propia" ON public.cuentas_usuario
  FOR SELECT USING (auth.uid() = id OR public.obtener_rol_usuario_actual() = 'ADMIN');

DROP POLICY IF EXISTS "cuentas_actualizacion_propia" ON public.cuentas_usuario;
CREATE POLICY "cuentas_actualizacion_propia" ON public.cuentas_usuario
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND rol = (SELECT rol FROM public.cuentas_usuario WHERE id = auth.uid())
    AND codigo_plan = (SELECT codigo_plan FROM public.cuentas_usuario WHERE id = auth.uid())
  );

DROP POLICY IF EXISTS "cuentas_admin_total" ON public.cuentas_usuario;
CREATE POLICY "cuentas_admin_total" ON public.cuentas_usuario
  FOR ALL USING (public.obtener_rol_usuario_actual() = 'ADMIN');

-- Configuración QR: lectura pública/autenticada; solo Admin edita
DROP POLICY IF EXISTS "config_qr_lectura" ON public.configuracion_pago_qr;
CREATE POLICY "config_qr_lectura" ON public.configuracion_pago_qr
  FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "config_qr_admin_total" ON public.configuracion_pago_qr;
CREATE POLICY "config_qr_admin_total" ON public.configuracion_pago_qr
  FOR ALL USING (public.obtener_rol_usuario_actual() = 'ADMIN');

-- Órdenes QR: el usuario crea y lee sus propias órdenes; solo Admin aprueba/rechaza todas
DROP POLICY IF EXISTS "ordenes_qr_lectura_propia" ON public.ordenes_pago_qr;
CREATE POLICY "ordenes_qr_lectura_propia" ON public.ordenes_pago_qr
  FOR SELECT USING (auth.uid() = usuario_id OR public.obtener_rol_usuario_actual() = 'ADMIN');

DROP POLICY IF EXISTS "ordenes_qr_creacion_propia" ON public.ordenes_pago_qr;
CREATE POLICY "ordenes_qr_creacion_propia" ON public.ordenes_pago_qr
  FOR INSERT WITH CHECK (auth.uid() = usuario_id);

DROP POLICY IF EXISTS "ordenes_qr_nota_manual_propia" ON public.ordenes_pago_qr;
CREATE POLICY "ordenes_qr_nota_manual_propia" ON public.ordenes_pago_qr
  FOR UPDATE USING (auth.uid() = usuario_id AND estado IN ('PENDIENTE', 'REVISION_MANUAL'))
  WITH CHECK (auth.uid() = usuario_id AND estado IN ('PENDIENTE', 'REVISION_MANUAL'));

DROP POLICY IF EXISTS "ordenes_qr_admin_total" ON public.ordenes_pago_qr;
CREATE POLICY "ordenes_qr_admin_total" ON public.ordenes_pago_qr
  FOR ALL USING (public.obtener_rol_usuario_actual() = 'ADMIN');

-- Bitácora de notificaciones Android: solo Admin
DROP POLICY IF EXISTS "bitacora_qr_solo_admin" ON public.bitacora_notificaciones_qr;
CREATE POLICY "bitacora_qr_solo_admin" ON public.bitacora_notificaciones_qr
  FOR ALL USING (public.obtener_rol_usuario_actual() = 'ADMIN');

-- 8. PROMOCIÓN AUTOMÁTICA DEL ADMINISTRADOR PRINCIPAL (si ya se registró en auth.users)
INSERT INTO public.cuentas_usuario (
  id, correo_electronico, nombre_completo, url_avatar, rol, codigo_plan, estado_plan
)
SELECT
  u.id,
  u.email,
  COALESCE(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', 'Administrador Principal'),
  u.raw_user_meta_data->>'avatar_url',
  'ADMIN',
  'PASE_FEBRERO_79',
  'ACTIVA'
FROM auth.users u
WHERE LOWER(u.email) = 'amparo.lafuente.ayala@gmail.com'
ON CONFLICT (id) DO UPDATE SET
  rol = 'ADMIN',
  codigo_plan = 'PASE_FEBRERO_79',
  estado_plan = 'ACTIVA',
  fecha_actualizacion = NOW();

UPDATE public.cuentas_usuario
SET
  rol = 'ADMIN',
  codigo_plan = 'PASE_FEBRERO_79',
  estado_plan = 'ACTIVA',
  fecha_actualizacion = NOW()
WHERE LOWER(correo_electronico) = 'amparo.lafuente.ayala@gmail.com';
