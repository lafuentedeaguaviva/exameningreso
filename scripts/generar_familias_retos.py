#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generador Automatizado de Familias de Retos Socráticos y Gemelos Calibrados (v6.1.0)
Genera el script SQL 'supabase_familias_retos_seed.sql' para poblar la tabla unificada
'catalogo_retos_socraticos' donde cada familia cuenta con 1 Reto Principal y 4 Retos
Similares Gemelos completos (con solución, trampa y tip de examen).
"""

import json
import os

OUTPUT_SQL_FILE = os.path.join(os.path.dirname(__file__), "..", "02_SEMILLAS_CONFIGURACION_SELAH.sql")

FAMILIAS_DATA = [
    {
        "familia_id": "len_inferencia_valida",
        "materia_id": "lenguaje",
        "tema_nombre": "Comprensión Lectora: Inferencia vs Extrapolación",
        "dificultad": "INTERMEDIO",
        "regla_de_oro": "Una inferencia legítima es una consecuencia necesaria de las premisas del autor; una extrapolación agrega supuestos no comprobados.",
        "tip_examen": "Busca la opción que NO introduzca conceptos nuevos que el autor nunca mencionó en el texto.",
        "variantes": [
            {
                "orden": 1,
                "es_principal": True,
                "titulo": "Comprensión Lectora: Inferencia Válida vs. Extrapolación",
                "enunciado": "En el enunciado: 'El docente debe mostrar templanza ante los conflictos del aula', la palabra TEMPLANZA significa:",
                "opciones": [
                    {"id": "A", "texto": "Serenidad, autocontrol y sobriedad emocional.", "es_correcta": True, "trampa": "Definición canónica precisa."},
                    {"id": "B", "texto": "Irritabilidad y respuesta agresiva inmediata.", "es_correcta": False, "trampa": "Antónimo directo y reacción impulsiva."},
                    {"id": "C", "texto": "Indiferencia absoluta y abandono del grupo escolar.", "es_correcta": False, "trampa": "Confusión entre calma y desinterés."},
                    {"id": "D", "texto": "Tristeza prolongada ante las dificultades.", "es_correcta": False, "trampa": "Atribución de estado afectivo depresivo ajeno al vocablo."}
                ],
                "correcta": "A",
                "trampa_tipica": "Confundir autocontrol (templanza) con pasividad o indiferencia.",
                "solucion": "1. Analizar el contexto del aula. 2. Identificar la raíz ética de 'templanza' (virtud cardinal de moderación). 3. Descartar extremos de ira y de desidia."
            },
            {
                "orden": 2,
                "es_principal": False,
                "titulo": "Inferencia Gemela #1: Contexto de Equidad y Justicia",
                "enunciado": "En la frase: 'El director actuó con ecuanimidad al distribuir los recursos pedagógicos', la palabra ECUANIMIDAD denota:",
                "opciones": [
                    {"id": "A", "texto": "Preferencia por los grupos más afines a su gestión.", "es_correcta": False, "trampa": "Distractor de sesgo o favoritismo común."},
                    {"id": "B", "texto": "Imparcialidad, rectitud y equilibrio de juicio.", "es_correcta": True, "trampa": "Sentido recto de neutralidad justa."},
                    {"id": "C", "texto": "Apatía total frente a las demandas escolares.", "es_correcta": False, "trampa": "Confusión de neutralidad con indolencia."},
                    {"id": "D", "texto": "Rigidez excesiva e imposición autoritaria.", "es_correcta": False, "trampa": "Confundir firmeza justa con autoritarismo."}
                ],
                "correcta": "B",
                "trampa_tipica": "Pensar que ecuanimidad significa ser indiferente o estricto.",
                "solucion": "Ecuanimidad proviene del latín 'aequus' (igual) y 'animus' (ánimo): mantener constante la serenidad y la justicia."
            },
            {
                "orden": 3,
                "es_principal": False,
                "titulo": "Inferencia Gemela #2: Detección de Premisas Ocultas",
                "enunciado": "Texto: 'Ningún estudiante que omitió la revisión bibliográfica aprobó el seminario de tesis'. ¿Cuál es la inferencia necesaria?",
                "opciones": [
                    {"id": "A", "texto": "Revisar la bibliografía garantiza automáticamente obtener la máxima nota.", "es_correcta": False, "trampa": "Extrapolación de condición necesaria a suficiente."},
                    {"id": "B", "texto": "La revisión bibliográfica fue una condición indispensable para aprobar.", "es_correcta": True, "trampa": "Inferencia deductiva válida directa."},
                    {"id": "C", "texto": "El seminario de tesis fue injustamente calificado.", "es_correcta": False, "trampa": "Juicio de valor no sustentado en el texto."},
                    {"id": "D", "texto": "Quienes leyeron muchos libros no necesitaron redactar la tesis.", "es_correcta": False, "trampa": "Falsa equivalencia absurda."}
                ],
                "correcta": "B",
                "trampa_tipica": "Confundir condición indispensable (necesaria) con garantía de excelencia (suficiente).",
                "solucion": "Si 'ningún estudiante sin X aprobó', entonces tener X es indispensable para aprobar, pero no garantiza aprobar solo por tenerlo."
            },
            {
                "orden": 4,
                "es_principal": False,
                "titulo": "Inferencia Gemela #3: Distinción entre Hecho y Opinión",
                "enunciado": "En el texto: 'El 82% de las escuelas rurales carece de laboratorios científicos digitales', la intención primordial del autor es:",
                "opciones": [
                    {"id": "A", "texto": "Presentar un dato estadístico verificable sobre la infraestructura escolar.", "es_correcta": True, "trampa": "Alineada con el enunciado objetivo."},
                    {"id": "B", "texto": "Expresar su desagrado subjetivo hacia los docentes rurales.", "es_correcta": False, "trampa": "Ataque infundado que contradice los datos."},
                    {"id": "C", "texto": "Demostrar que los laboratorios físicos son obsoletos.", "es_correcta": False, "trampa": "Extrapolación sin base empírica en la frase."},
                    {"id": "D", "texto": "Criticar a los estudiantes de áreas alejadas.", "es_correcta": False, "trampa": "Desviación acusatoria sin fundamento textual."}
                ],
                "correcta": "A",
                "trampa_tipica": "Asumir que un dato negativo implica animadversión hacia los sujetos mencionados.",
                "solucion": "La cifra cuantitativa porcentual reporta un hecho fáctico de carencia estructural, no una descalificación personal."
            },
            {
                "orden": 5,
                "es_principal": False,
                "titulo": "Inferencia Gemela #4: Conectores Lógicos y Coherencia",
                "enunciado": "Seleccione el conector que mantiene la coherencia: 'Estudió con dedicación todos los módulos; _______, obtuvo la nota requerida para su ingreso'.",
                "opciones": [
                    {"id": "A", "texto": "sin embargo", "es_correcta": False, "trampa": "Conector adversativo que contradice la relación causa-efecto."},
                    {"id": "B", "texto": "en consecuencia", "es_correcta": True, "trampa": "Conector consecutivo que expresa el resultado lógico."},
                    {"id": "C", "texto": "a pesar de que", "es_correcta": False, "trampa": "Conector concesivo incompatible con la estructura."},
                    {"id": "D", "texto": "más bien", "es_correcta": False, "trampa": "Conector de corrección discursiva inapropiado."}
                ],
                "correcta": "B",
                "trampa_tipica": "Elegir un conector por sonido familiar en vez de verificar la relación de causa y efecto.",
                "solucion": "La causa es estudiar con dedicación; el efecto natural esperado es el logro de la nota. Se requiere conector de consecuencia."
            }
        ]
    },
    {
        "familia_id": "ley070_principios_descolonizacion",
        "materia_id": "normativa-pedagogica",
        "tema_nombre": "Ley 070 Avelino Siñani: Bases y Fines del SEP",
        "dificultad": "INTERMEDIO",
        "regla_de_oro": "La educación boliviana es descolonizadora, comunitaria, productiva e intracultural/intercultural/plurilingüe.",
        "tip_examen": "En preguntas sobre la Ley 070, descarta siempre opciones que promuevan memorización bancaria o individualismo competitivo.",
        "variantes": [
            {
                "orden": 1,
                "es_principal": True,
                "titulo": "Ley 070: Bases Filosóficas de la Educación Descolonizadora",
                "enunciado": "Según el Artículo 1 de la Ley 070, la educación es descolonizadora porque:",
                "opciones": [
                    {"id": "A", "texto": "Revaloriza las identidades y saberes de los pueblos indígenas frente al colonialismo.", "es_correcta": True, "trampa": "Base canónica de la Ley 070."},
                    {"id": "B", "texto": "Prohíbe el uso de idiomas extranjeros y de tecnologías globales.", "es_correcta": False, "trampa": "Falso purismo aislacionista desmentido por la ley."},
                    {"id": "C", "texto": "Impone un examen único exclusivamente en lengua originaria.", "es_correcta": False, "trampa": "Confusión sobre el plurilingüismo articulado."},
                    {"id": "D", "texto": "Elimina las matemáticas formales y el método científico.", "es_correcta": False, "trampa": "Criterio distorsionado que contradice la ciencia articulada."}
                ],
                "correcta": "A",
                "trampa_tipica": "Creer que descolonización significa rechazar la ciencia moderna o encerrarse al mundo.",
                "solucion": "Descolonización articula saberes propios con conocimientos universales, erradicando hegemonías discriminatorias."
            },
            {
                "orden": 2,
                "es_principal": False,
                "titulo": "Ley 070 Gemela #1: Intraculturalidad vs Interculturalidad",
                "enunciado": "La diferencia fundamental entre Intraculturalidad e Interculturalidad en la Ley 070 radica en que:",
                "opciones": [
                    {"id": "A", "texto": "La intraculturalidad fortalece la propia identidad; la interculturalidad promueve el diálogo igualitario entre culturas.", "es_correcta": True, "trampa": "Definición exacta del Artículo 6."},
                    {"id": "B", "texto": "La interculturalidad es solo para extranjeros y la intraculturalidad para bolivianos.", "es_correcta": False, "trampa": "Confusión etimológica burda."},
                    {"id": "C", "texto": "Ambos conceptos son sinónimos idénticos sin distinción pedagógica.", "es_correcta": False, "trampa": "Omitir la complementariedad intrapersonal e interpersonal."},
                    {"id": "D", "texto": "La intraculturalidad reemplaza el currículo nacional.", "es_correcta": False, "trampa": "Atribución de fragmentación ilegal."}
                ],
                "correcta": "A",
                "trampa_tipica": "Confundir el auto-reconocimiento (intra) con la relación entre culturas diversas (inter).",
                "solucion": "Intraculturalidad mira hacia adentro (recuperación de lengua y cultura); interculturalidad mira hacia el diálogo con otros pueblos."
            },
            {
                "orden": 3,
                "es_principal": False,
                "titulo": "Ley 070 Gemela #2: Los Cuatro Momentos Metodológicos",
                "enunciado": "¿Cuál es la secuencia correcta de los momentos metodológicos en el Modelo Sociocomunitario Productivo?",
                "opciones": [
                    {"id": "A", "texto": "Teoría -> Examen -> Memorización -> Calificación.", "es_correcta": False, "trampa": "Secuencia de la pedagogía tradicional bancaria."},
                    {"id": "B", "texto": "Práctica -> Teoría -> Valoración -> Producción.", "es_correcta": True, "trampa": "Secuencia metodológica oficial del currículo base."},
                    {"id": "C", "texto": "Producción -> Valoración -> Hipótesis -> Monografía.", "es_correcta": False, "trampa": "Alteración del orden pedagógico."},
                    {"id": "D", "texto": "Discurso -> Dictado -> Control de lectura -> Tarea.", "es_correcta": False, "trampa": "Conductismo superado por la normativa."}
                ],
                "correcta": "B",
                "trampa_tipica": "Empezar por la Teoría como se hacía en el modelo tradicional.",
                "solucion": "La metodología sociocomunitaria siempre arranca desde la Práctica (vivencia, contacto con la realidad) antes de teorizar."
            },
            {
                "orden": 4,
                "es_principal": False,
                "titulo": "Ley 070 Gemela #3: La Estructura del SEP",
                "enunciado": "El Sistema Educativo Plurinacional (SEP) se estructura en tres subsistemas:",
                "opciones": [
                    {"id": "A", "texto": "Inicial, Primaria y Secundaria.", "es_correcta": False, "trampa": "Estos son niveles del subsistema regular, no subsistemas generales."},
                    {"id": "B", "texto": "Regular, Alternativa y Especial, y Educación Superior de Formación Profesional.", "es_correcta": True, "trampa": "Estructura formal del Artículo 8."},
                    {"id": "C", "texto": "Fiscal, Particular y de Convenio.", "es_correcta": False, "trampa": "Estas son formas de administración, no subsistemas."},
                    {"id": "D", "texto": "Urbana, Rural e Internacional.", "es_correcta": False, "trampa": "Ámbitos geográficos, no pedagógicos."}
                ],
                "correcta": "B",
                "trampa_tipica": "Confundir niveles de escolaridad (Primaria/Secundaria) con los subsistemas macro del SEP.",
                "solucion": "Los 3 grandes subsistemas son: 1. Regular, 2. Alternativa/Especial, 3. Superior (donde están las ESFM y Universidades)."
            },
            {
                "orden": 5,
                "es_principal": False,
                "titulo": "Ley 070 Gemela #4: Rol del Maestro en el Estado Plurinacional",
                "enunciado": "El perfil profesional del futuro maestro egresado de la ESFM enfatiza:",
                "opciones": [
                    {"id": "A", "texto": "Ser un simple transmisor pasivo de contenidos estandarizados.", "es_correcta": False, "trampa": "Modelo enciclopedista obsoleto."},
                    {"id": "B", "texto": "Líder comunitario, investigador de la realidad y transformador social con vocación de servicio.", "es_correcta": True, "trampa": "Perfil de egreso oficial de las ESFM."},
                    {"id": "C", "texto": "Burócrata administrativo enfocado solo en el llenado de notas.", "es_correcta": False, "trampa": "Desviación burocrática negativa."},
                    {"id": "D", "texto": "Evaluador sancionador orientado a la reprobación masiva.", "es_correcta": False, "trampa": "Contradicción con la pedagogía comunitaria solidaria."}
                ],
                "correcta": "B",
                "trampa_tipica": "Concebir al docente como mero calificador en lugar de agente de cambio social.",
                "solucion": "El maestro en el modelo actual es un investigador de su entorno que vincula el aula con la vida comunitaria productiva."
            }
        ]
    }
]

def generar_sql():
    sql_lines = [
        "-- ============================================================================",
        "-- SEMILLA MAESTRA: FAMILIAS DE RETOS SOCRÁTICOS Y GEMELOS CALIBRADOS (v6.1.0)",
        "-- Cada familia cuenta con 1 Reto Principal y 4 Retos Similares de Tu Turno.",
        "-- Totalmente integrados en 'catalogo_retos_socraticos'.",
        "-- ============================================================================\n",
        "INSERT INTO public.catalogo_retos_socraticos (",
        "  id, materia_id, familia_concepto_id, reto_padre_id, es_reto_principal, orden_en_familia,",
        "  titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso,",
        "  tip_examen, regla_de_oro, dificultad, activo",
        ") VALUES"
    ]

    inserts = []
    for fam in FAMILIAS_DATA:
        fam_id = fam["familia_id"]
        materia_id = fam["materia_id"]
        regla_oro = fam["regla_de_oro"].replace("'", "''")
        tip_ex = fam["tip_examen"].replace("'", "''")
        dif = fam["dificultad"]

        id_padre = None
        for var in fam["variantes"]:
            orden = var["orden"]
            es_prin = var["es_principal"]
            var_id = f"mashal-{fam_id}-v{orden}"
            if es_prin:
                id_padre = var_id
                reto_padre_sql = "NULL"
            else:
                reto_padre_sql = f"'{id_padre}'"

            titulo = var["titulo"].replace("'", "''")
            enunciado = var["enunciado"].replace("'", "''")
            opciones_json = json.dumps(var["opciones"], ensure_ascii=False).replace("'", "''")
            correcta = var["correcta"]
            trampa = var["trampa_tipica"].replace("'", "''")
            solucion = var["solucion"].replace("'", "''")

            val = f"  ('{var_id}', '{materia_id}', '{fam_id}', {reto_padre_sql}, {str(es_prin).lower()}, {orden}, '{titulo}', '{enunciado}', '{opciones_json}'::jsonb, '{correcta}', '{trampa}', '{solucion}', '{tip_ex}', '{regla_oro}', '{dif}', true)"
            inserts.append(val)

    sql_content = "\n".join(sql_lines) + "\n" + ",\n".join(inserts) + "\nON CONFLICT (familia_concepto_id, orden_en_familia) DO UPDATE SET\n  titulo = EXCLUDED.titulo,\n  enunciado_problema = EXCLUDED.enunciado_problema,\n  opciones = EXCLUDED.opciones,\n  opcion_correcta = EXCLUDED.opcion_correcta,\n  trampa_tipica = EXCLUDED.trampa_tipica,\n  solucion_paso_a_paso = EXCLUDED.solucion_paso_a_paso,\n  tip_examen = EXCLUDED.tip_examen,\n  regla_de_oro = EXCLUDED.regla_de_oro;\n"

    with open(OUTPUT_SQL_FILE, "w", encoding="utf-8") as f:
        f.write(sql_content)

    print(f"✅ Archivo SQL generado exitosamente: {OUTPUT_SQL_FILE}")
    print(f"📊 Total Familias: {len(FAMILIAS_DATA)}")
    print(f"🎯 Total Retos Generados: {len(inserts)} (1 Principal + 4 Similares por Familia)")

if __name__ == "__main__":
    generar_sql()
