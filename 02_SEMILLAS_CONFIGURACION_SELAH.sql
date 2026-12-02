-- ============================================================================
-- SELAH PASAU - 02. SEMILLAS MAESTRAS DE CONFIGURACIÓN DEL SISTEMA (v6.6.0)
-- Proyecto: selah
-- Cobertura Nacional Completa:
--   0.A. Roles del sistema (public.roles)
--   0.B. Tipos de institución (public.tipos_institucion)
--   1.   Instituciones matrices, facultades, TODAS las subsedes regionales,
--        las 27 ESFM + 21 Unidades Académicas (UA) y las 9 FATESCIPOL (public.instituciones)
--   2.   Catálogo canónico sin duplicados de materias (public.materias)
--   3.   Exámenes oficiales de admisión y ponderaciones al 100% (examenes_admision + examen_materias)
--   4.   Carreras y especialidades en sedes centrales y subsedes (public.carreras_programas)
-- Instrucción: Ejecutar en el SQL Editor de Supabase después de 01_ESTRUCTURA_SUPABASE_SELAH.sql
-- ============================================================================

BEGIN;

-- ============================================================================
-- 0.A. CATÁLOGO DE ROLES DEL SISTEMA
-- ============================================================================
INSERT INTO public.roles (id, nombre, descripcion)
VALUES
  ('estudiante', 'Estudiante Postulante', 'Acceso al plan de estudio, diagnóstico, retos socráticos y simuladores'),
  ('administrador', 'Administrador del Sistema', 'Gestión completa de catálogo, banco de reactivos, instituciones y reportes'),
  ('revisor', 'Revisor de reactivos', 'Revisión y aprobación de reactivos')
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion;

-- ============================================================================
-- 0.B. CATÁLOGO DE TIPOS DE INSTITUCIÓN (public.tipos_institucion)
-- ============================================================================
INSERT INTO public.tipos_institucion (id, nombre, descripcion)
VALUES
  ('UNIVERSIDAD', 'Universidad', 'Universidades públicas y autónomas del sistema boliviano'),
  ('FACULTAD', 'Facultad', 'Facultades y áreas académicas dependientes de una universidad'),
  ('ESCUELA_NORMAL', 'Escuela Normal (ESFM)', 'Dirección General DGFM y las 27 Escuelas Superiores de Formación de Maestros'),
  ('ACADEMIA_POLICIAL', 'Academia Policial', 'Academia Nacional de Policías y unidades del sistema UNIPOL'),
  ('COLEGIO_MILITAR', 'Colegio Militar', 'Institutos y escuelas de formación militar de las FF.AA.'),
  ('SEDE_REGIONAL', 'Sede Regional / Subsede', 'Subsedes provinciales universitarias, CRUs, FATESCIPOL y Unidades Académicas (UA)'),
  ('INSTITUTO_TECNICO', 'Instituto Técnico', 'Institutos técnicos y tecnológicos superiores')
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  descripcion = EXCLUDED.descripcion;

-- ============================================================================
-- 1. INSTITUCIONES, FACULTADES, NORMALES Y SUBSEDES DE BOLIVIA (public.instituciones)
-- ============================================================================
INSERT INTO public.instituciones (
  id, institucion_padre_id, tipo_institucion, nombre, sigla, departamento, ciudad_o_municipio
) VALUES
  -- --------------------------------------------------------------------------
  -- 1.1. UMSA (LA PAZ) — 13 FACULTADES + 5 SUBSEDES (CRUs)
  -- --------------------------------------------------------------------------
  ('umsa', NULL, 'UNIVERSIDAD', 'Universidad Mayor de San Andrés', 'UMSA', 'LA_PAZ', 'La Paz'),
  ('umsa-fment', 'umsa', 'FACULTAD', 'Facultad de Medicina, Enfermería, Nutrición y Tecnología Médica', 'FMENT', 'LA_PAZ', 'La Paz'),
  ('umsa-fni', 'umsa', 'FACULTAD', 'Facultad de Ingeniería', 'FI-UMSA', 'LA_PAZ', 'La Paz'),
  ('umsa-fcpn', 'umsa', 'FACULTAD', 'Facultad de Ciencias Puras y Naturales', 'FCPN', 'LA_PAZ', 'La Paz'),
  ('umsa-fdcp', 'umsa', 'FACULTAD', 'Facultad de Derecho y Ciencias Políticas', 'FDCP', 'LA_PAZ', 'La Paz'),
  ('umsa-fcef', 'umsa', 'FACULTAD', 'Facultad de Ciencias Económicas y Financieras', 'FCEF', 'LA_PAZ', 'La Paz'),
  ('umsa-fcfb', 'umsa', 'FACULTAD', 'Facultad de Ciencias Farmacéuticas y Bioquímicas', 'FCFB', 'LA_PAZ', 'La Paz'),
  ('umsa-fodo', 'umsa', 'FACULTAD', 'Facultad de Odontología', 'FODO', 'LA_PAZ', 'La Paz'),
  ('umsa-faadu', 'umsa', 'FACULTAD', 'Facultad de Arquitectura, Artes, Diseño y Urbanismo', 'FAADU', 'LA_PAZ', 'La Paz'),
  ('umsa-fhce', 'umsa', 'FACULTAD', 'Facultad de Humanidades y Ciencias de la Educación', 'FHCE', 'LA_PAZ', 'La Paz'),
  ('umsa-fcs', 'umsa', 'FACULTAD', 'Facultad de Ciencias Sociales', 'FCS-UMSA', 'LA_PAZ', 'La Paz'),
  ('umsa-ftec', 'umsa', 'FACULTAD', 'Facultad de Tecnología', 'FTEC', 'LA_PAZ', 'La Paz'),
  ('umsa-fagro', 'umsa', 'FACULTAD', 'Facultad de Agronomía', 'FAGRO', 'LA_PAZ', 'La Paz'),
  ('umsa-fcg', 'umsa', 'FACULTAD', 'Facultad de Ciencias Geológicas', 'FCG', 'LA_PAZ', 'La Paz'),
  -- Subsedes Regionales UMSA (CRU)
  ('umsa-cru-caranavi', 'umsa', 'SEDE_REGIONAL', 'Centro Regional Universitario Caranavi', 'CRU-CAR', 'LA_PAZ', 'Caranavi'),
  ('umsa-cru-achacachi', 'umsa', 'SEDE_REGIONAL', 'Centro Regional Universitario Achacachi', 'CRU-ACH', 'LA_PAZ', 'Achacachi'),
  ('umsa-cru-patacamaya', 'umsa', 'SEDE_REGIONAL', 'Centro Regional Universitario Patacamaya', 'CRU-PAT', 'LA_PAZ', 'Patacamaya'),
  ('umsa-cru-viacha', 'umsa', 'SEDE_REGIONAL', 'Centro Regional Universitario Viacha', 'CRU-VIA', 'LA_PAZ', 'Viacha'),
  ('umsa-cru-san-buenaventura', 'umsa', 'SEDE_REGIONAL', 'Centro Regional Universitario San Buenaventura', 'CRU-SBV', 'LA_PAZ', 'San Buenaventura'),

  -- --------------------------------------------------------------------------
  -- 1.2. UMSS (COCHABAMBA) — FACULTADES + SUBSEDES DESCONCENTRADAS
  -- --------------------------------------------------------------------------
  ('umss', NULL, 'UNIVERSIDAD', 'Universidad Mayor de San Simón', 'UMSS', 'COCHABAMBA', 'Cochabamba'),
  ('umss-fmed', 'umss', 'FACULTAD', 'Facultad de Medicina Aurelio Melean', 'FMED-UMSS', 'COCHABAMBA', 'Cochabamba'),
  ('umss-fcyt', 'umss', 'FACULTAD', 'Facultad de Ciencias y Tecnología', 'FCyT', 'COCHABAMBA', 'Cochabamba'),
  ('umss-fce', 'umss', 'FACULTAD', 'Facultad de Ciencias Económicas', 'FCE-UMSS', 'COCHABAMBA', 'Cochabamba'),
  ('umss-fcjp', 'umss', 'FACULTAD', 'Facultad de Ciencias Jurídicas y Políticas', 'FCJP', 'COCHABAMBA', 'Cochabamba'),
  -- Subsedes UMSS
  ('umss-sub-tropico', 'umss', 'SEDE_REGIONAL', 'Unidad Desconcentrada del Trópico (Valle Sacta)', 'UD-TROP', 'COCHABAMBA', 'Puerto Villarroel - Valle Sacta'),
  ('umss-sub-valle-alto', 'umss', 'SEDE_REGIONAL', 'Unidad Desconcentrada del Valle Alto (Punata)', 'UD-PUN', 'COCHABAMBA', 'Punata'),

  -- --------------------------------------------------------------------------
  -- 1.3. UAGRM (SANTA CRUZ) — FACULTADES + 5 FACULTADES INTEGRALES (SUBSEDES)
  -- --------------------------------------------------------------------------
  ('uagrm', NULL, 'UNIVERSIDAD', 'Universidad Autónoma Gabriel René Moreno', 'UAGRM', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('uagrm-fcsh', 'uagrm', 'FACULTAD', 'Facultad de Ciencias de la Salud Humana', 'FCSH', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('uagrm-ficct', 'uagrm', 'FACULTAD', 'Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones', 'FICCT', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('uagrm-fcet', 'uagrm', 'FACULTAD', 'Facultad de Ciencias Exactas y Tecnología', 'FCET', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('uagrm-fcee', 'uagrm', 'FACULTAD', 'Facultad de Ciencias Económicas y Empresariales', 'FCEE', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  -- Subsedes Provinciales UAGRM
  ('uagrm-finor', 'uagrm', 'SEDE_REGIONAL', 'Facultad Integral del Norte (Subsede Montero)', 'FINOR', 'SANTA_CRUZ', 'Montero'),
  ('uagrm-fich', 'uagrm', 'SEDE_REGIONAL', 'Facultad Integral del Chaco (Subsede Camiri)', 'FICH', 'SANTA_CRUZ', 'Camiri'),
  ('uagrm-fini', 'uagrm', 'SEDE_REGIONAL', 'Facultad Integral de Ichilo (Subsede Yapacaní)', 'FINI', 'SANTA_CRUZ', 'Yapacaní'),
  ('uagrm-faichi', 'uagrm', 'SEDE_REGIONAL', 'Facultad Integral Chiquitana (Subsede San Ignacio de Velasco)', 'FAICHI', 'SANTA_CRUZ', 'San Ignacio de Velasco'),
  ('uagrm-fassa', 'uagrm', 'SEDE_REGIONAL', 'Facultad Integral de los Valles Cruceños (Subsede Vallegrande)', 'FIVC', 'SANTA_CRUZ', 'Vallegrande'),

  -- --------------------------------------------------------------------------
  -- 1.4. UTO (ORURO) — FACULTADES + SUBSEDES PROVINCIALES
  -- --------------------------------------------------------------------------
  ('uto', NULL, 'UNIVERSIDAD', 'Universidad Técnica de Oruro', 'UTO', 'ORURO', 'Oruro'),
  ('uto-fni', 'uto', 'FACULTAD', 'Facultad Nacional de Ingeniería', 'FNI', 'ORURO', 'Oruro'),
  ('uto-fcefa', 'uto', 'FACULTAD', 'Facultad de Ciencias Económicas, Financieras y Administrativas', 'FCEFA', 'ORURO', 'Oruro'),
  ('uto-fcs', 'uto', 'FACULTAD', 'Facultad de Ciencias de la Salud', 'FCS-UTO', 'ORURO', 'Oruro'),
  -- Subsedes UTO
  ('uto-sub-huanuni', 'uto', 'SEDE_REGIONAL', 'Subsede Universitaria Huanuni', 'SUB-HUA', 'ORURO', 'Huanuni'),
  ('uto-sub-challapata', 'uto', 'SEDE_REGIONAL', 'Subsede Universitaria Challapata', 'SUB-CHA', 'ORURO', 'Challapata'),

  -- --------------------------------------------------------------------------
  -- 1.5. USFX (CHUQUISACA) — FACULTADES + SUBSEDES
  -- --------------------------------------------------------------------------
  ('usfx', NULL, 'UNIVERSIDAD', 'Universidad Mayor, Real y Pontificia de San Francisco Xavier de Chuquisaca', 'USFX', 'CHUQUISACA', 'Sucre'),
  ('usfx-fmed', 'usfx', 'FACULTAD', 'Facultad de Medicina', 'FMED-USFX', 'CHUQUISACA', 'Sucre'),
  ('usfx-fdcps', 'usfx', 'FACULTAD', 'Facultad de Derecho, Ciencias Políticas y Sociales', 'FDCPS', 'CHUQUISACA', 'Sucre'),
  ('usfx-ftec', 'usfx', 'FACULTAD', 'Facultad de Ciencia y Tecnología', 'FCyT-USFX', 'CHUQUISACA', 'Sucre'),
  -- Subsedes USFX
  ('usfx-sub-monteagudo', 'usfx', 'SEDE_REGIONAL', 'Subsede Universitaria Monteagudo', 'SUB-MNT', 'CHUQUISACA', 'Monteagudo'),
  ('usfx-sub-camargo', 'usfx', 'SEDE_REGIONAL', 'Subsede Universitaria Camargo', 'SUB-CAM', 'CHUQUISACA', 'Camargo'),

  -- --------------------------------------------------------------------------
  -- 1.6. UATF, UAJMS, UPEA, UABJB, UAP — FACULTADES + SUBSEDES PROVINCIALES
  -- --------------------------------------------------------------------------
  ('uatf', NULL, 'UNIVERSIDAD', 'Universidad Autónoma Tomás Frías', 'UATF', 'POTOSI', 'Potosí'),
  ('uatf-fim', 'uatf', 'FACULTAD', 'Facultad de Ingeniería Minera', 'FIM-UATF', 'POTOSI', 'Potosí'),
  ('uatf-fmed', 'uatf', 'FACULTAD', 'Facultad de Medicina', 'FMED-UATF', 'POTOSI', 'Potosí'),
  ('uatf-sub-uncia', 'uatf', 'SEDE_REGIONAL', 'Subsede Universitaria Uncía', 'SUB-UNC', 'POTOSI', 'Uncía'),
  ('uatf-sub-tupiza', 'uatf', 'SEDE_REGIONAL', 'Subsede Universitaria Tupiza', 'SUB-TUP', 'POTOSI', 'Tupiza'),
  ('uatf-sub-uyuni', 'uatf', 'SEDE_REGIONAL', 'Subsede Universitaria Uyuni', 'SUB-UYU', 'POTOSI', 'Uyuni'),
  ('uatf-sub-villazon', 'uatf', 'SEDE_REGIONAL', 'Subsede Universitaria Villazón', 'SUB-VLZ', 'POTOSI', 'Villazón'),

  ('uajms', NULL, 'UNIVERSIDAD', 'Universidad Autónoma Juan Misael Saracho', 'UAJMS', 'TARIJA', 'Tarija'),
  ('uajms-fcs', 'uajms', 'FACULTAD', 'Facultad de Ciencias de la Salud', 'FCS-UAJMS', 'TARIJA', 'Tarija'),
  ('uajms-figch', 'uajms', 'SEDE_REGIONAL', 'Facultad Integrada del Gran Chaco (Subsede Yacuiba)', 'FIGCH', 'TARIJA', 'Yacuiba'),
  ('uajms-sub-villamontes', 'uajms', 'SEDE_REGIONAL', 'Subsede Universitaria Villa Montes', 'SUB-VMT', 'TARIJA', 'Villa Montes'),
  ('uajms-sub-bermejo', 'uajms', 'SEDE_REGIONAL', 'Subsede Universitaria Bermejo', 'SUB-BMJ', 'TARIJA', 'Bermejo'),

  ('upea', NULL, 'UNIVERSIDAD', 'Universidad Pública de El Alto', 'UPEA', 'LA_PAZ', 'El Alto'),
  ('upea-salud', 'upea', 'FACULTAD', 'Área de Ciencias de la Salud', 'SALUD-UPEA', 'LA_PAZ', 'El Alto'),
  ('upea-ing', 'upea', 'FACULTAD', 'Área de Ciencias y Tecnología / Ingeniería', 'ING-UPEA', 'LA_PAZ', 'El Alto'),
  ('upea-sub-viacha', 'upea', 'SEDE_REGIONAL', 'Sede Descentralizada Viacha', 'UPEA-VIA', 'LA_PAZ', 'Viacha'),
  ('upea-sub-achacachi', 'upea', 'SEDE_REGIONAL', 'Sede Descentralizada Achacachi', 'UPEA-ACH', 'LA_PAZ', 'Achacachi'),
  ('upea-sub-caranavi', 'upea', 'SEDE_REGIONAL', 'Sede Descentralizada Caranavi', 'UPEA-CAR', 'LA_PAZ', 'Caranavi'),
  ('upea-sub-coroico', 'upea', 'SEDE_REGIONAL', 'Sede Descentralizada Coroico', 'UPEA-COR', 'LA_PAZ', 'Coroico'),

  ('uab', NULL, 'UNIVERSIDAD', 'Universidad Autónoma del Beni José Ballivián', 'UABJB', 'BENI', 'Trinidad'),
  ('uab-fcp', 'uab', 'FACULTAD', 'Facultad de Ciencias Pecuarias', 'FCP-UAB', 'BENI', 'Trinidad'),
  ('uab-fcs', 'uab', 'FACULTAD', 'Facultad de Ciencias de la Salud', 'FCS-UAB', 'BENI', 'Trinidad'),
  ('uab-sub-riberalta', 'uab', 'SEDE_REGIONAL', 'Subsede Universitaria Riberalta', 'UAB-RIB', 'BENI', 'Riberalta'),
  ('uab-sub-guayaramerin', 'uab', 'SEDE_REGIONAL', 'Subsede Universitaria Guayaramerín', 'UAB-GUA', 'BENI', 'Guayaramerín'),

  ('uap', NULL, 'UNIVERSIDAD', 'Universidad Amazónica de Pando', 'UAP', 'PANDO', 'Cobija'),
  ('uap-salud', 'uap', 'FACULTAD', 'Área de Ciencias de la Salud', 'SALUD-UAP', 'PANDO', 'Cobija'),
  ('uap-sub-puerto-rico', 'uap', 'SEDE_REGIONAL', 'Subsede Universitaria Puerto Rico', 'UAP-PRI', 'PANDO', 'Puerto Rico'),

  -- --------------------------------------------------------------------------
  -- 1.7. SISTEMA PLURINACIONAL DE FORMACIÓN DE MAESTROS COMPLETO
  --      LAS 27 ESFM OFICIALES + LAS 21 UNIDADES ACADÉMICAS (UA = SUBSEDES)
  -- --------------------------------------------------------------------------
  ('esfm', NULL, 'ESCUELA_NORMAL', 'Dirección General de Formación de Maestros (27 ESFM + UA)', 'ESFM', 'NACIONAL', 'Bolivia'),

  -- Departamento de La Paz (7 ESFM)
  ('esfm-simon-bolivar', 'esfm', 'ESCUELA_NORMAL', 'ESFM Simón Bolívar', 'ESFM-SB', 'LA_PAZ', 'La Paz'),
  ('esfm-antonio-jose-sucre', 'esfm', 'ESCUELA_NORMAL', 'ESFM de Educación Física y Deportes Antonio José de Sucre', 'ESFM-AJS', 'LA_PAZ', 'La Paz'),
  ('esfm-thea', 'esfm', 'ESCUELA_NORMAL', 'ESFM Tecnológico y Humanístico El Alto', 'ESFM-THEA', 'LA_PAZ', 'El Alto'),
  ('esfm-warisata', 'esfm', 'ESCUELA_NORMAL', 'ESFM Warisata', 'ESFM-WAR', 'LA_PAZ', 'Achacachi - Warisata'),
  ('esfm-santiago-huata', 'esfm', 'ESCUELA_NORMAL', 'ESFM Santiago de Huata', 'ESFM-SH', 'LA_PAZ', 'Santiago de Huata'),
  ('esfm-mc-calahumana', 'esfm', 'ESCUELA_NORMAL', 'ESFM Mariscal Andrés de Santa Cruz y Calahumana', 'ESFM-MASC', 'LA_PAZ', 'Caquiaviri'),
  ('esfm-villa-aroma', 'esfm', 'ESCUELA_NORMAL', 'ESFM Villa Aroma', 'ESFM-VA', 'LA_PAZ', 'Sica Sica - Lahuachaca'),

  -- Departamento de Cochabamba (3 ESFM)
  ('esfm-simon-rodriguez', 'esfm', 'ESCUELA_NORMAL', 'ESFM Simón Rodríguez', 'ESFM-SR', 'COCHABAMBA', 'Quillacollo'),
  ('esfm-manuel-ascencio', 'esfm', 'ESCUELA_NORMAL', 'ESFM Manuel Ascencio Villarroel', 'ESFM-MAV', 'COCHABAMBA', 'Paracaya'),
  ('esfm-ismael-montes', 'esfm', 'ESCUELA_NORMAL', 'ESFM Ismael Montes', 'ESFM-IM', 'COCHABAMBA', 'Vacas'),

  -- Departamento de Santa Cruz (4 ESFM)
  ('esfm-enrique-finot', 'esfm', 'ESCUELA_NORMAL', 'ESFM Enrique Finot', 'ESFM-EF', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('esfm-rafael-chavez', 'esfm', 'ESCUELA_NORMAL', 'ESFM Rafael Chávez Ortiz', 'ESFM-RCO', 'SANTA_CRUZ', 'Portachuelo'),
  ('esfm-concepcion', 'esfm', 'ESCUELA_NORMAL', 'ESFM Multiétnica Indígena de Concepción', 'ESFM-MIC', 'SANTA_CRUZ', 'Concepción'),
  ('esfm-plurietnica-camiri', 'esfm', 'ESCUELA_NORMAL', 'ESFM Pluriétnica del Oriente y Chaco', 'ESFM-POC', 'SANTA_CRUZ', 'Camiri'),

  -- Departamento de Oruro (2 ESFM)
  ('esfm-angel-mendoza', 'esfm', 'ESCUELA_NORMAL', 'ESFM Ángel Mendoza Justiniano', 'ESFM-AMJ', 'ORURO', 'Oruro'),
  ('esfm-caracollo', 'esfm', 'ESCUELA_NORMAL', 'ESFM Caracollo', 'ESFM-CAR', 'ORURO', 'Caracollo'),

  -- Departamento de Potosí (4 ESFM)
  ('esfm-eduardo-avaroa', 'esfm', 'ESCUELA_NORMAL', 'ESFM Eduardo Avaroa', 'ESFM-EA', 'POTOSI', 'Potosí'),
  ('esfm-chayanta', 'esfm', 'ESCUELA_NORMAL', 'ESFM Mariscal Andrés de Santa Cruz de Chayanta', 'ESFM-CHA', 'POTOSI', 'Chayanta'),
  ('esfm-jose-david-berrios', 'esfm', 'ESCUELA_NORMAL', 'ESFM José David Berríos', 'ESFM-JDB', 'POTOSI', 'Caiza D'),
  ('esfm-franz-tamayo-llica', 'esfm', 'ESCUELA_NORMAL', 'ESFM Franz Tamayo de Llica', 'ESFM-FTL', 'POTOSI', 'Llica'),

  -- Departamento de Chuquisaca (3 ESFM)
  ('esfm-mariscal-sucre', 'esfm', 'ESCUELA_NORMAL', 'ESFM Mariscal Sucre', 'ESFM-MS', 'CHUQUISACA', 'Sucre'),
  ('esfm-villa-serrano', 'esfm', 'ESCUELA_NORMAL', 'ESFM Franz Tamayo de Villa Serrano', 'ESFM-VS', 'CHUQUISACA', 'Villa Serrano'),
  ('esfm-cororo', 'esfm', 'ESCUELA_NORMAL', 'ESFM Simón Bolívar de Cororo', 'ESFM-COR', 'CHUQUISACA', 'Tarabuco - Cororo'),

  -- Departamento de Tarija (1 ESFM)
  ('esfm-juan-misael', 'esfm', 'ESCUELA_NORMAL', 'ESFM Juan Misael Saracho', 'ESFM-JMS', 'TARIJA', 'Canasmoro - San Lorenzo'),

  -- Departamento del Beni (2 ESFM)
  ('esfm-clara-parada', 'esfm', 'ESCUELA_NORMAL', 'ESFM Clara Parada de Pinto', 'ESFM-CPP', 'BENI', 'Trinidad'),
  ('esfm-riberalta', 'esfm', 'ESCUELA_NORMAL', 'ESFM Riberalta', 'ESFM-RIB', 'BENI', 'Riberalta'),

  -- Departamento de Pando (1 ESFM)
  ('esfm-puerto-rico', 'esfm', 'ESCUELA_NORMAL', 'ESFM Puerto Rico', 'ESFM-PR', 'PANDO', 'Puerto Rico'),

  -- LAS 21 UNIDADES ACADÉMICAS (UA) DEPENDIENTES DE SUS ESFM MATRICES
  -- La Paz (3 UA)
  ('ua-caranavi', 'esfm-simon-bolivar', 'SEDE_REGIONAL', 'Unidad Académica Caranavi', 'UA-CAR', 'LA_PAZ', 'Caranavi'),
  ('ua-ancocagua', 'esfm-mc-calahumana', 'SEDE_REGIONAL', 'Unidad Académica Ancocagua', 'UA-ANC', 'LA_PAZ', 'Pucarani - Ancocagua'),
  ('ua-corpa', 'esfm-mc-calahumana', 'SEDE_REGIONAL', 'Unidad Académica Avelino Siñani de Corpa', 'UA-COR', 'LA_PAZ', 'Jesús de Machaca - Corpa'),
  -- Cochabamba (4 UA)
  ('ua-cercado', 'esfm-simon-rodriguez', 'SEDE_REGIONAL', 'Unidad Académica Cercado', 'UA-CER', 'COCHABAMBA', 'Cochabamba'),
  ('ua-sacaba', 'esfm-simon-rodriguez', 'SEDE_REGIONAL', 'Unidad Académica Sacaba', 'UA-SAC', 'COCHABAMBA', 'Sacaba'),
  ('ua-tarata', 'esfm-simon-rodriguez', 'SEDE_REGIONAL', 'Unidad Académica Tarata', 'UA-TAR', 'COCHABAMBA', 'Tarata'),
  ('ua-villa-tunari', 'esfm-simon-rodriguez', 'SEDE_REGIONAL', 'Unidad Académica Villa Tunari', 'UA-VTU', 'COCHABAMBA', 'Villa Tunari'),
  -- Santa Cruz (3 UA)
  ('ua-vallegrande', 'esfm-enrique-finot', 'SEDE_REGIONAL', 'Unidad Académica Vallegrande', 'UA-VGR', 'SANTA_CRUZ', 'Vallegrande'),
  ('ua-san-julian', 'esfm-rafael-chavez', 'SEDE_REGIONAL', 'Unidad Académica San Julián', 'UA-SJU', 'SANTA_CRUZ', 'San Julián'),
  ('ua-charagua', 'esfm-plurietnica-camiri', 'SEDE_REGIONAL', 'Unidad Académica Multiétnica Charagua', 'UA-CHR', 'SANTA_CRUZ', 'Charagua'),
  -- Oruro (3 UA)
  ('ua-corque', 'esfm-angel-mendoza', 'SEDE_REGIONAL', 'Unidad Académica Corque', 'UA-CRQ', 'ORURO', 'Corque'),
  ('ua-machacamarca', 'esfm-caracollo', 'SEDE_REGIONAL', 'Unidad Académica Machacamarca', 'UA-MCH', 'ORURO', 'Machacamarca'),
  ('ua-pampa-aullagas', 'esfm-caracollo', 'SEDE_REGIONAL', 'Unidad Académica Pampa Aullagas', 'UA-PAU', 'ORURO', 'Pampa Aullagas'),
  -- Potosí (3 UA)
  ('ua-atocha', 'esfm-eduardo-avaroa', 'SEDE_REGIONAL', 'Unidad Académica Atocha', 'UA-ATO', 'POTOSI', 'Atocha'),
  ('ua-sacaca', 'esfm-chayanta', 'SEDE_REGIONAL', 'Unidad Académica San Luis de Sacaca', 'UA-SCC', 'POTOSI', 'Sacaca'),
  ('ua-san-pedro-quemes', 'esfm-franz-tamayo-llica', 'SEDE_REGIONAL', 'Unidad Académica San Pedro de Quemes', 'UA-SPQ', 'POTOSI', 'San Pedro de Quemes'),
  -- Tarija (2 UA)
  ('ua-tarija', 'esfm-juan-misael', 'SEDE_REGIONAL', 'Unidad Académica Tarija', 'UA-TJA', 'TARIJA', 'Tarija'),
  ('ua-gran-chaco', 'esfm-juan-misael', 'SEDE_REGIONAL', 'Unidad Académica Gran Chaco', 'UA-GCH', 'TARIJA', 'Yacuiba - Caiza'),
  -- Beni (1 UA) y Pando (2 UA)
  ('ua-lorenza-congo', 'esfm-clara-parada', 'SEDE_REGIONAL', 'Unidad Académica Multiétnica Lorenza Congo', 'UA-LCG', 'BENI', 'San Ignacio de Moxos'),
  ('ua-cobija', 'esfm-puerto-rico', 'SEDE_REGIONAL', 'Unidad Académica Cobija', 'UA-COB', 'PANDO', 'Cobija'),
  ('ua-filadelfia', 'esfm-puerto-rico', 'SEDE_REGIONAL', 'Unidad Académica Filadelfia', 'UA-FIL', 'PANDO', 'Filadelfia'),

  -- --------------------------------------------------------------------------
  -- 1.8. INSTITUTOS MILITARES (FF.AA.) Y LAS 9 SEDES FATESCIPOL (UNIPOL)
  -- --------------------------------------------------------------------------
  ('colmil', NULL, 'COLEGIO_MILITAR', 'Colegio Militar del Ejército Cnl. Gualberto Villarroel', 'COLMIL', 'LA_PAZ', 'La Paz'),
  ('colmilav', NULL, 'COLEGIO_MILITAR', 'Colegio Militar de Aviación Tte. Edmundo Andrade', 'COLMILAV', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('enm', NULL, 'COLEGIO_MILITAR', 'Escuela Naval Militar Eduardo Abaroa', 'ENM', 'LA_PAZ', 'Caranavi'),
  ('emse', NULL, 'COLEGIO_MILITAR', 'Escuela Militar de Sargentos del Ejército Maximiliano Paredes', 'EMSE', 'COCHABAMBA', 'Tarata'),
  ('emmf', NULL, 'COLEGIO_MILITAR', 'Escuela Militar de Música del Ejército', 'EMME', 'ORURO', 'Viacha - Oruro'),
  ('eta', NULL, 'COLEGIO_MILITAR', 'Escuela Técnica de Aeronáutica Tte. Gral. Germán Busch', 'ETA', 'COCHABAMBA', 'Cochabamba'),

  ('anapol', NULL, 'ACADEMIA_POLICIAL', 'Academia Nacional de Policías (UNIPOL)', 'ANAPOL', 'LA_PAZ', 'La Paz'),
  ('esbapol', NULL, 'ACADEMIA_POLICIAL', 'Facultad Técnica Superior en Ciencias Policiales (FATESCIPOL Nacional)', 'FATESCIPOL', 'NACIONAL', 'Bolivia'),
  -- Las 9 Subsedes Departamentales FATESCIPOL
  ('fatescipol-el-alto', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL El Alto', 'FAT-LPZ', 'LA_PAZ', 'El Alto'),
  ('fatescipol-cbba', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Cochabamba (Colcapirhua)', 'FAT-CBB', 'COCHABAMBA', 'Colcapirhua'),
  ('fatescipol-scz', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Santa Cruz', 'FAT-SCZ', 'SANTA_CRUZ', 'Santa Cruz de la Sierra'),
  ('fatescipol-oruro', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Oruro (Huanuni)', 'FAT-ORU', 'ORURO', 'Huanuni'),
  ('fatescipol-potosi', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Potosí', 'FAT-PTS', 'POTOSI', 'Potosí'),
  ('fatescipol-chuquisaca', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Chuquisaca', 'FAT-CHQ', 'CHUQUISACA', 'Sucre'),
  ('fatescipol-tarija', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Tarija', 'FAT-TJA', 'TARIJA', 'Tarija'),
  ('fatescipol-beni', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Beni (Riberalta / Trinidad)', 'FAT-BEN', 'BENI', 'Trinidad'),
  ('fatescipol-pando', 'esbapol', 'SEDE_REGIONAL', 'FATESCIPOL Pando (Cobija)', 'FAT-PND', 'PANDO', 'Cobija')
ON CONFLICT (id) DO UPDATE SET
  institucion_padre_id = EXCLUDED.institucion_padre_id,
  tipo_institucion = EXCLUDED.tipo_institucion,
  nombre = EXCLUDED.nombre,
  sigla = EXCLUDED.sigla,
  departamento = EXCLUDED.departamento,
  ciudad_o_municipio = EXCLUDED.ciudad_o_municipio;

-- ============================================================================
-- 2. CATÁLOGO CANÓNICO DE MATERIAS (Sin duplicados y 100% compatible con 03_BANCO)
-- ============================================================================
INSERT INTO public.materias (id, nombre, codigo, area_conocimiento, color_hex, icono)
VALUES
  -- Materias Universitarias, Militares y Policiales (100% compatibles con 03_BANCO)
  ('mat', 'Matemáticas y Razonamiento Lógico', 'MAT', 'CIENCIAS_EXACTAS', '#F59E0B', 'Cpu'),
  ('fis', 'Física Mecánica y Aplicada', 'FIS', 'CIENCIAS_EXACTAS', '#8B5CF6', 'Zap'),
  ('qui', 'Química General y Orgánica', 'QUI', 'CIENCIAS_SALUD', '#EC4899', 'FlaskConical'),
  ('bio', 'Biología Celular y Anatomía', 'BIO', 'CIENCIAS_SALUD', '#10B981', 'Activity'),
  ('leng', 'Lenguaje y Comprensión Lectora', 'LEN', 'HUMANIDADES', '#3B82F6', 'BookOpen'),
  ('his_bol', 'Historia de Bolivia, Cívica y Realidad Nacional', 'HIS', 'HUMANIDADES', '#EF4444', 'Globe'),
  ('geo', 'Geografía de Bolivia y Universal', 'GEO', 'HUMANIDADES', '#14B8A6', 'Map'),
  ('psi', 'Psicotécnico, Filosofía y Socioemocional', 'PSI', 'NORMATIVA', '#6366F1', 'Brain'),
  -- Los 4 Componentes Oficiales de las Escuelas Normales ESFM (100% compatibles con 04_ESFM)
  ('esfm_comprension_lectora', 'Comprensión Lectora (ESFM)', 'CL-ESFM', 'HUMANIDADES', '#3B82F6', 'BookOpen'),
  ('esfm_razonamiento_logico', 'Razonamiento Lógico Matemático (ESFM)', 'RL-ESFM', 'CIENCIAS_EXACTAS', '#F59E0B', 'Cpu'),
  ('esfm_conocimientos_generales', 'Conocimientos Generales de la Realidad y Ciencias (ESFM)', 'CG-ESFM', 'HUMANIDADES', '#10B981', 'Globe'),
  ('esfm_habilidades_socioemocionales', 'Habilidades Socioemocionales y Juicio Situacional (ESFM)', 'HS-ESFM', 'NORMATIVA', '#8B5CF6', 'Brain')
ON CONFLICT (id) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  codigo = EXCLUDED.codigo,
  area_conocimiento = EXCLUDED.area_conocimiento,
  color_hex = EXCLUDED.color_hex,
  icono = EXCLUDED.icono;

-- ============================================================================
-- 3. EXÁMENES REALES DE ADMISIÓN Y SUS PONDERACIONES (100%)
-- ============================================================================
INSERT INTO public.examenes_admision (
  id, institucion_id, nombre_examen, modalidad, duracion_minutos, cantidad_preguntas_total
) VALUES
  -- UMSA
  ('exam-umsa-fment', 'umsa-fment', 'PSA / Prefacultativo Ciencias de la Salud UMSA', 'PSA_DIRECTO', 100, 100),
  ('exam-umsa-fni', 'umsa-fni', 'Examen Facultativo de Ingeniería UMSA', 'EXAMEN_UNICO_FACULTAD', 120, 100),
  ('exam-umsa-fcpn', 'umsa-fcpn', 'PSA Ciencias Puras y Naturales UMSA', 'EXAMEN_UNICO_FACULTAD', 100, 100),
  ('exam-umsa-fdcp', 'umsa-fdcp', 'PSA Derecho y Ciencias Políticas UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 100),
  ('exam-umsa-fcef', 'umsa-fcef', 'PSA Ciencias Económicas y Financieras UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 100),
  ('exam-umsa-fcfb', 'umsa-fcfb', 'PSA Bioquímica y Farmacia UMSA', 'PSA_DIRECTO', 90, 100),
  ('exam-umsa-fodo', 'umsa-fodo', 'PSA Odontología UMSA', 'PSA_DIRECTO', 90, 100),
  ('exam-umsa-faadu', 'umsa-faadu', 'PSA Arquitectura y Artes UMSA', 'EXAMEN_UNICO_FACULTAD', 120, 100),
  ('exam-umsa-fhce', 'umsa-fhce', 'PSA Humanidades y Psicología UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 100),
  ('exam-umsa-fcs', 'umsa-fcs', 'PSA Ciencias Sociales UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 100),
  ('exam-umsa-ftec', 'umsa-ftec', 'PSA Facultad de Tecnología UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 90),
  ('exam-umsa-fagro', 'umsa-fagro', 'PSA Agronomía y Centros Regionales UMSA', 'EXAMEN_UNICO_FACULTAD', 90, 90),
  ('exam-umsa-fcg', 'umsa-fcg', 'PSA Ciencias Geológicas UMSA', 'EXAMEN_UNICO_FACULTAD', 100, 100),

  -- UMSS, UAGRM, UTO, USFX y resto de universidades
  ('exam-umss-med', 'umss-fmed', 'Examen de Ingreso Medicina UMSS', 'PSA_DIRECTO', 100, 100),
  ('exam-umss-fcyt', 'umss-fcyt', 'PSA Facultad de Ciencias y Tecnología UMSS', 'EXAMEN_UNICO_FACULTAD', 120, 100),
  ('exam-uagrm-salud', 'uagrm-fcsh', 'PSA Ciencias de la Salud UAGRM', 'PSA_DIRECTO', 90, 40),
  ('exam-uagrm-tec', 'uagrm-ficct', 'PSA Computación, Tecnología y Subsedes UAGRM', 'EXAMEN_UNICO_FACULTAD', 90, 40),
  ('exam-uagrm-eco', 'uagrm-fcee', 'PSA Ciencias Económicas y Subsedes UAGRM', 'EXAMEN_UNICO_FACULTAD', 90, 40),
  ('exam-uto-fni', 'uto-fni', 'Examen Único Facultad Nacional de Ingeniería UTO', 'EXAMEN_UNICO_FACULTAD', 120, 100),
  ('exam-uto-fcefa', 'uto-fcefa', 'Examen Único FCEFA y Subsedes UTO', 'EXAMEN_UNICO_FACULTAD', 90, 60),
  ('exam-uto-salud', 'uto-fcs', 'Examen Admisión Ciencias de la Salud UTO', 'PSA_DIRECTO', 100, 100),
  ('exam-usfx-salud', 'usfx-fmed', 'Examen Admisión Área Salud USFX', 'PSA_DIRECTO', 100, 100),
  ('exam-usfx-soc', 'usfx-fdcps', 'Examen Admisión Área Sociales y Subsedes USFX', 'EXAMEN_UNICO_FACULTAD', 90, 100),
  ('exam-uatf-ing', 'uatf-fim', 'PSA Ingeniería y Subsedes UATF', 'EXAMEN_UNICO_FACULTAD', 120, 100),
  ('exam-uajms-salud', 'uajms-fcs', 'PSA Ciencias de la Salud y Chaco UAJMS', 'PSA_DIRECTO', 90, 100),
  ('exam-upea-salud', 'upea-salud', 'PSA Área Salud y Sedes UPEA', 'PSA_DIRECTO', 90, 100),
  ('exam-uab-pec', 'uab-fcp', 'PSA Ciencias Pecuarias y Subsedes UABJB', 'PSA_DIRECTO', 90, 100),
  ('exam-uap-salud', 'uap-salud', 'PSA Área Salud y Subsedes UAP', 'PSA_DIRECTO', 90, 100),

  -- Escuelas Normales (ESFM + UA) — Examen Único Nacional
  ('exam-esfm-unico', 'esfm', 'Examen Único Nacional de Admisión ESFM y UA (MinEdu)', 'EXAMEN_UNICO_NACIONAL', 120, 100),

  -- Institutos Militares y Policiales
  ('exam-colmil', 'colmil', 'Examen Intelectual de Admisión COLMIL', 'EXAMEN_POR_CARRERA', 120, 100),
  ('exam-colmilav', 'colmilav', 'Examen Intelectual de Admisión COLMILAV', 'EXAMEN_POR_CARRERA', 120, 100),
  ('exam-enm', 'enm', 'Examen Intelectual Escuela Naval Militar', 'EXAMEN_POR_CARRERA', 120, 100),
  ('exam-emse', 'emse', 'Examen de Conocimientos EMSE', 'EXAMEN_POR_CARRERA', 90, 100),
  ('exam-anapol', 'anapol', 'Examen de Conocimientos UNIPOL / ANAPOL', 'EXAMEN_POR_CARRERA', 90, 100),
  ('exam-fatescipol', 'esbapol', 'Examen Nacional de Admisión FATESCIPOL (9 Sedes)', 'EXAMEN_UNICO_NACIONAL', 90, 100)
ON CONFLICT (id) DO UPDATE SET
  institucion_id = EXCLUDED.institucion_id,
  nombre_examen = EXCLUDED.nombre_examen,
  modalidad = EXCLUDED.modalidad,
  duracion_minutos = EXCLUDED.duracion_minutos,
  cantidad_preguntas_total = EXCLUDED.cantidad_preguntas_total;

INSERT INTO public.examen_materias (
  examen_id, materia_id, ponderacion_porcentaje, cantidad_preguntas_examen, orden_en_examen
) VALUES
  ('exam-umsa-fment', 'bio', 35.00, 35, 1),
  ('exam-umsa-fment', 'qui', 30.00, 30, 2),
  ('exam-umsa-fment', 'fis', 20.00, 20, 3),
  ('exam-umsa-fment', 'leng', 15.00, 15, 4),

  ('exam-umsa-fni', 'mat', 40.00, 40, 1),
  ('exam-umsa-fni', 'fis', 35.00, 35, 2),
  ('exam-umsa-fni', 'qui', 25.00, 25, 3),

  ('exam-umsa-fcpn', 'mat', 50.00, 50, 1),
  ('exam-umsa-fcpn', 'fis', 30.00, 30, 2),
  ('exam-umsa-fcpn', 'qui', 20.00, 20, 3),

  ('exam-umsa-fdcp', 'his_bol', 50.00, 50, 1),
  ('exam-umsa-fdcp', 'leng', 30.00, 30, 2),
  ('exam-umsa-fdcp', 'psi', 20.00, 20, 3),

  ('exam-umsa-fcef', 'mat', 45.00, 45, 1),
  ('exam-umsa-fcef', 'leng', 30.00, 30, 2),
  ('exam-umsa-fcef', 'his_bol', 25.00, 25, 3),

  ('exam-umsa-fcfb', 'qui', 40.00, 40, 1),
  ('exam-umsa-fcfb', 'bio', 35.00, 35, 2),
  ('exam-umsa-fcfb', 'mat', 25.00, 25, 3),

  ('exam-umsa-fodo', 'bio', 40.00, 40, 1),
  ('exam-umsa-fodo', 'qui', 30.00, 30, 2),
  ('exam-umsa-fodo', 'fis', 15.00, 15, 3),
  ('exam-umsa-fodo', 'leng', 15.00, 15, 4),

  ('exam-umsa-faadu', 'mat', 45.00, 45, 1),
  ('exam-umsa-faadu', 'psi', 30.00, 30, 2),
  ('exam-umsa-faadu', 'his_bol', 25.00, 25, 3),

  ('exam-umsa-fhce', 'psi', 40.00, 40, 1),
  ('exam-umsa-fhce', 'leng', 35.00, 35, 2),
  ('exam-umsa-fhce', 'bio', 25.00, 25, 3),

  ('exam-umsa-fcs', 'leng', 40.00, 40, 1),
  ('exam-umsa-fcs', 'his_bol', 40.00, 40, 2),
  ('exam-umsa-fcs', 'geo', 20.00, 20, 3),

  ('exam-umsa-ftec', 'mat', 45.00, 40, 1),
  ('exam-umsa-ftec', 'fis', 35.00, 30, 2),
  ('exam-umsa-ftec', 'qui', 20.00, 20, 3),

  ('exam-umsa-fagro', 'bio', 40.00, 35, 1),
  ('exam-umsa-fagro', 'qui', 35.00, 30, 2),
  ('exam-umsa-fagro', 'mat', 25.00, 25, 3),

  ('exam-umsa-fcg', 'mat', 35.00, 35, 1),
  ('exam-umsa-fcg', 'fis', 35.00, 35, 2),
  ('exam-umsa-fcg', 'qui', 30.00, 30, 3),

  ('exam-umss-med', 'bio', 35.00, 35, 1),
  ('exam-umss-med', 'qui', 30.00, 30, 2),
  ('exam-umss-med', 'fis', 20.00, 20, 3),
  ('exam-umss-med', 'leng', 15.00, 15, 4),

  ('exam-umss-fcyt', 'mat', 50.00, 50, 1),
  ('exam-umss-fcyt', 'fis', 25.00, 25, 2),
  ('exam-umss-fcyt', 'qui', 25.00, 25, 3),

  ('exam-uagrm-salud', 'bio', 40.00, 16, 1),
  ('exam-uagrm-salud', 'qui', 30.00, 12, 2),
  ('exam-uagrm-salud', 'fis', 15.00, 6, 3),
  ('exam-uagrm-salud', 'leng', 15.00, 6, 4),

  ('exam-uagrm-tec', 'mat', 35.00, 14, 1),
  ('exam-uagrm-tec', 'fis', 25.00, 10, 2),
  ('exam-uagrm-tec', 'qui', 25.00, 10, 3),
  ('exam-uagrm-tec', 'leng', 15.00, 6, 4),

  ('exam-uagrm-eco', 'mat', 40.00, 16, 1),
  ('exam-uagrm-eco', 'leng', 30.00, 12, 2),
  ('exam-uagrm-eco', 'his_bol', 30.00, 12, 3),

  ('exam-uto-fni', 'mat', 45.00, 45, 1),
  ('exam-uto-fni', 'fis', 35.00, 35, 2),
  ('exam-uto-fni', 'qui', 20.00, 20, 3),

  ('exam-uto-fcefa', 'mat', 40.00, 24, 1),
  ('exam-uto-fcefa', 'leng', 30.00, 18, 2),
  ('exam-uto-fcefa', 'his_bol', 30.00, 18, 3),

  ('exam-uto-salud', 'bio', 40.00, 40, 1),
  ('exam-uto-salud', 'qui', 30.00, 30, 2),
  ('exam-uto-salud', 'fis', 15.00, 15, 3),
  ('exam-uto-salud', 'leng', 15.00, 15, 4),

  ('exam-usfx-salud', 'bio', 35.00, 35, 1),
  ('exam-usfx-salud', 'qui', 35.00, 35, 2),
  ('exam-usfx-salud', 'leng', 15.00, 15, 3),
  ('exam-usfx-salud', 'fis', 15.00, 15, 4),

  ('exam-usfx-soc', 'his_bol', 45.00, 45, 1),
  ('exam-usfx-soc', 'leng', 35.00, 35, 2),
  ('exam-usfx-soc', 'geo', 20.00, 20, 3),

  ('exam-uatf-ing', 'mat', 50.00, 50, 1),
  ('exam-uatf-ing', 'fis', 30.00, 30, 2),
  ('exam-uatf-ing', 'qui', 20.00, 20, 3),

  ('exam-uajms-salud', 'bio', 40.00, 40, 1),
  ('exam-uajms-salud', 'qui', 30.00, 30, 2),
  ('exam-uajms-salud', 'leng', 15.00, 15, 3),
  ('exam-uajms-salud', 'fis', 15.00, 15, 4),

  ('exam-upea-salud', 'bio', 40.00, 40, 1),
  ('exam-upea-salud', 'qui', 30.00, 30, 2),
  ('exam-upea-salud', 'leng', 15.00, 15, 3),
  ('exam-upea-salud', 'fis', 15.00, 15, 4),

  ('exam-uab-pec', 'bio', 40.00, 40, 1),
  ('exam-uab-pec', 'qui', 30.00, 30, 2),
  ('exam-uab-pec', 'leng', 30.00, 30, 3),

  ('exam-uap-salud', 'bio', 40.00, 40, 1),
  ('exam-uap-salud', 'qui', 30.00, 30, 2),
  ('exam-uap-salud', 'leng', 30.00, 30, 3),

  ('exam-esfm-unico', 'esfm_comprension_lectora', 30.00, 30, 1),
  ('exam-esfm-unico', 'esfm_razonamiento_logico', 30.00, 30, 2),
  ('exam-esfm-unico', 'esfm_conocimientos_generales', 30.00, 30, 3),
  ('exam-esfm-unico', 'esfm_habilidades_socioemocionales', 10.00, 10, 4),

  ('exam-colmil', 'his_bol', 25.00, 25, 1),
  ('exam-colmil', 'geo', 20.00, 20, 2),
  ('exam-colmil', 'mat', 20.00, 20, 3),
  ('exam-colmil', 'fis', 20.00, 20, 4),
  ('exam-colmil', 'leng', 15.00, 15, 5),

  ('exam-colmilav', 'mat', 30.00, 30, 1),
  ('exam-colmilav', 'fis', 25.00, 25, 2),
  ('exam-colmilav', 'his_bol', 15.00, 15, 3),
  ('exam-colmilav', 'geo', 15.00, 15, 4),
  ('exam-colmilav', 'leng', 15.00, 15, 5),

  ('exam-enm', 'mat', 25.00, 25, 1),
  ('exam-enm', 'fis', 25.00, 25, 2),
  ('exam-enm', 'his_bol', 25.00, 25, 3),
  ('exam-enm', 'leng', 25.00, 25, 4),

  ('exam-emse', 'his_bol', 35.00, 35, 1),
  ('exam-emse', 'leng', 35.00, 35, 2),
  ('exam-emse', 'mat', 30.00, 30, 3),

  ('exam-anapol', 'mat', 30.00, 30, 1),
  ('exam-anapol', 'leng', 25.00, 25, 2),
  ('exam-anapol', 'his_bol', 25.00, 25, 3),
  ('exam-anapol', 'geo', 20.00, 20, 4),

  ('exam-fatescipol', 'mat', 35.00, 35, 1),
  ('exam-fatescipol', 'his_bol', 35.00, 35, 2),
  ('exam-fatescipol', 'leng', 30.00, 30, 3)
ON CONFLICT (examen_id, materia_id) DO UPDATE SET
  ponderacion_porcentaje = EXCLUDED.ponderacion_porcentaje,
  cantidad_preguntas_examen = EXCLUDED.cantidad_preguntas_examen,
  orden_en_examen = EXCLUDED.orden_en_examen;

-- ============================================================================
-- 4. CARRERAS Y ESPECIALIDADES ACADÉMICAS (SEDES CENTRALES + SUBSEDES)
-- ============================================================================
INSERT INTO public.carreras_programas (
  id, institucion_id, examen_admision_id, nombre_carrera, codigo, grado_academico, puntaje_corte, duracion_examen_minutos, duracion_anios
) VALUES
  -- --------------------------------------------------------------------------
  -- 4.1. UMSA (SEDE CENTRAL + SUBSEDES CRU)
  -- --------------------------------------------------------------------------
  ('umsa-medicina', 'umsa-fment', 'exam-umsa-fment', 'Medicina', 'MED', 'LICENCIATURA', 89.50, 100, 6),
  ('umsa-enfermeria', 'umsa-fment', 'exam-umsa-fment', 'Enfermería', 'ENF', 'LICENCIATURA', 68.00, 90, 5),
  ('umsa-nutricion', 'umsa-fment', 'exam-umsa-fment', 'Nutrición y Dietética', 'NUT', 'LICENCIATURA', 65.00, 90, 5),
  ('umsa-ing-sistemas', 'umsa-fni', 'exam-umsa-fni', 'Ingeniería Electrónica / Sistemas', 'SIS', 'LICENCIATURA', 68.00, 120, 5),
  ('umsa-ing-civil', 'umsa-fni', 'exam-umsa-fni', 'Ingeniería Civil', 'CIV', 'LICENCIATURA', 67.50, 120, 5),
  ('umsa-ing-industrial', 'umsa-fni', 'exam-umsa-fni', 'Ingeniería Industrial', 'IND', 'LICENCIATURA', 66.00, 120, 5),
  ('umsa-ing-quimica', 'umsa-fni', 'exam-umsa-fni', 'Ingeniería Química', 'IQU', 'LICENCIATURA', 63.00, 120, 5),
  ('umsa-informatica', 'umsa-fcpn', 'exam-umsa-fcpn', 'Informática', 'INF', 'LICENCIATURA', 62.00, 100, 5),
  ('umsa-matematica', 'umsa-fcpn', 'exam-umsa-fcpn', 'Matemática', 'MAT', 'LICENCIATURA', 56.00, 100, 5),
  ('umsa-biologia', 'umsa-fcpn', 'exam-umsa-fcpn', 'Biología', 'BIO', 'LICENCIATURA', 58.00, 100, 5),
  ('umsa-derecho', 'umsa-fdcp', 'exam-umsa-fdcp', 'Derecho', 'DER', 'LICENCIATURA', 65.00, 90, 5),
  ('umsa-ciencia-politica', 'umsa-fdcp', 'exam-umsa-fdcp', 'Ciencia Política y Gestión Pública', 'CPG', 'LICENCIATURA', 58.00, 90, 5),
  ('umsa-economia', 'umsa-fcef', 'exam-umsa-fcef', 'Economía', 'ECO', 'LICENCIATURA', 64.00, 90, 5),
  ('umsa-administracion', 'umsa-fcef', 'exam-umsa-fcef', 'Administración de Empresas', 'ADM', 'LICENCIATURA', 63.00, 90, 5),
  ('umsa-contaduria', 'umsa-fcef', 'exam-umsa-fcef', 'Contaduría Pública', 'CPA', 'LICENCIATURA', 62.00, 90, 5),
  ('umsa-bioquimica', 'umsa-fcfb', 'exam-umsa-fcfb', 'Bioquímica y Farmacia', 'BQF', 'LICENCIATURA', 72.00, 90, 5),
  ('umsa-odontologia', 'umsa-fodo', 'exam-umsa-fodo', 'Odontología', 'ODO', 'LICENCIATURA', 75.00, 90, 5),
  ('umsa-arquitectura', 'umsa-faadu', 'exam-umsa-faadu', 'Arquitectura', 'ARQ', 'LICENCIATURA', 66.00, 120, 5),
  ('umsa-diseno-grafico', 'umsa-faadu', 'exam-umsa-faadu', 'Diseño Gráfico', 'DGR', 'LICENCIATURA', 61.00, 100, 5),
  ('umsa-psicologia', 'umsa-fhce', 'exam-umsa-fhce', 'Psicología', 'PSI', 'LICENCIATURA', 69.00, 90, 5),
  ('umsa-linguistica', 'umsa-fhce', 'exam-umsa-fhce', 'Lingüística e Idiomas', 'LIN', 'LICENCIATURA', 62.00, 90, 5),
  ('umsa-comunicacion', 'umsa-fcs', 'exam-umsa-fcs', 'Ciencias de la Comunicación Social', 'COM', 'LICENCIATURA', 63.50, 90, 5),
  ('umsa-construcciones', 'umsa-ftec', 'exam-umsa-ftec', 'Construcciones Civiles', 'CCV', 'TECNICO_SUPERIOR', 57.00, 90, 3),
  ('umsa-agronomia', 'umsa-fagro', 'exam-umsa-fagro', 'Ingeniería Agronómica', 'AGR', 'LICENCIATURA', 55.00, 90, 5),
  ('umsa-geologia', 'umsa-fcg', 'exam-umsa-fcg', 'Ingeniería Geológica', 'GEO', 'LICENCIATURA', 58.00, 100, 5),
  ('umsa-caranavi-agro', 'umsa-cru-caranavi', 'exam-umsa-fagro', 'Ingeniería en Producción Agropecuaria (CRU Caranavi)', 'PCA', 'LICENCIATURA', 52.00, 90, 5),
  ('umsa-achacachi-enfermeria', 'umsa-cru-achacachi', 'exam-umsa-fment', 'Enfermería (CRU Achacachi)', 'ENF', 'LICENCIATURA', 58.00, 90, 5),

  -- --------------------------------------------------------------------------
  -- 4.2. UMSS, UAGRM, UTO, USFX Y RESTO DEL PAÍS (SEDES CENTRALES + SUBSEDES)
  -- --------------------------------------------------------------------------
  ('umss-medicina', 'umss-fmed', 'exam-umss-med', 'Medicina', 'MED', 'LICENCIATURA', 86.00, 100, 6),
  ('umss-ing-sistemas', 'umss-fcyt', 'exam-umss-fcyt', 'Ingeniería de Sistemas', 'SIS', 'LICENCIATURA', 66.50, 120, 5),
  ('umss-ing-civil', 'umss-fcyt', 'exam-umss-fcyt', 'Ingeniería Civil', 'CIV', 'LICENCIATURA', 65.00, 120, 5),
  ('umss-tropico-agro', 'umss-sub-tropico', 'exam-umss-fcyt', 'Ingeniería Tropical Agroindustrial (Subsede Valle Sacta)', 'ITA', 'LICENCIATURA', 54.00, 120, 5),

  ('uagrm-medicina', 'uagrm-fcsh', 'exam-uagrm-salud', 'Medicina Humana', 'MED', 'LICENCIATURA', 84.00, 90, 6),
  ('uagrm-informatica', 'uagrm-ficct', 'exam-uagrm-tec', 'Ingeniería Informática', 'INF', 'LICENCIATURA', 65.00, 90, 5),
  ('uagrm-comercial', 'uagrm-fcee', 'exam-uagrm-eco', 'Ingeniería Comercial', 'ICO', 'LICENCIATURA', 62.00, 90, 5),
  ('uagrm-finor-sistemas', 'uagrm-finor', 'exam-uagrm-tec', 'Ingeniería en Sistemas (FINOR Montero)', 'SIS', 'LICENCIATURA', 60.00, 90, 5),
  ('uagrm-finor-contaduria', 'uagrm-finor', 'exam-uagrm-eco', 'Contaduría Pública (FINOR Montero)', 'CPA', 'LICENCIATURA', 58.00, 90, 5),
  ('uagrm-fich-petrolera', 'uagrm-fich', 'exam-uagrm-tec', 'Ingeniería del Petróleo y Gas Natural (FICH Camiri)', 'PET', 'LICENCIATURA', 59.00, 90, 5),
  ('uagrm-fini-agro', 'uagrm-fini', 'exam-uagrm-tec', 'Ingeniería Agropecuaria (FINI Yapacaní)', 'AGP', 'LICENCIATURA', 55.00, 90, 5),

  ('uto-ing-civil', 'uto-fni', 'exam-uto-fni', 'Ingeniería Civil', 'CIV', 'LICENCIATURA', 64.00, 120, 5),
  ('uto-ing-sistemas', 'uto-fni', 'exam-uto-fni', 'Ingeniería de Sistemas e Informática', 'SIS', 'LICENCIATURA', 63.00, 120, 5),
  ('uto-contaduria', 'uto-fcefa', 'exam-uto-fcefa', 'Contaduría Pública', 'CON', 'LICENCIATURA', 62.00, 90, 5),
  ('uto-economia', 'uto-fcefa', 'exam-uto-fcefa', 'Economía', 'ECO', 'LICENCIATURA', 55.00, 90, 5),
  ('uto-administracion', 'uto-fcefa', 'exam-uto-fcefa', 'Administración de Empresas', 'ADM', 'LICENCIATURA', 58.00, 90, 5),
  ('uto-ing-comercial', 'uto-fcefa', 'exam-uto-fcefa', 'Ingeniería Comercial', 'ICO', 'LICENCIATURA', 60.00, 90, 5),
  ('uto-medicina', 'uto-fcs', 'exam-uto-salud', 'Medicina', 'MED', 'LICENCIATURA', 82.00, 100, 6),
  ('uto-huanuni-contaduria', 'uto-sub-huanuni', 'exam-uto-fcefa', 'Contaduría Pública (Subsede Huanuni)', 'CON', 'LICENCIATURA', 54.00, 90, 5),

  ('usfx-medicina', 'usfx-fmed', 'exam-usfx-salud', 'Medicina', 'MED', 'LICENCIATURA', 88.00, 100, 6),
  ('usfx-derecho', 'usfx-fdcps', 'exam-usfx-soc', 'Derecho', 'DER', 'LICENCIATURA', 68.00, 90, 5),

  ('uatf-ing-minera', 'uatf-fim', 'exam-uatf-ing', 'Ingeniería Minera', 'MIN', 'LICENCIATURA', 60.00, 120, 5),
  ('uatf-tupiza-contaduria', 'uatf-sub-tupiza', 'exam-uatf-ing', 'Contaduría Pública (Subsede Tupiza)', 'CPA', 'LICENCIATURA', 55.00, 120, 5),

  ('uajms-medicina', 'uajms-fcs', 'exam-uajms-salud', 'Medicina', 'MED', 'LICENCIATURA', 83.00, 90, 6),
  ('uajms-yacuiba-enfermeria', 'uajms-figch', 'exam-uajms-salud', 'Enfermería (Subsede Gran Chaco Yacuiba)', 'ENF', 'LICENCIATURA', 62.00, 90, 5),

  ('upea-medicina', 'upea-salud', 'exam-upea-salud', 'Medicina', 'MED', 'LICENCIATURA', 81.00, 90, 6),
  ('uab-veterinaria', 'uab-fcp', 'exam-uab-pec', 'Medicina Veterinaria y Zootecnia', 'MVZ', 'LICENCIATURA', 60.00, 90, 5),
  ('uab-riberalta-enfermeria', 'uab-sub-riberalta', 'exam-uab-pec', 'Enfermería (Subsede Riberalta)', 'ENF', 'LICENCIATURA', 58.00, 90, 5),
  ('uap-medicina', 'uap-salud', 'exam-uap-salud', 'Medicina', 'MED', 'LICENCIATURA', 78.00, 90, 6),

  -- --------------------------------------------------------------------------
  -- 4.3. ESPECIALIDADES EN ESFM Y UNIDADES ACADÉMICAS (UA)
  -- --------------------------------------------------------------------------
  ('esfm-sb-inicial', 'esfm-simon-bolivar', 'exam-esfm-unico', 'Educación Inicial en Familia Comunitaria', 'INIC', 'LICENCIATURA', 78.50, 120, 5),
  ('esfm-sb-primaria', 'esfm-simon-bolivar', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 76.00, 120, 5),
  ('esfm-ajs-edfisica', 'esfm-antonio-jose-sucre', 'exam-esfm-unico', 'Educación Física y Deportes', 'EDFI', 'LICENCIATURA', 74.00, 120, 5),
  ('esfm-thea-sociales', 'esfm-thea', 'exam-esfm-unico', 'Secundaria: Ciencias Sociales', 'SSOC', 'LICENCIATURA', 75.00, 120, 5),
  ('esfm-warisata-primaria', 'esfm-warisata', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 72.00, 120, 5),
  ('esfm-sr-primaria', 'esfm-simon-rodriguez', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 75.00, 120, 5),
  ('esfm-ef-lenguaje', 'esfm-enrique-finot', 'exam-esfm-unico', 'Secundaria: Comunicación y Lenguajes', 'SLEN', 'LICENCIATURA', 74.00, 120, 5),
  ('esfm-mav-biogeo', 'esfm-manuel-ascencio', 'exam-esfm-unico', 'Secundaria: Biología - Geografía', 'SBG', 'LICENCIATURA', 73.00, 120, 5),
  ('esfm-ms-matematica', 'esfm-mariscal-sucre', 'exam-esfm-unico', 'Secundaria: Matemática', 'SMAT', 'LICENCIATURA', 72.00, 120, 5),
  ('esfm-amj-fisqui', 'esfm-angel-mendoza', 'exam-esfm-unico', 'Secundaria: Física - Química', 'SFQ', 'LICENCIATURA', 71.00, 120, 5),
  ('esfm-ea-primaria', 'esfm-eduardo-avaroa', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 72.00, 120, 5),
  ('esfm-jms-inicial', 'esfm-juan-misael', 'exam-esfm-unico', 'Educación Inicial en Familia Comunitaria', 'INIC', 'LICENCIATURA', 73.00, 120, 5),
  ('esfm-cpp-primaria', 'esfm-clara-parada', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 70.00, 120, 5),
  ('esfm-pr-primaria', 'esfm-puerto-rico', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional', 'PRIM', 'LICENCIATURA', 69.00, 120, 5),
  -- Especialidades en Unidades Académicas (UA)
  ('ua-caranavi-primaria', 'ua-caranavi', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional (UA Caranavi)', 'PRIM', 'LICENCIATURA', 70.00, 120, 5),
  ('ua-sacaba-lenguaje', 'ua-sacaba', 'exam-esfm-unico', 'Secundaria: Comunicación y Lenguajes (UA Sacaba)', 'SLEN', 'LICENCIATURA', 73.00, 120, 5),
  ('ua-san-julian-primaria', 'ua-san-julian', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional (UA San Julián)', 'PRIM', 'LICENCIATURA', 70.00, 120, 5),
  ('ua-gran-chaco-primaria', 'ua-gran-chaco', 'exam-esfm-unico', 'Educación Primaria Comunitaria Vocacional (UA Gran Chaco)', 'PRIM', 'LICENCIATURA', 71.00, 120, 5),
  ('ua-cobija-inicial', 'ua-cobija', 'exam-esfm-unico', 'Educación Inicial en Familia Comunitaria (UA Cobija)', 'INIC', 'LICENCIATURA', 70.00, 120, 5),

  -- --------------------------------------------------------------------------
  -- 4.4. CARRERAS MILITARES Y LAS 9 SEDES FATESCIPOL
  -- --------------------------------------------------------------------------
  ('colmil-oficial-ejercito', 'colmil', 'exam-colmil', 'Oficial de Ejército (Ciencias Militares)', 'MIL', 'LICENCIATURA', 75.00, 120, 4),
  ('colmilav-piloto-militar', 'colmilav', 'exam-colmilav', 'Oficial de Aviación (Ciencias y Artes Militares Aeronáuticas)', 'FAB', 'LICENCIATURA', 78.00, 120, 4),
  ('enm-oficial-naval', 'enm', 'exam-enm', 'Oficial Naval (Ciencias y Artes Navales)', 'NAV', 'LICENCIATURA', 72.00, 120, 4),
  ('emse-sargento-ejercito', 'emse', 'exam-emse', 'Sargento de Armas y Servicios del Ejército', 'SGTO', 'TECNICO_SUPERIOR', 65.00, 90, 3),
  ('anapol-oficial-policia', 'anapol', 'exam-anapol', 'Oficial de Policía (Ciencias Policiales)', 'POL', 'LICENCIATURA', 76.00, 90, 4),
  ('fatescipol-sargento-lpz', 'fatescipol-el-alto', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede El Alto)', 'TSP', 'TECNICO_SUPERIOR', 68.00, 90, 2),
  ('fatescipol-sargento-cbb', 'fatescipol-cbba', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Cochabamba)', 'TSP', 'TECNICO_SUPERIOR', 68.00, 90, 2),
  ('fatescipol-sargento-scz', 'fatescipol-scz', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Santa Cruz)', 'TSP', 'TECNICO_SUPERIOR', 68.00, 90, 2),
  ('fatescipol-sargento-oru', 'fatescipol-oruro', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Oruro - Huanuni)', 'TSP', 'TECNICO_SUPERIOR', 66.00, 90, 2),
  ('fatescipol-sargento-pts', 'fatescipol-potosi', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Potosí)', 'TSP', 'TECNICO_SUPERIOR', 66.00, 90, 2),
  ('fatescipol-sargento-chq', 'fatescipol-chuquisaca', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Chuquisaca)', 'TSP', 'TECNICO_SUPERIOR', 67.00, 90, 2),
  ('fatescipol-sargento-tja', 'fatescipol-tarija', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Tarija)', 'TSP', 'TECNICO_SUPERIOR', 66.00, 90, 2),
  ('fatescipol-sargento-ben', 'fatescipol-beni', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Beni)', 'TSP', 'TECNICO_SUPERIOR', 65.00, 90, 2),
  ('fatescipol-sargento-pnd', 'fatescipol-pando', 'exam-fatescipol', 'Técnico Superior en Ciencias Policiales (Sede Pando)', 'TSP', 'TECNICO_SUPERIOR', 65.00, 90, 2)
ON CONFLICT (id) DO UPDATE SET
  institucion_id = EXCLUDED.institucion_id,
  examen_admision_id = EXCLUDED.examen_admision_id,
  nombre_carrera = EXCLUDED.nombre_carrera,
  codigo = EXCLUDED.codigo,
  grado_academico = EXCLUDED.grado_academico,
  puntaje_corte = EXCLUDED.puntaje_corte,
  duracion_examen_minutos = EXCLUDED.duracion_examen_minutos,
  duracion_anios = EXCLUDED.duracion_anios;

-- ============================================================================
-- 5. ARENA NACIONAL DE SIMULACROS COMPETITIVOS POR CUPOS (DOMINGOS 9:00 PM BOLIVIA)
-- ============================================================================
INSERT INTO public.eventos_simulacro_competitivo (
  id, codigo_sala, tipo_evento, titulo, institucion_id, examen_admision_id, carrera_id, cupos_habilitados, cantidad_preguntas, duracion_minutos, fecha_inicio, fecha_cierre, estado
) VALUES
  (
    'torneo-nal-esfm-abierto', NULL, 'ARENA_NACIONAL',
    'Gran Simulacro Nacional ESFM — Disputa de 30 Cupos Oficiales (Domingos 9:00 PM)',
    'esfm', 'exam-esfm-unico', 'esfm-sb-primaria', 30, 20, 35,
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours') AT TIME ZONE 'America/La_Paz',
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours 35 minutes') AT TIME ZONE 'America/La_Paz',
    'PROGRAMADO'
  ),
  (
    'torneo-nal-umsa-med', NULL, 'ARENA_NACIONAL',
    'Arena Nacional Medicina UMSA (FMENT) — Escalafón Top 80 Cupos (Domingos 9:00 PM)',
    'umsa-fment', 'exam-umsa-fment', 'umsa-medicina', 80, 20, 35,
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours') AT TIME ZONE 'America/La_Paz',
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours 35 minutes') AT TIME ZONE 'America/La_Paz',
    'PROGRAMADO'
  ),
  (
    'torneo-nal-umsa-ing', NULL, 'ARENA_NACIONAL',
    'Arena Nacional Ingeniería UMSA (FNI) — Escalafón Top 60 Cupos (Domingos 9:00 PM)',
    'umsa-fni', 'exam-umsa-fni', 'umsa-ing-sistemas', 60, 20, 40,
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours') AT TIME ZONE 'America/La_Paz',
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours 40 minutes') AT TIME ZONE 'America/La_Paz',
    'PROGRAMADO'
  ),
  (
    'torneo-nal-uagrm-psa', NULL, 'ARENA_NACIONAL',
    'Simulacro Abierto PSA UAGRM Salud — Top 75 Cupos (Domingos 9:00 PM)',
    'uagrm-fcsh', 'exam-uagrm-salud', 'uagrm-medicina', 75, 20, 35,
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours') AT TIME ZONE 'America/La_Paz',
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours 35 minutes') AT TIME ZONE 'America/La_Paz',
    'PROGRAMADO'
  ),
  (
    'torneo-nal-anapol-colmil', NULL, 'ARENA_NACIONAL',
    'Escalafón Nacional ANAPOL / FF.AA. — Cuadro de Honor Top 50 (Domingos 9:00 PM)',
    'anapol', 'exam-anapol', 'anapol-oficial-policia', 50, 20, 35,
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours') AT TIME ZONE 'America/La_Paz',
    (date_trunc('week', now() AT TIME ZONE 'America/La_Paz') + interval '6 days 21 hours 35 minutes') AT TIME ZONE 'America/La_Paz',
    'PROGRAMADO'
  )
ON CONFLICT (id) DO UPDATE SET
  titulo = EXCLUDED.titulo,
  cupos_habilitados = EXCLUDED.cupos_habilitados,
  cantidad_preguntas = EXCLUDED.cantidad_preguntas,
  duracion_minutos = EXCLUDED.duracion_minutos,
  fecha_inicio = EXCLUDED.fecha_inicio,
  fecha_cierre = EXCLUDED.fecha_cierre,
  estado = EXCLUDED.estado;

COMMIT;
