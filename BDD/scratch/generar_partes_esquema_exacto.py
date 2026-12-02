import os
import json
import re

def escape_sql(text):
    if text is None:
        return "NULL"
    escaped = str(text).replace("'", "''")
    return f"'{escaped}'"

def main():
    # 1. Cargar preguntas de diagnóstico militar (Física, Matemáticas, Psicotécnicos, Historia)
    with open('d:/estudiante/plataforma-gamificada/src/data/preguntasDiagnosticoMilitar.js', 'r', encoding='utf-8') as f:
        diag_text = f.read()

    pattern = re.compile(
        r"id:\s*'(MIL-[A-Z]+-\d+)'[\s\S]*?componente:\s*'([^']+)'[\s\S]*?subcomponente:\s*'([^']+)'[\s\S]*?enunciado:\s*'([^']+)'[\s\S]*?opciones:\s*(\[[^\]]+\])[\s\S]*?correcta:\s*'([^']+)'[\s\S]*?justificacion:\s*'([^']+)'"
    )

    preguntas_diag = []
    for m in pattern.finditer(diag_text):
        qid, comp, sub, enun, opc_str, corr, just = m.groups()
        opcs = []
        opc_matches = re.findall(r"id:\s*'([A-D])',\s*texto:\s*'([^']+)'", opc_str)
        for oid, otext in opc_matches:
            opcs.append({'id': oid, 'texto': otext})
        
        preguntas_diag.append({
            'id': qid,
            'componente': comp,
            'subcomponente': sub,
            'enunciado': enun,
            'opciones': opcs,
            'correcta': corr,
            'justificacion': just
        })

    # 2. Cargar banco completo COLMIL (853 preguntas)
    with open('d:/estudiante/BDD/banco_preguntas_colmil_completo.json', 'r', encoding='utf-8') as f:
        banco_completo = json.load(f)

    todas_preguntas = preguntas_diag + banco_completo
    print(f"Total preguntas para COLMIL: {len(todas_preguntas)}")

    # Mapeo de áreas oficiales COLMIL:
    # (codigo, nombre, descripcion)
    areas_def = [
        ('HIS-CIV', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado'),
        ('GEO', 'Geografía de Bolivia y Universal', 'Geografía física, política, orografía, hidrografía y fronteras'),
        ('LEN', 'Lenguaje y Literatura Oficial', 'Gramática, ortografía RAE, literatura de la Guerra del Chaco y novelas bolivianas'),
        ('FIS', 'Física Aplicada Militar', 'Vectores, Cinemática, Caída Libre, Estática y Dinámica de Fuerzas'),
        ('MAT', 'Matemáticas y Geometría Analítica', 'Álgebra, Cónicas, Trigonometría, Logaritmos y Sistemas de Ecuaciones'),
        ('PSI', 'Razonamiento Psicotécnico y Figuras', 'Series de dominó, matrices progresivas, rotaciones espaciales')
    ]

    def get_area_code(comp):
        c = (comp or '').lower()
        if 'físic' in c or 'fisic' in c: return 'FIS'
        if 'matem' in c: return 'MAT'
        if 'lenguaje' in c or 'literatura' in c: return 'LEN'
        if 'geograf' in c: return 'GEO'
        if 'psicot' in c: return 'PSI'
        return 'HIS-CIV'

    output_dir = 'd:/estudiante/BDD/partes_sql_supabase'
    os.makedirs(output_dir, exist_ok=True)

    # -------------------------------------------------------------
    # 00_colmil_institucion_y_areas.sql
    # -------------------------------------------------------------
    p0_lines = [
        "-- ============================================================================",
        "-- PARTE 00: Catálogo COLMIL e Inserción de Áreas Oficiales (Esquema Exacto 3FN)",
        "-- ============================================================================\n",
        "-- 1. Institución Raíz (id, nombre, tipo, descripcion)",
        "INSERT INTO academico_institucion (id, nombre, tipo, descripcion)",
        "VALUES ('colmil', 'Colegio Militar Cnl. Gualberto Villarroel', 'militar', 'Institución de formación de oficiales de las Fuerzas Armadas')",
        "ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, tipo = EXCLUDED.tipo;\n",
        "-- 2. Áreas de Conocimiento Oficiales",
    ]
    for cod, nom, desc in areas_def:
        p0_lines.append(
            f"INSERT INTO academico_area_conocimiento (institucion_id, codigo, nombre, descripcion)\n"
            f"VALUES ('colmil', {escape_sql(cod)}, {escape_sql(nom)}, {escape_sql(desc)})\n"
            f"ON CONFLICT (institucion_id, codigo) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;"
        )

    p0_path = os.path.join(output_dir, '00_colmil_institucion_y_areas.sql')
    with open(p0_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(p0_lines))
    print(f"Creado: {p0_path}")

    # -------------------------------------------------------------
    # Generar bloques de preguntas en lotes de 150
    # -------------------------------------------------------------
    chunk_size = 150
    total_chunks = (len(todas_preguntas) + chunk_size - 1) // chunk_size

    temas_asegurados = set()

    for i in range(total_chunks):
        chunk = todas_preguntas[i * chunk_size : (i + 1) * chunk_size]
        part_num = i + 1
        start_idx = i * chunk_size + 1
        end_idx = min((i + 1) * chunk_size, len(todas_preguntas))
        part_filename = f"parte_{part_num:02d}_colmil_preguntas_{start_idx}_a_{end_idx}.sql"
        part_path = os.path.join(output_dir, part_filename)

        lines = [
            f"-- ============================================================================",
            f"-- PARTE {part_num} de {total_chunks}: Preguntas COLMIL ({len(chunk)} reactivos: {start_idx} al {end_idx})",
            f"-- ============================================================================\n"
        ]

        for q_global_idx, p in enumerate(chunk, start_idx):
            comp = p.get('componente', 'Historia')
            subcomp = p.get('subcomponente') or comp
            area_code = get_area_code(comp)
            qid = p.get('id', f'COLMIL-GEN-{q_global_idx:03d}')
            enunciado = p.get('enunciado', '')
            correcta = p.get('correcta', 'A')
            justificacion = p.get('justificacion', '')

            # Asegurar tema_disciplina
            tema_key = (area_code, subcomp)
            if tema_key not in temas_asegurados:
                lines.append(
                    f"INSERT INTO academico_tema_disciplina (area_id, nombre, descripcion)\n"
                    f"SELECT id, {escape_sql(subcomp)}, {escape_sql(subcomp)}\n"
                    f"FROM academico_area_conocimiento WHERE institucion_id = 'colmil' AND codigo = {escape_sql(area_code)}\n"
                    f"AND NOT EXISTS (SELECT 1 FROM academico_tema_disciplina WHERE nombre = {escape_sql(subcomp)} AND area_id = academico_area_conocimiento.id);\n"
                )
                temas_asegurados.add(tema_key)

            # Insert en academico_pregunta
            lines.append(
                f"-- Pregunta: {qid}\n"
                f"INSERT INTO academico_pregunta (id, tema_id, enunciado, dificultad, numero_orden, activo)\n"
                f"VALUES (\n"
                f"  {escape_sql(qid)},\n"
                f"  (SELECT t.id FROM academico_tema_disciplina t JOIN academico_area_conocimiento a ON t.area_id = a.id WHERE a.institucion_id = 'colmil' AND a.codigo = {escape_sql(area_code)} AND t.nombre = {escape_sql(subcomp)} LIMIT 1),\n"
                f"  {escape_sql(enunciado)},\n"
                f"  'medio',\n"
                f"  {q_global_idx},\n"
                f"  TRUE\n"
                f")\n"
                f"ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;"
            )

            # Insert en academico_opcion_respuesta
            opciones = p.get('opciones', [])
            for opc in opciones:
                letra = opc.get('id', 'A')
                texto = opc.get('texto', '')
                es_corr = (letra == correcta)
                feedback = escape_sql(justificacion) if es_corr else "NULL"

                lines.append(
                    f"INSERT INTO academico_opcion_respuesta (pregunta_id, letra, texto, es_correcta, feedback_especifico)\n"
                    f"VALUES ({escape_sql(qid)}, {escape_sql(letra)}, {escape_sql(texto)}, {'true' if es_corr else 'false'}, {feedback})\n"
                    f"ON CONFLICT (pregunta_id, letra) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta, feedback_especifico = EXCLUDED.feedback_especifico;"
                )

            # Guía socrática con manzanitas
            guia_manzanas = f"🍎 Piensa con manzanas: En {subcomp}, identifica el dato base sin complicarte y busca la regla directa."
            if 'Física' in comp:
                guia_manzanas = f"🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso."
            elif 'Matemáticas' in comp:
                guia_manzanas = f"🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas."
            elif 'Lenguaje' in comp:
                guia_manzanas = f"🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE."

            guia_descarte = "🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados."
            conclusion = f"💡 Solución Oficial: {justificacion}"

            lines.append(
                f"INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)\n"
                f"VALUES ({escape_sql(qid)}, {escape_sql(guia_manzanas)}, {escape_sql(guia_descarte)}, {escape_sql(conclusion)})\n"
                f"ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;\n"
            )

        with open(part_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(lines))

        size_kb = os.path.getsize(part_path) / 1024
        print(f"Creado: {part_filename} ({len(chunk)} preguntas, {size_kb:.1f} KB)")

if __name__ == '__main__':
    main()
