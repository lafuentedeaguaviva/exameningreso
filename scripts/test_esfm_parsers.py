import re
import json

def parse_esfm_ts():
    content = open(r'd:\exameningreso\src\data\esfmData.ts', encoding='utf-8').read()
    # Find ESFM_OFFICIAL_QUESTIONS block
    start = content.find('export const ESFM_OFFICIAL_QUESTIONS')
    if start == -1:
        return []
    block = content[start:]
    
    # We can use regex to find each question item
    # Match: id: 'ESFM-...', area: '...', ...
    items = re.findall(
        r"id:\s*'([^']+)',\s*area:\s*'([^']+)',\s*areaTitle:\s*'([^']+)',\s*enunciado:\s*'((?:\\'|[^'])*)'",
        block
    )
    print(f"Matched {len(items)} questions from esfmData.ts")

    # Match each full object:
    raw_objs = re.findall(r"\{\s*id:\s*'(ESFM-[^']+)',(.*?)\n  \},?", block, re.DOTALL)
    print(f"Matched {len(raw_objs)} full objects from esfmData.ts")
    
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
    print(f"Matched {len(raw_misiones)} missions from misionesDidacticasESFM.ts")
    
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

if __name__ == '__main__':
    esfm_qs = parse_esfm_ts()
    print("Parsed ESFM official questions:", len(esfm_qs))
    mis_qs = parse_misiones_ts()
    print("Parsed Mission questions:", len(mis_qs))
