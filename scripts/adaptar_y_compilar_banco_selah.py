import glob
import re
import json
import csv
import os

def clean_text(text):
    if not text:
        return ""
    text = text.strip()
    text = text.replace('“', '"').replace('”', '"').replace("‘", "'").replace("’", "'")
    return text

def parse_sql_parts():
    questions = {}
    sql_files = sorted(glob.glob(r'd:\exameningreso\banco_preguntas_fuente\partes_sql_supabase\*.sql'))
    
    for fpath in sql_files:
        content = open(fpath, encoding='utf-8', errors='ignore').read()
        
        # 1. Parse guia socratica
        guias = {}
        guia_matches = re.findall(
            r"INSERT INTO academico_guia_socratica\s*\([^\)]+\)\s*VALUES\s*\(\s*'([^']+)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'((?:''|[^'])*)'",
            content, re.IGNORECASE
        )
        for q_id, refl, pista, conc in guia_matches:
            guias[q_id] = {
                'refl': clean_text(refl.replace("''", "'")),
                'pista': clean_text(pista.replace("''", "'")),
                'conc': clean_text(conc.replace("''", "'"))
            }

        # 2. Parse options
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

        # 3. Parse questions
        q_matches = re.findall(
            r"INSERT INTO academico_pregunta\s*\([^\)]+\)\s*VALUES\s*\(\s*'([^']+)'\s*,\s*'(?:[^']*)'\s*,\s*'([^']+)'\s*,\s*'((?:''|[^'])*)'\s*,\s*'([^']*)'",
            content, re.IGNORECASE
        )
        for q_id, tema_code, enun, dif in q_matches:
            enun_clean = clean_text(enun.replace("''", "'"))
            if not enun_clean or q_id not in options_by_q or q_id in questions:
                continue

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

            topic_formatted = tema_code.replace('tema_colmil_', '').replace('_', ' ').title()

            questions[q_id] = {
                'id': q_id,
                'institutionId': 'colmil-bolivia',
                'subjectCode': subj_code,
                'subjectName': subj_name,
                'topic': topic_formatted,
                'difficultyLevel': 3 if 'media' in dif.lower() else (4 if 'alta' in dif.lower() else 2),
                'questionLatex': enun_clean,
                'trapAnalysis': truco if truco else 'Verifica bien los datos del enunciado y descarta las opciones extremas.',
                'mashal': mashal if mashal else 'Analiza la situación cotidiana correspondiente a este principio.',
                'truco': truco if truco else 'Descarta distractores que exageran o generalizan sin sustento.',
                'options': options_by_q[q_id]
            }

    return questions

def parse_academic_csv():
    questions = {}
    csv_candidates = [
        r'd:\exameningreso\BDD\maestros\repositorio_preguntas_academico_completo(2).csv',
        r'd:\exameningreso\BDD\repositorio_preguntas_academico_completo.csv',
        r'd:\exameningreso\banco_preguntas_fuente\repositorio_preguntas_academico_completo.csv'
    ]
    csv_path = None
    for c in csv_candidates:
        if os.path.exists(c):
            csv_path = c
            break

    if not csv_path:
        return {}
    
    print(f"Loading Maestro/ESFM questions from: {csv_path}")
    
    with open(csv_path, encoding='utf-8-sig', errors='ignore') as f:
        reader = csv.DictReader(f)
        for row in reader:
            qid = row.get('id_pregunta', '').strip()
            comp = row.get('componente', '').strip()
            subcomp = row.get('subcomponente_disciplina', '').strip()
            enun = clean_text(row.get('enunciado', ''))
            
            opt_a = clean_text(row.get('opcion_a', ''))
            opt_b = clean_text(row.get('opcion_b', ''))
            opt_c = clean_text(row.get('opcion_c', ''))
            opt_d = clean_text(row.get('opcion_d', ''))
            correct = row.get('respuesta_correcta', '').strip().upper()
            just = clean_text(row.get('sustento_justificacion', ''))

            if not qid or not enun or not opt_a or not correct:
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

            questions[qid] = {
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
            }
    return questions

def parse_colmil_json():
    questions = {}
    json_path = r'd:\exameningreso\banco_preguntas_fuente\banco_preguntas_colmil_completo.json'
    if not os.path.exists(json_path):
        return {}
    
    with open(json_path, encoding='utf-8', errors='ignore') as f:
        data = json.load(f)
        for item in data:
            qid = item.get('id', '').strip()
            comp = item.get('componente', '').strip()
            subcomp = item.get('subcomponente', '').strip()
            enun = clean_text(item.get('enunciado', ''))
            correct = item.get('correcta', '').strip().upper()
            just = clean_text(item.get('justificacion', ''))
            raw_opts = item.get('opciones', [])

            if not qid or not enun or not raw_opts:
                continue

            subj_code = 'his_bol'
            subj_name = 'Historia y Cívica'
            if 'Geografía' in comp:
                subj_code = 'geo'
                subj_name = 'Geografía de Bolivia'
            elif 'Lenguaje' in comp:
                subj_code = 'leng'
                subj_name = 'Lenguaje y Literatura'

            options = []
            for o in raw_opts:
                lbl = o.get('id', '').strip().upper()
                txt = clean_text(o.get('texto', ''))
                options.append({
                    'label': lbl,
                    'text': txt,
                    'isCorrect': lbl == correct
                })

            questions[qid] = {
                'id': qid,
                'institutionId': 'colmil-bolivia',
                'subjectCode': subj_code,
                'subjectName': subj_name,
                'topic': subcomp if subcomp else comp,
                'difficultyLevel': 3,
                'questionLatex': enun,
                'trapAnalysis': just if just else 'Verifica bien los datos del enunciado y descarta las opciones extremas.',
                'mashal': 'Compara este hecho histórico o geográfico con un mapa o evento clave para fijar la fecha y el lugar.',
                'truco': 'Busca el actor principal y la fecha exacta para no caer en las opciones trampa del examen.',
                'options': options
            }
    return questions

def parse_esfm_ts():
    content = open(r'd:\exameningreso\src\data\esfmData.ts', encoding='utf-8').read()
    start = content.find('export const ESFM_OFFICIAL_QUESTIONS')
    if start == -1:
        return []
    block = content[start:]
    raw_objs = re.findall(r"\{\s*id:\s*'(ESFM-[^']+)',(.*?)\n  \},?", block, re.DOTALL)
    
    parsed = []
    for qid, body in raw_objs:
        area_m = re.search(r"area:\s*'([^']+)'", body)
        area_t_m = re.search(r"areaTitle:\s*'([^']+)'", body)
        enun_m = re.search(r"enunciado:\s*'((?:\\'|[^'])*)'", body)
        corr_m = re.search(r"correcta:\s*'([A-E])'", body)
        just_m = re.search(r"justificacion:\s*'((?:\\'|[^'])*)'", body)
        trampa_m = re.search(r"trampaTipica:\s*'((?:\\'|[^'])*)'", body)

        opts_raw = re.findall(r"\{\s*id:\s*'([A-E])',\s*texto:\s*'((?:\\'|[^'])*)'\s*\}", body)

        if not qid or not enun_m or not corr_m or not opts_raw:
            continue

        corr = corr_m.group(1)
        area = area_m.group(1) if area_m else 'verbal'
        
        subj_code = 'leng'
        subj_name = 'Comprensión Lectora'
        if area == 'ley070':
            subj_code = 'his_bol'
            subj_name = 'Normativa Ley 070'
        elif area == 'logico':
            subj_code = 'mat'
            subj_name = 'Razonamiento Lógico'
        elif area == 'especialidad':
            subj_code = 'leng'
            subj_name = 'Didáctica y Especialidad'

        options = []
        for lbl, txt in opts_raw:
            options.append({
                'label': lbl,
                'text': txt.replace("\\'", "'"),
                'isCorrect': lbl == corr
            })

        parsed.append({
            'id': qid,
            'institutionId': 'esfm-simon-bolivar',
            'subjectCode': subj_code,
            'subjectName': subj_name,
            'topic': area_t_m.group(1) if area_t_m else 'General ESFM',
            'difficultyLevel': 4,
            'questionLatex': enun_m.group(1).replace("\\'", "'"),
            'trapAnalysis': trampa_m.group(1).replace("\\'", "'") if trampa_m else (just_m.group(1).replace("\\'", "'") if just_m else ''),
            'mashal': 'Aplica el principio pedagógico comunitario y analiza con rigor el enunciado.',
            'truco': trampa_m.group(1).replace("\\'", "'") if trampa_m else 'Descarta distractores basados en modelos antiguos.',
            'options': options
        })

    return parsed

def parse_misiones_ts():
    content = open(r'd:\exameningreso\src\data\misionesDidacticasESFM.ts', encoding='utf-8').read()
    raw_misiones = re.findall(r"dia:\s*(\d+),.*?titulo:\s*'([^']+)',.*?areaFoco:\s*'([^']+)',.*?analogia:\s*'((?:\\'|[^'])*)',.*?truco:\s*'((?:\\'|[^'])*)',.*?ejercicioPractica:\s*\{(.*?)\n    \}", content, re.DOTALL)
    
    parsed = []
    for dia, titulo, area, analogia, truco, ej_body in raw_misiones:
        enun_m = re.search(r"enunciado:\s*'((?:\\'|[^'])*)'", ej_body)
        corr_m = re.search(r"correcta:\s*'([A-E])'", ej_body)
        salv_m = re.search(r"salvavidas:\s*'((?:\\'|[^'])*)'", ej_body)
        explic_m = re.search(r"explicacionFinal:\s*'((?:\\'|[^'])*)'", ej_body)

        opts_raw = re.findall(r"\{\s*id:\s*'([A-E])',\s*texto:\s*'((?:\\'|[^'])*)'\s*\}", ej_body)

        if not enun_m or not corr_m or not opts_raw:
            continue

        corr = corr_m.group(1)
        qid = f"ESFM-MISION-{dia.zfill(2)}"

        subj_code = 'leng'
        subj_name = 'Comprensión Lectora'
        if 'Lógico' in area:
            subj_code = 'mat'
            subj_name = 'Razonamiento Lógico'
        elif 'Realidad' in area or 'Historia' in area:
            subj_code = 'his_bol'
            subj_name = 'Historia y Realidad Nacional'

        options = []
        for lbl, txt in opts_raw:
            options.append({
                'label': lbl,
                'text': txt.replace("\\'", "'"),
                'isCorrect': lbl == corr
            })

        parsed.append({
            'id': qid,
            'institutionId': 'esfm-simon-bolivar',
            'subjectCode': subj_code,
            'subjectName': subj_name,
            'topic': f"Misión Didáctica: {titulo}",
            'difficultyLevel': 3,
            'questionLatex': enun_m.group(1).replace("\\'", "'"),
            'trapAnalysis': explic_m.group(1).replace("\\'", "'") if explic_m else 'Aplica el descarte metódico.',
            'mashal': analogia.replace("\\'", "'"),
            'truco': truco.replace("\\'", "'"),
            'options': options
        })

    return parsed

def generate_outputs():
    sql_qs = parse_sql_parts()
    csv_qs = parse_academic_csv()
    json_qs = parse_colmil_json()
    esfm_qs = {q['id']: q for q in parse_esfm_ts()}
    mision_qs = {q['id']: q for q in parse_misiones_ts()}

    # Merge into a single master dictionary
    master = {}
    master.update(json_qs)
    master.update(sql_qs) # SQL has richer socratic guides
    master.update(csv_qs)
    master.update(esfm_qs)
    master.update(mision_qs)

    questions_list = list(master.values())
    print(f"Total unified canonical questions: {len(questions_list)}")

    # 1. GENERATE TypeScript: src/data/bancoPreguntasMaterias.ts
    ts_path = r'd:\exameningreso\src\data\bancoPreguntasMaterias.ts'
    with open(ts_path, 'w', encoding='utf-8') as f:
        f.write("import { QuestionCanonical } from '../types/questions';\n\n")
        f.write("/**\n * BANCO CANÓNICO OFICIAL DE PREGUNTAS POR MATERIA - SELAH\n")
        f.write(f" * Total de reactivos normalizados: {len(questions_list)}\n */\n\n")
        f.write("export const CANONICAL_QUESTIONS_BANK: ReadonlyArray<QuestionCanonical> = [\n")
        
        for q in questions_list:
            f.write("  {\n")
            f.write(f"    id: {json.dumps(q['id'])},\n")
            f.write(f"    institutionId: {json.dumps(q['institutionId'])},\n")
            f.write(f"    subjectCode: {json.dumps(q['subjectCode'])},\n")
            f.write(f"    subjectName: {json.dumps(q['subjectName'])},\n")
            f.write(f"    topic: {json.dumps(q['topic'])},\n")
            f.write(f"    difficultyLevel: {q['difficultyLevel']},\n")
            f.write("    estimatedSeconds: 90,\n")
            f.write(f"    questionLatex: {json.dumps(q['questionLatex'])},\n")
            f.write(f"    trapAnalysis: {json.dumps(q['trapAnalysis'])},\n")
            f.write("    options: [\n")
            for idx, opt in enumerate(q['options']):
                opt_id = f"{q['id']}-opt-{opt['label'].lower()}"
                f.write("      {\n")
                f.write(f"        id: {json.dumps(opt_id)},\n")
                f.write(f"        label: {json.dumps(opt['label'])},\n")
                f.write(f"        textLatex: {json.dumps(opt['text'])},\n")
                f.write(f"        isCorrect: {'true' if opt['isCorrect'] else 'false'},\n")
                f.write(f"        explanationLatex: {json.dumps(q['trapAnalysis'] if opt['isCorrect'] else 'Opción incorrecta según el solucionario oficial.')}\n")
                f.write("      }" + ("," if idx < len(q['options']) - 1 else "") + "\n")
            f.write("    ]\n")
            f.write("  },\n")

        f.write("];\n\n")
        f.write("""export const QuestionBankService = {
  getAllQuestions(): ReadonlyArray<QuestionCanonical> {
    return CANONICAL_QUESTIONS_BANK;
  },

  getQuestionsBySubject(subjectCode: string): ReadonlyArray<QuestionCanonical> {
    return CANONICAL_QUESTIONS_BANK.filter(q => q.subjectCode === subjectCode);
  },

  getQuestionsForCareer(careerId: string, limit: number = 20): ReadonlyArray<QuestionCanonical> {
    // Si la carrera tiene materias asociadas, filtrar por esas materias
    const forInst = CANONICAL_QUESTIONS_BANK.filter(q => q.careerId === careerId || q.institutionId.includes(careerId.split('-')[0]));
    if (forInst.length >= limit) {
      return forInst.slice(0, limit);
    }
    // Retornar muestra balanceada del banco
    return CANONICAL_QUESTIONS_BANK.slice(0, limit);
  },

  getRandomSample(count: number = 10, subjectCode?: string): ReadonlyArray<QuestionCanonical> {
    const pool = subjectCode ? this.getQuestionsBySubject(subjectCode) : CANONICAL_QUESTIONS_BANK;
    if (pool.length <= count) return pool;
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
};
""")
    print(f"Generated {ts_path} successfully!")

    # 2. GENERATE SQL: supabase_banco_preguntas_selah.sql
    sql_path = r'd:\exameningreso\supabase_banco_preguntas_selah.sql'
    with open(sql_path, 'w', encoding='utf-8') as f:
        f.write("-- ============================================================================\n")
        f.write("-- SELAH BANCO CANÓNICO DE PREGUNTAS POR MATERIA (SUPABASE)\n")
        f.write(f"-- Total reactivos cargados: {len(questions_list)}\n")
        f.write("-- ============================================================================\n\n")
        f.write("BEGIN;\n\n")

        # Extract unique topics per subject
        topics_by_subj = {}
        for q in questions_list:
            sc = q['subjectCode']
            top = q['topic']
            if sc not in topics_by_subj:
                topics_by_subj[sc] = set()
            topics_by_subj[sc].add(top)

        f.write("-- 1. INSERTAR TEMAS POR MATERIA\n")
        for sc, tops in topics_by_subj.items():
            for idx, top in enumerate(tops):
                top_id = f"tema-{sc}-{idx+1}"
                top_esc = top.replace("'", "''")
                f.write(f"INSERT INTO public.temas_materia (id, materia_id, nombre, codigo_tema, orden)\n")
                f.write(f"VALUES ('{top_id}', '{sc}', '{top_esc}', 'T{idx+1}', {idx+1})\n")
                f.write(f"ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre;\n")

        f.write("\n-- 2. INSERTAR PREGUNTAS Y OPCIONES\n")
        for q in questions_list:
            qid = q['id'].replace("'", "''")
            sc = q['subjectCode'].replace("'", "''")
            enun = q['questionLatex'].replace("'", "''")
            trap = q['trapAnalysis'].replace("'", "''")
            dif = q['difficultyLevel']
            inst = q['institutionId'].replace("'", "''")

            f.write(f"INSERT INTO public.preguntas_banco_canonico (id, materia_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)\n")
            f.write(f"VALUES ('{qid}', '{sc}', '{inst}', {dif}, 90, '{enun}', '{trap}', 'APROBADA')\n")
            f.write(f"ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex, analisis_trampa = EXCLUDED.analisis_trampa;\n")

            for opt in q['options']:
                opt_id = f"{qid}-opt-{opt['label'].lower()}".replace("'", "''")
                opt_lbl = opt['label']
                opt_txt = opt['text'].replace("'", "''")
                is_c = 'true' if opt['isCorrect'] else 'false'
                f.write(f"INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)\n")
                f.write(f"VALUES ('{opt_id}', '{qid}', '{opt_lbl}', '{opt_txt}', {is_c})\n")
                f.write(f"ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;\n")

        f.write("\nCOMMIT;\n")

    print(f"Generated {sql_path} successfully!")

if __name__ == '__main__':
    generate_outputs()
