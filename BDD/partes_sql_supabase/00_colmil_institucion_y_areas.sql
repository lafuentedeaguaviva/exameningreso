-- ============================================================================
-- PARTE 00: Catálogo COLMIL e Inserción de Áreas Oficiales (Esquema Exacto 3FN)
-- ============================================================================

-- 1. Institución Raíz (id, nombre, tipo, descripcion)
INSERT INTO academico_institucion (id, nombre, tipo, descripcion)
VALUES ('colmil', 'Colegio Militar Cnl. Gualberto Villarroel', 'militar', 'Institución de formación de oficiales de las Fuerzas Armadas')
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, tipo = EXCLUDED.tipo;

-- 2. Áreas de Conocimiento Oficiales
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'HIS-CIV', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'GEO', 'Geografía de Bolivia y Universal', 'Geografía física, política, orografía, hidrografía y fronteras')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'LEN', 'Lenguaje y Literatura Oficial', 'Gramática, ortografía RAE, literatura de la Guerra del Chaco y novelas bolivianas')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'FIS', 'Física Aplicada Militar', 'Vectores, Cinemática, Caída Libre, Estática y Dinámica de Fuerzas')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'MAT', 'Matemáticas y Geometría Analítica', 'Álgebra, Cónicas, Trigonometría, Logaritmos y Sistemas de Ecuaciones')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)
VALUES ('colmil', 'PSI', 'Razonamiento Psicotécnico y Figuras', 'Series de dominó, matrices progresivas, rotaciones espaciales')
ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;