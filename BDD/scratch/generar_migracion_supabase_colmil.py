import json
import re

def escape_sql(text):
    if text is None:
        return "NULL"
    # Escapar comillas simples
    escaped = str(text).replace("'", "''")
    return f"'{escaped}'"

def main():
    # 1. Cargar banco completo (853 preguntas)
    with open('d:/estudiante/BDD/banco_preguntas_colmil_completo.json', 'r', encoding='utf-8') as f:
        banco_completo = json.load(f)

    # 2. Cargar preguntas de diagnóstico militar (Física, Matemáticas, Psicotécnicos, Historia)
    # Parsear preguntasDiagnosticoMilitar.js
    with open('d:/estudiante/plataforma-gamificada/src/data/preguntasDiagnosticoMilitar.js', 'r', encoding='utf-8') as f:
        diag_text = f.read()

    # Regex para extraer objetos de preguntas
    # Cada pregunta tiene id: 'MIL-...', componente, subcomponente, enunciado, opciones, correcta, justificacion
    pattern = re.compile(
        r"id:\s*'(MIL-[A-Z]+-\d+)'[\s\S]*?componente:\s*'([^']+)'[\s\S]*?subcomponente:\s*'([^']+)'[\s\S]*?enunciado:\s*'([^']+)'[\s\S]*?opciones:\s*(\[[^\]]+\])[\s\S]*?correcta:\s*'([^']+)'[\s\S]*?justificacion:\s*'([^']+)'"
    )

    preguntas_diag = []
    for m in pattern.finditer(diag_text):
        qid, comp, sub, enun, opc_str, corr, just = m.groups()
        # parse opciones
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

    print(f"Preguntas diagnóstico militar extraídas: {len(preguntas_diag)}")
    print(f"Preguntas banco completo COLMIL: {len(banco_completo)}")

    # Mapeo de áreas de conocimiento y IDs correspondientes en Supabase
    # Institución: 'colmil'
    areas = {
        'Historia y Cívica': ('area_historia_civica_colmil', 'HIS-CIV-COLMIL', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado'),
        'Historia': ('area_historia_civica_colmil', 'HIS-CIV-COLMIL', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado'),
        'Cívica y Doctrina': ('area_historia_civica_colmil', 'HIS-CIV-COLMIL', 'Historia y Cívica Militar', 'Historia de Bolivia, Cívica, Símbolos Patrios y Doctrina de Estado'),
        'Geografía': ('area_geografia_colmil', 'GEO-COLMIL', 'Geografía de Bolivia y Universal', 'Geografía física, política, orografía, hidrografía y fronteras'),
        'Lenguaje y Literatura': ('area_lenguaje_colmil', 'LEN-COLMIL', 'Lenguaje y Literatura Oficial', 'Gramática, ortografía RAE, literatura de la Guerra del Chaco y novelas bolivianas'),
        'Física': ('area_fisica_colmil', 'FIS-COLMIL', 'Física Aplicada Militar', 'Vectores, Cinemática, Caída Libre, Estática y Dinámica de Fuerzas'),
        'Matemáticas': ('area_matematica_colmil', 'MAT-COLMIL', 'Matemáticas y Geometría Analítica', 'Álgebra, Cónicas, Trigonometría, Logaritmos y Sistemas de Ecuaciones'),
        'Psicotécnico y Figuras': ('area_psicotecnico_colmil', 'PSI-COLMIL', 'Razonamiento Psicotécnico y Figuras', 'Series de dominó, matrices progresivas, rotaciones espaciales')
    }

    # Salida SQL
    sql_lines = []
    sql_lines.append("-- ============================================================================")
    sql_lines.append("-- MIGRACIÓN INTEGRAL COLMIL 3FN PARA SUPABASE (HISTORIA, GEOGRAFÍA, LENGUAJE, FÍSICA Y MATEMÁTICAS)")
    sql_lines.append("-- Generado automáticamente para la Plataforma Gamificada de Admisión Militar")
    sql_lines.append("-- Esquema Normalizado 3FN: academico_institucion, academico_area_conocimiento,")
    sql_lines.append("-- academico_tema_disciplina, academico_pregunta, academico_opcion_respuesta, academico_guia_socratica")
    sql_lines.append("-- ============================================================================\n")

    sql_lines.append("-- 1. Asegurar Institución COLMIL")
    sql_lines.append("INSERT INTO academico_institucion (id, nombre, sigla, descripcion)")
    sql_lines.append("VALUES ('colmil', 'Colegio Militar Cnl. Gualberto Villarroel', 'COLMIL', 'Institución de formación de oficiales del Ejército de Bolivia')")
    sql_lines.append("ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;\n")

    sql_lines.append("-- 2. Asegurar Áreas de Conocimiento Oficiales")
    for area_key, (aid, acod, anom, adesc) in areas.items():
        sql_lines.append(f"INSERT INTO academico_area_conocimiento (id, codigo, nombre, descripcion)")
        sql_lines.append(f"VALUES ({escape_sql(aid)}, {escape_sql(acod)}, {escape_sql(anom)}, {escape_sql(adesc)})")
        sql_lines.append(f"ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, descripcion = EXCLUDED.descripcion;")
    sql_lines.append("\n")

    # Temas ya creados para evitar duplicados
    temas_creados = set()

    sql_lines.append("-- 3. Inserción de Preguntas, Guías Socráticas con Manzanas y Opciones 3FN")
    sql_lines.append("DO $$")
    sql_lines.append("BEGIN\n")

    # Juntar preguntas
    todas_preguntas = []
    # Primero las de diagnóstico militar (Física, Matemáticas, Psicotécnicos)
    for p in preguntas_diag:
        todas_preguntas.append(p)
    # Luego el banco completo (Historia 332, Geografía 221, Lenguaje 300)
    for p in banco_completo:
        todas_preguntas.append(p)

    print(f"Total acumulado a generar en SQL: {len(todas_preguntas)}")

    for idx, p in enumerate(todas_preguntas, 1):
        comp = p.get('componente', 'Historia y Cívica')
        area_info = areas.get(comp, areas['Historia y Cívica'])
        area_id = area_info[0]

        subcomp = p.get('subcomponente') or comp
        # Generar tema_id sanitizado
        subcomp_clean = re.sub(r'[^a-zA-Z0-9]', '_', subcomp.lower()).strip('_')
        tema_id = f"tema_colmil_{subcomp_clean}"[:50]

        if tema_id not in temas_creados:
            sql_lines.append(f"  -- Asegurar Tema: {subcomp}")
            sql_lines.append(f"  INSERT INTO academico_tema_disciplina (id, area_id, nombre)")
            sql_lines.append(f"  VALUES ({escape_sql(tema_id)}, {escape_sql(area_id)}, {escape_sql(subcomp)})")
            sql_lines.append(f"  ON CONFLICT (id) DO NOTHING;\n")
            temas_creados.add(tema_id)

        qid = p.get('id', f'COLMIL-GEN-{idx:03d}')
        enunciado = p.get('enunciado', '')
        dificultad = p.get('dificultad', 'Media')
        justificacion = p.get('justificacion', '')
        correcta = p.get('correcta', 'A')

        # Guía Socrática con Manzanitas pedagógica
        guia_manzanas = f"🍎 Piensa con manzanas: En {subcomp}, identifica el dato base sin complicarte y busca la regla directa."
        if 'Física' in comp:
            guia_manzanas = f"🍎 Explicado con manzanas (Física): Aplica la ley de equilibrio o descomposición vectorial paso a paso."
        elif 'Matemáticas' in comp:
            guia_manzanas = f"🍎 Explicado con manzanas (Matemáticas): Analiza coeficientes y fórmulas notables antes de operar a ciegas."
        elif 'Lenguaje' in comp:
            guia_manzanas = f"🍎 Explicado con manzanas (Lenguaje): Verifica las reglas gramaticales y ortográficas oficiales de la RAE."

        guia_descarte = "🔎 Truco de descarte en pizarra: Tacha los distractores que exageran o introducen datos inventados."
        conclusion = f"💡 Solución Oficial: {justificacion}"

        # Insert pregunta
        sql_lines.append(f"  -- Pregunta {qid}")
        sql_lines.append(f"  INSERT INTO academico_pregunta (id, institucion_id, tema_id, enunciado, dificultad, numero_orden)")
        sql_lines.append(f"  VALUES ({escape_sql(qid)}, 'colmil', {escape_sql(tema_id)}, {escape_sql(enunciado)}, {escape_sql(dificultad)}, {idx})")
        sql_lines.append(f"  ON CONFLICT (id) DO UPDATE SET enunciado = EXCLUDED.enunciado, tema_id = EXCLUDED.tema_id;\n")

        # Insert guia socratica
        sql_lines.append(f"  INSERT INTO academico_guia_socratica (pregunta_id, pregunta_reflexion, pista_descarte, conclusion_didactica)")
        sql_lines.append(f"  VALUES ({escape_sql(qid)}, {escape_sql(guia_manzanas)}, {escape_sql(guia_descarte)}, {escape_sql(conclusion)})")
        sql_lines.append(f"  ON CONFLICT (pregunta_id) DO UPDATE SET pregunta_reflexion = EXCLUDED.pregunta_reflexion, pista_descarte = EXCLUDED.pista_descarte, conclusion_didactica = EXCLUDED.conclusion_didactica;\n")

        # Insert opciones
        opciones = p.get('opciones', [])
        for opc in opciones:
            letra = opc.get('id', 'A')
            texto = opc.get('texto', '')
            es_corr = (letra == correcta)
            opc_id = f"{qid}-OP-{letra}"

            sql_lines.append(f"  INSERT INTO academico_opcion_respuesta (id, pregunta_id, letra, texto, es_correcta)")
            sql_lines.append(f"  VALUES ({escape_sql(opc_id)}, {escape_sql(qid)}, {escape_sql(letra)}, {escape_sql(texto)}, {'true' if es_corr else 'false'})")
            sql_lines.append(f"  ON CONFLICT (id) DO UPDATE SET texto = EXCLUDED.texto, es_correcta = EXCLUDED.es_correcta;")

        sql_lines.append("")

    sql_lines.append("END $$;\n")
    sql_lines.append("-- FIN DE MIGRACIÓN COLMIL 3FN")

    output_path = 'd:/estudiante/BDD/migracion_colmil_completa_3fn.sql'
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(sql_lines))

    print(f"Archivo generado con éxito en: {output_path} ({len(sql_lines)} líneas)")

if __name__ == '__main__':
    main()
