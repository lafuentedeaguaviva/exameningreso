import os
import shutil
from collections import defaultdict
import sys

sys.path.append(r'd:\exameningreso\scripts')
from adaptar_y_compilar_banco_selah import (
    parse_sql_parts,
    parse_academic_csv,
    parse_colmil_json,
    parse_esfm_ts,
    parse_misiones_ts
)

ESFM_LABELS = {
    'leng': ('ESFM_01_comprension_lectora_y_lenguaje.sql', 'Comprensión Lectora, Lenguaje y Didáctica (ESFM)'),
    'mat': ('ESFM_02_razonamiento_logico_matematico.sql', 'Razonamiento Lógico Matemático (ESFM)'),
    'his_bol': ('ESFM_03_conocimientos_generales_y_ley070.sql', 'Conocimientos Generales y Ley 070 (ESFM)'),
    'psi': ('ESFM_04_juicio_situacional_socioemocional.sql', 'Juicio Situacional y Habilidades Socioemocionales (ESFM)')
}

COLMIL_LABELS = {
    'his_bol': ('COLMIL_01_historia_y_civica.sql', 'Historia de Bolivia y Cívica (COLMIL)'),
    'leng': ('COLMIL_02_lenguaje_y_literatura.sql', 'Lenguaje y Literatura (COLMIL)'),
    'geo': ('COLMIL_03_geografia.sql', 'Geografía de Bolivia y Universal (COLMIL)'),
    'mat': ('COLMIL_04_matematicas.sql', 'Matemáticas y Álgebra (COLMIL)'),
    'fis': ('COLMIL_05_fisica.sql', 'Física y Mecánica (COLMIL)'),
    'psi': ('COLMIL_06_psicotecnico.sql', 'Psicotécnico: Dominó y Rotaciones (COLMIL)')
}

def write_sql_file(out_dir, fname, label, sc, prefix_tema, questions):
    fpath = os.path.join(out_dir, fname)
    topics = sorted(list(set(q['topic'] for q in questions)))
    topic_id_map = {t: f"tema-{prefix_tema}-{sc}-{i+1}" for i, t in enumerate(topics)}

    with open(fpath, 'w', encoding='utf-8') as f:
        f.write("-- ============================================================================\n")
        f.write(f"-- SELAH SUPABASE: {label.upper()}\n")
        f.write(f"-- Código de Materia: '{sc}' | Total Reactivos: {len(questions)}\n")
        f.write("-- ============================================================================\n\n")
        f.write("BEGIN;\n\n")

        f.write(f"-- 1. SUBTEMAS DE {label.upper()}\n")
        for idx, t in enumerate(topics):
            tid = topic_id_map[t]
            t_esc = t.replace("'", "''")
            f.write("INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)\n")
            f.write(f"VALUES ('{tid}', '{sc}', '{t_esc}', 'T{idx+1}', {idx+1})\n")
            f.write("ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;\n")

        f.write(f"\n-- 2. PREGUNTAS Y OPCIONES ({len(questions)} reactivos)\n")
        for q in questions:
            qid = q['id'].replace("'", "''")
            tid = topic_id_map[q['topic']]
            enun = q['questionLatex'].replace("'", "''")
            trap = q['trapAnalysis'].replace("'", "''")
            dif = q['difficultyLevel']
            inst = q['institutionId'].replace("'", "''")

            f.write("INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)\n")
            f.write(f"VALUES ('{qid}', '{sc}', '{tid}', '{inst}', {dif}, 90, '{enun}', '{trap}', 'APROBADA')\n")
            f.write("ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa, tema_id = EXCLUDED.tema_id;\n")

            for opt in q['options']:
                opt_id = f"{qid}-opt-{opt['label'].lower()}".replace("'", "''")
                opt_lbl = opt['label']
                opt_txt = opt['text'].replace("'", "''")
                is_c = 'true' if opt['isCorrect'] else 'false'
                f.write("INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)\n")
                f.write(f"VALUES ('{opt_id}', '{qid}', '{opt_lbl}', '{opt_txt}', {is_c})\n")
                f.write("ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;\n")

        f.write("\nCOMMIT;\n")

    size_kb = os.path.getsize(fpath) / 1024
    print(f"Created {prefix_tema}/{fname}: {len(questions)} questions ({size_kb:.1f} KB)")

def export_separated():
    base_dir = r'd:\exameningreso\supabase_por_materias'
    if os.path.exists(base_dir):
        shutil.rmtree(base_dir)
    os.makedirs(base_dir, exist_ok=True)

    # 1. ESFM EXCLUSIVO (CSV Maestros + esfmData + Misiones ESFM)
    esfm_master = {}
    esfm_master.update(parse_academic_csv())
    esfm_master.update({q['id']: q for q in parse_esfm_ts()})
    esfm_master.update({q['id']: q for q in parse_misiones_ts()})

    esfm_by_subj = defaultdict(list)
    for q in esfm_master.values():
        esfm_by_subj[q['subjectCode']].append(q)

    esfm_dir = os.path.join(base_dir, 'ESFM_Maestros')
    os.makedirs(esfm_dir, exist_ok=True)
    for sc, qs in esfm_by_subj.items():
        fname, label = ESFM_LABELS.get(sc, (f'ESFM_{sc}.sql', f'{sc} (ESFM)'))
        write_sql_file(esfm_dir, fname, label, sc, 'esfm', qs)

    # 2. COLMIL EXCLUSIVO (JSON COLMIL + SQL Parts COLMIL)
    colmil_master = {}
    colmil_master.update(parse_colmil_json())
    colmil_master.update(parse_sql_parts())

    colmil_by_subj = defaultdict(list)
    for q in colmil_master.values():
        colmil_by_subj[q['subjectCode']].append(q)

    colmil_dir = os.path.join(base_dir, 'COLMIL_Militar')
    os.makedirs(colmil_dir, exist_ok=True)
    for sc, qs in colmil_by_subj.items():
        fname, label = COLMIL_LABELS.get(sc, (f'COLMIL_{sc}.sql', f'{sc} (COLMIL)'))
        write_sql_file(colmil_dir, fname, label, sc, 'colmil', qs)

if __name__ == '__main__':
    export_separated()
