-- ============================================================================
-- SELAH BOLIVIA — MIGRACIÓN: CRM WHATSAPP + CONTESTADOR IA DEEPSEEK
-- Tablas para gestión de leads, historial de chat, campañas con rebaja y PDF
-- 100% Idempotente · Ejecutar en el SQL Editor de Supabase
-- ============================================================================

-- 1. CAMPAÑAS DE MARKETING Y BROCHURES PDF
CREATE TABLE IF NOT EXISTS public.crm_campanas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  campamento_id TEXT,
  porcentaje_rebaja INTEGER NOT NULL DEFAULT 20 CHECK (porcentaje_rebaja >= 0 AND porcentaje_rebaja <= 100),
  codigo_cupon TEXT DEFAULT 'CAMP20',
  fecha_limite_rebaja TIMESTAMPTZ,
  mensaje_bienvenida TEXT NOT NULL,
  prompt_sistema_ia TEXT NOT NULL,
  pdf_url TEXT,
  pdf_nombre_archivo TEXT DEFAULT 'Brochure-Campamento.pdf',
  esta_activa BOOLEAN NOT NULL DEFAULT TRUE,
  es_default BOOLEAN NOT NULL DEFAULT FALSE,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. LEADS / PROSPECTOS DE WHATSAPP
CREATE TABLE IF NOT EXISTS public.crm_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  telefono_wa TEXT UNIQUE NOT NULL,
  nombre_contacto TEXT NOT NULL DEFAULT 'Prospecto WhatsApp',
  etapa TEXT NOT NULL DEFAULT 'NUEVO' CHECK (
    etapa IN ('NUEVO', 'PDF_ENVIADO', 'EN_SEGUIMIENTO', 'REBAJA_OFRECIDA', 'INSCRITO', 'DESCARTADO')
  ),
  campana_id UUID REFERENCES public.crm_campanas(id) ON DELETE SET NULL,
  campamento_interes TEXT,
  bot_activo BOOLEAN NOT NULL DEFAULT TRUE,
  pdf_enviado BOOLEAN NOT NULL DEFAULT FALSE,
  notas TEXT NOT NULL DEFAULT '',
  ultimo_mensaje TEXT NOT NULL DEFAULT '',
  ultimo_contacto_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fecha_actualizacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crm_leads_etapa ON public.crm_leads(etapa);
CREATE INDEX IF NOT EXISTS idx_crm_leads_ultimo_contacto ON public.crm_leads(ultimo_contacto_en DESC);

-- 3. HISTORIAL DE MENSAJES (ENTRANTE / BOT DEEPSEEK / HUMANO ADMIN)
CREATE TABLE IF NOT EXISTS public.crm_mensajes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES public.crm_leads(id) ON DELETE CASCADE,
  direccion TEXT NOT NULL CHECK (direccion IN ('ENTRANTE', 'SALIENTE')),
  origen TEXT NOT NULL DEFAULT 'BOT_DEEPSEEK' CHECK (origen IN ('CLIENTE', 'BOT_DEEPSEEK', 'HUMANO_ADMIN')),
  tipo TEXT NOT NULL DEFAULT 'TEXTO' CHECK (tipo IN ('TEXTO', 'DOCUMENTO_PDF')),
  contenido TEXT NOT NULL,
  media_url TEXT,
  wa_message_id TEXT,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crm_mensajes_lead_fecha ON public.crm_mensajes(lead_id, fecha_creacion ASC);

-- 4. RLS (SOLO ADMIN PUEDE LEER/ESCRIBIR DESDE EL FRONTEND; EDGE FUNCTIONS USAN SERVICE_ROLE)
ALTER TABLE public.crm_campanas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_mensajes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admin gestiona crm_campanas" ON public.crm_campanas;
CREATE POLICY "Admin gestiona crm_campanas"
  ON public.crm_campanas
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  );

DROP POLICY IF EXISTS "Admin gestiona crm_leads" ON public.crm_leads;
CREATE POLICY "Admin gestiona crm_leads"
  ON public.crm_leads
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  );

DROP POLICY IF EXISTS "Admin gestiona crm_mensajes" ON public.crm_mensajes;
CREATE POLICY "Admin gestiona crm_mensajes"
  ON public.crm_mensajes
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  );

-- 5. BUCKET PÚBLICO EN SUPABASE STORAGE PARA LOS BROCHURES PDF (WHATSAPP CLOUD API REQUIERE URL PÚBLICA)
INSERT INTO storage.buckets (id, name, public)
VALUES ('crm-brochures', 'crm-brochures', TRUE)
ON CONFLICT (id) DO UPDATE SET public = TRUE;

DROP POLICY IF EXISTS "Lectura publica crm-brochures" ON storage.objects;
CREATE POLICY "Lectura publica crm-brochures"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'crm-brochures');

DROP POLICY IF EXISTS "Admin sube crm-brochures" ON storage.objects;
CREATE POLICY "Admin sube crm-brochures"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'crm-brochures'
    AND EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  );

DROP POLICY IF EXISTS "Admin actualiza o borra crm-brochures" ON storage.objects;
CREATE POLICY "Admin actualiza o borra crm-brochures"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'crm-brochures'
    AND EXISTS (
      SELECT 1 FROM public.cuentas_usuario u
      WHERE u.id = auth.uid() AND u.rol = 'ADMIN'
    )
  );

-- 6. SEMILLA INICIAL DE CAMPAÑA POR DEFECTO
INSERT INTO public.crm_campanas (
  nombre,
  porcentaje_rebaja,
  codigo_cupon,
  fecha_limite_rebaja,
  mensaje_bienvenida,
  prompt_sistema_ia,
  pdf_nombre_archivo,
  esta_activa,
  es_default
)
SELECT
  'Campaña Campamentos Académicos 2026',
  20,
  'CAMP20',
  NOW() + INTERVAL '14 days',
  'Hola, mucho gusto. Gracias por comunicarte con proyectoedu.cloud. Aquí tienes el brochure en PDF del campamento con toda la información y nuestra rebaja vigente del 20% por inscripción anticipada.',
  'Eres un asesor académico profesional de proyectoedu.cloud (SELAH). Tu objetivo es responder con calidez ejecutiva, claridad y persuasión ética. Responde en máximo 5 líneas por mensaje, destaca los beneficios reales del campamento, recuerda la rebaja vigente y el cupón, y guía al prospecto a revisar el PDF o confirmar su inscripción. Si no sabes un dato exacto (como un horario específico no provisto), invita a que un asesor humano confirme en breve sin inventar cifras.',
  'Brochure-Campamento-2026.pdf',
  TRUE,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.crm_campanas WHERE es_default = TRUE);
