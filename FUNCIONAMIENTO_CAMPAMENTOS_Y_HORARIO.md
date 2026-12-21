# Manual Pedagógico y Funcional — Módulo Campamentos (SELAH / proyectoedu.cloud)

Este documento describe con detenimiento cómo funciona el **Módulo Campamentos** de **SELAH (`proyectoedu.cloud`)**, diseñado bajo principios pedagógicos de **cero fatiga cognitiva**, **aprendizaje secuencial**, **100% Mobile-First** y **$0 en tokens de IA** para los estudiantes.

---

## 1. Arquitectura de Contenidos: 8 Escuelas · 28 Campamentos · 131 Temas

| # | Escuela | Campamentos incluidos | Diferencial clave |
|---|---|---|---|
| 1 | **📐 Escuela de Matemáticas** | Aritmética desde Cero · **Decimales, Fracciones y Porcentajes** · **Sistemas de Unidades y Conversiones** · **Regla de Tres y Proporcionalidad** · Álgebra y Factorización · Geometría Plana · Trigonometría | Gráficos SVG livianos (`decimal-grid`, `metric-stairs`, `rule-of-three`, Pitágoras) + Pizarra táctil |
| 2 | **⚡ Escuela de Física** | Vectores y Cinemática · Estática, Dinámica y Energía · Fluidos, Termodinámica y Electricidad | Diagramas de vectores, plano inclinado y Ley de Ohm |
| 3 | **🧪 Escuela de Química** | Átomo, Nomenclatura y Balanceo · Estequiometría y Soluciones · Gases, pH y Química Orgánica | Fichas atómicas SVG + Tabla Periódica de Bolsillo |
| 4 | **🧬 Escuela de Biología y Vida** | Biología Celular y Ecología · Genética y Anatomía Humana | Cuadro de Punnett, ADN y Atlas Óseo interactivo |
| 5 | **✍️ Escuela de Lenguaje y Ortografía** | Ortografía y Tildación sin Errores · Comprensión Lectora y Razonamiento Verbal | Homófonos trampa (`hay/ahí/ay`), tildación diacrítica y conectores |
| 6 | **🌎 Escuela de Idiomas (Inglés 🔊)** | Inglés A1 (Fundamentos) · Inglés A2 (Comunicación) · Inglés B1 (Fluidez) | Pronunciación nativa en el navegador (`en-US`) sin costo de API |
| 7 | **✍️ Escuela de Hebreo 🔊** | Hebreo 1 (Alef-Bet) · Hebreo 2 (Niqqud y Lectura) · Hebreo 3 (Bíblico, Moderno y Prefijos) | Audio nativo (`he-IL`) + mezcla de hebreo bíblico y moderno |
| 8 | **📜 Escuela de Parashá (54 Porciones)** | 5 Libros de la Torá: Bereshit (12), Shemot (11), Vayikrá (10), Bamidbar (10), Devarim (11) | Guía semanal móvil con **7 Aliyot diarias**, **Haftará**, **Brit Hadashá** y conexión mesiánica |

---

## 2. Día 0: Cómo sabe la plataforma qué Escuelas y Campamentos llevará el estudiante

Para evitar la **parálisis por elección** (mostrar 28 campamentos de golpe), al entrar por primera vez el estudiante ve una bienvenida guiada: **Mapa de Superpoderes (Radiografía de 2 minutos)** (`CampPlacementQuizModal.tsx`).

### Paso 1: Perfil y Selección de Escuelas (30 segundos)
1. **Curso / Edad:** `6° Primaria`, `1°–2° Sec.`, `3°–4° Sec.` o `5°–6° Sec.`.
   - Filtra automáticamente la dificultad (por ejemplo, a un alumno de 6° Primaria nunca se le sugiere Trigonometría ni Química Orgánica).
2. **Mochila de Escuelas:** Las 8 escuelas aparecen como tarjetas tocables, **ya pre-marcadas según su edad** (3–4 escuelas ideales).
   - **Aviso anti-fatiga:** Si el estudiante marca más de 4 escuelas académicas (sin contar Parashá, que se asigna al Sábado), la plataforma muestra una recomendación amable para mantener la rutina liviana en 15 min/día.

### Paso 2: Mini-Prueba Adaptativa **solo de las escuelas elegidas** (2 minutos)
El sistema **nunca pregunta materias que el estudiante no eligió**. Genera **2 preguntas clave por escuela marcada** (1 básica + 1 intermedia) para ubicarlo en el campamento exacto:

- **Matemáticas (6° Prim.–2° Sec.):**
  - Falla Decimales → **Decimales, Fracciones y Porcentajes**.
  - Acierta Decimales, falla Regla de Tres → **Regla de Tres y Proporcionalidad**.
  - Acierta ambas → **Sistemas de Unidades y Conversiones**.
- **Matemáticas (3°–6° Sec.):**
  - Falla Álgebra → **Álgebra y Factorización**.
  - Acierta Álgebra, falla Geometría → **Geometría Plana y del Espacio**.
  - Acierta ambas → **Trigonometría Paso a Paso**.
- **Lenguaje:** Falla Ortografía → *Ortografía y Tildación*; acierta → *Comprensión y Razonamiento Verbal*.
- **Inglés:** Falla A1 → *Inglés A1*; acierta A1 y falla A2 → *Inglés A2*; acierta ambas → *Inglés B1*.
- **Física / Química / Biología:** Ubica entre nivel 1 (fundamentos) y nivel 2 (intermedio).
- **Hebreo:** Sin examen estresante — 1 pregunta directa de autoevaluación de lectura del Alef-Bet (*Alef-Bet* / *Niqqud* / *Bíblico y Moderno*).
- **Parashá:** Sin examen — se asigna automáticamente al **Sábado (Shabat)**.

### Paso 3: Resultado Positivo ("Mapa de Superpoderes")
1. **Celebra primero sus fortalezas** (*"✅ Lo que ya dominas"*).
2. Presenta su **Mochila de Temporada** con el campamento de **Prioridad #1** destacado y el motivo exacto de cada recomendación.

---

## 3. El Horario Semanal Liviano (Algoritmo Anti-Fatiga)

Implementado en `src/domain/services/campScheduleService.ts`, garantiza que estudiar en vacaciones o refuerzo escolar **nunca se sienta pesado**:

- **Regla de 1 sola materia al día (15 minutos):**
  - **Lunes y Miércoles:** Campamento **Prioridad #1** (donde tuvo mayor brecha en la Radiografía — 2 sesiones semanales para avanzar rápido).
  - **Martes, Jueves y Viernes:** Alterna el resto de campamentos de su mochila (1 vez/semana cada uno).
  - **Sábado:** Si eligió **Parashá**, toca su **Parashá Semanal** (7 Aliyot + Haftará + Brit Hadashá). Si no eligió Parashá, es **🎮 Día lúdico con Herramientas Visuales (5 min)**.
  - **Domingo:** **Descanso oficial** (cero culpa, sin tareas y sin romper la racha).
- **Cero acumulación de atrasos:** Si falta un día entre semana, al día siguiente sigue su horario normal; el tema secuencial simplemente lo espera donde se quedó.

---

## 4. Rutina Diaria (Método 3–10–2) y Herramientas Visuales

Cada sesión de 15 minutos sigue 3 momentos:
1. **3 min — Micro-Lección Visual (`CampTopicPracticeModal.tsx`):** Resumen en 60 segundos + Regla de Oro + Analogía cotidiana + Ejemplo resuelto paso a paso + Alerta de Trampa #1.
2. **10 min — 5 Ejercicios Activos con Pizarra Táctil (`✏️ Borrador`):**
   - Botón **✏️ Borrador** dentro de cada ejercicio abre un lienzo cuadriculado táctil (`TouchScratchpadCanvas.tsx`) para hacer cuentas con el dedo en el celular.
   - Si no alcanza el 70%, genera **5 ejercicios gemelos nuevos** (nunca memoriza respuestas).
   - **Prueba de Suficiencia ("⚡ Ya sé este tema"):** Permite saltar un tema bloqueado aprobando 5 preguntas con ≥ 80%.
3. **2 min — Cierre Lúdico ("🎮 Juega con la Herramienta"):**
   - El horario sugiere automáticamente la herramienta visual ideal del día con 1 toque:
     - **🎨 Pintador de Fracciones y Decimales** (cuadrícula 10×10 + barras + Modo Reto).
     - **🪜 Escalera Métrica Interactiva** (`km`–`mm`, `kg`–`mg`, `kL`–`mL`).
     - **✏️ Cuaderno Borrador Táctil**, **🧪 Tabla Periódica**, **🦴 Atlas Óseo**, etc.

---

## 5. Reto Final Integrador, Diploma PDF Verificable y Evolución Automática

1. **Reto Final del Campamento (`CampFinalChallengeModal.tsx`):** Al dominar el 100% de los temas secuenciales, se habilita un **Reto Final de 8 preguntas mezcladas** de todo el campamento (meta ≥ 75%).
2. **Diploma PDF Verificable (`campDiplomaPdfService.ts`):** Al aprobar el Reto Final, se desbloquea la descarga de un **Diploma PDF apaisado A4** con nombre del estudiante, campamento, escuela, promedio de maestría, fecha y **código verificable único** (`SELAH-CAMP-AAAA-XXXXXX`).
3. **Evolución Automática del Horario:** Una vez obtenido el diploma, aparece el botón **"Evolucionar mi horario al siguiente escalón"**, que reemplaza el campamento terminado por el siguiente nivel natural de esa escuela (por ejemplo: *Decimales* → *Sistemas de Unidades* → *Regla de Tres*).
4. **Reporte para Padres por WhatsApp:** Botón de 1 toque en la cabecera de *Mi Camino* para compartir el porcentaje de avance y el próximo tema.

---

## 6. Monetización QR y Plan Hermanos (1 Cuenta por Hermano)

Implementado en `planCatalogService.ts`, `siblingCouponService.ts` y `PlansAndQrCheckoutView.tsx`:
- **Campamento 1 Mes:** Bs. 49 (30 días).
- **Pase Vacacional Completo:** Bs. 69 (90 días).
- **Plan Hermanos (2 Cuentas Independientes):** Bs. 89 (90 días — ahorra Bs. 49).
  - Un solo pago QR activa al **Hermano 1** y genera un **Cupón único de 1 solo uso (`SELAH-H2-XXXXXX`)** para que el **Hermano 2** lo canjee en su **propia cuenta separada**, evitando mezclar cursos, horarios, progreso ni diplomas.
- **Combo Total (Campamentos + Ingreso Universitario):** Bs. 119.
