# Currícula Maestra de Lenguaje, Ortografía, Gramática y Redacción — Andamiaje Socrático SELAH (2026)

> **Estándar Pedagógico:** Lenguaje cercano, divertido, vertical y sin saltos conceptuales para estudiantes de colegio en Bolivia (ejemplos en **Bolivianos `Bs.` / `Bs`**, nunca en dólares).  
> **Cierre Bíblico Gozoso:** Cada lección, laboratorio y examen final cierra con una frase bíblica alegre y mesiánica (`joyfulBiblicalClosingService.ts`).  
> **Costo en Tokens para Estudiantes:** `$0` tokens en práctica parametrizada (`languageLevelingGeneratorService.ts`) y Tutor Socrático Azriel (`languageCampAzrielFaqs.ts`).

---

## Arquitectura General
- **Escuela:** `ESC_LENGUAJE` — *Escuela de Lenguaje y Ortografía*
- **Campamentos:** 8 campamentos progresivos sin saltos (3 de Ortografía/Puntuación, 4 de Gramática y Sintaxis, 1 de Redacción y Comprensión)
- **Temas:** 34 temas con micro-lección socrática de 3 tarjetas (`src/data/richLessons/campLenguaje.ts`) + práctica socrática parametrizada (`$0` tokens)
- **Laboratorios con Criterio Observable:** 8 (`src/domain/services/campGameLabCatalog.ts`)
- **Tutor Azriel (`$0` tokens):** 24 FAQs curadas (`src/data/languageCampAzrielFaqs.ts`, 3 por campamento, conectadas en `SocraticFaqTutorService.getPredefinedQuestionsForChallenge`)
- **Gráficos Vectoriales:** 100% de los `topicId` resuelven a un gráfico `svg://visual-card?...theme=leng` en `src/domain/services/svgDiagramResolver.ts`
- **Generador Cliente (`$0` tokens):** `src/domain/services/languageLevelingGeneratorService.ts` (34 `templateId`s con mezcla aleatoria de opciones A/B/C/D)
- **Seguridad en Supabase (RLS activo):** En Supabase solo vive el progreso (`progreso_temas_usuario`), accesos por módulo/cupones (`usuario_modulos_acceso`, `cupones_hermanos`), boletín/PDFs y buzón docente (`consultas_frecuentes_tutor`, `buzon_dudas_pendientes`). Cero claves de IA en el frontend estudiantil.

---

## Campamentos, Temas, Ejemplos Verticales, Gráficos `svg://` y FAQs de Azriel

### 1. Sílabas, Tildación y Diacrítica (`camp-leng-ortografia`)
- **Laboratorio:** `lab-leng-ortografia-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s diferenciando diptongo/hiato, agudas/graves/esdrújulas y tilde diacrítica.*

#### Temas (4)
1. **`tema-leng-silabas-diptongo` — Sílabas, Diptongo, Triptongo e Hiato**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=S%C3%8DLABAS+%C2%B7+DIPTONGO+E+HIATO&title=Uni%C3%B3n+vs.+Separaci%C3%B3n&left=cie-lo+%28diptongo%29&right=Ma-r%C3%AD-a+%28hiato%29&footer=Abiertas%3A+a%2C+e%2C+o+%C2%B7+Cerradas%3A+i%2C+u`
   - **Ejemplo vertical:**
     - Vocales abiertas: `a, e, o` · Cerradas: `i, u`
     - `cie-lo` → cerrada + abierta sin fuerza en cerrada = **diptongo** (juntas)
     - `te-a-tro` → dos abiertas = **hiato simple** (separadas)
     - `Ma-rí-a` → cerrada tónica + abierta = **hiato acentual** (separadas)

2. **`tema-leng-acentuacion` — Agudas, Graves, Esdrújulas y Sobresdrújulas**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=REGLAS+DE+TILDACI%C3%93N&title=Agudas+%C2%B7+Graves+%C2%B7+Esdr%C3%BAjulas&left=cami%C3%B3n+%28aguda+en+n%29&right=examen+%28grave+en+n%29&footer=Esdr%C3%BAjulas+y+sobresdr%C3%BAjulas%3A+SIEMPRE+llevan+tilde`
   - **Ejemplo vertical:**
     - `ca-MIÓN` → aguda terminada en `n` → **lleva tilde**
     - `e-XA-men` → grave terminada en `n` → **NO lleva tilde**
     - `e-XÁ-me-nes` → esdrújula → **SIEMPRE lleva tilde**

3. **`tema-leng-hiato-diptongo-tilde` — Tildación Especial: Hiato, Monosílabos y `-mente`**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=TILDACI%C3%93N+ESPECIAL&title=Hiato+%C2%B7+Monos%C3%ADlabos+%C2%B7+-mente&left=pa-%C3%ADs+%28hiato%29+%C2%B7+f%C3%A1cilmente&right=fue+%2F+vio+%2F+dio+%2F+ti+%28SIN+tilde%29&footer=Los+adverbios+en+-mente+conservan+la+tilde+del+adjetivo`
   - **Ejemplo vertical:**
     - `pa-ís` → hiato acentual → **lleva tilde** aunque termine en `s`
     - `fue, fui, dio, vio, ti` → monosílabos → **NUNCA llevan tilde**
     - `fácil` (con tilde) + `-mente` → `fácilmente` (**conserva la tilde**)

4. **`tema-leng-diacritica` — Tilde Diacrítica (`tú/tu`, `él/el`, `sí/si`, `aún/aun`, `qué/que`)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=TILDE+DIACR%C3%8DTICA&title=Distingue+Funciones&left=t%C3%BA+%2F+%C3%A9l+%2F+s%C3%AD+%2F+a%C3%BAn+%28todav%C3%ADa%29&right=tu+%2F+el+%2F+si+%2F+aun+%28incluso%29&footer=t%C3%A9+%28bebida%29+vs.+te+%28pronombre%29+%C2%B7+qu%C3%A9%2Fqui%C3%A9n+%28pregunta%29`
   - **Ejemplo vertical:**
     - `"Tu cuaderno cuesta 20 Bs, pero tú aún no lo usas."`
     - `Tu` = posesivo (sin tilde)
     - `tú` = pronombre personal (con tilde)
     - `aún` = todavía (con tilde)

#### FAQs de Azriel — Campamento 1 (3)
1. *¿Por qué "camión" lleva tilde y "examen" NO, si ambas terminan en N?* (`aguda`, `grave`, `esdrujula`, `tilde`, `examen`, `camion`)
2. *¿Cómo diferencio un diptongo de un hiato y por qué "fue" no lleva tilde?* (`silaba`, `diptongo`, `hiato`, `maria`, `cielo`, `fue`, `mente`)
3. *¿Cuándo llevan tilde "tú", "él", "sí" y "aún"?* (`diacritica`, `tu`, `el`, `si`, `aun`, `mas`, `te`, `que`)

---

### 2. Ortografía de Letras y Homófonos (`camp-leng-grafemas-puntuacion`)
- **Laboratorio:** `lab-leng-grafemas-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s dominando B/V, C/S/Z, G/J/H, homófonos y porque/por qué/sino/si no.*

#### Temas (5)
1. **`tema-leng-grafemas-bv` — Uso de B y V (`mb/nv`, `-aba`, `-bilidad`, `estuve/tuve`)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+B+Y+V&title=Reglas+Seguras+B+%2F+V&left=mb+%2F+bl+%2F+-aba+%E2%86%92+cambio%2C+cantaba&right=nv+%2F+estuve+%2F+tuve+%E2%86%92+invierno&footer=Despu%C3%A9s+de+M+va+B+%C2%B7+Despu%C3%A9s+de+N+va+V`
   - **Ejemplo vertical:**
     - `M` + `B` → `cambio`, `campo`
     - `N` + `V` → `invierno`, `enviar`
     - Pretéritos `estuve`, `anduve`, `tuve` → siempre **V**

2. **`tema-leng-grafemas` — Uso de C, S, Z y X (`-ción/-sión`, `-ez/-eza`, plurales)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+C+%2F+S+%2F+Z+%2F+X&title=Familias+L%C3%A9xicas&left=cantor+%E2%86%92+canci%C3%B3n+%28-ci%C3%B3n%29&right=decisivo+%E2%86%92+decisi%C3%B3n+%28-si%C3%B3n%29&footer=Plural+de+palabras+en+Z+cambia+a+C%3A+l%C3%A1piz+%E2%86%92+l%C3%A1pices`
   - **Ejemplo vertical:**
     - `cantor` (`-tor`) → `canción` (`-ción`)
     - `decisivo` (`-sivo`) → `decisión` (`-sión`)
     - `lápiz` → `lápices` (Z cambia a C delante de `e`)

3. **`tema-leng-grafemas-gjh` — Uso de G, J, H, LL/Y y R/RR**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ORTOGRAF%C3%8DA%3A+G%2FJ+%C2%B7+H+%C2%B7+R%2FRR&title=Sonidos+Parecidos+y+Mudos&left=proteger+%28-ger%29+%C2%B7+garaje+%28-aje%29&right=huevo+%28hue-%29+%C2%B7+carro+vs.+alrededor&footer=RR+solo+entre+vocales+%C2%B7+H+en+inicios+hie-%2C+hue-%2C+hum-`
   - **Ejemplo vertical:**
     - `-ger / -gir` → `proteger`, `dirigir` (excepciones: `tejer`, `crujir`)
     - `-aje / -eje` → `garaje`, `viaje`
     - `RR` solo entre vocales (`carro`), tras `L/N/S` una sola `R` (`alrededor`)

4. **`tema-leng-homofonos` — Homófonos Trampa (`hay/ahí/ay`, `a ver/haber`, `has/haz`, `vaya/valla`)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=HOM%C3%93FONOS+TRAMPA&title=Suenan+Igual%2C+Significan+Distinto&left=hay+%28haber%29+%C2%B7+ah%C3%AD+%28lugar%29&right=%C2%A1ay%21+%28dolor%29+%C2%B7+a+ver+%28mirar%29&footer=halla+%28encuentra%29+vs.+haya+%28haber%29+%C2%B7+has+%28tener%29+vs.+haz`
   - **Ejemplo vertical:**
     - `"Voy a ver si hay cuadernos de 15 Bs ahí."`
     - `a ver` = a mirar
     - `hay` = existen
     - `ahí` = en ese lugar

5. **`tema-leng-porque-sino` — Palabras Juntas o Separadas (`porque/por qué/porqué`, `sino/si no`)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=JUNTAS+O+SEPARADAS&title=Porque+%C2%B7+Por+qu%C3%A9+%C2%B7+Sino+%C2%B7+Si+no&left=%C2%BFPor+qu%C3%A9%3F+%28pregunta%29+%C2%B7+porque+%28causa%29&right=sino+%28contraste%29+%C2%B7+si+no+%28condici%C3%B3n%29&footer=el+porqu%C3%A9+%3D+el+motivo+%C2%B7+Si+cabe+%22acaso%22+en+medio+%E2%86%92+si+no`
   - **Ejemplo vertical:**
     - `¿Por qué?` = pregunta
     - `porque` = causa/respuesta
     - `el porqué` = el motivo
     - `sino` = contraste (*No quiero té, sino café*)
     - `si no` = condición (*Si no ahorro 50 Bs, no compro el libro*)

#### FAQs de Azriel — Campamento 2 (3)
1. *¿Cómo sé cuándo usar B/V, -ción/-sión y G/J/R/RR?*
2. *¿Cuándo escribo "hay", "ahí", "¡ay!" y "a ver" vs. "haber"?*
3. *¿Cuál es la diferencia entre "porque", "por qué", "porqué", "sino" y "si no"?*

---

### 3. Puntuación, Mayúsculas y Abreviaturas (`camp-leng-puntuacion-estilo`)
- **Laboratorio:** `lab-leng-puntuacion-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s evitando coma entre sujeto y verbo y escribiendo símbolos sin punto.*

#### Temas (4)
1. **`tema-leng-puntuacion` — Coma, Punto y Punto y Coma**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SIGNOS+DE+PUNTUACI%C3%93N&title=Coma+%C2%B7+Punto+%C2%B7+Punto+y+Coma&left=Mateo%2C+ven+%28vocativo%29&right=Punto+%28.%29+%3D+cierre+de+idea&footer=PROHIBIDO+poner+coma+entre+el+Sujeto+y+el+Verbo`
2. **`tema-leng-dos-puntos-comillas` — Dos Puntos, Comillas, Paréntesis y Raya**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=DOS+PUNTOS+%C2%B7+COMILLAS+%C2%B7+RAYA&title=Citas%2C+Listas+y+Di%C3%A1logos&left=Dijo%3A+%22Cuesta+2+Bs%22.&right=Frutas%3A+manzana%2C+uva+y+pera&footer=Dos+puntos+anuncian+lista+o+cita+%C2%B7+Raya+%28%E2%80%94%29+abre+di%C3%A1logo`
3. **`tema-leng-mayusculas` — Mayúsculas, Minúsculas y Signos ¿? ¡!**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=MAY%C3%9ASCULAS+Y+SIGNOS+%C2%BF%3F+%C2%A1%21&title=Presentaci%C3%B3n+Correcta&left=Nombres+propios%3A+Bolivia%2C+Mateo&right=D%C3%ADas+y+meses%3A+lunes%2C+mayo&footer=En+espa%C3%B1ol+abrimos+SIEMPRE+con+%C2%BF+y+%C2%A1`
4. **`tema-leng-siglas-numeros` — Abreviaturas, Siglas, Acrónimos y Números**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ABREVIATURAS+%C2%B7+SIGLAS+%C2%B7+S%C3%8DMBOLOS&title=Escritura+Formal&left=Dr.+%2F+p%C3%A1g.+%28llevan+punto%29&right=50+Bs+%2F+10+km+%2F+las+ONG+%28sin+punto%29&footer=Los+s%C3%ADmbolos+%28Bs%2C+km%2C+kg%29+NO+llevan+punto+ni+plural+-s`

#### FAQs de Azriel — Campamento 3 (3)
1. *¿Por qué no debo poner coma entre el sujeto y el verbo?*
2. *¿Cuándo van los dos puntos y cómo escribo símbolos como Bs o km?*
3. *¿Los días de la semana, meses y gentilicios llevan mayúscula?*

---

### 4. Gramática I: Sustantivo, Adjetivo y Pronombre (`camp-leng-gramatica`)
- **Laboratorio:** `lab-leng-gramatica-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s diferenciando determinantes, pronombres ("detrás de mí") y ordinales.*

#### Temas (4)
1. **`tema-leng-categorias` — Sustantivo y Artículo (Género, Número y Tipos)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SUSTANTIVO+Y+ART%C3%8DCULO&title=Nombra+y+Presenta&left=Colectivo%3A+bandada+%28singular%29&right=el+%C3%A1guila+blanca+%28femenino%29&footer=Sustantivos+en+a-+t%C3%B3nica+usan+%22el%22+pero+siguen+siendo+femeninos`
2. **`tema-leng-adjetivo-pronombre` — El Adjetivo Calificativo, Grados y Apócope**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ADJETIVO+%C2%B7+GRADOS+Y+AP%C3%93COPE&title=Describe+y+Compara&left=Positivo%3A+alto+%C2%B7+Superlativo%3A+alt%C3%ADsimo&right=Ap%C3%B3cope%3A+buen+d%C3%ADa+%C2%B7+gran+libro&footer=No+digas+%22m%C3%A1s+mejor%22+ni+%22la+primer+vez%22+%28la+primera+vez%29`
3. **`tema-leng-determinantes` — Determinantes: Demostrativos, Posesivos y Numerales**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=DETERMINANTES&title=Acompa%C3%B1an+al+Sustantivo&left=Este+libro+%C2%B7+mi+mochila+%2880+Bs%29&right=Ordinal%3A+11.%C2%B0+und%C3%A9cimo+lugar&footer=Ordinal+%3D+orden+%28und%C3%A9cimo%29+%C2%B7+Partitivo+%3D+fracci%C3%B3n+%28onceavo%29`
4. **`tema-leng-pronombres` — Pronombres Personales, Posesivos y Relativos**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=PRONOMBRES&title=Reemplazan+al+Sustantivo&left=conmigo+%C2%B7+contigo+%C2%B7+el+m%C3%ADo&right=Detr%C3%A1s+de+m%C3%AD+%28NO+%22detr%C3%A1s+m%C3%ADo%22%29&footer=%22m%C3%AD%22+y+%22t%C3%BA%22+pronombre+llevan+tilde%3B+%22ti%22+NUNCA+lleva+tilde`

#### FAQs de Azriel — Campamento 4 (3)
1. *¿Cómo diferencio un determinante de un pronombre?*
2. *¿Se dice "onceavo lugar" o "undécimo lugar"?*
3. *¿Por qué se dice "el agua fría" si "agua" es femenino?*

---

### 5. Gramática II: El Verbo, Adverbio y Nexos (`camp-leng-verbos`)
- **Laboratorio:** `lab-leng-verbos-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s conjugando irregulares ("satisfizo", "quepo") y usando adverbios invariables.*

#### Temas (5)
1. **`tema-leng-verbo-tiempos` — El Verbo: Persona, Número y Tiempos Verbales**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=EL+VERBO%3A+TIEMPOS&title=Simple+vs.+Compuesto&left=Simple%3A+Ayer+compr%C3%A9+%28foto%29&right=Imperfecto%3A+Caminaba+%28video%29&footer=Nunca+a%C3%B1adas+-s+al+pasado%3A+%22viniste%22%2C+%22comiste%22+%28no+-stes%29`
2. **`tema-leng-modos-verbales` — Modos Verbales (Indicativo, Subjuntivo, Imperativo) e Irregulares**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=MODOS+E+IRREGULARES&title=Realidad+%C2%B7+Deseo+%C2%B7+Orden&left=Indicativo+%2F+Subjuntivo+%2F+Imperativo&right=hacer+%E2%86%92+hizo+%C2%B7+satisfacer+%E2%86%92+satisfizo&footer=caber+%E2%86%92+quepo+%C2%B7+andar+%E2%86%92+anduve+%C2%B7+prever+%E2%86%92+previ%C3%B3`
3. **`tema-leng-verboides-adverbio` — Los Verboides: Infinitivo, Gerundio y Participio**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=VERBOIDES+NO+CONJUGADOS&title=Infinitivo+%C2%B7+Gerundio+%C2%B7+Participio&left=Infinitivo%3A+-ar%2F-er%2F-ir+%C2%B7+Participio%3A+-ado&right=Gerundio+%28-ando%29%3A+acci%C3%B3n+simult%C3%A1nea&footer=Los+verboides+no+tienen+persona+%C2%B7+Evita+el+gerundio+posterior`
4. **`tema-leng-adverbios` — El Adverbio (Lugar, Tiempo, Modo, Cantidad, Duda)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=EL+ADVERBIO+INVARIABLE&title=Lugar+%C2%B7+Tiempo+%C2%B7+Modo+%C2%B7+Cantidad&left=%E2%9C%85+medio+cansadas+%C2%B7+corren+r%C3%A1pido&right=%E2%9D%8C+medios+cansadas+%C2%B7+corren+r%C3%A1pidos&footer=El+adverbio+NUNCA+cambia+de+g%C3%A9nero+ni+n%C3%BAmero`
5. **`tema-leng-preposiciones-conjunciones` — Preposiciones, Conjunciones e Interjecciones**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=PREPOSICIONES+Y+CONJUNCIONES&title=Enlaces+Exactos&left=Sof%C3%ADa+e+In%C3%A9s+%C2%B7+siete+u+ocho+Bs&right=%E2%9C%85+con+base+en+%C2%B7+de+acuerdo+con&footer=y+%E2%86%92+e+ante+i%2Fhi+%C2%B7+o+%E2%86%92+u+ante+o%2Fho+%C2%B7+Evita+%22en+base+a%22`

#### FAQs de Azriel — Campamento 5 (3)
1. *¿Se dice "vinistes" o "viniste" y "satisfació" o "satisfizo"?*
2. *¿Por qué se dice "medio cansadas" y no "medios cansadas"?*
3. *¿Cuándo cambio "y" por "e" y "o" por "u"?*

---

### 6. Gramática III: Concordancia y Oración Simple (`camp-leng-sintaxis-base`)
- **Laboratorio:** `lab-leng-sintaxis-base-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s evitando "hubieron" y diferenciando Atributo, OD y OI.*

#### Temas (4)
1. **`tema-leng-concordancia-gramatical` — Concordancia Nominal y Verbal (Casos Trampa)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=CONCORDANCIA+GRAMATICAL&title=Casos+Trampa+de+Examen&left=Hubo+50+ofertas+%C2%B7+Hace+2+a%C3%B1os&right=La+gente+aplaudi%C3%B3+%28colectivo%29&footer=%22Haber%22+impersonal+SIEMPRE+va+en+singular+%28hubo%2C+habr%C3%A1%29`
2. **`tema-leng-sujeto-predicado` — Sujeto (Expreso, Tácito, Compuesto) y Predicado**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SUJETO+Y+PREDICADO&title=Expreso+%C2%B7+T%C3%A1cito+%C2%B7+Compuesto&left=Llegaron+los+alumnos+%28Sujeto%29&right=Comimos+salte%C3%B1as+%28T%C3%A1cito%3A+Nosotros%29&footer=Pregunta+al+verbo+conjugado%3A+%C2%BFQui%C3%A9n%28es%29+realizan+la+acci%C3%B3n%3F`
3. **`tema-leng-predicado-nominal-verbal` — Predicado Nominal vs. Verbal y Voz Pasiva**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=PREDICADO+NOMINAL+Y+VOZ+PASIVA&title=Atributo+vs.+Acci%C3%B3n&left=Nominal%3A+La+entrada+es+barata&right=Pasiva%3A+Fue+le%C3%ADda+por+Mateo&footer=Verbos+copulativos%3A+ser%2C+estar%2C+parecer+%E2%86%92+llevan+Atributo`
4. **`tema-leng-complementos-verbo` — Complementos del Verbo: OD, OI y Circunstanciales**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=COMPLEMENTOS+DEL+VERBO&title=OD+%C2%B7+OI+%C2%B7+Circunstancial&left=OD%3A+un+libro+%28lo+regal%C3%B3%29&right=OI%3A+a+Sof%C3%ADa+%28le+regal%C3%B3%29&footer=CC+responde%3A+%C2%BFD%C3%B3nde%3F%2C+%C2%BFCu%C3%A1ndo%3F%2C+%C2%BFC%C3%B3mo%3F%2C+%C2%BFCu%C3%A1nto%3F`

#### FAQs de Azriel — Campamento 6 (3)
1. *¿Se dice "hubieron muchos premios" o "hubo muchos premios"?*
2. *¿Cómo hallo el sujeto si está al final o si es tácito?*
3. *¿Cómo diferencio el Objeto Directo (OD) del Objeto Indirecto (OI)?*

---

### 7. Gramática IV: Oración Compuesta y Subordinación (`camp-leng-sintaxis`)
- **Laboratorio:** `lab-leng-sintaxis-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s diferenciando coordinadas, yuxtapuestas y subordinadas ("cuyo").*

#### Temas (4)
1. **`tema-leng-oracion-compuesta` — Oración Simple vs. Compuesta Coordinada**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SIMPLE+VS.+COORDINADA&title=Cuenta+los+Verbos+Conjugados&left=1+verbo+%3D+Simple+%28Quiero+ir%29&right=2%2B+verbos+%3D+Coordinada+%28y%2Fpero%2Fo%29&footer=Los+infinitivos+%28-ar%2F-er%2F-ir%29+NO+cuentan+como+verbo+conjugado`
2. **`tema-leng-yuxtapuestas` — Oraciones Yuxtapuestas (Sin Nexo, con Puntuación)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=ORACIONES+YUXTAPUESTAS&title=Sin+Nexo%2C+con+Puntuaci%C3%B3n&left=Llegu%C3%A9%2C+pagu%C3%A9+5+Bs%2C+sal%C3%AD.&right=2%2B+verbos+unidos+por+%2C+%2F+%3B+%2F+%3A&footer=No+uses+palabras+enlace+%28y%2C+pero%2C+porque%29%3B+solo+puntuaci%C3%B3n`
3. **`tema-leng-subordinacion` — Oración Subordinada Sustantiva y Adjetiva (Relativos)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SUBORDINADA+SUSTANTIVA+Y+ADJETIVA&title=Proposici%C3%B3n+Dependiente&left=El+libro+%5Bque+compr%C3%A9%5D+es+%C3%BAtil&right=El+autor+cuyo+libro+le%C3%AD&footer=%22Cuyo%22+indica+posesi%C3%B3n+y+reemplaza+al+incorrecto+%22que+su%22`
4. **`tema-leng-subordinadas-adverbiales` — Oración Subordinada Adverbial (Causa, Condición, Concesión)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SUBORDINADA+ADVERBIAL&title=Causa+%C2%B7+Condici%C3%B3n+%C2%B7+Concesi%C3%B3n&left=Si+ahorras+10+Bs+%28condicional%29&right=Aunque+llueva%2C+vamos+%28concesiva%29&footer=Causal+%28porque%29+%C2%B7+Final+%28para+que%29+%C2%B7+Concesiva+%28aunque%29`

#### FAQs de Azriel — Campamento 7 (3)
1. *¿Cómo distingo oración simple, coordinada y yuxtapuesta?*
2. *¿Por qué es incorrecto decir "el autor que su libro leí"?*
3. *¿Qué diferencia hay entre subordinada causal, condicional y concesiva?*

---

### 8. Redacción, Vicios y Comprensión Lectora (`camp-leng-conectores`)
- **Laboratorio:** `lab-leng-conectores-sprint`
- **Criterio observable:** *Meta observable: 4/4 aciertos en < 90 s distinguiendo contraste vs. causa, dequeísmo y literal vs. inferencia.*

#### Temas (4)
1. **`tema-leng-conectores` — Conectores Lógicos y Cohesión del Párrafo**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=CONECTORES+L%C3%93GICOS&title=Puentes+entre+Ideas&left=Contraste%3A+sin+embargo&right=Causa%3A+porque+%2F+Efecto%3A+as%C3%AD+que&footer=Elige+el+conector+seg%C3%BAn+la+relaci%C3%B3n+real+de+las+frases`
2. **`tema-leng-vicios-redaccion` — Vicios de Redacción (Redundancia, Dequeísmo y Cosismo)**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=VICIOS+DE+REDACCI%C3%93N&title=Redundancia+%C2%B7+Deque%C3%ADsmo&left=%E2%9D%8C+Pienso+de+que+%2F+subir+arriba&right=%E2%9C%85+Pienso+que+%2F+subir&footer=Prueba+de+%22ESO%22%3A+Pienso+ESO+%E2%86%92+Pienso+QUE+%28sin+%22de%22%29`
3. **`tema-leng-analogias` — Sinónimos, Antónimos, Polisemia y Analogías Verbales**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=SIN%C3%93NIMOS+Y+ANALOG%C3%8DAS&title=Relaci%C3%B3n+A+%3A+B+%3A%3A+C+%3A+D&left=M%C3%A9dico+%3A+Hospital&right=Docente+%3A+Colegio&footer=Identifica+primero+el+tipo+de+relaci%C3%B3n+y+mant%C3%A9n+el+mismo+orden`
4. **`tema-leng-comprension-lectora` — Comprensión Lectora: Idea Principal, Tipos de Texto e Inferencia**
   - **Gráfico:** `svg://visual-card?theme=leng&badge=COMPRENSI%C3%93N+LECTORA&title=Idea+Principal+e+Inferencia&left=Literal+%3D+est%C3%A1+escrito&right=Inferencia+%3D+pista+%2B+l%C3%B3gica&footer=Narrativo+%28cuenta%29+%C2%B7+Expositivo+%28informa%29+%C2%B7+Argumentativo+%28defiende%29`

#### FAQs de Azriel — Campamento 8 (3)
1. *¿Cuándo uso "sin embargo" vs. "por lo tanto" y cómo evito el dequeísmo?*
2. *¿Cómo resuelvo una analogía verbal sin dudar?*
3. *¿Qué diferencia hay entre pregunta literal, inferencia y tipos de texto?*
