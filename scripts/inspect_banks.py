import glob
import re
import json
import csv

def inspect_all():
    # 1. SQL parts
    sql_files = glob.glob(r'd:\exameningreso\banco_preguntas_fuente\partes_sql_supabase\*.sql')
    sql_questions = set()
    for f in sql_files:
        content = open(f, encoding='utf-8', errors='ignore').read()
        matches = re.findall(r"INSERT INTO academico_pregunta\s*\([^\)]+\)\s*VALUES\s*\(\s*['\"]([^'\"]+)['\"]", content)
        for m in matches:
            sql_questions.add(m)
    print(f"Total questions from SQL parts: {len(sql_questions)}")

    # 2. JSON
    with open(r'd:\exameningreso\banco_preguntas_fuente\banco_preguntas_colmil_completo.json', encoding='utf-8', errors='ignore') as f:
        data_json = json.load(f)
    print(f"Total questions from JSON: {len(data_json)}")

    # 3. CSV
    with open(r'd:\exameningreso\banco_preguntas_fuente\repositorio_preguntas_academico_completo.csv', encoding='utf-8', errors='ignore') as f:
        reader = csv.DictReader(f)
        rows_csv = list(reader)
    print(f"Total questions from CSV: {len(rows_csv)}")

if __name__ == '__main__':
    inspect_all()
