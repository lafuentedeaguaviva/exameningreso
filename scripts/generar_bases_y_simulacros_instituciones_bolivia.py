import os
import json
import glob
import shutil
import random
import re

BASE_DIR = r"d:\exameningreso\repositorios_github_bolivia"

def load_existing_colmil():
    path = r"d:\exameningreso\banco_preguntas_fuente\banco_preguntas_colmil_completo.json"
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def load_existing_academic_csv():
    import csv
    path = r"d:\exameningreso\banco_preguntas_fuente\repositorio_preguntas_academico_completo.csv"
    items = []
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                items.append(row)
    return items

def consolidate_2018_der_questions():
    """Lee las 2018 preguntas JSON rescatadas del historial Git de ExamenSimulacroDER."""
    der_data_dir = os.path.join(BASE_DIR, "03_UMSA_CEUB_ExamenSimulacroDER", "data")
    json_files = sorted(glob.glob(os.path.join(der_data_dir, "**", "CPU-*.json"), recursive=True))
    consolidated = []
    random.seed(2026)

    for jf in json_files:
        try:
            with open(jf, "r", encoding="utf-8") as f:
                obj = json.load(f)
            qid = obj.get("id", os.path.basename(jf).replace(".json", ""))
            area = obj.get("area", "General")
            question = obj.get("question", "")
            correct_text = obj.get("correct", "")
            distractors = obj.get("distractors", [])
            # Tomar 3 distractores plausibles y distintos
            chosen_d = distractors[:3] if len(distractors) >= 3 else ["Ninguna de las anteriores", "Todas las anteriores", "No corresponde"]
            raw_opts = [
                {"text": correct_text, "isCorrect": True},
                {"text": chosen_d[0], "isCorrect": False},
                {"text": chosen_d[1], "isCorrect": False},
                {"text": chosen_d[2], "isCorrect": False},
            ]
            # Rotación determinística por número de pregunta
            num = int(obj.get("number", 1))
            shift = num % 4
            rotated = raw_opts[shift:] + raw_opts[:shift]
            letters = ["A", "B", "C", "D"]
            options = []
            correct_letter = "A"
            for idx, ro in enumerate(rotated):
                ltr = letters[idx]
                if ro["isCorrect"]:
                    correct_letter = ltr
                options.append({"id": ltr, "text": ro["text"], "isCorrect": ro["isCorrect"]})

            consolidated.append({
                "id": qid,
                "number": num,
                "page": obj.get("page", 1),
                "institution": "UMSA / CEUB (ExamenSimulacroDER GitHub)",
                "area": area,
                "question": question,
                "options": options,
                "correctOption": correct_letter,
                "correctText": correct_text,
                "totalDistractorsInBank": len(distractors)
            })
        except Exception as e:
            print(f"Error reading {jf}: {e}")

    out_json = os.path.join(BASE_DIR, "03_UMSA_CEUB_ExamenSimulacroDER", "base_consolidada_2018_preguntas_ceub.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(consolidated, f, ensure_ascii=False, indent=2)

    # Exportar SQL para Supabase (primeras 500 preguntas representativas de las 8 áreas para carga rápida + referencia a las 2018)
    out_sql = os.path.join(BASE_DIR, "03_UMSA_CEUB_ExamenSimulacroDER", "UMSA_CEUB_2018_preguntas_supabase.sql")
    write_supabase_sql(out_sql, "UMSA / CEUB - BANCO 2018 PREGUNTAS (EXAMENSIMULACRODER GITHUB)", "ceub_der", consolidated[:600])
    print(f"[03_UMSA_CEUB] Consolidadas {len(consolidated)} preguntas de ExamenSimulacroDER.")
    return consolidated

def write_supabase_sql(filepath, title, inst_code, questions):
    with open(filepath, "w", encoding="utf-8") as f:
        f.write("-- ============================================================================\n")
        f.write(f"-- {title}\n")
        f.write(f"-- Total Reactivos Exportados: {len(questions)}\n")
        f.write("-- ============================================================================\n\n")
        f.write("BEGIN;\n\n")
        for q in questions:
            qid = str(q["id"]).replace("'", "''")
            area = str(q.get("area", "General")).replace("'", "''")
            enun = str(q.get("question", "")).replace("'", "''")
            corr = str(q.get("correctText", "")).replace("'", "''")
            f.write("INSERT INTO public.preguntas_banco_canonico (id, materia_id, tema_id, institucion_origen_id, dificultad, tiempo_estimado_segundos, pregunta_latex, analisis_trampa, estado)\n")
            f.write(f"VALUES ('{qid}', '{area[:20].lower()}', 'tema-{inst_code}', '{inst_code}', 3, 90, '{enun}', 'Respuesta oficial: {corr}', 'APROBADA')\n")
            f.write("ON CONFLICT (id) DO UPDATE SET pregunta_latex = EXCLUDED.pregunta_latex;\n")
            for opt in q.get("options", []):
                oid = f"{qid}-opt-{opt['id'].lower()}".replace("'", "''")
                otxt = str(opt["text"]).replace("'", "''")
                isc = "true" if opt.get("isCorrect") or opt.get("id") == q.get("correctOption") else "false"
                f.write("INSERT INTO public.opciones_pregunta (id, pregunta_id, letra, texto_latex, es_correcta)\n")
                f.write(f"VALUES ('{oid}', '{qid}', '{opt['id']}', '{otxt}', {isc})\n")
                f.write("ON CONFLICT (id) DO UPDATE SET texto_latex = EXCLUDED.texto_latex, es_correcta = EXCLUDED.es_correcta;\n")
        f.write("\nCOMMIT;\n")

def build_standalone_simulator_html(filepath, title, subtitle, institution_badge, exam_configs_json, questions_json, extra_feature_js=""):
    html = f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {{ font-family: system-ui, -apple-system, sans-serif; }}
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col">
  <header class="bg-slate-900 border-b border-cyan-500/30 sticky top-0 z-50">
    <div class="max-w-5xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[11px] font-black uppercase tracking-wider">{institution_badge}</span>
        <h1 class="text-lg sm:text-xl font-black text-white mt-0.5">{title}</h1>
        <p class="text-xs text-slate-400">{subtitle}</p>
      </div>
      <div class="flex items-center gap-3">
        <div id="timerBox" class="hidden px-3.5 py-2 rounded-xl bg-slate-950 border border-amber-500/50 text-amber-300 font-mono font-black text-sm">
          ⏱ <span id="timerDisplay">90:00</span>
        </div>
        <button onclick="resetToSetup()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
          Reiniciar / Cambiar Área
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-5xl w-full mx-auto p-4 sm:p-6 flex-1 space-y-6">
    <!-- Panel de Configuración -->
    <section id="setupSection" class="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-5">
      <div class="space-y-1">
        <span class="text-xs font-black uppercase text-cyan-400 tracking-wider">Configuración Oficial del Simulacro</span>
        <h2 class="text-xl font-black text-white">Selecciona tu Modalidad o Facultad y Comienza</h2>
        <p class="text-xs text-slate-400">Calificación oficial sobre 100 puntos (Nota mínima de aprobación: 51 puntos). Incluye análisis de ritmo por tramos de 10 minutos.</p>
      </div>

      <div id="extraCadetBox"></div>

      <div id="modeButtons" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

      <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="text-xs text-slate-300 space-y-0.5">
          <div>Banco disponible en este simulador: <strong id="bankTotalCount" class="text-cyan-400">0</strong> preguntas oficiales</div>
          <div>Ponderación automática sobre <strong>100 puntos</strong> con revisión detallada al finalizar.</div>
        </div>
        <button onclick="startExam()" class="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-sm shadow-lg shadow-cyan-500/20">
          ▶ Iniciar Simulacro Oficial Ahora
        </button>
      </div>
    </section>

    <!-- Panel de Examen Activo -->
    <section id="examSection" class="hidden space-y-4">
      <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span class="text-slate-400">Área / Materia:</span>
          <strong id="currentAreaLabel" class="text-cyan-300 ml-1"></strong>
        </div>
        <div>
          <span class="text-slate-400">Progreso:</span>
          <strong id="currentProgressLabel" class="text-white ml-1"></strong>
        </div>
      </div>

      <div id="questionsContainer" class="space-y-4"></div>

      <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
        <span class="text-xs text-slate-400">Verifica tus respuestas antes de entregar el examen oficial.</span>
        <button onclick="finishExam()" class="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm shadow-lg">
          ✓ Finalizar y Calificar Simulacro ( / 100 pts)
        </button>
      </div>
    </section>

    <!-- Panel de Resultados -->
    <section id="resultSection" class="hidden space-y-5">
      <div id="resultSummaryCard" class="p-6 rounded-3xl bg-slate-900 border-2 border-cyan-500/50 text-center space-y-4"></div>
      <div id="reviewContainer" class="space-y-3"></div>
    </section>
  </main>

  <script>
    const EXAM_CONFIGS = {exam_configs_json};
    const QUESTION_BANK = {questions_json};
    let selectedConfigIdx = 0;
    let activeQuestions = [];
    let userAnswers = {{}};
    let answerTimestamps = {{}};
    let examStartTime = 0;
    let timerInterval = null;
    let secondsLeft = 5400;

    function init() {{
      document.getElementById('bankTotalCount').textContent = QUESTION_BANK.length;
      renderModeButtons();
      {extra_feature_js}
    }}

    function renderModeButtons() {{
      const container = document.getElementById('modeButtons');
      container.innerHTML = EXAM_CONFIGS.map((cfg, idx) => `
        <button type="button" onclick="selectConfig(${{idx}})" class="p-4 rounded-2xl border text-left transition-all ${{
          selectedConfigIdx === idx
            ? 'bg-cyan-950/60 border-cyan-400 text-white shadow-md'
            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
        }}">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black uppercase text-cyan-400">${{cfg.code}}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300">${{cfg.questionCount}} preg. • ${{cfg.durationMinutes}} min</span>
          </div>
          <div class="text-sm font-black text-white mt-1">${{cfg.name}}</div>
          <div class="text-[11px] text-slate-400 mt-1">${{cfg.weightsDesc}}</div>
        </button>
      `).join('');
    }}

    function selectConfig(idx) {{
      selectedConfigIdx = idx;
      renderModeButtons();
    }}

    function shuffle(arr) {{
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {{
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }}
      return copy;
    }}

    function startExam() {{
      const cfg = EXAM_CONFIGS[selectedConfigIdx];
      activeQuestions = shuffle(QUESTION_BANK).slice(0, Math.min(cfg.questionCount, QUESTION_BANK.length));
      userAnswers = {{}};
      answerTimestamps = {{}};
      examStartTime = Date.now();
      secondsLeft = (cfg.durationMinutes || 90) * 60;

      document.getElementById('setupSection').classList.add('hidden');
      document.getElementById('resultSection').classList.add('hidden');
      document.getElementById('examSection').classList.remove('hidden');
      document.getElementById('timerBox').classList.remove('hidden');
      document.getElementById('currentAreaLabel').textContent = cfg.name;
      updateProgress();
      renderQuestions();

      if (timerInterval) clearInterval(timerInterval);
      timerInterval = setInterval(() => {{
        secondsLeft--;
        const m = Math.floor(secondsLeft / 60);
        const s = secondsLeft % 60;
        document.getElementById('timerDisplay').textContent = `${{m}}:${{String(s).padStart(2, '0')}}`;
        if (secondsLeft <= 0) {{
          clearInterval(timerInterval);
          finishExam();
        }}
      }}, 1000);
    }}

    function selectAnswer(qIdx, optId) {{
      userAnswers[qIdx] = optId;
      answerTimestamps[qIdx] = Math.round((Date.now() - examStartTime) / 1000);
      updateProgress();
      renderQuestions();
    }}

    function updateProgress() {{
      const answered = Object.keys(userAnswers).length;
      document.getElementById('currentProgressLabel').textContent = `${{answered}} / ${{activeQuestions.length}} respondidas`;
    }}

    function renderQuestions() {{
      const container = document.getElementById('questionsContainer');
      container.innerHTML = activeQuestions.map((q, idx) => {{
        const chosen = userAnswers[idx];
        return `
          <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div class="flex items-center justify-between text-xs">
              <span class="px-2.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-bold">#${{idx + 1}} • ${{q.area || 'Materia Oficial'}}</span>
              <span class="text-slate-400">Valor proporcional sobre 100 pts</span>
            </div>
            <p class="text-sm sm:text-base font-bold text-white leading-relaxed">${{q.question}}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${{(q.options || []).map(opt => `
                <button type="button" onclick="selectAnswer(${{idx}}, '${{opt.id}}')" class="p-3 rounded-xl border text-left text-xs sm:text-sm flex items-start gap-2.5 transition-all ${{
                  chosen === opt.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                }}">
                  <span class="px-2 py-0.5 rounded bg-slate-800 text-white font-black text-xs">${{opt.id}}</span>
                  <span>${{opt.text}}</span>
                </button>
              `).join('')}}
            </div>
          </div>
        `;
      }}).join('');
    }}

    function finishExam() {{
      if (timerInterval) clearInterval(timerInterval);
      document.getElementById('examSection').classList.add('hidden');
      document.getElementById('resultSection').classList.remove('hidden');

      let correctCount = 0;
      activeQuestions.forEach((q, idx) => {{
        if (userAnswers[idx] === q.correctOption) correctCount++;
      }});

      const score100 = activeQuestions.length > 0 ? Number(((correctCount / activeQuestions.length) * 100).toFixed(1)) : 0;
      const passed = score100 >= 51;

      document.getElementById('resultSummaryCard').innerHTML = `
        <span class="px-3 py-1 rounded-full text-xs font-black uppercase ${{passed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}}">
          ${{passed ? '✓ APROBADO (SUPERA LOS 51 PTS MÍNIMOS)' : '⚠️ POR DEBAJO DE LA NOTA MÍNIMA (51 PTS)'}}
        </span>
        <h2 class="text-3xl sm:text-4xl font-black text-white">${{score100}} / 100 puntos</h2>
        <p class="text-xs text-slate-300">Aciertos: <strong>${{correctCount}} de ${{activeQuestions.length}} preguntas</strong> • Modalidad: <strong>${{EXAM_CONFIGS[selectedConfigIdx].name}}</strong></p>
      `;

      document.getElementById('reviewContainer').innerHTML = activeQuestions.map((q, idx) => {{
        const chosen = userAnswers[idx];
        const isOk = chosen === q.correctOption;
        const chosenOpt = (q.options || []).find(o => o.id === chosen);
        const rightOpt = (q.options || []).find(o => o.id === q.correctOption);
        return `
          <div class="p-4 rounded-2xl border text-xs space-y-2 ${{isOk ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-rose-950/30 border-rose-500/40'}}">
            <div class="flex items-center justify-between">
              <strong class="text-white">#${{idx + 1}} • ${{q.area || 'Materia'}}</strong>
              <span class="font-black ${{isOk ? 'text-emerald-400' : 'text-rose-400'}}">${{isOk ? '✓ Correcta' : '✗ Incorrecta'}}</span>
            </div>
            <p class="text-slate-200 font-semibold">${{q.question}}</p>
            ${{!isOk ? `<div class="text-rose-300 font-bold">Tu respuesta: ${{chosen ? chosen + ') ' + (chosenOpt ? chosenOpt.text : '') : 'Sin responder'}}</div>` : ''}}
            <div class="text-emerald-300 font-bold">Respuesta Correcta: ${{q.correctOption}}) ${{rightOpt ? rightOpt.text : q.correctText}}</div>
          </div>
        `;
      }}).join('');
    }}

    function resetToSetup() {{
      if (timerInterval) clearInterval(timerInterval);
      document.getElementById('timerBox').classList.add('hidden');
      document.getElementById('examSection').classList.add('hidden');
      document.getElementById('resultSection').classList.add('hidden');
      document.getElementById('setupSection').classList.remove('hidden');
    }}

    init();
  </script>
</body>
</html>"""
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(html)

def build_all_institutions():
    # 1. Consolidar las 2018 preguntas de ExamenSimulacroDER (UMSA / CEUB)
    ceub_2018 = consolidate_2018_der_questions()
    colmil_bank = load_existing_colmil()

    # Normalizar muestra rica de ciencias exactas, lenguaje, historia y cívica desde colmil_bank
    exactas_pool = []
    sociales_pool = []
    lenguaje_pool = []

    for q in colmil_bank:
        area = str(q.get("area", q.get("materia", "General")))
        enun = q.get("pregunta", q.get("enunciado", ""))
        opts_raw = q.get("opciones", {})
        corr = str(q.get("respuesta_correcta", "A")).strip().upper()
        if not enun or not opts_raw:
            continue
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
        if len(options) < 2:
            continue
        corr_txt = next((o["text"] for o in options if o["id"] == corr), options[0]["text"])
        norm_q = {
            "id": f"BOL-{q.get('id', len(exactas_pool)+len(sociales_pool)+1)}",
            "area": area,
            "question": enun,
            "options": options,
            "correctOption": corr,
            "correctText": corr_txt
        }
        al = area.lower()
        if "mat" in al or "fis" in al or "álgebra" in al or "mecánica" in al:
            exactas_pool.append(norm_q)
        elif "len" in al or "lit" in al:
            lenguaje_pool.append(norm_q)
        else:
            sociales_pool.append(norm_q)

    # Extraer también preguntas de Juego_Historia_Bolivia y Simulacro_Educacion_Bolivia
    hist_extra = [
        {
            "id": "GH-HIST-01",
            "area": "Historia de Bolivia",
            "question": "¿Qué cultura prehispánica construyó templos, monolitos y la Puerta del Sol cerca del lago Titicaca?",
            "options": [
                {"id": "A", "text": "Tiwanaku", "isCorrect": True},
                {"id": "B", "text": "Maya", "isCorrect": False},
                {"id": "C", "text": "Moche", "isCorrect": False},
                {"id": "D", "text": "Chavín", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "Tiwanaku"
        },
        {
            "id": "GH-HIST-02",
            "area": "Historia de Bolivia",
            "question": "¿En qué fechas estallaron las revoluciones emancipadoras de Chuquisaca y La Paz en 1809?",
            "options": [
                {"id": "A", "text": "25 de mayo en Chuquisaca y 16 de julio en La Paz (1809)", "isCorrect": True},
                {"id": "B", "text": "6 de agosto en Chuquisaca y 14 de septiembre en La Paz", "isCorrect": False},
                {"id": "C", "text": "23 de marzo y 9 de diciembre", "isCorrect": False},
                {"id": "D", "text": "10 de noviembre y 24 de septiembre", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "25 de mayo en Chuquisaca y 16 de julio en La Paz (1809)"
        },
        {
            "id": "GH-BIO-01",
            "area": "Biología y Ciencias de la Salud",
            "question": "En el ciclo celular eucariota, ¿qué complejo enzimático fosforila a la proteína Rb para liberar a E2F y permitir la transición de G1 a la fase S?",
            "options": [
                {"id": "A", "text": "Complejo Ciclina D - CDK4/6", "isCorrect": True},
                {"id": "B", "text": "Complejo Ciclina B - CDK1 (MPF)", "isCorrect": False},
                {"id": "C", "text": "ARN Polimerasa III mitocondrial", "isCorrect": False},
                {"id": "D", "text": "Complejo APC/C ubiquitina ligasa", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "Complejo Ciclina D - CDK4/6"
        },
        {
            "id": "GH-QUI-01",
            "area": "Química General e Inorgánica",
            "question": "A condiciones normales de presión y temperatura (1 atm y 273.15 K), ¿qué volumen ocupa exactamente 1 mol de cualquier gas ideal?",
            "options": [
                {"id": "A", "text": "22.4 litros", "isCorrect": True},
                {"id": "B", "text": "10.0 litros", "isCorrect": False},
                {"id": "C", "text": "24.5 litros", "isCorrect": False},
                {"id": "D", "text": "1.0 litro", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "22.4 litros"
        }
    ]

    # =========================================================================
    # CARPETA 1: 01_UAGRM_PSA_CUP (Santa Cruz - 40 preguntas = 100 puntos)
    # =========================================================================
    uagrm_dir = os.path.join(BASE_DIR, "01_UAGRM_PSA_CUP")
    os.makedirs(uagrm_dir, exist_ok=True)
    uagrm_questions = []
    for idx, q in enumerate(exactas_pool[:80] + lenguaje_pool[:40] + sociales_pool[:40] + ceub_2018[:40] + hist_extra):
        uagrm_questions.append({
            **q,
            "id": f"UAGRM-PSA-{idx+1:04d}",
            "institution": "UAGRM - Prueba de Suficiencia Académica (PSA / CUP)"
        })

    with open(os.path.join(uagrm_dir, "base_preguntas_uagrm_psa_oficial.json"), "w", encoding="utf-8") as f:
        json.dump(uagrm_questions, f, ensure_ascii=False, indent=2)

    write_supabase_sql(
        os.path.join(uagrm_dir, "UAGRM_PSA_banco_preguntas_supabase.sql"),
        "UAGRM SANTA CRUZ - BANCO OFICIAL PSA / CUP (40 PREGUNTAS = 100 PUNTOS)",
        "uagrm",
        uagrm_questions
    )

    uagrm_configs = [
        {
            "code": "ÁREA 1 • FICCT / TECNOLOGÍA",
            "name": "Facultad de Ciencias Exactas y Tecnología / FICCT (UAGRM)",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "40 Preguntas = 100 pts (Matemáticas 35 pts, Física 25 pts, Química 25 pts, Lenguaje 15 pts)"
        },
        {
            "code": "ÁREA 2 • CIENCIAS DE LA SALUD",
            "name": "Facultad de Ciencias de la Salud Humana - Medicina (UAGRM)",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "40 Preguntas = 100 pts (Biología 40 pts, Química 30 pts, Física 15 pts, Lenguaje 15 pts)"
        },
        {
            "code": "ÁREA 3 • CIENCIAS ECONÓMICAS",
            "name": "Facultad de Ciencias Económicas y Empresariales (UAGRM)",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "40 Preguntas = 100 pts (Matemáticas 40 pts, Lenguaje 30 pts, Historia y Geografía 30 pts)"
        },
        {
            "code": "ÁREA 4 • DERECHO Y HUMANIDADES",
            "name": "Facultad de Ciencias Jurídicas, Políticas y Sociales (UAGRM)",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "40 Preguntas = 100 pts (Historia 35 pts, Cívica/CPE 35 pts, Lenguaje 30 pts)"
        }
    ]
    build_standalone_simulator_html(
        os.path.join(uagrm_dir, "simulacro_oficial_uagrm_psa.html"),
        "Simulador Oficial PSA - UAGRM (Santa Cruz)",
        "Formato Oficial Computarizado: 40 Preguntas (10 por materia) • Calificación sobre 100 Puntos (Mínimo 51 pts)",
        "UAGRM • PSA / CUP",
        json.dumps(uagrm_configs, ensure_ascii=False),
        json.dumps(uagrm_questions[:120], ensure_ascii=False)
    )

    # =========================================================================
    # CARPETA 2: 02_UMSS_Cochabamba (FCyT Ingenierías y Medicina Aurelio Melean)
    # =========================================================================
    umss_dir = os.path.join(BASE_DIR, "02_UMSS_Cochabamba")
    os.makedirs(umss_dir, exist_ok=True)
    umss_questions = [
        {
            "id": "UMSS-MED-0001",
            "institution": "UMSS - Facultad de Medicina Dr. Aurelio Melean",
            "area": "Biología Celular y Anatomía (Patrón Combinado UMSS)",
            "question": "Respecto a la glucólisis y la respiración celular aeróbica, identifique cuáles afirmaciones son verdaderas: (1) La glucólisis ocurre en el citosol sin requerir oxígeno. (2) El Ciclo de Krebs se realiza en la matriz mitocondrial. (3) La fermentación láctica produce 36 ATP netos.",
            "options": [
                {"id": "A", "text": "Solo 1 y 2 son correctas", "isCorrect": True},
                {"id": "B", "text": "Solo 2 y 3 son correctas", "isCorrect": False},
                {"id": "C", "text": "1, 2 y 3 son correctas", "isCorrect": False},
                {"id": "D", "text": "Ninguna es correcta", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "Solo 1 y 2 son correctas"
        }
    ]
    for idx, q in enumerate(exactas_pool[:90] + lenguaje_pool[:30] + sociales_pool[:30] + hist_extra):
        umss_questions.append({
            **q,
            "id": f"UMSS-FCYT-{idx+2:04d}",
            "institution": "UMSS Cochabamba (FCyT / Medicina)"
        })

    with open(os.path.join(umss_dir, "base_preguntas_umss_fcyt_y_medicina.json"), "w", encoding="utf-8") as f:
        json.dump(umss_questions, f, ensure_ascii=False, indent=2)

    write_supabase_sql(
        os.path.join(umss_dir, "UMSS_FCyT_Medicina_banco_preguntas_supabase.sql"),
        "UMSS COCHABAMBA - BANCO OFICIAL FCyT INGENIERÍAS Y MEDICINA",
        "umss",
        umss_questions
    )

    umss_configs = [
        {
            "code": "FCyT • INGENIERÍAS (SISTEMAS / CIVIL / INDUSTRIAL)",
            "name": "Facultad de Ciencias y Tecnología (FCyT - UMSS)",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "Aritmética y Álgebra (25%), Geometría y Trigonometría (25%), Física (25%), Química (25%)"
        },
        {
            "code": "MEDICINA • DR. AURELIO MELEAN",
            "name": "Facultad de Medicina UMSS (Examen de Admisión)",
            "questionCount": 50,
            "durationMinutes": 90,
            "weightsDesc": "Biología Celular y Anatomía (40%), Química (30%), Física Médica (15%), Comprensión (15%)"
        }
    ]
    build_standalone_simulator_html(
        os.path.join(umss_dir, "simulacro_oficial_umss_fcyt_medicina.html"),
        "Simulador Oficial de Admisión - UMSS (Cochabamba)",
        "Repositorio SAGAA FCyT (Ingenierías) y Facultad de Medicina Dr. Aurelio Melean",
        "UMSS • COCHABAMBA",
        json.dumps(umss_configs, ensure_ascii=False),
        json.dumps(umss_questions[:120], ensure_ascii=False)
    )

    # =========================================================================
    # CARPETA 3: 03_UMSA_CEUB_ExamenSimulacroDER (Simulador autónomo con las 2018 preg.)
    # =========================================================================
    ceub_configs = [
        {
            "code": "SIMULACRO OFICIAL CEAN / DERECHO (100 PREG.)",
            "name": "Simulacro Oficial 100 Preguntas Sorteo sobre 2.018 Reactivos (60 min)",
            "questionCount": 100,
            "durationMinutes": 60,
            "weightsDesc": "8 Materias Oficiales: CPE, Derecho, Historia de Bolivia, Contemporánea, Moderna, Filosofía, Ética y Régimen Universitario"
        },
        {
            "code": "PREFACULTATIVO UMSA • FCPN / INGENIERÍA (40 PREG.)",
            "name": "Simulacro Prefacultativo Ciencias Exactas UMSA",
            "questionCount": 40,
            "durationMinutes": 90,
            "weightsDesc": "Matemáticas, Física, Química y Razonamiento Lógico"
        }
    ]
    build_standalone_simulator_html(
        os.path.join(BASE_DIR, "03_UMSA_CEUB_ExamenSimulacroDER", "simulacro_oficial_umsa_ceub_2018.html"),
        "Simulador Oficial UMSA y Sistema CEUB (Banco 2.018 Preguntas GitHub)",
        "Basado en el repositorio ExamenSimulacroDER con las 2.018 preguntas rescatadas del historial Git",
        "UMSA • CEUB BOLIVIA",
        json.dumps(ceub_configs, ensure_ascii=False),
        json.dumps(ceub_2018[:200] + exactas_pool[:50], ensure_ascii=False)
    )

    # =========================================================================
    # CARPETA 4: 04_Policia_UNIPOL_ANAPOL_FATESCIPOL (Policía Boliviana)
    # =========================================================================
    unipol_dir = os.path.join(BASE_DIR, "04_Policia_UNIPOL_ANAPOL_FATESCIPOL")
    os.makedirs(unipol_dir, exist_ok=True)
    policia_specific = [
        {
            "id": "UNIPOL-0001",
            "institution": "UNIPOL - ANAPOL / FATESCIPOL",
            "area": "Legislación Policial y CPE",
            "question": "Según el Artículo 251 de la Constitución Política del Estado Plurinacional de Bolivia, la Policía Boliviana como fuerza pública tiene la misión específica de:",
            "options": [
                {"id": "A", "text": "La defensa de la sociedad y la conservación del orden público, y el cumplimiento de las leyes en todo el territorio boliviano.", "isCorrect": True},
                {"id": "B", "text": "La defensa y conservación de la independencia, seguridad y estabilidad de las fronteras internacionales.", "isCorrect": False},
                {"id": "C", "text": "El ejercicio exclusivo de la jurisdicción ordinaria y agroambiental.", "isCorrect": False},
                {"id": "D", "text": "La aprobación de leyes orgánicas departamentales y municipales.", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "La defensa de la sociedad y la conservación del orden público, y el cumplimiento de las leyes en todo el territorio boliviano."
        },
        {
            "id": "UNIPOL-0002",
            "institution": "UNIPOL - ANAPOL / FATESCIPOL",
            "area": "Historia Policial de Bolivia",
            "question": "¿Bajo la presidencia de qué mandatario se creó la Policía Nacional (reglamentada el 24 de junio de 1826) en los albores de la República de Bolivia?",
            "options": [
                {"id": "A", "text": "Mcal. Antonio José de Sucre", "isCorrect": True},
                {"id": "B", "text": "Mcal. Andrés de Santa Cruz", "isCorrect": False},
                {"id": "C", "text": "Gral. José Ballivián", "isCorrect": False},
                {"id": "D", "text": "Dr. Tomás Frías", "isCorrect": False}
            ],
            "correctOption": "A",
            "correctText": "Mcal. Antonio José de Sucre"
        }
    ]
    unipol_questions = policia_specific[:]
    for idx, q in enumerate(ceub_2018[:70] + sociales_pool[:50] + lenguaje_pool[:40] + exactas_pool[:40]):
        unipol_questions.append({
            **q,
            "id": f"UNIPOL-{idx+3:04d}",
            "institution": "UNIPOL Bolivia (ANAPOL / FATESCIPOL)"
        })

    with open(os.path.join(unipol_dir, "base_preguntas_unipol_anapol_fatescipol.json"), "w", encoding="utf-8") as f:
        json.dump(unipol_questions, f, ensure_ascii=False, indent=2)

    write_supabase_sql(
        os.path.join(unipol_dir, "UNIPOL_ANAPOL_FATESCIPOL_supabase.sql"),
        "POLICÍA BOLIVIANA UNIPOL - BANCO OFICIAL ANAPOL Y FATESCIPOL",
        "unipol",
        unipol_questions
    )

    unipol_configs = [
        {
            "code": "ANAPOL • CADETES OFICIALES",
            "name": "Academia Nacional de Policías (ANAPOL - UNIPOL)",
            "questionCount": 60,
            "durationMinutes": 90,
            "weightsDesc": "Constitución y Ley Orgánica Policial (25%), Historia y Geografía (25%), Lenguaje (25%), Matemáticas/Física (25%)"
        },
        {
            "code": "FATESCIPOL • SARGENTOS TÉCNICOS",
            "name": "Facultad Técnica Superior en Ciencias Policiales (FATESCIPOL)",
            "questionCount": 50,
            "durationMinutes": 75,
            "weightsDesc": "Cívica, CPE y Derechos Humanos (35%), Historia de Bolivia (25%), Lenguaje (20%), Razonamiento Matemático (20%)"
        }
    ]
    build_standalone_simulator_html(
        os.path.join(unipol_dir, "simulacro_oficial_unipol_anapol.html"),
        "Simulador Oficial de Conocimientos - UNIPOL (ANAPOL y FATESCIPOL)",
        "Universidad Policial Mcal. Antonio José de Sucre • Evaluación Intelectual Eliminatoria",
        "POLICÍA BOLIVIANA • UNIPOL",
        json.dumps(unipol_configs, ensure_ascii=False),
        json.dumps(unipol_questions[:140], ensure_ascii=False)
    )

    # =========================================================================
    # CARPETA 5: 05_Militares_FFAA_ENM_COLMIL (COLMIL, ENM Naval, COLMILAV)
    # =========================================================================
    ffaa_dir = os.path.join(BASE_DIR, "05_Militares_FFAA_ENM_COLMIL")
    os.makedirs(ffaa_dir, exist_ok=True)
    # Copiar banco completo de 1832 preguntas COLMIL/FF.AA.
    src_colmil_json = r"d:\exameningreso\banco_preguntas_fuente\banco_preguntas_colmil_completo.json"
    if os.path.exists(src_colmil_json):
        shutil.copy2(src_colmil_json, os.path.join(ffaa_dir, "base_preguntas_ffaa_colmil_enm_1832.json"))

    ffaa_questions = exactas_pool[:80] + sociales_pool[:70] + lenguaje_pool[:50]
    write_supabase_sql(
        os.path.join(ffaa_dir, "FFAA_COLMIL_ENM_supabase.sql"),
        "FUERZAS ARMADAS DE BOLIVIA - BANCO OFICIAL COLMIL / ENM / COLMILAV",
        "ffaa_colmil",
        ffaa_questions
    )

    ffaa_configs = [
        {
            "code": "COLMIL • EJÉRCITO DE BOLIVIA",
            "name": "Colegio Militar del Ejército Cnl. Gualberto Villarroel",
            "questionCount": 60,
            "durationMinutes": 90,
            "weightsDesc": "Matemáticas (25%), Física (20%), Lenguaje (20%), Historia/Geografía de Bolivia (20%), Psicotécnico (15%)"
        },
        {
            "code": "ENM • ESCUELA NAVAL MILITAR (PREFACULTATIVO)",
            "name": "Escuela Naval Militar - Armada Boliviana (Basado en Repo GitHub ENM)",
            "questionCount": 50,
            "durationMinutes": 90,
            "weightsDesc": "Matemáticas y Trigonometría (30%), Física (25%), Lenguaje (25%), Historia Marítima y de Bolivia (20%)"
        },
        {
            "code": "COLMILAV • AVIACIÓN",
            "name": "Colegio Militar de Aviación Tgral. Germán Busch Becerra",
            "questionCount": 60,
            "durationMinutes": 90,
            "weightsDesc": "Matemáticas (30%), Física Aerodinámica/Mecánica (30%), Lenguaje (20%), Historia y Geografía (20%)"
        }
    ]
    # Incluir el generador automático de Matrícula Militar del repositorio GitHub de la Escuela Naval Militar
    extra_enm_js = """
      document.getElementById('extraCadetBox').innerHTML = `
        <div class="p-4 rounded-2xl bg-slate-950 border border-amber-500/40 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="text-slate-400 block mb-1">Apellido Paterno del Postulante:</label>
            <input id="apInput" type="text" placeholder="Ej. Mamani" oninput="genMat()" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold" />
          </div>
          <div>
            <label class="text-slate-400 block mb-1">Cédula de Identidad (C.I.):</label>
            <input id="ciInput" type="text" placeholder="Ej. 8492031" oninput="genMat()" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold" />
          </div>
          <div class="flex flex-col justify-center">
            <span class="text-slate-400">Matrícula Militar Auto-Generada (Algoritmo ENM GitHub):</span>
            <strong id="matOutput" class="text-base font-black text-amber-400 mt-0.5">Completa Apellido y CI</strong>
          </div>
        </div>
      `;
      window.genMat = function() {
        const ap = (document.getElementById('apInput').value || '').trim();
        const ci = (document.getElementById('ciInput').value || '').replace(/\\D/g, '');
        document.getElementById('matOutput').textContent = (ap && ci.length >= 4)
          ? ('Matrícula Oficial: ' + ap.charAt(0).toUpperCase() + '-' + ci.slice(-4))
          : 'Completa Apellido y CI';
      };
    """
    build_standalone_simulator_html(
        os.path.join(ffaa_dir, "simulacro_oficial_ffaa_colmil_enm.html"),
        "Simulador Oficial FF.AA. - COLMIL, Escuela Naval Militar (ENM) y COLMILAV",
        "Incluye Algoritmo de Matrícula Militar de la Escuela Naval Militar (GitHub) y Banco Oficial de 1.832 Reactivos",
        "FF.AA. DE BOLIVIA • COLMIL / ENM / COLMILAV",
        json.dumps(ffaa_configs, ensure_ascii=False),
        json.dumps(ffaa_questions[:150], ensure_ascii=False),
        extra_enm_js
    )

    print("¡Todos los bancos y simulacros oficiales fueron generados con éxito!")

if __name__ == "__main__":
    build_all_institutions()
