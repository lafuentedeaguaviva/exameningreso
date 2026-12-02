# Guía de Configuración: Pagos QR Automáticos sin NIT desde Android + Google Auth

Esta guía explica cómo activar en **10 minutos** los 3 componentes en la nube para que SELAH funcione de forma automática en celular:

---

## 1. Ejecutar la Migración SQL en Supabase
1. Abre tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard) → **SQL Editor**.
2. Copia y ejecuta todo el contenido de `supabase/migrations/20261202_auth_roles_planes_qr.sql`.
3. Para promover tu cuenta a **Administrador** o a un docente a **Revisor**, ejecuta:
   ```sql
   UPDATE public.user_profiles SET role = 'ADMIN' WHERE email = 'tu-correo@gmail.com';
   UPDATE public.user_profiles SET role = 'REVISOR' WHERE email = 'revisor@gmail.com';
   ```

---

## 2. Activar Login con Google (OAuth)
1. En Supabase Dashboard → **Authentication → Providers → Google** → Actívalo.
2. En Google Cloud Console → **Credentials → Create OAuth Client ID (Web)**:
   - **Authorized redirect URI:** `https://<TU-PROYECTO>.supabase.co/auth/v1/callback`
3. Pega el **Client ID** y **Client Secret** en Supabase.
4. En **Authentication → URL Configuration**, agrega la URL de tu app en **Site URL** y **Redirect URLs** (ej. `https://tu-dominio.com` y `http://localhost:5173`).

---

## 3. Verificación Automática de Pagos QR sin NIT (Android + MacroDroid)

### Paso A: Desplegar la Edge Function en Supabase
```bash
supabase secrets set QR_WEBHOOK_SECRET="CAMBIA-ESTA-CLAVE-SECRETA-2026"
supabase functions deploy verify-qr-payment --no-verify-jwt
```
Tu URL de webhook quedará así:
`https://<TU-PROYECTO>.supabase.co/functions/v1/verify-qr-payment`

### Paso B: Configurar tu celular Android con MacroDroid (gratis en Play Store)
*(Alternativa open-source en GitHub: `ItsAzni/NotificationForwarder` con la misma URL y header)*

1. Instala **MacroDroid** en el celular Android que recibe las notificaciones de tu banco (BCP, Banco Unión, BNB, Ganadero, Yape Bolivia, Soli, etc.).
2. Crea una **Nueva Macro**:
   - **Disparador (Trigger):** `Eventos del dispositivo` → `Notificación` → `Notificación recibida` → Selecciona **solo las apps de tu banco** (ej. Banca Móvil BCP, UNInet Plus, Yape Bolivia).
   - **Acción (Action):** `Web` → `Solicitud HTTP` (`POST`):
     - **URL:** `https://<TU-PROYECTO>.supabase.co/functions/v1/verify-qr-payment`
     - **Cabecera (Header):**
       - `Content-Type`: `application/json`
       - `x-webhook-secret`: `CAMBIA-ESTA-CLAVE-SECRETA-2026`
     - **Cuerpo JSON:**
       ```json
       {
         "title": "{not_title}",
         "text": "{notification}",
         "package_name": "{not_app_package}"
       }
       ```
3. Otorga permiso de **Acceso a notificaciones** a MacroDroid y desactiva el ahorro de batería para MacroDroid.
4. En el **Panel Administrador → Pagos QR**, sube la imagen de tu QR estático (o URL) y tu número de WhatsApp de respaldo.

### ¿Cómo funciona para el estudiante?
1. El estudiante toca **Pase hasta Febrero (Bs. 79)** desde su celular.
2. SELAH genera una orden temporal de 25 minutos con **centavos únicos** (ej. **Bs. 79.17**) y código `SLH-4821`.
3. El estudiante escanea o descarga el QR y paga **Bs. 79.17**.
4. Tu celular recibe la notificación del banco → MacroDroid la envía al webhook → Supabase identifica `79.17` y **activa el plan automáticamente en 3 segundos**.
5. Si algo fallara, el estudiante toca **"Ya pagué / Enviar por WhatsApp"** y puedes aprobarlo con **1 clic** desde el Panel Administrador.
