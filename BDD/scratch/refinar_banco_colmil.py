import json, re, random

def clean_text(text):
    if not text or not isinstance(text, str):
        return text
    
    t = text
    
    # Common OCR split words in Bolivian history/civics
    fixes = [
        (r'\bQui\s+énes\b', 'Quiénes'),
        (r'\bB\s+olívar\b', 'Bolívar'),
        (r'\bB\s+olivia\b', 'Bolivia'),
        (r'\bC\s+on\b', 'Con'),
        (r'\bc\s+on\b', 'con'),
        (r'\bE\s+n\b', 'En'),
        (r'\be\s+n\b', 'en'),
        (r'\bA\s+l\b', 'Al'),
        (r'\ba\s+l\b', 'al'),
        (r'\bM\s+ediante\b', 'Mediante'),
        (r'\bm\s+ediante\b', 'mediante'),
        (r'\bM\s+encione\b', 'Mencione'),
        (r'\bd\s+iciembre\b', 'diciembre'),
        (r'\bm\s+arzo\b', 'marzo'),
        (r'\br\s+íos\b', 'ríos'),
        (r'\bl\s+ongitud\b', 'longitud'),
        (r'\bs\s+eptentrional\b', 'septentrional'),
        (r'\bH\s+ilea\b', 'Hilea'),
        (r'\bC\s+inti\b', 'Cinti'),
        (r'\bCoron\s+illa\b', 'Coronilla'),
        (r'\bcuidad\b', 'ciudad'),
        (r'\binteresad\s+os\b', 'interesados'),
        (r'\bs\s+e\s+aprobó\b', 'se aprobó'),
        (r'\bparticipo\b', 'participó'),
        (r'\bcuantas\b', 'cuántas'),
        (r'\bPacifico\b', 'Pacífico'),
        (r'\bPetropolis\b', 'Petrópolis'),
        (r'\bTiahunacu\b', 'Tiwanaku'),
        (r'\bSucre\s+y\s+Bolívar\b', 'Sucre y Bolívar')
    ]
    
    for pat, rep in fixes:
        t = re.sub(pat, rep, t, flags=re.IGNORECASE if not pat.isupper() else 0)
    
    # Fix punctuation spacing: '¿ ' -> '¿', ' ?' -> '?', '¡ ' -> '¡'
    t = re.sub(r'¿\s+', '¿', t)
    t = re.sub(r'\s+\?', '?', t)
    t = re.sub(r'¡\s+', '¡', t)
    t = re.sub(r'\s+\!', '!', t)
    t = re.sub(r'\s+,', ',', t)
    t = re.sub(r'\s+\.', '.', t)
    
    # Fix multiple spaces
    t = re.sub(r'[ \t]+', ' ', t).strip()
    
    return t

def main():
    path = r'd:\estudiante\BDD\banco_preguntas_colmil_completo.json'
    with open(path, encoding='utf-8') as f:
        data = json.load(f)

    # 1. Clean up duplicate distractors in COLMIL-LEN-299 and 300
    vicios_alternatives = ['Neologismos', 'Solecismos', 'Pleonasmo o redundancia', 'Cacofonía', 'Barbarismos', 'Anfibología']
    
    for item in data:
        # Clean enunciado and justificacion
        item['enunciado'] = clean_text(item['enunciado'])
        item['justificacion'] = clean_text(item['justificacion'])
        
        # Ensure punctuation consistency in question
        if not item['enunciado'].endswith('?') and not item['enunciado'].endswith('.'):
            if item['enunciado'].startswith('¿'):
                item['enunciado'] += '?'
            else:
                item['enunciado'] += '.'
                
        # Clean options
        seen_texts = set()
        for op in item['opciones']:
            op['texto'] = clean_text(op['texto'])
            
        # Check duplicate options and replace if found
        existing_texts = [op['texto'] for op in item['opciones']]
        if len(set(existing_texts)) < len(existing_texts):
            used = set()
            new_ops = []
            for op in item['opciones']:
                t = op['texto']
                if t in used:
                    # Provide replacement distractor
                    cand = [v for v in vicios_alternatives if v not in used and v != item['justificacion']][0]
                    op['texto'] = cand
                    used.add(cand)
                else:
                    used.add(t)
                new_ops.append(op)
            item['opciones'] = new_ops

    # Save cleaned files
    with open(r'd:\estudiante\BDD\banco_preguntas_colmil_completo.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    js_content = f'''/**
 * BANCO OFICIAL DE PREGUNTAS COLMIL (REFINADO Y REVISADO)
 * Fuentes: 
 *  - SOLUCIONARIO HISTORIA, CÍVICA Y GEOGRAFÍA COLMIL II (553 preguntas)
 *  - SOLUCIONARIO ÁREA LENGUAJE COLMIL II (300 preguntas)
 * Total preguntas: {len(data)}
 */
export const BANCO_PREGUNTAS_COLMIL = {json.dumps(data, ensure_ascii=False, indent=2)};
'''
    with open(r'd:\estudiante\plataforma-gamificada\src\data\bancoPreguntasColmil.js', 'w', encoding='utf-8') as f:
        f.write(js_content)

    print(f'Refinement complete! Total questions processed: {len(data)}')

if __name__ == '__main__':
    main()
