# ============================================================================
# proyectoedu.cloud — Dockerfile Multi-Stage (Vite + React + Nginx)
# Listo para despliegue en Hostinger VPS (Docker Manager / Coolify / EasyPanel)
# ============================================================================

# --- Etapa 1: Construcción de producción ---
FROM node:20-alpine AS builder

WORKDIR /app

# Instalar dependencias con caché óptima
COPY package.json package-lock.json ./
RUN npm ci

# Copiar código fuente necesario para el build
COPY index.html tsconfig.json vite.config.ts tailwind.config.js postcss.config.js ./
COPY public ./public
COPY src ./src

# Variables de entorno Vite inyectadas en tiempo de compilación
ARG VITE_SUPABASE_URL=""
ARG VITE_SUPABASE_ANON_KEY=""
ARG VITE_DEEPSEEK_API_KEY=""
ARG VITE_APP_NAME="proyectoedu.cloud"
ARG VITE_DEFAULT_COUNTRY="Bolivia"

ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
ENV VITE_DEEPSEEK_API_KEY=$VITE_DEEPSEEK_API_KEY
ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_DEFAULT_COUNTRY=$VITE_DEFAULT_COUNTRY

# Compilar bundle estático optimizado
RUN npm run build

# --- Etapa 2: Servidor Nginx ligero para SPA ---
FROM nginx:1.27-alpine AS production

# Eliminar configuración por defecto e instalar la de SPA
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar artefactos compilados
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
