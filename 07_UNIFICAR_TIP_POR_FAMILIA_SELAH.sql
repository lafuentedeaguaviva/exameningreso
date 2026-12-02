-- ============================================================================
-- SELAH PASAU - 07. SANEAMIENTO SEGURO DE FAMILIAS CONCEPTUALES (SIN BORRAR DATOS)
-- Unifica ÚNICAMENTE `tip_examen` en todos los gemelos de cada `familia_concepto_id`
-- copiándolo desde el reto/pregunta principal (sin tocar `consultas_frecuentes_tutor`).
-- ============================================================================

-- 1. Unificar SOLO `tip_examen` en `catalogo_retos_socraticos` desde el reto principal (orden_en_familia = 1)
UPDATE public.catalogo_retos_socraticos AS hijo
SET
  tip_examen = COALESCE(NULLIF(TRIM(padre.tip_examen), ''), hijo.tip_examen)
FROM public.catalogo_retos_socraticos AS padre
WHERE hijo.familia_concepto_id = padre.familia_concepto_id
  AND padre.orden_en_familia = 1
  AND hijo.orden_en_familia > 1;

-- 2. Unificar SOLO `tip_examen` en `preguntas_banco_canonico` desde la pregunta principal de la familia
UPDATE public.preguntas_banco_canonico AS hijo
SET
  tip_examen = COALESCE(NULLIF(TRIM(padre.tip_examen), ''), hijo.tip_examen)
FROM public.preguntas_banco_canonico AS padre
WHERE hijo.familia_concepto_id IS NOT NULL
  AND hijo.familia_concepto_id = padre.familia_concepto_id
  AND padre.es_pregunta_principal = true
  AND hijo.es_pregunta_principal = false;

-- 3. Verificación rápida de familias con tip consistente
SELECT
  familia_concepto_id,
  COUNT(*) AS total_retos,
  COUNT(DISTINCT COALESCE(TRIM(tip_examen), '')) AS tips_distintos
FROM public.catalogo_retos_socraticos
WHERE activo = true
GROUP BY familia_concepto_id
HAVING COUNT(DISTINCT COALESCE(TRIM(tip_examen), '')) > 1;
