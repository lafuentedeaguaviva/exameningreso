import glob
import re
import json
import csv
import os

def clean_text(text):
    if not text:
        return ""
    text = text.strip()
    # Normalize unicode quotes
    text = text.replace('“', '"').replace('”', '"').replace("‘", "'").replace("’", "'")
    return text

def parse_sql_parts():
    questions = []
    # Find all SQL part files
    sql_files = sorted(glob.glob(r'd:\exameningreso\banco_preguntas_fuente\partes_sql_supabase\*.sql'))
    
    # We want to match:
    # INSERT INTO academico_pregunta ... VALUES ('id', 'inst', 'tema', 'enunciado', 'dificultad', num)
    # INSERT INTO academico_guia_socratica ... VALUES ('id', 'mashal', 'truco', 'conclusion')
    # INSERT INTO academico_opcion_respuesta ... VALUES ('opt_id', 'preg_id', 'letra', 'texto', bool)
    
    for fpath in sql_files:
        content = open(fpath, encoding='utf-8', errors='ignore').read()
        
        # Parse questions
        q_matches = re.findall(
            r"INSERT INTO academico_pregunta\s*\([^\)]+\)\s*VALUES\s*\(\s*'([^']+)'\s*,\s*'(?:[^']*)'\s*,\s*'([^']+)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'([^']*)'",
            content, re.IGNORECASE
        )
        
        # Parse socratic guide
        guia_matches = re.findall(
            r"INSERT INTO academico_guia_socratica\s*\([^\)]+\)\s*VALUES\s*\(\s*'([^']+)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'",
            content, re.IGNORECASE
        )
        guias = {}
        for q_id, refl, pista, conc in guia_matches:
            guias[q_id] = {
                'refl': clean_text(refl.replace("''", "'")),
                'pista': clean_text(pista.replace("''", "'")),
                'conc': clean_text(conc.replace("''", "'"))
            }

        # Parse options
        # VALUES ('opt_id', 'preg_id', 'letra', 'texto', true/false)
        opt_matches = re.findall(
            r"INSERT INTO academico_opcion_respuesta\s*\([^\)]+\)\s*VALUES\s*\(\s*'[^']*'\s*,\s*'([^']+)'\s*,\s*'([A-E])'\s*,\s*'((?:''|[^'])*)'\s*,\s*(true|false)",
            content, re.IGNORECASE
        )
        options_by_q = {}
        for q_id, letra, texto, is_corr in opt_matches:
            if q_id not in options_by_q:
                options_by_q[q_id] = []
            options_by_q[q_id].append({
                'label': letra.upper(),
                'text': clean_text(texto.replace("''", "'")),
                'isCorrect': is_corr.lower() == 'true'
            })

        for q_id, tema_code, enun, dif in q_matches:
            enun_clean = clean_text(enun.replace("''", "'"))
            if not enun_clean or q_id not in options_by_q:
                continue
            
            # Map subject
            subj_code = 'his_bol'
            subj_name = 'Historia y Cívica'
            if 'GEO' in q_id or 'geograf' in tema_code.lower():
                subj_code = 'geo'
                subj_name = 'Geografía de Bolivia'
            elif 'LEN' in q_id or 'literat' in tema_code.lower() or 'lengua' in tema_code.lower():
                subj_code = 'leng'
                subj_name = 'Lenguaje y Comunicación'
            elif 'MAT' in q_id or 'algebra' in tema_code.lower() or 'geometria' in tema_code.lower():
                subj_code = 'mat'
                subj_name = 'Matemáticas'
            elif 'FIS' in q_id or 'cinematica' in tema_code.lower() or 'dinamica' in tema_code.lower():
                subj_code = 'fis'
                subj_name = 'Física'
            elif 'PSI' in q_id or 'psico' in tema_code.lower():
                subj_code = 'psi'
                subj_name = 'Psicotécnico'
            elif 'BIO' in q_id or 'biolog' in tema_code.lower():
                subj_code = 'bio'
                subj_name = 'Biología'
            elif 'QUI' in q_id or 'quimic' in tema_code.lower():
                subj_code = 'qui'
                subj_name = 'Química'

            guia = guias.get(q_id, {})
            mashal = guia.get('refl', '').replace('🍎 Piensa con manzanas: ', '').replace('🍎 Principio con Manzanas: ', '')
            truco = guia.get('pista', '').replace('🔎 Truco de descarte en pizarra: ', '').replace('💡 El Truco de Examen: ', '')

            questions.append({
                'id': q_id,
                'institutionId': 'colmil-bolivia',
                'subjectCode': subj_code,
                'subjectName': subj_name,
                'topic': tema_code.replace('tema_colmil_', '').replace('_', ' ').title(),
                'difficultyLevel': 3 if 'media' in dif.lower() else (4 if 'alta' in dif.lower() else 2),
                'questionLatex': enun_clean,
                'trapAnalysis': truco if truco else 'Verifica bien los datos del enunciado y descarta las opciones extremas.',
                'mashal': mashal,
                'truco': truco,
                'options': options_by_q[q_id]
            })

    return questions

def parse_academic_csv():
    questions = []
    csv_path = r'd:\exameningreso\banco_preguntas_fuente\repositorio_preguntas_academico_completo.csv'
    if not os.path.exists(csv_path):
        return []
    
    with open(csv_path, encoding='utf-8', errors='ignore') as f:
        reader = csv.DictReader(f)
        for row in reader:
            qid = row.get('id_pregunta', '').strip()
            comp = row.get('componente', '').strip()
            subcomp = row.get('subcomponente_disciplina', '').strip()
            enun = clean_text(row.get('enunciado', ''))
            
            # Options
            opt_a = clean_text(row.get('opcion_a', ''))
            opt_b = clean_text(row.get('opcion_b', ''))
            opt_c = clean_text(row.get('opcion_c', ''))
            opt_d = clean_text(row.get('opcion_d', ''))
            correct = row.get('respuesta_correcta', '').strip().upper()
            just = clean_text(row.get('sustento_justificacion', ''))

            if not enun or not opt_a or not correct:
                continue

            subj_code = 'leng'
            subj_name = 'Comprensión Lectora'
            if 'Razonamiento' in comp:
                subj_code = 'mat'
                subj_name = 'Razonamiento Lógico'
            elif 'Conocimientos' in comp:
                subj_code = 'his_bol'
                subj_name = 'Conocimientos Generales'
            elif 'Socioemocionales' in comp:
                subj_code = 'psi'
                subj_name = 'Habilidades y Psicotécnico'

            options = [
                {'label': 'A', 'text': opt_a, 'isCorrect': correct == 'A'},
                {'label': 'B', 'text': opt_b, 'isCorrect': correct == 'B'},
                {'label': 'C', 'text': opt_c, 'isCorrect': correct == 'C'},
                {'label': 'D', 'text': opt_d, 'isCorrect': correct == 'D'},
            ]

            questions.append({
                'id': qid,
                'institutionId': 'esfm-bolivia',
                'subjectCode': subj_code,
                'subjectName': subj_name,
                'topic': subcomp if subcomp else comp,
                'difficultyLevel': 3,
                'questionLatex': enun,
                'trapAnalysis': just,
                'mashal': 'Recuerda analizar estrictamente lo fundamentado en el texto oficial sin hacer suposiciones subjetivas.',
                'truco': 'Descarta de inmediato opciones que contengan generalizaciones absolutas como siempre, nunca o todos.',
                'options': options
            })
    return questions

def run():
    sql_qs = parse_sql_parts()
    csv_qs = parse_academic_csv()
    print(f"Parsed {len(sql_qs)} from SQL parts and {len(csv_qs)} from CSV.")

    # Deduplicate by ID
    all_qs = []
    seen = set()
    for q in sql_qs + csv_qs:
        if q['id'] not in seen:
            seen.add(q['id'])
            all_qs.append(q)

    print(f"Total unified unique questions: {len(all_qs)}")

    # Subject breakdown
    from collections import Counter
    breakdown = Counter(q['subjectCode'] for q in all_qs)
    print("Subject breakdown:", breakdown)

if __name__ == '__main__':
    run()
