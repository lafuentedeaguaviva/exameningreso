# 🎬 Guía Maestra para NotebookLM — Escuela de Matemáticas SELAH PASAU

Esta carpeta contiene **19 guiones maestros** (uno por cada Campamento de Matemáticas, del #1 al #19), redactados con el **Método Mashal ("Cero Saltos")** y contexto estudiantil de Bolivia.

## Cómo generar los Videos y Podcasts en NotebookLM (3 pasos)

1. Abre [NotebookLM](https://notebooklm.google.com/) y crea un cuaderno nuevo por Campamento (ej. `SELAH · Campamento 3: Fracciones`).
2. Sube el archivo `.md` correspondiente de esta carpeta como **Fuente (Source)**.
3. En el panel **Studio**, haz clic en **Video Overview** (o **Audio Overview**) y pega el siguiente **Prompt de Personalización**:

> **Prompt recomendado para NotebookLM:**
> *"Crea un video educativo súper claro, cálido y motivador en español latinoamericano para estudiantes de colegio en Bolivia (usa bolivianos Bs., salteñas, pizzas y ejemplos cotidianos del documento). Explica los temas en orden secuencial sin saltarte ningún paso, destaca siempre la Regla de Oro y advierte explícitamente sobre las 'Trampas #1' (qué NO hacer vs. qué SÍ hacer). Mantén un ritmo dinámico y cierra cada tema con un resumen memorable."*

## Cómo incrustar el video en tu plataforma SELAH PASAU

Cuando subas el video generado a YouTube (No listado) o Supabase Storage, solo agrega el campo `video` en la lección correspondiente dentro de `src/data/richLessons/`:

```ts
video: {
  url: 'https://www.youtube.com/watch?v=TU_ID_AQUI',
  title: 'Video Resumen del Campamento',
  durationLabel: '4:30',
  source: 'NOTEBOOKLM'
}
```

El reproductor embebido ya está 100% integrado en `CampTopicPracticeModal.tsx`.
