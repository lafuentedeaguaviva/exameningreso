# Despliegue en Hostinger VPS con Docker (`proyectoedu.cloud`)

Este proyecto incluye un `Dockerfile` multi-stage (Node 20 + Nginx Alpine), `nginx.conf` optimizado para SPA/OAuth, `.dockerignore` y `docker-compose.yml` listo para **Hostinger VPS**.

---

## Opción A: Hostinger Docker Manager (hPanel) — Más rápido
1. En tu **hPanel de Hostinger → VPS → Docker Manager → Crear proyecto desde GitHub**:
   - Repositorio: `https://github.com/lafuentedeaguaviva/exameningreso`
   - Rama: `main`
   - Archivo Compose: `docker-compose.yml`
2. En **Variables de entorno (Environment Variables)** agrega:
   ```env
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
   VITE_APP_NAME=proyectoedu.cloud
   VITE_DEFAULT_COUNTRY=Bolivia
   APP_PORT=8080
   ```
3. Haz clic en **Deploy / Desplegar**.
4. Configura tu dominio **`proyectoedu.cloud`** apuntando a la IP de tu VPS (registro `A` en DNS) y activa SSL (Let's Encrypt) hacia el puerto `8080` (o en Coolify/EasyPanel asignando el dominio directamente al servicio).

---

## Opción B: Despliegue manual por SSH en Hostinger VPS
```bash
git clone https://github.com/lafuentedeaguaviva/exameningreso.git
cd exameningreso
cp .env.example .env
nano .env   # pega tu VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
docker compose up -d --build
```
Verifica que esté vivo:
```bash
curl http://localhost:8080/health
# Debe responder: ok
```

---

## Paso final obligatorio en Supabase y Google OAuth
1. **Supabase → Authentication → URL Configuration:**
   - **Site URL:** `https://proyectoedu.cloud`
   - **Redirect URLs:** agrega `https://proyectoedu.cloud/**` y `https://www.proyectoedu.cloud/**`
2. **Google Cloud → Pantalla de consentimiento OAuth → Dominios autorizados:**
   - `supabase.co`
   - `proyectoedu.cloud`
