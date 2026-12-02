# Manual Maestro Integral de Selah Bolivia (Edición Definitiva v7.0.0 — 28 Tablas Maestras)

> **Plataforma:** Selah Pasau — Sistema Inteligente de Preparación para Exámenes de Ingreso en Bolivia  
> **Ámbitos:** Universidades Públicas (10 Universidades CEUB + UPEA + Subsedes Provinciales CRU/FINOR), Escuelas Superiores de Formación de Maestros (27 ESFM + 21 Unidades Académicas UA), Academia Nacional de Policías (ANAPOL + 9 FATESCIPOL) e Institutos Militares (COLMIL, COLMILAV, ENM, EMSE, EMME, ETA).  
> **Versión Sincronizada:** `v7.0.0` (25 de Noviembre de 2026) — 100% centrada en el postulante (sin módulos de reporte a terceros/padres).

---

## Índice General

1. [Manifiesto y Filosofía Pedagógica del Ecosistema](#capítulo-1-manifiesto-y-filosofía-pedagógica)
2. [Flujo Pedagógico del Estudiante (Mobile-First)](#capítulo-2-flujo-pedagógico-del-estudiante-mobile-first)
3. [Plan Integrado, Botón de Revancha Previo al Oficial, OMR y Arena Competitiva](#capítulo-3-rutina-diaria-simuladores-omr-fatiga-revancha-flashcards-5s-y-voz)
4. [Arquitectura Relacional y las 28 Tablas Maestras (v7.0.0)](#capítulo-4-arquitectura-dual-de-base-de-datos-v700)
5. [Catálogo Nacional de Exámenes y Ponderaciones de Bolivia](#capítulo-5-catálogo-nacional-de-exámenes-y-ponderaciones-de-bolivia)
6. [Banco de Reactivos, Trazabilidad Bibliográfica y Repositorios Clave](#capítulo-6-banco-de-reactivos-trazabilidad-bibliográfica-y-repositorios-clave)
7. [Guía Operativa para Desarrolladores y Panel Administrador Jerárquico](#capítulo-7-guía-operativa-para-desarrolladores-y-panel-administrador-jerárquico)

---

# Capítulo 1: Manifiesto y Filosofía Pedagógica

Selah Bolivia nace para democratizar el acceso a la educación superior en Bolivia. Históricamente, los postulantes de colegios fiscales, de convenio y de provincias enfrentan exámenes de admisión con altas tasas de reprobación (70% a 90%) debido a:
1. **Falta de información transparente sobre las notas de corte reales:** Los postulantes estudian a ciegas sin saber cuántos puntos exactos necesitan para ingresar.
2. **Pedagogía memorística obsoleta:** Se memorizan cuestionarios sin comprender los sesgos cognitivos ni los distractores trampa diseñados por las comisiones docentes.
3. **Brecha digital y conectividad intermitente:** Muchas plataformas exigen internet permanente o consumen tokens costosos de IA, excluyendo a estudiantes que se preparan en transporte público, zonas rurales o con papel impreso.

### Los Cuatro Pilares Fundamentales de Selah:
* **Transparencia Algorítmica de Brecha:** Calculamos en tiempo real cuántos puntos faltan ($\Delta P$) entre la nota actual y la nota mínima histórica de ingreso.
* **El Método Socrático Mashal + Tutor IA "Isa" a \$0 Tokens:** Ningún ejercicio se reduce a "correcto o incorrecto"; cada error se aborda mediante analogías (*Mashal*), pistas sin spoiler antes de responder y desglose de trampas cognitivas después de responder.
* **Hibridación Digital + Papel Real (OMR) + Voz Offline (`es-BO`):** El estudiante puede entrenar en pantalla con atajos tácticos, escuchar las explicaciones narradas en voz alta sin gastar datos o imprimir su cuadernillo a doble columna con Hoja Óptica de Burbujas OMR idéntica al día del examen.
* **Privacidad y Autonomía del Postulante:** Todas las métricas de velocidad, fatiga y trampas son herramientas privadas de automejora para el propio estudiante, sin envíos ni reportes externos a padres o terceros.

---

# Capítulo 2: Flujo Pedagógico del Estudiante (Mobile-First)

Para evitar pantallas saturadas en dispositivos móviles, **Mi Plan de Estudio** opera bajo un flujo secuencial guiado (**1 sola decisión por pantalla**) dividido en un candado previo y 6 pasos:

```
[Nueva Carrera Seleccionada (CEUB, Subsede, ESFM/UA, UNIPOL, FF.AA.)]
        │
        ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 0 OBLIGATORIO: Examen Diagnóstico Inicial (20%)     │
│ (20% del examen oficial alineado a pesos • Máx 3 veces)  │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 1: Resultados por Materia y Brecha Real             │
│ (Tu nota hoy, nota de corte y diagnóstico por materia)   │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 2: Fecha Oficial del Examen y Días Activos          │
│ (Días calendario hasta el examen + Shabat guardado)      │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 3: Nota Mínima Fija vs. "¿A qué nota aspiras?"      │
│ (Margen de seguridad personal de puntos adicionales)     │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 4: Cálculo Matemático según Puntos Faltantes        │
│ (Retos 5 min + Preguntas Micro 5 min = Tiempo Diario)    │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 5: Calendario Visual Mensual Interactivo            │
│ (Grilla mensual limpia hasta la fecha del examen)        │
└───────────────────────────┬──────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────┐
│ PASO 6: Compromiso Escrito (PDF) y Guardar               │
│ (Firma simbólica y redirección a 2. Actividades Diarias) │
└───────────────────────────┬──────────────────────────────┘
```

### Reglas Críticas del Flujo:
1. **Candado del 20% Oficial:**
   El diagnóstico inicial toma exactamente el 20% de preguntas y tiempo del examen real:
   $$\text{Preguntas Diagnóstico Materia } i = \max\left(1,\; \text{round}\left(\text{Preguntas Oficiales}_i \times 0.20\right)\right)$$
   *Máximo 3 intentos con rotación automática del banco para evitar sesgo memorístico.*
2. **Respeto Estricto al Shabat (Sábado Libre):**
   Los días de estudio activos por defecto son de Lunes a Viernes y Domingo. El Sábado viene desmarcado como día de descanso guardado, con opción de habilitación voluntaria por el postulante.
3. **Cálculo de la Carga Diaria según Brecha ($\Delta P$):**

| Nivel de Brecha | Condición ($\Delta P$) | Retos / Día ($5\text{ min}$) | Micro-Simulacros / Día | Frecuencia Simulador Oficial | Tiempo Diario |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Nivel 1: Mantenimiento** | $\Delta P \le 10\text{ pts}$ | 5 retos ($25\text{ min}$) | 1 micro / 5 preg. ($25\text{ min}$) | Cada 14 días | **50 min/día** |
| **Nivel 2: Estándar** | $11 \le \Delta P \le 22\text{ pts}$ | 6 retos ($30\text{ min}$) | 2 micros / 10 preg. ($50\text{ min}$) | Cada 10 días | **80 min/día** |
| **Nivel 3: Acelerado** | $23 \le \Delta P \le 35\text{ pts}$ | 8 retos ($40\text{ min}$) | 3 micros / 15 preg. ($75\text{ min}$) | Cada 7 días | **115 min/día** |
| **Nivel 4: Intensivo** | $\Delta P > 35\text{ pts}$ | 10 retos ($50\text{ min}$) | 4 micros / 20 preg. ($100\text{ min}$) | Cada 5 días | **150 min/día** |

4. **Regla de Oro de Calificación:** Ni los Retos, ni los Micro-Simulacros, ni los Simulacros de Revancha regalan puntos artificiales al puntaje oficial del estudiante. **Solo el Simulador Oficial Completo modifica la Nota Actual**, garantizando rigor psicométrico absoluto.

---

# Capítulo 3: Rutina Diaria, Simuladores OMR, Fatiga, Revancha, Flashcards 5s y Voz

### 3.1. Tablero de Actividades Diarias y Desbloqueo Secuencial
Cada fecha activa presenta 2 misiones obligatorias:
* **Actividad 1:** Retos Socráticos de la materia foco del día.
* **Actividad 2:** Micro-Simulacro específico de la materia del día.
* **Candado de Avance Secuencial y Ciclos:** El día siguiente permanece con candado (`🔒 En orden`) hasta completar al 100% las dos actividades del día actual (`🔓 MAÑANA DESBLOQUEADO`). Al concluir una ronda completa del temario, el sistema habilita `ciclo_entrenamiento = 2, 3...` con variantes gemelas frescas.

### 3.2. Arquitectura de los Retos Socráticos en 5 Fases
Al abrir cualquier reto diario ([InteractiveChallengeModal.tsx](file:///d:/exameningreso/src/components/challenges/InteractiveChallengeModal.tsx)), el estudiante recorre 5 fases:
1. **`1. Problema`:** Reactivo oficial con botón de lectura en voz alta (`🔊 Escuchar`). Si falla, diagnostica el distractor sin penalizarlo.
2. **`2. Solución`:** Desglose analítico paso a paso narrable por voz.
3. **`3. Tip de Examen`:** Patrón de trampa cognitiva y heurística de descarte rápido.
4. **`4. Tu Turno` (Ejercicios Gemelos Calibrados):** Hasta **5 ejercicios isomórficos** de la misma `familia_concepto_id` con cronómetro de 90s cada uno.
5. **`5. Dominio Comprobado`:** Consolidación de la **Regla de Oro** e insignia dorada **⭐ Maestría Imparable (5/5)**.

### 3.3. Cuaderno Inteligente de Trampas y Pestaña `4. Simulacro de Revancha` (Antes del Oficial)
* **Programación Automática en `1. Mi Plan de Estudio` ([StudyPlanWizardAndDailyView.tsx](file:///d:/exameningreso/src/components/catalog/StudyPlanWizardAndDailyView.tsx) y [StudyPlanCalendar.tsx](file:///d:/exameningreso/src/components/catalog/StudyPlanCalendar.tsx)):** En el Paso 4 (Rutina) y Paso 5 (Calendario Visual), el sistema integra las **Flashcards 5s** y el **Cuaderno de Trampas** en cada sesión diaria, y agenda automáticamente **`⚔️ Día de Revancha & Trampas` 1 día hábil antes de cada Simulador Oficial** (respetando Shabat).
* **Pestaña Independiente `4. Simulacro de Revancha` ([RevanchaExamView.tsx](file:///d:/exameningreso/src/components/exam/RevanchaExamView.tsx)):** Ubicada explícitamente **ANTES** de `5. Simulador Oficial`, permite despejar todas las trampas detectadas con incisos reordenados antes de rendir el examen oficial que modifica la nota.

### 3.8. 🏆 Arena Nacional Competitiva (Domingos 9:00 PM Bolivia) y Salas con Código (Fuera del Plan)
Implementada como módulo independiente en el Menú Lateral ([CompetitiveArenaView.tsx](file:///d:/exameningreso/src/components/arena/CompetitiveArenaView.tsx) y [competitiveArenaService.ts](file:///d:/exameningreso/src/domain/services/competitiveArenaService.ts)) para no alterar la agenda personal del estudiante:
* **🕘 Largada Sincronizada en 3 Fases (Todos los Domingos a las 9:00 PM / 21:00 hrs Hora Bolivia `UTC-4`):**
  1. **Fase 1 (`SALA_ESPERA`):** Cuenta regresiva en vivo hacia el Domingo 21:00 hrs, inscripción gratuita y pliego con candado.
  2. **Fase 2 (`EN_VIVO` — 21:00 a 21:35 hrs):** Apertura simultánea para todo el país con cierre único. Quien entrega antes ve su pliego recibido con **claves y puestos sellados** hasta las 21:35 para impedir filtraciones.
  3. **Fase 3 (`FINALIZADO` — desde las 21:35:01 hrs):** Publicación del **Acta Oficial de Ganadores**, **Podio Nacional (`🥇 1°, 🥈 2°, 🥉 3°`)** y **Línea Verde de Cupos** bajo doble criterio olímpico (`1° Mayor Puntaje`, `2° Menor Tiempo`) con alias protegido.
* **🔑 Salas Rápidas Sincronizadas con Código (`SALA-XXXX`):** Permite fijar inicio inmediato, en 2 min o en 5 min para competir al mismo tiempo entre amigos o paralelos por WhatsApp.

---

# Capítulo 4: Arquitectura Dual de Base de Datos (v7.0.0)

### 3.4. Simulador Táctico: Modo Digital vs. Modo Papel Real + Plantilla de Burbujas OMR
Durante la configuración y ejecución de cualquier simulacro en [ExamRunnerView.tsx](file:///d:/exameningreso/src/components/exam/ExamRunnerView.tsx) y [OmrBubbleSheetGrader.tsx](file:///d:/exameningreso/src/components/exam/OmrBubbleSheetGrader.tsx):
* **💻 Modo Digital en Pantalla:** Cronómetro individual con **Alerta Anti-Bloqueo (`≥90s`)** y atajos de teclado (`A–D` / `1–4`, `F` / `Espacio`, `←` / `→` / `Enter`).
* **🖨️ Modo Papel Real + Plantilla Digital de Burbujas OMR (Sin Cámara):**
  1. **Descarga y Reloj de Pared:** Genera un PDF tamaño Carta ([omrExamSheetService.ts](file:///d:/exameningreso/src/domain/services/omrExamSheetService.ts)) con código único `OMR-XXXX` (Hoja de Burbujas + Cuadernillo a 2 Columnas + Claves recortables) y muestra en pantalla un **Reloj Oficial de Pared** mientras el postulante resuelve a mano con lápiz 2B.
  2. **Transcripción Rápida de Burbujas en 30 Segundos:** Sin necesidad de escanear ni leer fotos de la página, el postulante pasa sus respuestas sobre una **plantilla digital de burbujas idéntica a su hoja física** haciendo clic o tecleando `A, B, C, D` (avance automático fila por fila).
  3. **Cierre del Ciclo Pedagógico:** Al calificar la hoja OMR, `ExamEngine.gradeSession()` actualiza la **Nota Oficial y Brecha Real**, registra cada inciso fallado en el **Cuaderno de Trampas** y habilita el **Simulacro de Revancha**.

### 3.5. Diagnóstico Post-Examen: Fatiga cada 10 Minutos, Impulsividad y Página de Libro
Al finalizar un simulacro (Digital u Hoja OMR), [ExamResultsView.tsx](file:///d:/exameningreso/src/components/exam/ExamResultsView.tsx) entrega telemetría psicométrica avanzada:
* **📊 Curva de Fatiga por Tramos de 10 Minutos:** Agrupa las respuestas según el minuto en que fueron contestadas (`0–10 min`, `10–20 min`...) mostrando precisión y velocidad promedio por tramo.
* **⚡ Índice de Impulsividad (`<10s`) vs. 🧱 Bloqueos (`≥90s`):** Contabiliza respuestas al azar y preguntas cuello de botella.
* **📖 Insignia de Página de Libro y Norma Legal:** Muestra la fuente oficial exacta (`📖 Pág. X` o artículo legal), tiempo empleado (`⏱️ Xs`) y botón `🔊 Escuchar`.

### 3.6. 📐 Mi Formulario Vivo y ⚡ Flashcards 5s Integrados a los Retos Diarios
En vez de existir como una pestaña aislada, las Flashcards y el Formulario de Bolsillo forman parte orgánica del ciclo diario ([formulaAndFlashcardDeckService.ts](file:///d:/exameningreso/src/domain/services/formulaAndFlashcardDeckService.ts) y [FormulaAndFlashcardModal.tsx](file:///d:/exameningreso/src/components/challenges/FormulaAndFlashcardModal.tsx)):
* **Nacen en cada Reto ([InteractiveChallengeModal.tsx](file:///d:/exameningreso/src/components/challenges/InteractiveChallengeModal.tsx)):** Durante los Pasos 1–4 el estudiante puede consultar `📐 Ver Fórmula del Tema` (solo en entrenamiento, oculto en examen), y al llegar al **Paso 5 (Dominio Comprobado)** desbloquea oficialmente su **Fórmula y Flashcard de 5s**.
* **Libretas Hermanas en `2. Actividades Diarias` ([DailyActivitiesTabView.tsx](file:///d:/exameningreso/src/components/catalog/DailyActivitiesTabView.tsx)):** Junto a `📓 Cuaderno de Trampas (X)` se encuentra `📐 Mi Formulario & Flashcards (Y/Z)` con exportación PDF de *Mis Fórmulas Dominadas* o *Formulario Completo*.
* **Puente de Calentamiento de 40 Segundos:** En la tarjeta de **Actividad 2 (Micro-Simulacro)**, el botón `🃏 Calentar 40s: Repasar las Flashcards 5s de Hoy` lanza una ráfaga cronometrada de 5 segundos exclusivamente con los conceptos de los retos del día antes de iniciar el micro-simulacro.

### 3.7. 🔊 Narración por Voz Offline (`es-BO` / Español)
Implementada mediante el wrapper desacoplado [speechSynthesisWrapper.ts](file:///d:/exameningreso/src/infrastructure/speech/speechSynthesisWrapper.ts) y el botón reutilizable [SpeakTextButton.tsx](file:///d:/exameningreso/src/components/common/SpeakTextButton.tsx):
* Prioriza voces locales en español (`es-BO`, `es-419`, `es-ES`) sin enviar audio a servidores externos (**\$0 costo y 100% offline**).
* Traduce expresiones LaTeX (`\frac{a}{b}`, `\sqrt{x}`, superíndices, letras griegas y operadores) a locución natural en español antes de hablar.

---

# Capítulo 4: Arquitectura Dual de Base de Datos (v6.9.0)

```mermaid
erDiagram
    roles ||--o{ perfiles_usuario : "asigna rol"
    perfiles_usuario ||--o{ carreras_postuladas : "postula a"
    perfiles_usuario ||--o{ diagnosticos_brecha_agi : "posee brecha"
    perfiles_usuario ||--o{ retos_socraticos_progreso : "registra avance"
    perfiles_usuario ||--o{ cuaderno_trampas_detectadas : "guarda errores"
    perfiles_usuario ||--o{ actividades_diarias_progreso : "cumple agenda"
    perfiles_usuario ||--o{ planes_estudio_postulante : "planifica"
    perfiles_usuario ||--o{ sesiones_simulacro : "historial OMR/fatiga"
    perfiles_usuario ||--o{ buzon_dudas_pendientes_ia : "consulta inédita"
    perfiles_usuario ||--o{ sos_tareas_historial : "guarda tarea SOS"

    tipos_institucion ||--o{ instituciones : "clasifica"
    instituciones ||--o{ instituciones : "matriz a facultad / subsede / UA"
    instituciones ||--o{ examenes_admision : "organiza"
    instituciones ||--o{ carreras_programas : "dicta en sede"
    examenes_admision ||--o{ carreras_programas : "evalua para"
    examenes_admision ||--o{ examen_materias : "pondera 100%"

    materias ||--o{ examen_materias : "se pondera en"
    materias ||--o{ temas_materia : "desglosa en"
    temas_materia ||--o{ subtemas_materia : "flashcard 5s + formula"
    materias ||--o{ libros_bibliografia_oficial : "bibliografia base"
    libros_bibliografia_oficial ||--o{ lecturas_base : "origen texto"
    libros_bibliografia_oficial ||--o{ preguntas_banco_canonico : "cita pagina exacta"
    lecturas_base ||--o{ preguntas_banco_canonico : "contextualiza"
    subtemas_materia ||--o{ preguntas_banco_canonico : "agrupa en familias"
    subtemas_materia ||--o{ catalogo_retos_socraticos : "vincula retos y gemelos"
    materias ||--o{ consultas_frecuentes_tutor : "respuestas de Isa a $0"
    sos_tareas_cache ||--o{ sos_tareas_historial : "reutiliza solucion $0"

    catalogo_retos_socraticos ||--o{ catalogo_retos_socraticos : "reto_padre a 4 gemelos"
    preguntas_banco_canonico ||--o{ opciones_pregunta : "incisos A-E + D1..D20"
    carreras_programas ||--o{ carreras_postuladas : "es seleccionada en"
    eventos_simulacro_competitivo ||--o{ participaciones_simulacro_competitivo : "ordena escalafon"
```

### Las 28 Tablas Maestras Blindadas (v7.0.0):
1. **`roles`**: Catálogo normalizado de roles (`estudiante`, `administrador`, `tutor`).
2. **`perfiles_usuario`**: Identidad pura vinculada a Supabase Auth, `rol_id`, racha y carrera activa *(sin columnas de reporte a padres)*.
3. **`tipos_institucion`**: Catálogo de 7 tipos (`UNIVERSIDAD`, `FACULTAD`, `ESCUELA_NORMAL`, `ACADEMIA_POLICIAL`, `COLEGIO_MILITAR`, `SEDE_REGIONAL`, `INSTITUTO_TECNICO`).
4. **`instituciones`**: Jerarquía recursiva de 3 niveles (141 sedes: Universidades → Facultades / Subsedes CRU y FINOR, DGFM → 27 ESFM → 21 UA, ANAPOL + 9 FATESCIPOL y FF.AA.).
5. **`examenes_admision`**: Exámenes oficiales con modalidad, duración, arancel (`costo_derecho_bs`), banco recaudador y enlaces de convocatoria/guía.
6. **`carreras_programas`**: 89 programas académicos en sedes centrales y subsedes con sus puntajes de corte.
7. **`materias`**: 12 asignaturas canónicas universitarias y componentes oficiales ESFM.
8. **`examen_materias`**: Ponderación porcentual exacta al `100.00%` y cantidad de preguntas por examen.
9. **`temas_materia`**: Unidades temáticas oficiales por asignatura.
10. **`subtemas_materia`**: Microconceptos evaluables + `formula_o_resumen_latex` (Formulario PDF) + `dato_flashcard_frente` / `reverso` (Flashcards 5s).
11. **`libros_bibliografia_oficial`**: Libros base, textos guía prefacultativos, compendios ministeriales y leyes con enlace PDF.
12. **`lecturas_base`**: Textos y casos extensos compartidos por varias preguntas de comprensión lectora, con `pagina_referencia` y `audio_url`.
13. **`preguntas_banco_canonico`**: Banco unificado con LaTeX, trazabilidad exacta (`libro_id`, `fuente_bibliografica`, `pagina_referencia`, `cita_norma_legal`, `gestion_examen_origen`), `audio_url`, `familia_concepto_id`, `analisis_trampa`, `solucion_paso_a_paso`, `tip_examen`, `analogia_mashal`, `regla_de_oro`, `pista_salvavidas` y estadísticas comunitarias.
14. **`opciones_pregunta`**: Incisos `A-E` equilibrados y bolsa ampliada `D1..D20`, con `tipo_trampa_cognitiva`, `explicacion_latex` y `veces_elegida`.
15. **`carreras_postuladas`**: Seguimiento multi-institución por postulante.
16. **`diagnosticos_brecha_agi`**: Brecha neta de puntos ($\Delta P$) y probabilidad de ingreso.
17. **`sesiones_simulacro`**: Historial inmutable con `origen_simulacro` (`DIGITAL`, `HOJA_OMR_IMPRESA`, `REVANCHA_TRAMPAS`), `codigo_hoja_omr`, `preguntas_impulsivas_menos_10s`, `alertas_bloqueo_mas_90s` y `metricas_fatiga_tramos`.
18. **`retos_socraticos_progreso`**: Avance en las 5 fases Mashal, dominio 5/5 y soporte multi-ronda (`ciclo_entrenamiento`).
19. **`actividades_diarias_progreso`**: Agenda secuencial diaria por ciclos de entrenamiento.
20. **`catalogo_retos_socraticos`**: Misiones Mashal principales y ejercicios gemelos (`1..5`).
21. **`planes_estudio_postulante`**: Planificación personalizada rumbo a la fecha meta de examen.
22. **`cuaderno_trampas_detectadas`**: Bitácora de errores cognitivos del postulante que alimenta el repaso y el Simulacro de Revancha.
23. **`consultas_frecuentes_tutor`**: Base semántica de **Isa IA (\$0 tokens)** con índice `GIN` sobre `palabras_clave`, modo sin spoiler (`pista_socratica_sin_spoiler`, `pasos_guia_socratica`) y modo post-respuesta (`respuesta_isa_markdown`).
24. **`buzon_dudas_pendientes_ia`**: Captura automática de dudas inéditas de estudiantes para curaduría en el Panel Administrador.
25. **`sos_tareas_cache`**: Caché global por SHA/hash normalizado para resolver tareas repetidas de colegio/prefacultativo a \$0 en repeticiones.
26. **`sos_tareas_historial`**: Historial personal de prácticas SOS consultadas por estudiante.
27. **`eventos_simulacro_competitivo`**: Convocatorias abiertas de la **Arena Nacional por Cupos** y **Salas Privadas con Código (`SALA-XXXX`)** fuera del plan personal.
28. **`participaciones_simulacro_competitivo`**: Escalafón competitivo indexado por `(evento_id, puntaje_sobre_100 DESC, tiempo_empleado_segundos ASC)` con privacidad por `alias_publico`.

> **Documentos Técnicos Complementarios:**
> - [ARQUITECTURA_CURRICULAR_E_IA_ISA_SELAH.md](file:///d:/exameningreso/ARQUITECTURA_CURRICULAR_E_IA_ISA_SELAH.md)
> - [RELACION_INSTITUCION_EXAMEN_MATERIAS_CARRERA_ADMIN.md](file:///d:/exameningreso/RELACION_INSTITUCION_EXAMEN_MATERIAS_CARRERA_ADMIN.md)
> - [PROMPT_MAESTRO_GENERACION_CONTENIDO_Y_TUTOR_IA.md](file:///d:/exameningreso/PROMPT_MAESTRO_GENERACION_CONTENIDO_Y_TUTOR_IA.md)

---

# Capítulo 5: Catálogo Nacional de Exámenes y Ponderaciones de Bolivia

### 5.1. Escuelas Superiores de Formación de Maestros (27 ESFM + 21 Unidades Académicas)
* **Formato Oficial:** Examen Único Nacional de Admisión DGFM – Ministerio de Educación (100 preguntas sobre 100 puntos).
* **4 Componentes Oficiales Cargados en `04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql` (359 reactivos reales, 38 temas, 255 subtemas):**
  - Comprensión Lectora: **25%**
  - Razonamiento Lógico Matemático: **25%**
  - Conocimientos Generales de la Realidad Nacional y Especialidad: **25%**
  - Habilidades Socioemocionales: **25%**

### 5.2. Universidades Públicas (Sistema CEUB + UPEA + Subsedes Provinciales)
* **UMSA (La Paz + Centros Regionales Universitarios CRU):**
  - *Facultad de Medicina (FMENT):* Biología (35%), Química (30%), Física (20%), Lenguaje (15%).
  - *Facultad de Ingeniería:* Matemáticas (40%), Física (35%), Química (25%).
  - *Facultad de Derecho y Ciencias Políticas:* Historia (35%), Cívica/CPE (35%), Lenguaje (30%).
* **UAGRM (Santa Cruz — PSA / CUP + Facultades Integrales FINOR/FICH/CHACO):**
  - 40 a 100 preguntas en 90 minutos (nota mínima de aprobación: 51 pts; carreras de alta demanda 65–78 pts).
* **UMSS (Cochabamba), UTO, USFX, UATF, UAJMS, UPEA, UABJB y UAP:**
  - Todos sus exámenes facultativos en [02_SEMILLAS_CONFIGURACION_SELAH.sql](file:///d:/exameningreso/02_SEMILLAS_CONFIGURACION_SELAH.sql) cierran matemáticamente al **100.00%**.

### 5.3. Sistema Policial y Militar
* **Policía Boliviana (ANAPOL + 9 FATESCIPOL departamentales):**
  - Historia de Bolivia y Cívica (30%), Lenguaje y Ortografía (30%), Matemáticas/Razonamiento (20%), Geografía (20%).
* **Fuerzas Armadas (COLMIL, COLMILAV, ENM, EMSE, EMME, ETA):**
  - Matemáticas y Física, Historia/Geografía, Lenguaje y Química calibradas según prospecto oficial.

---

# Capítulo 6: Banco de Reactivos, Trazabilidad Bibliográfica y Repositorios Clave

1. **Banco General Universitario, Policial y Militar ([03_BANCO_PREGUNTAS_OFICIALES_SELAH.sql](file:///d:/exameningreso/03_BANCO_PREGUNTAS_OFICIALES_SELAH.sql)):** 1.318 reactivos canónicos estructurados con LaTeX, análisis de trampa, solución paso a paso y tips de descarte.
2. **Banco Oficial ESFM ([04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql](file:///d:/exameningreso/04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql)):** 359 reactivos oficiales vinculados al libro `libro-minedu-esfm-repositorio` con **`pagina_referencia` exacta**, incisos `A, B, C, D` balanceados equitativamente (`90 A, 90 B, 90 C, 89 D`), analogía Mashal, regla de oro, pista salvavidas y `tipo_trampa_cognitiva`.
3. **Distractores con Nombre Cognitivo (`Named-Mistake Distractors`):** Cada inciso falso modela un tropiezo real (signo invertido, conversión de unidades omitida, extrapolación textual, reacción punitiva docente, etc.).

---

# Capítulo 7: Guía Operativa para Desarrolladores y Panel Administrador Jerárquico

### A. Secuencia Limpia de Despliegue en Supabase (4 Archivos Oficiales)
Ejecuta en el **SQL Editor** de Supabase exactamente en este orden:
1. **[01_ESTRUCTURA_SUPABASE_SELAH.sql](file:///d:/exameningreso/01_ESTRUCTURA_SUPABASE_SELAH.sql):** Crea las 26 tablas maestras blindadas, índices (incluyendo `GIN`), triggers y políticas RLS.
2. **[02_SEMILLAS_CONFIGURACION_SELAH.sql](file:///d:/exameningreso/02_SEMILLAS_CONFIGURACION_SELAH.sql):** Carga roles, 7 tipos institucionales, 141 instituciones/subsedes/ESFM/UA/FATESCIPOL, 12 materias, 35 exámenes al 100% y 89 carreras.
3. **[03_BANCO_PREGUNTAS_OFICIALES_SELAH.sql](file:///d:/exameningreso/03_BANCO_PREGUNTAS_OFICIALES_SELAH.sql):** Carga los 1.318 reactivos generales de universidades e institutos.
4. **[04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql](file:///d:/exameningreso/04_ESFM_MATERIAS_TEMAS_SUBTEMAS_PREGUNTAS.sql):** Carga el libro oficial, 38 temas, 255 subtemas y 359 reactivos ESFM con página exacta e incisos equilibrados.
*(Utilidad opcional de mantenimiento: [05_LIMPIAR_TODAS_LAS_SEMILLAS.sql](file:///d:/exameningreso/05_LIMPIAR_TODAS_LAS_SEMILLAS.sql) vacía datos semilla conservando intactas las 26 tablas).*

### B. Panel Maestro de Administración con Cascada Jerárquica de 3 Niveles
Implementado en [AdminDashboardView.tsx](file:///d:/exameningreso/src/components/admin/AdminDashboardView.tsx), [HierarchyInstitutionPicker.tsx](file:///d:/exameningreso/src/components/admin/HierarchyInstitutionPicker.tsx) y [CurriculumAndQuestionsSection.tsx](file:///d:/exameningreso/src/components/admin/CurriculumAndQuestionsSection.tsx):
1. **Selector y Filtro en Cascada de 3 Pasos + Buscador Instantáneo:**
   - `Paso 1: Tipo de Institución` (`Universidad`, `Escuela Normal ESFM`, `Academia Policial`, `Colegio Militar`...) → `Paso 2: Institución Matriz` (`UMSA`, `DGFM`, `ANAPOL`...) → `Paso 3: Facultad / ESFM / Subsede Regional` (`Facultad de Medicina`, `ESFM Simón Bolívar`, `UA Ancocagua`, `CRU Achacachi`...).
2. **Panel Informativo de Impacto Curricular en `Temas & Preguntas`:**
   - Al elegir cualquier Materia, el sistema muestra automáticamente qué **Instituciones Raíz, Exámenes Oficiales (% de peso) y Carreras/Subsedes** evalúan esa materia sin obligar a duplicar preguntas por sede.
3. **Trazabilidad Bibliográfica y Curaduría de Isa IA:**
   - Visualización de insignias `📖 Pág.` y citas legales en cada tarjeta de pregunta, editor con vista previa KaTeX y curaduría de `consultas_frecuentes_tutor` + `buzon_dudas_pendientes_ia`.

### C. Verificación de Integridad antes de Producción
```powershell
npm run build
```
Debe ejecutar `tsc && vite build` finalizando con código de salida `0`.
