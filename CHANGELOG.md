# Historial de Versiones — `proyectoedu.cloud`

Todos los cambios relevantes de la plataforma siguen **Versionado Semántico (`MAJOR.MINOR.PATCH`)**.

---

## [v1.8.0] — Comprensión Lectora Pedagógica, Azriel Personalizado en Revisor, Paginación Global >1000 Filas, Exportación SQL en Partes y Gráficas SVG
### Agregado
- **Rúbrica pedagógica dedicada a Comprensión Lectora (Ingesta IA + Revisor):**
  - Prompt especializado con extracto real de la lectura base: exige solución basada en evidencia textual (sin álgebra innecesaria), tip de examen `< 60s` único por pregunta, regla de oro lectora transferible y analogía lectora coherente.
  - Prioridad estricta al `tip_examen` único en SQL, Supabase y Retos Mashal (el tip universal queda solo como respaldo).
  - Renderizado limpio de lecturas Markdown (`ReadingMarkdownContent`) en la tarjeta del Revisor (`QuestionInspectorCard`) y botón 1-clic **`Corregir Guía Lectora IA`** para actualizar preguntas ya cargadas en Supabase.
- **Azriel con nombre real del usuario y vista previa en el Revisor:**
  - Sincronización automática del nombre real del usuario autenticado o simulado en `userSessionScope.ts` y `UserProfileService` (evitando el nombre demo por defecto).
  - Panel desplegable **`Conversación con Azriel (Probar Ayudante del Estudiante)`** en cada tarjeta del Revisor con selector de inciso simulado (`A–D`) y modo `previewMode` sin ensuciar el Buzón de Dudas real.
- **Exportación SQL dividida automáticamente en múltiples partes completas (`.zip`):**
  - Paquete numerado en orden de llaves foráneas (`00_ORDEN_DE_EJECUCION.txt`, `01_ESTRUCTURA_Y_LIBROS.sql`, `02_LECTURAS_1_a_3.sql` solo cuando hay lecturas de Comprensión Lectora, bloques de 35 preguntas + opciones, retos/FAQs en bloques de 60 y **`99_ROLLBACK_BORRAR_TODO_<materia>.sql`**).
- **Auto-asignación de Gráficas SVG (`$0 tokens`) en el Revisor:**
  - Botón **`Auto-asignar Gráficas SVG`** para todas las materias no lectoras (Matemática, Física, Química, Biología/Medicina, Razonamiento Lógico) y conteo verificado de gráficas en `00_ORDEN_DE_EJECUCION.txt`.

### Corregido
- **Paginación global contra el límite silencioso de 1,000 filas de Supabase (`supabasePagination.ts`):** aplicada en el Revisor (`AdminDashboardView`), Inspector de Familias, Modo Delta (`bookDeduplicationService`), Reparador de Lógica y Exportador SQL de 9 capas.
- **Blindaje anti-recorte de enunciados en Ingesta IA:** impide que DeepSeek sobrescriba enunciados de Comprensión Lectora o recorte enunciados originales por debajo del 65% de su longitud.

---

## [v1.7.0] — Blindaje de Producción, Aislamiento Usuario+Carrera, Herramientas de Bolsillo por Materia, Medicina SVG y Curaduría Avanzada
### Agregado
- **Menú Contextual de Herramientas de Bolsillo (`StudyToolkitHubModal` + `SubjectPocketToolModal`):**
  - Ubicado en pestaña deslizable del **borde derecho** y en el menú lateral (`Sidebar`), oculto automáticamente durante el Simulador Oficial (`activeView === 'exam'`).
  - Detecta las materias de la carrera activa y organiza **7 herramientas completas** con buscador, **filtro por tema** y **Entrenador Relámpago 5s por tema**:
    - 🧪 Tabla Periódica de Bolsillo + 5s (Química)
    - 🦴 **Atlas Óseo de Bolsillo + Mnemotecnias Médicas 5s** (Cráneo 8, Columna 7-12-5, Hueso Largo, 12 Pares Craneales, 8 Huesos del Carpo, Vitaminas A-D-E-K y ABO/Rh)
    - ⚡ **Física (13 temas + conversor `km/h ↔ m/s`)**: Vectores, Cinemática, Proyectiles, MCU, Estática/Torque, Dinámica, Trabajo/Energía, Hidrostática/Arquímedes, Calorimetría, Electrostática/Coulomb, Electricidad Serie/Paralelo, Ondas/Óptica y Unidades SI
    - 📐 **Matemática (10 temas)**: Exponentes, Álgebra, Cuadrática/Vieta, Inecuaciones, Logaritmos, Progresiones, Geometría Plana/Analítica, Trigonometría y Combinatoria
    - 🧠 **Razonamiento Lógico (9 temas)**: Regla de tres inversa, descuentos sucesivos, reducción a la unidad, edades, dos condiciones (`x+y`, `xy`), tablas/pendientes, series alternadas, dominó SVG y silogismos
    - 🇧🇴 **Historia, Geografía y Leyes de Bolivia (9 temas)**: Prehistoria/Colonia, Independencia, Guerras, Warisata/1952/1982, CPE 2009, Ley 070 MESCP, Normativa Policial/Militar y Cuencas
    - 📖 **Comprensión Lectora y Lenguaje (8 temas)**: Radar de trampas absolutas, Idea Principal, Inferencia, Propósito/Tono, Conectores, Scanning, Ortografía y Sintaxis
- **Medicina y Anatomía SVG sin Spoiler (`&blind=1`):**
  - 7 recetas SVG livianas (~30 bytes en BD): `bio-skull`, `bio-spine`, `bio-long-bone`, `bio-neuron`, `bio-nephron`, `bio-respiratory` y `bio-digestive`, conectadas a DeepSeek y al Constructor Visual SVG.
- **Escalera Adaptativa `1 → 5` unificada en las 5 Fábricas (`$0 tokens`):**
  - Lógica, Biología, Matemática, Física y Química permiten generar `ESCALERA_1_5`, `OFICIAL_3_5`, `MIXTO` y niveles individuales `1..5` con asignación automática de `uso_pedagogico` (`NIVELACION` / `AMBOS` / `EXAMEN_OFICIAL`).
- **Curaduría Avanzada en el Revisor y DeepSeek:**
  - Edición directa de **lecturas base (`public.lecturas_base`)** en la tarjeta del Revisor con sincronización inmediata a todas las preguntas vinculadas.
  - Botón **`Descargar SQL Completo (9 capas)`** por materia desde el Revisor (materias, temas, subtemas, libros oficiales, lecturas, preguntas, opciones, Retos Mashal y FAQs de Isa).
  - Escudo anti-fuga de tips de Comprensión Lectora (`LogicReasoningHelperService`), generador de **Gemelos Progresivos (`🪜 +3 N2→N5`)**, auto-calibrador de dificultad (`🎯 Motor sugiere Nivel X`) y botón **`Crear Tip Único por Pregunta (DeepSeek IA)`**.

### Seguridad, Aislamiento y Rendimiento
- **Aislamiento 100% por `Usuario + Carrera` (`userSessionScope.ts`):** cada cuenta nueva inicia completamente vacía (sin carreras ni materias precargadas) y cada carrera mantiene aislados su diagnóstico, plan, actividades diarias, micro-simulacros, retos, trampas, flashcards, racha e historial.
- **Blindaje de producción:** botones de prueba rápida (`Estudiante / Revisor / Admin`) ocultos en producción (`import.meta.env.DEV`), eliminación de API Key de DeepSeek hardcodeada, fallback universal robusto de `supabaseClient.ts` y actualización de `public.es_administrador()` en `01_ESTRUCTURA_SUPABASE_SELAH.sql` para reconocer `ADMIN`/`REVISOR` en `cuentas_usuario`.
- **Optimización móvil (`-64%` bundle inicial):** `bancoPreguntasMaterias.ts` (1.57 MB) diferido a chunk lazy solo offline, bajando `index-*.js` de `2.47 MB` a `899 KB`.

---

## [v1.5.0] — Aprobación Obligatoria, Separación Nivelación vs. Examen Oficial y Motor Adaptativo de Preguntas
### Agregado
- **Migración SQL `20261203_aprobacion_nivelacion_y_dominio_temas.sql`:**
  - `estado DEFAULT 'REVISION'` en `preguntas_banco_canonico` (ninguna pregunta nueva sale a estudiantes sin aprobación del Revisor).
  - Columna `uso_pedagogico` (`'NIVELACION' | 'EXAMEN_OFICIAL' | 'AMBOS'`) y columna `examen_admision_id` (vinculación exacta al examen oficial; todas las preguntas existentes se marcan como `EXAMEN_OFICIAL` de ESFM).
  - Tablas con RLS en español: `dominio_temas_estudiante` (escalera `1 → 3` por tema/subtema) e `historial_preguntas_estudiante` (memoria anti-repetición).
- **Motor Adaptativo de Preguntas (`AdaptiveQuestionEngineService`):**
  - Cola inteligente **60% temas fallados / 30% temas nuevos / 10% repaso**.
  - Escalera progresiva de dificultad **1 → 5** (arranca con `NIVELACION` Dif. 1–2, sube al superar ≥ 70% / 75%, baja 1 nivel si falla 2 seguidas).
  - Memoria anti-repetición sincronizada en Supabase + caché local al completar sprints, diagnósticos y simulacros.
- **Selectores de Examen Oficial (`examen_admision_id`) y Uso Pedagógico (`uso_pedagogico`)** tanto en el Editor del Revisor (`QuestionEditorModal`) como en el **Generador DeepSeek** (`DeepSeekIngestionSection`).
- **Fábrica Determinística de Nivelación Matemática + Método Mashal (`$0` tokens + DeepSeek opcional):**
  - Pestaña `Fábrica Mate + Mashal` en el Panel Admin con 8 plantillas exactas (Álgebra, Trigonometría y Geometría Dif. 1–2), 6 campos Mashal completos, trampas cognitivas y guardado en Supabase en `REVISION` + `NIVELACION`.
  - **Recetas vectoriales `svg://` ultralivianas (~30–50 bytes en BD) + Ingesta DeepSeek automática:** 7 tipos (`trig-circle`, `pitagoras`, `triangle-area`, `cartesian-line`, `cartesian-parabola`, `vector-2d`, `circle-geometry`) renderizados al vuelo con `QuestionDiagramImage` y `svgDiagramResolver` en Sprints, Simulador, Revancha, Editor y DeepSeek (retrocompatible con URLs `https://`).
  - **Botón opcional "Enriquecer Mashal con DeepSeek":** pule la narrativa de `analogia_mashal`, `tip_examen` y `pista_salvavidas` sin tocar las ecuaciones ni la respuesta exacta.
  - **Renderizado KaTeX + SVG en Sprints (`AdaptiveSprintRunnerModal`):** ecuaciones, gráficos, opciones, soluciones paso a paso y trampas cognitivas renderizadas limpiamente con `<MathRenderer />`.
- **Reordenamiento de pestañas de carrera:** `6. Mi Avance` ubicado después de `5. Mi Plan & Temario`.

### Cambiado
- **Filtro estricto para estudiantes:** `QuestionBankService` y `SupabaseQuestionRepository` solo entregan preguntas con `estado = 'APROBADA'`.
- **Simulador Oficial estricto por examen:** `ExamEngine` y `SupabaseQuestionRepository` filtran por `estado = 'APROBADA'`, `uso_pedagogico = 'EXAMEN_OFICIAL'` y `examen_admision_id` exacto de la carrera (sin mezclar materias compartidas entre distintos exámenes).
- **Ingesta DeepSeek:** toda pregunta nueva se inserta automáticamente en estado `'REVISION'`.

---

## [v1.4.0] — Conexión Universal Supabase, Logotipo Oficial y Páginas Legales OAuth
### Agregado
- **Logotipo oficial `proyectoedu.cloud` (Birrete + Nube):** `public/logo-proyectoedu.png` (`512×512` PNG) integrado en favicon, navbar, footer, modal de acceso, menú lateral y panel de administración.
- **Páginas legales públicas para Google OAuth:**
  - `https://proyectoedu.cloud/privacidad.html` (`public/privacidad.html`)
  - `https://proyectoedu.cloud/terminos.html` (`public/terminos.html`)
- **Identificador de versión en vivo (`v1.4.0`):** visible en la plataforma para confirmar despliegues en Hostinger.

### Corregido
- **Conexión automática a Supabase en cualquier dispositivo/incógnito:** respaldo con URL y clave `publishable` pública en `supabaseClient.ts` para evitar el error *"Supabase no está configurado"* cuando no hay `localStorage` previo.

---

## [v1.3.0] — Docker para Hostinger VPS y Rebranding a `proyectoedu.cloud`
### Agregado
- **Despliegue Docker listo para Hostinger VPS:**
  - `Dockerfile` multi-stage (`node:20-alpine` → `nginx:1.27-alpine`) con `HEALTHCHECK` en `/health`.
  - `nginx.conf` optimizado para SPA (sin 404 en callbacks de Google OAuth), compresión `gzip` y caché inmutable de `/assets/`.
  - `docker-compose.yml`, `.dockerignore` y guía `DEPLOY_HOSTINGER_DOCKER.md`.
- **Administrador Principal preconfigurado:** `amparo.lafuente.ayala@gmail.com` promovido automáticamente a `ADMIN` con acceso completo en SQL y `AuthService`.

### Cambiado
- **Rebranding completo de la marca visible** a **`proyectoedu.cloud`** en portada, título, menú, autenticación, tutor IA, suscripciones y panel admin.

---

## [v1.2.0] — Roles Avanzados, Finanzas Mensuales QR y Flujo Freemium Día 1
### Agregado
- **Recuperación de contraseña completa:** detección automática de `PASSWORD_RECOVERY` y modal `PasswordRecoveryModal` para definir nueva contraseña.
- **Selector de Vista por Rol (`RoleViewSwitcherBar`):**
  - `ADMIN`: alterna entre **Administrador**, **Revisor** y **Estudiante**.
  - `REVISOR`: alterna únicamente entre **Revisor** y **Estudiante**.
- **Panel Admin — Gestión de Usuarios y Modo Soporte:** listado completo de `cuentas_usuario`, búsqueda, cambio de rol/plan y botón **"Entrar en su vista"** con banner superior de retorno a Admin.
- **Panel Admin — Ingresos y Finanzas Mensuales:** KPIs de recaudación total, mes actual, tasa de conversión, gráfico mensual apilado (`Mensual Bs. 35` vs. `Pase Febrero Bs. 79`) y **exportación CSV**.
- **Flujo Freemium Día 1 + Paywall QR:** 1 Examen Diagnóstico gratis + actividades del Día 1 con anuncio visible; al intentar pasar al Día 2, Simulador Oficial o Revancha se abre el modal de Planes y Pago QR.

---

## [v1.1.0] — Módulo "Mi Avance" y Base de Datos 100% en Español
### Agregado
- **Módulo gráfico "Mi Avance" (`MiAvanceView`):**
  - Curva SVG interactiva de puntaje por fecha con línea de meta de corte, filtros (`7 días`, `30 días`, `Todo`) y filtro por materia.
  - KPIs de mejora acumulada, mejor puntaje, distancia a la meta, comparativa Inicio vs. Último por materia y línea de tiempo detallada.
  - Registro automático al completar simulacros, diagnósticos, sprints y Modo Revancha, con sincronización híbrida Supabase + caché local.

### Cambiado
- **Migraciones SQL y servicios 100% en español con RLS:** `planes_suscripcion`, `cuentas_usuario`, `configuracion_pago_qr`, `ordenes_pago_qr`, `bitacora_notificaciones_qr` e `historial_avance_estudiante`.
- **Eliminación de reportes a padres** en planes, SQL, landing page, testimonios y FAQ.

---

## [v1.0.0] — Plataforma Base de Admisiones Bolivia
### Agregado
- Explorador de 89 carreras e instituciones de Bolivia (UMSA, UMSS, UAGRM, ESFM, COLMIL, ANAPOL, etc.).
- Simulador oficial cronometrado, Diagnóstico de Brecha, Modo Revancha, Tutor IA Socrático, Arena Competitiva y Calendario de Convocatorias.
- Sistema de autenticación con correo y Google OAuth, y pasarela de verificación de pagos QR sin NIT (Android Webhook + aprobación manual).
