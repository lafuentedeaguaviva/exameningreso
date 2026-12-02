import os
import re

def main():
    source_path = 'd:/estudiante/BDD/migracion_colmil_completa_3fn.sql'
    output_dir = 'd:/estudiante/BDD/partes_sql_supabase'
    os.makedirs(output_dir, exist_ok=True)

    with open(source_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Encabezado limpio de Institución y Áreas
    header_clean = """-- ============================================================================
-- PARTE 00: Asegurar Institución y Áreas de Conocimiento Oficiales (COLMIL 3FN)
-- ============================================================================

INSERT INTO academico_institucion (id, nombre, sigla, descripcion)
VALUES ('colmil', 'Colegio Militar Cnl. Gualberto Villarroel', 'COLMIL', 'Institución de formación de oficiales del Ejército de Bolivia')
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;

INSERT INTO academico_area_conocimiento (id, codigo, nombre, descripcion)
VALUES 
  ('area_historia_civica_colmil', 'HIS-CIV-COLMIL', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado'),
  ('area_geografia_colmil', 'GEO-COLMIL', 'Geografía de Bolivia y Universal', 'Geografía física, política, orografía, hidrografía y fronteras'),
  ('area_lenguaje_colmil', 'LEN-COLMIL', 'Lenguaje y Literatura Oficial', 'Gramática, ortografía RAE, literatura de la Guerra del Chaco y novelas bolivianas'),
  ('area_fisica_colmil', 'FIS-COLMIL', 'Física Aplicada Militar', 'Vectores, Cinemática, Caída Libre, Estática y Dinámica de Fuerzas'),
  ('area_matematica_colmil', 'MAT-COLMIL', 'Matemáticas y Geometría Analítica', 'Álgebra, Cónicas, Trigonometría, Logaritmos y Sistemas de Ecuaciones'),
  ('area_psicotecnico_colmil', 'PSI-COLMIL', 'Razonamiento Psicotécnico y Figuras', 'Series de dominó, matrices progresivas, rotaciones espaciales')
ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;
"""

    p0_path = os.path.join(output_dir, '00_colmil_institucion_y_areas.sql')
    with open(p0_path, 'w', encoding='utf-8') as f:
        f.write(header_clean)
    print(f"Generado: {p0_path}")

    # Separar únicamente a partir del DO $$ BEGIN
    cuerpo = content.split("DO $$\nBEGIN\n")[1].rsplit("\nEND $$;", 1)[0]

    # Dividir por cada bloque de pregunta o tema
    # Un bloque de pregunta comienza con "  -- Pregunta " o "  -- Asegurar Tema:"
    raw_blocks = re.split(r'\n(?=\s*--(?: Pregunta| Asegurar Tema:))', cuerpo)
    
    # Agrupar preguntas: cada pregunta incluye opcionalmente el tema previo
    preguntas = []
    tema_buffer = ""
    for b in raw_blocks:
        b_strip = b.strip()
        if b_strip.startswith("-- Asegurar Tema:"):
            tema_buffer += b_strip + "\n\n"
        elif b_strip.startswith("-- Pregunta"):
            preguntas.append(tema_buffer + b_strip)
            tema_buffer = ""
        else:
            if b_strip:
                if preguntas:
                    preguntas[-1] += "\n\n" + b_strip
                else:
                    tema_buffer += b_strip + "\n\n"

    print(f"Total preguntas extraídas: {len(preguntas)}")

    # Dividir en 6 partes manejables de ~150 preguntas (~300 KB cada una)
    chunk_size = 160
    total_chunks = (len(preguntas) + chunk_size - 1) // chunk_size

    for i in range(total_chunks):
        chunk = preguntas[i * chunk_size : (i + 1) * chunk_size]
        part_num = i + 1
        start_idx = i * chunk_size + 1
        end_idx = min((i + 1) * chunk_size, len(preguntas))
        part_filename = f"parte_{part_num:02d}_colmil_preguntas_{start_idx}_a_{end_idx}.sql"
        part_path = os.path.join(output_dir, part_filename)

        lines = []
        lines.append(f"-- ============================================================================")
        lines.append(f"-- PARTE {part_num} de {total_chunks}: Preguntas COLMIL ({len(chunk)} reactivos: {start_idx} al {end_idx})")
        lines.append(f"-- ============================================================================\n")
        lines.append("DO $$")
        lines.append("BEGIN\n")

        for item in chunk:
            lines.append(item)
            lines.append("\n")

        lines.append("END $$;")

        with open(part_path, 'w', encoding='utf-8') as f:
            f.write("\n".join(lines))
        
        size_kb = os.path.getsize(part_path) / 1024
        print(f"Creado: {part_filename} ({len(chunk)} preguntas, {size_kb:.1f} KB)")

if __name__ == '__main__':
    main()
