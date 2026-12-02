import fitz, re, json, random, sys

def main():
    doc = fitz.open(r'd:\estudiante\BDD\Solucionario Área Lenguaje COLMIL II.pdf')
    full_text = ''
    for p in doc:
        full_text += p.get_text() + '\n'

    matches = list(re.finditer(r'(?:^|\s)(\d{1,3})\s*\.\s*', full_text))
    clean_header = re.compile(r'DEPARTAMENTO VI\s*[-–]\s*EDUCACI[OÓ]N\s*COLEGIO MILITAR[^\n]*\s*BOLIVIA\s*SOLUCIONARIO[^\n]*\s*(?:DE LENGUAJE)?', re.IGNORECASE)

    records = []
    for i in range(len(matches)):
        q_num = int(matches[i].group(1))
        start = matches[i].end()
        end = matches[i+1].start() if i+1 < len(matches) else len(full_text)
        raw = full_text[start:end].strip()
        raw = clean_header.sub(' ', raw)
        lines = [l.strip() for l in raw.split('\n') if not re.match(r'^\d+$', l.strip())]
        cleaned = ' '.join(lines)
        cleaned = re.sub(r'\s+', ' ', cleaned).strip()
        
        if q_num == 232:
            pregunta = 'Indique la clasificación de las palabras según el número de sílabas.'
            respuesta = 'Monosílaba, bisílaba, trisílaba y polisílaba.'
        else:
            q_idx = cleaned.find('?')
            if q_idx != -1:
                pregunta = cleaned[:q_idx+1].strip()
                respuesta = cleaned[q_idx+1:].strip()
            else:
                pregunta = cleaned
                respuesta = ''
        
        cleaned_resp = re.sub(r'\s*(?:PREGUNTA|PRERGUNTA)\s*\d+\s*', ' ', respuesta, flags=re.IGNORECASE).strip()
        
        records.append({
            'numero': q_num,
            'enunciado': pregunta,
            'respuesta_correcta': cleaned_resp
        })

    random.seed(42)

    def classify(enunciado, resp):
        t = (enunciado + ' ' + resp).lower()
        if any(k in t for k in ['comunicaci', 'ruido', 'canal', 'emisor', 'receptor', 'funci', 'signo ling']):
            return 'Comunicación y Teoría del Lenguaje'
        if any(k in t for k in ['sílaba', 'acento', 'tónica', 'aguda', 'grave', 'llana', 'esdrújula', 'diptongo', 'triptongo', 'hiato', 'tilde', 'ortograf', 'puntuaci']):
            return 'Fonética, Acentuación y Ortografía'
        if any(k in t for k in ['monema', 'lexema', 'morfema', 'prefijo', 'sufijo', 'parasíntesis', 'composici', 'derivaci']):
            return 'Morfología y Formación de Palabras'
        if any(k in t for k in ['sinónimo', 'antónimo', 'parónimo', 'homógrafo', 'homófono', 'semántica', 'arcaísmo', 'vicio']):
            return 'Semántica y Vicios de Dicción'
        if any(k in t for k in ['oración', 'sujeto', 'predicado', 'sintaxis', 'proposición', 'subordinada', 'coordinada', 'bimembre', 'unimembre']):
            return 'Sintaxis y Estructura Oracional'
        if any(k in t for k in ['verbo', 'sustantivo', 'adjetivo', 'pronombre', 'adverbio', 'preposici', 'conjunci']):
            return 'Categorías Gramaticales'
        return 'Lengua y Gramática General'

    categorized = {}
    for item in records:
        cat = classify(item['enunciado'], item['respuesta_correcta'])
        item['subcomponente'] = cat
        categorized.setdefault(cat, []).append(item['respuesta_correcta'])

    all_answers_clean = list(set([item['respuesta_correcta'] for item in records if len(item['respuesta_correcta']) > 3]))

    formatted_preguntas = []
    for item in records:
        q_num = item['numero']
        correct_ans = item['respuesta_correcta']
        subcomp = item['subcomponente']
        
        cat_pool = [a for a in categorized.get(subcomp, []) if a != correct_ans]
        len_c = len(correct_ans)
        similar_pool = [a for a in cat_pool if abs(len(a) - len_c) < max(25, int(len_c * 0.7))]
        if len(similar_pool) < 3:
            similar_pool = [a for a in all_answers_clean if a != correct_ans and abs(len(a) - len_c) < max(35, int(len_c * 0.8))]
        if len(similar_pool) < 3:
            similar_pool = [a for a in all_answers_clean if a != correct_ans]
        
        distractors = random.sample(similar_pool, 3)
        choices = [correct_ans] + distractors
        random.shuffle(choices)
        
        letter_ids = ['A', 'B', 'C', 'D']
        opciones = []
        correct_letter = 'A'
        for idx, text in enumerate(choices):
            let = letter_ids[idx]
            opciones.append({'id': let, 'texto': text})
            if text == correct_ans:
                correct_letter = let
                
        formatted_preguntas.append({
            'id': f'COLMIL-LEN-{int(q_num):03d}',
            'componente': 'Lenguaje y Literatura',
            'subcomponente': subcomp,
            'numero': str(q_num),
            'numero_original': str(q_num),
            'enunciado': item['enunciado'],
            'opciones': opciones,
            'correcta': correct_letter,
            'justificacion': f'Respuesta oficial del Solucionario COLMIL (Área Lenguaje): "{correct_ans}".',
            'fuente': 'SOLUCIONARIO ÁREA LENGUAJE COLMIL II (Guía Oficial Colegio Militar)'
        })

    print(f'Generated {len(formatted_preguntas)} questions.')
    with open(r'd:\estudiante\BDD\scratch\banco_lenguaje_colmil_formateado.json', 'w', encoding='utf-8') as f:
        json.dump(formatted_preguntas, f, ensure_ascii=False, indent=2)
    print('Saved to d:\\estudiante\\BDD\\scratch\\banco_lenguaje_colmil_formateado.json')

if __name__ == '__main__':
    main()
