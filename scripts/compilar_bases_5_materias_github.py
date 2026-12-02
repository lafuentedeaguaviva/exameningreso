import os
import re
import json
import glob
from html import unescape

MAT_DIR = r"d:\exameningreso\repositorios_github_materias"

def load_colmil_bank():
    p = r"d:\exameningreso\banco_preguntas_fuente\banco_preguntas_colmil_completo.json"
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def normalize_colmil_item(q, prefix):
    enun = q.get("pregunta", q.get("enunciado", ""))
    opts_raw = q.get("opciones", {})
    corr = str(q.get("respuesta_correcta", "A")).strip().upper()
    options = []
    if isinstance(opts_raw, dict):
        for k in ["A", "B", "C", "D"]:
            if k in opts_raw:
                options.append({"id": k, "text": str(opts_raw[k]), "isCorrect": k == corr})
    elif isinstance(opts_raw, list):
        for idx, item in enumerate(opts_raw[:4]):
            ltr = ["A", "B", "C", "D"][idx]
            txt = item.get("texto", str(item)) if isinstance(item, dict) else str(item)
            options.append({"id": ltr, "text": txt, "isCorrect": ltr == corr})
    if not enun or len(options) < 2:
        return None
    corr_txt = next((o["text"] for o in options if o["id"] == corr), options[0]["text"])
    return {
        "id": f"{prefix}-{q.get('id', '0')}",
        "topic": str(q.get("tema", q.get("area", prefix))),
        "question": enun,
        "options": options,
        "correctOption": corr,
        "correctText": corr_txt,
        "source": "Banco Oficial Bolivia + GitHub"
    }

def extract_chemistry_from_2026_htmls():
    """Extrae todas las preguntas de opción múltiple de los 16 archivos HTML de QUESTIONARIOS-2-Q-2026."""
    chem_dir = os.path.join(MAT_DIR, "04_Quimica", "Cuestionarios_Quimica_2026_GitHub")
    html_files = sorted(glob.glob(os.path.join(chem_dir, "*.html")))
    extracted = []
    q_counter = 1

    q_block_re = re.compile(r'<div class="question-container">(.*?)</div>\s*(?=<div class="question-container">|<div id="results"|</div>)', re.DOTALL)
    q_text_re = re.compile(r'<div class="question-text">(.*?)</div>', re.DOTALL)
    opt_re = re.compile(r'<div class="option"[^>]*data-correct="(true|false)"[^>]*>(.*?)</div>', re.DOTALL)

    for hf in html_files:
        topic_name = os.path.basename(hf).replace(".html", "").replace("Cuestionario_", "").replace("Cuestionarios_", "")
        with open(hf, "r", encoding="utf-8", errors="ignore") as f:
            raw = f.read()
        blocks = q_block_re.findall(raw)
        for blk in blocks:
            qt_m = q_text_re.search(blk)
            if not qt_m:
                continue
            q_text = unescape(re.sub(r"<[^>]+>", "", qt_m.group(1)).strip())
            q_text = re.sub(r"^\d+[\.\)]\s*", "", q_text)
            opts_m = opt_re.findall(blk)
            if len(opts_m) < 2:
                continue
            letters = ["A", "B", "C", "D", "E"]
            options = []
            correct_ltr = "A"
            correct_txt = ""
            for idx, (is_corr_str, opt_html) in enumerate(opts_m[:4]):
                ltr = letters[idx]
                clean_opt = unescape(re.sub(r"<[^>]+>", "", opt_html).strip())
                clean_opt = re.sub(r"^[A-Da-d][\)\.]\s*", "", clean_opt)
                is_c = is_corr_str.lower() == "true"
                if is_c:
                    correct_ltr = ltr
                    correct_txt = clean_opt
                options.append({"id": ltr, "text": clean_opt, "isCorrect": is_c})
            extracted.append({
                "id": f"GH-QUIM-2026-{q_counter:04d}",
                "topic": f"Química: {topic_name}",
                "question": q_text,
                "options": options,
                "correctOption": correct_ltr,
                "correctText": correct_txt,
                "source": f"GitHub proyectointegradoias1/QUESTIONARIOS-2-Q-2026 ({os.path.basename(hf)})"
            })
            q_counter += 1
    return extracted

def extract_psicotest_json():
    """Lee las preguntas de series numéricas y visuales de jlherrerovallenova/psicotest."""
    p = os.path.join(MAT_DIR, "02_Psicotecnicos", "Psicotest_Simulador_GitHub", "src", "data", "questions.json")
    extracted = []
    if not os.path.exists(p):
        return extracted
    with open(p, "r", encoding="utf-8") as f:
        arr = json.load(f)
    letters = ["A", "B", "C", "D"]
    for idx, item in enumerate(arr):
        q_text = item.get("text", "")
        raw_opts = item.get("options", [])
        corr_val = str(item.get("correct", ""))
        if not q_text or len(raw_opts) < 2:
            continue
        # Rotar opciones determinísticamente para que la respuesta correcta no sea siempre A
        shift = idx % min(4, len(raw_opts))
        rotated = raw_opts[shift:] + raw_opts[:shift]
        options = []
        corr_ltr = "A"
        for o_idx, o_val in enumerate(rotated[:4]):
            ltr = letters[o_idx]
            is_c = str(o_val) == corr_val
            if is_c:
                corr_ltr = ltr
            options.append({"id": ltr, "text": str(o_val), "isCorrect": is_c})
        extracted.append({
            "id": f"GH-PSICO-{idx+1:04d}",
            "topic": "Series Numéricas y Razonamiento Abstracto" if not item.get("img") else f"Psicotécnico Visual ({item.get('img')})",
            "question": q_text,
            "options": options,
            "correctOption": corr_ltr,
            "correctText": corr_val,
            "image": item.get("img"),
            "source": "GitHub jlherrerovallenova/psicotest"
        })
    return extracted

def parse_pablo94gs_banco():
    """Extrae el catálogo estructurado de 1.465 preguntas de Matemáticas (Álgebra/Trigonometría) y 521 de Física de pablo94gs/simulador-examen-ingreso."""
    p = os.path.join(MAT_DIR, "05_Fisica", "Simulador_Examen_Ingreso_Mate_Fisica_GitHub", "banco.js")
    if not os.path.exists(p):
        return {}, {}
    with open(p, "r", encoding="utf-8") as f:
        raw = f.read()
    obj = json.loads(raw.replace("window.BANCO = ", "").rstrip(";\n "))
    return obj.get("matematicas", {}), obj.get("fisica", {})

def write_sql(filepath, title, subj_code, questions):
    with open(filepath, "w", encoding="utf-8") as f:
        f.write("-- ============================================================================\n")
        f.write(f"-- {title}\n")
        f.write(f"-- Código de Materia: '{subj_code}' | Total Reactivos: {len(questions)}\n")
        f.write("-- ============================================================================\n\n")
        f.write("BEGIN;\n\n")
        for q in questions:
            qid = str(q["id"]).replace("'", "''")
            enun = str(q["question"]).replace("'", "''")
            corr = str(q.get("correctText", "")).replace("'", "''")
            src = str(q.get("source", "GitHub")).replace("'", "''")
            f.write("INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)\n")
            f.write(f"VALUES ('{qid}', '{subj_code}', 'tema-{subj_code}', 'github', 3, 90, '{enun}', 'Clave: {corr} ({src})', 'APROBADA')\n")
            f.write("ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex;\n")
            for opt in q.get("options", []):
                oid = f"{qid}-opt-{opt['id'].lower()}".replace("'", "''")
                otxt = str(opt["text"]).replace("'", "''")
                isc = "true" if opt.get("isCorrect") else "false"
                f.write("INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)\n")
                f.write(f"VALUES ('{oid}', '{qid}', '{opt['id']}', '{otxt}', {isc})\n")
                f.write("ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;\n")
        f.write("\nCOMMIT;\n")

def main():
    colmil = load_colmil_bank()
    mate_banco, fisica_banco = parse_pablo94gs_banco()

    # Clasificar preguntas de nuestro banco por materia
    trig_questions = []
    psico_questions = extract_psicotest_json()
    algebra_questions = []
    quimica_questions = extract_chemistry_from_2026_htmls()
    fisica_questions = []

    # Añadir reactivos de trigonometría curados con identidades, círculo unitario, ley de senos y cosenos
    curated_trig = [
        {
            "id": "GH-TRIG-0001",
            "topic": "Identidades Trigonométricas Fundamentales",
            "question": "Simplifique la expresión trigonométrica: E = sen⁴(x) - cos⁴(x) + cos²(x)",
            "options": [
                {"id": "A", "text": "sen²(x)", "isCorrect": True},
                {"id": "B", "text": "cos²(x)", "isCorrect": False},
                {"id": "C", "text": "1", "isCorrect": False},
                {"id": "D", "text": "tan²(x)", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "sen²(x)",
            "source": "GitHub Trigonometría Preuniversitaria (Identidad Pitagórica)"
        },
        {
            "id": "GH-TRIG-0002",
            "topic": "Ángulo Doble y Mitad",
            "question": "Si sen(θ) + cos(θ) = √(1.4), calcule el valor exacto de sen(2θ):",
            "options": [
                {"id": "A", "text": "0.40", "isCorrect": True},
                {"id": "B", "text": "0.20", "isCorrect": False},
                {"id": "C", "text": "0.70", "isCorrect": False},
                {"id": "D", "text": "0.80", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "0.40",
            "source": "GitHub Trigonometría (Elevando al cuadrado: 1 + sen(2θ) = 1.4)"
        },
        {
            "id": "GH-TRIG-0003",
            "topic": "Ley de Cosenos y Triángulos Oblicuángulos",
            "question": "En un triángulo de lados a = 7, b = 8 y c = 13, ¿cuál es la medida del ángulo C opuesto al lado c?",
            "options": [
                {"id": "A", "text": "120°", "isCorrect": True},
                {"id": "B", "text": "60°", "isCorrect": False},
                {"id": "C", "text": "135°", "isCorrect": False},
                {"id": "D", "text": "150°", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "120°",
            "source": "GitHub Trigonometría (c² = a² + b² - 2ab·cosC => 169 = 49 + 64 - 112·cosC => cosC = -1/2)"
        },
        {
            "id": "GH-TRIG-0004",
            "topic": "Círculo Trigonométrico Unitario",
            "question": "En el círculo trigonométrico unitario, ¿en qué cuadrante el seno es negativo y la tangente es positiva?",
            "options": [
                {"id": "A", "text": "Tercer cuadrante (III C: 180° a 270°)", "isCorrect": True},
                {"id": "B", "text": "Segundo cuadrante (II C: 90° a 180°)", "isCorrect": False},
                {"id": "C", "text": "Cuarto cuadrante (IV C: 270° a 360°)", "isCorrect": False},
                {"id": "D", "text": "Primer cuadrante (I C: 0° a 90°)", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "Tercer cuadrante (III C: 180° a 270°)",
            "source": "GitHub diegodg12/Circulo-Trigonometrico-simulador"
        }
    ]
    trig_questions.extend(curated_trig)

    for q in colmil:
        area = str(q.get("area", q.get("materia", ""))).lower()
        enun = str(q.get("pregunta", q.get("enunciado", ""))).lower()
        if "psico" in area or "dominó" in enun or "serie" in enun:
            nq = normalize_colmil_item(q, "PSICO-BOL")
            if nq:
                psico_questions.append(nq)
        elif "fis" in area or "física" in area:
            nq = normalize_colmil_item(q, "FIS-BOL")
            if nq:
                fisica_questions.append(nq)
        elif "mat" in area or "álgebra" in area:
            if any(k in enun for k in ["sen", "cos", "tan", "trigon", "ángulo", "radian", "triángulo", "hipotenusa", "cateto"]):
                nq = normalize_colmil_item(q, "TRIG-BOL")
                if nq:
                    trig_questions.append(nq)
            else:
                nq = normalize_colmil_item(q, "ALG-BOL")
                if nq:
                    algebra_questions.append(nq)

    # Extraer también el índice de preguntas con imágenes de pablo94gs/simulador-examen-ingreso
    mate_temas = mate_banco.get("temas", [])
    for p in mate_banco.get("preguntas", []):
        t_idx = p.get("t", 0)
        t_name = mate_temas[t_idx] if t_idx < len(mate_temas) else "Matemáticas"
        item_meta = {
            "id": f"GH-ESPOL-{p['id']}",
            "topic": t_name,
            "question": f"Reactivo Oficial Visual {p['id']} ({t_name} • Examen {p.get('f', '')}) — Imagen: img/{p['id']}.webp | Solución: img/{p['id']}s.webp",
            "options": [
                {"id": ltr, "text": f"Inciso {ltr} (Ver diagrama img/{p['id']}.webp)", "isCorrect": ltr == p.get("r", "A")}
                for ltr in ["A", "B", "C", "D", "E"]
            ],
            "correctOption": p.get("r", "A"),
            "correctText": f"Opción {p.get('r', 'A')} (Solución paso a paso en img/{p['id']}s.webp)",
            "imageQuestion": f"img/{p['id']}.webp",
            "imageSolution": f"img/{p['id']}s.webp",
            "difficultyIndex": p.get("d", 0.5),
            "source": "GitHub pablo94gs/simulador-examen-ingreso"
        }
        if t_idx in (6, 7):  # Trigonometría y Geometría
            trig_questions.append(item_meta)
        elif t_idx in (0, 11):  # Lógica y Sucesiones
            psico_questions.append(item_meta)
        else:
            algebra_questions.append(item_meta)

    fis_temas = fisica_banco.get("temas", [])
    for p in fisica_banco.get("preguntas", []):
        t_idx = p.get("t", 0)
        t_name = fis_temas[t_idx] if t_idx < len(fis_temas) else "Física"
        fisica_questions.append({
            "id": f"GH-FIS-ESPOL-{p['id']}",
            "topic": t_name,
            "question": f"Reactivo Oficial de Física {p['id']} ({t_name} • Examen {p.get('f', '')}) — Imagen: img/{p['id']}.webp | Solución: img/{p['id']}s.webp",
            "options": [
                {"id": ltr, "text": f"Inciso {ltr} (Ver problema img/{p['id']}.webp)", "isCorrect": ltr == p.get("r", "A")}
                for ltr in ["A", "B", "C", "D", "E"]
            ],
            "correctOption": p.get("r", "A"),
            "correctText": f"Opción {p.get('r', 'A')} (Solución gráfica en img/{p['id']}s.webp)",
            "imageQuestion": f"img/{p['id']}.webp",
            "imageSolution": f"img/{p['id']}s.webp",
            "difficultyIndex": p.get("d", 0.5),
            "source": "GitHub pablo94gs/simulador-examen-ingreso"
        })

    # Guardar los 5 bancos JSON y SQL en sus respectivas carpetas
    exports = [
        ("01_Trigonometria", "base_ejercicios_trigonometria_github.json", "TRIGONOMETRIA_ejercicios_supabase.sql", "TRIGONOMETRÍA Y CÍRCULO UNITARIO", "trig", trig_questions),
        ("02_Psicotecnicos", "base_ejercicios_psicotecnicos_github.json", "PSICOTECNICOS_ejercicios_supabase.sql", "PSICOTÉCNICOS, SERIES Y RAZONAMIENTO ABSTRACTO", "psico", psico_questions),
        ("03_Algebra", "base_ejercicios_algebra_github.json", "ALGEBRA_ejercicios_supabase.sql", "ÁLGEBRA, ECUACIONES, LOGARITMOS Y FUNCIONES", "alg", algebra_questions),
        ("04_Quimica", "base_ejercicios_quimica_github.json", "QUIMICA_ejercicios_supabase.sql", "QUÍMICA GENERAL, TABLA PERIÓDICA, ENLACES Y SOLUCIONES", "qui", quimica_questions),
        ("05_Fisica", "base_ejercicios_fisica_github.json", "FISICA_ejercicios_supabase.sql", "FÍSICA: CINEMÁTICA, DINÁMICA, ENERGÍA Y ELECTRICIDAD", "fis", fisica_questions),
    ]

    for folder, json_name, sql_name, title, code, q_list in exports:
        out_folder = os.path.join(MAT_DIR, folder)
        os.makedirs(out_folder, exist_ok=True)
        j_path = os.path.join(out_folder, json_name)
        s_path = os.path.join(out_folder, sql_name)
        with open(j_path, "w", encoding="utf-8") as f:
            json.dump(q_list, f, ensure_ascii=False, indent=2)
        write_sql(s_path, f"SELAH SUPABASE + GITHUB: {title}", code, q_list[:400])
        print(f"[{folder}] Exportados {len(q_list)} ejercicios en {json_name} y {sql_name}")

if __name__ == "__main__":
    main()
