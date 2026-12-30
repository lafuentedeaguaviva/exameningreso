-- ============================================================================
-- 02. RESTAURAR APROBACIONES DE ESFM RAZONAMIENTO LÓGICO (DESDE BACKUP)
-- Fecha backup: 2026-12-20
-- Fuente backup: BACKUP_ESTADOS_esfm_razonamiento_logico.json
--
-- RESUMEN DEL BACKUP ORIGINAL (130 preguntas):
--   - APROBADAS: 110 preguntas
--   - REVISION:  14 preguntas
--   - BORRADOR:  6 preguntas
--
-- CUÁNDO EJECUTAR:
--   Ejecutar DESPUÉS de volver a generar y subir las preguntas nuevas de
--   esfm_razonamiento_logico en Supabase.
-- ============================================================================

BEGIN;

-- 1. Aprobar las 110 preguntas que ya estaban APROBADAS en nuestro backup
UPDATE public.preguntas_banco_canonico
SET
  estado = 'APROBADA',
  activo = true,
  uso_pedagogico = 'EXAMEN_OFICIAL'
WHERE materia_id = 'esfm_razonamiento_logico'
  AND id IN (
  'RL-PAT-001',
  'RL-PAT-002',
  'RL-PAT-003',
  'RL-PAT-004',
  'RL-PAT-009',
  'RL-PAT-011',
  'RL-PAT-016',
  'RL-PAT-017',
  'RL-PAT-020',
  'RL-PAT-021',
  'RL-PAT-022',
  'RL-PAT-023',
  'RL-PAT-027',
  'RL-PAT-029',
  'RL-PAT-030',
  'RL-PAT-031',
  'RL-PAT-033',
  'RL-PAT-036',
  'RL-PAT-038',
  'RL-PAT-039',
  'RL-PAT-040',
  'RL-PAT-046',
  'RL-PAT-047',
  'RL-PAT-048',
  'RL-PAT-049',
  'RL-PAT-050',
  'RL-PAT-051',
  'RL-PAT-053',
  'RL-PAT-057',
  'RL-PAT-058',
  'RL-PAT-059',
  'RL-PAT-060',
  'RL-PAT-062',
  'RL-PAT-067',
  'RL-PAT-072',
  'RL-PAT-075',
  'RL-PAT-083',
  'RL-PAT-084',
  'RL-PAT-089',
  'RL-PAT-091',
  'RL-PAT-094',
  'RL-RLM-099',
  'RL-RLM-100',
  'RL-RLM-101',
  'RL-RLM-103',
  'RL-RLM-105',
  'RL-RLM-113',
  'RL-RLM-116',
  'RL-RLM-117',
  'RL-RLM-122',
  'RL-RLM-124',
  'RL-RLM-126',
  'RL-RLM-127',
  'RL-RLM-128',
  'RL-RLM-131',
  'RL-RLM-132',
  'RL-RLM-134',
  'RL-RLM-135',
  'RL-RLM-139',
  'RL-RLM-141',
  'RL-RLM-144',
  'RL-RLM-145',
  'RL-RLM-146',
  'RL-RLM-148',
  'RL-RLM-154',
  'RL-RLM-158',
  'RL-RLM-162',
  'RL-RLM-166',
  'RL-RLM-170',
  'RL-RLM-176',
  'RL-RLM-178',
  'RL-RLM-179',
  'RL-RLM-184',
  'RL-RLM-189',
  'RL-RLM-190',
  'RL-RLM-195',
  'RL-RLM-196',
  'RL-RPM-199',
  'RL-RPM-200',
  'RL-RPM-201',
  'RL-RPM-202',
  'RL-RPM-203',
  'RL-RPM-204',
  'RL-RPM-205',
  'RL-RPM-206',
  'RL-RPM-208',
  'RL-RPM-209',
  'RL-RPM-212',
  'RL-RPM-213',
  'RL-RPM-215',
  'RL-RPM-216',
  'RL-RPM-223',
  'RL-RPM-224',
  'RL-RPM-225',
  'RL-RPM-234',
  'RL-RPM-236',
  'RL-RPM-243',
  'RL-RPM-245',
  'RL-RPM-247',
  'RL-RPM-248',
  'RL-RPM-250',
  'RL-RPM-253',
  'RL-RPM-254',
  'RL-RPM-256',
  'RL-RPM-266',
  'RL-RPM-280',
  'RL-RPM-281',
  'RL-RPM-285',
  'RL-RPM-286',
  'RL-RPM-288'
  );

-- 2. Mantener en REVISION las 14 preguntas que estaban en REVISION en el backup
UPDATE public.preguntas_banco_canonico
SET
  estado = 'REVISION',
  activo = true
WHERE materia_id = 'esfm_razonamiento_logico'
  AND id IN (
  'RL-PAT-010',
  'RL-PAT-013',
  'RL-PAT-018',
  'RL-PAT-019',
  'RL-PAT-026',
  'RL-PAT-028',
  'RL-PAT-032',
  'RL-RLM-104',
  'RL-RLM-129',
  'RL-RLM-164',
  'RL-RPM-214',
  'RL-RPM-249',
  'RL-RPM-255',
  'RL-RPM-265'
  );

-- 3. Mantener en BORRADOR las 6 preguntas que estaban en BORRADOR en el backup
UPDATE public.preguntas_banco_canonico
SET
  estado = 'BORRADOR',
  activo = true
WHERE materia_id = 'esfm_razonamiento_logico'
  AND id IN (
  'RL-RPM-289',
  'RL-RPM-290',
  'RL-RPM-291',
  'RL-RPM-293',
  'RL-RPM-298',
  'RL-RPM-299'
  );

-- (OPCIONAL) Si decides aprobar TAMBIÉN las 20 restantes para llegar a las 130:
-- UPDATE public.preguntas_banco_canonico
-- SET estado = 'APROBADA', activo = true, uso_pedagogico = 'EXAMEN_OFICIAL'
-- WHERE materia_id = 'esfm_razonamiento_logico';

COMMIT;

-- ============================================================================
-- VERIFICACIÓN DE ESTADOS EN ESFM RAZONAMIENTO LÓGICO
-- ============================================================================
SELECT materia_id, estado, COUNT(*) AS total
FROM public.preguntas_banco_canonico
WHERE materia_id = 'esfm_razonamiento_logico'
GROUP BY materia_id, estado
ORDER BY estado;
