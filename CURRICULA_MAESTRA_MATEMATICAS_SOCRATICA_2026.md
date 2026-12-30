# 📐 Currícula Maestra Unificada de Matemáticas — Enfoque Socrático + Cero Saltos (2026)

> **Síntesis definitiva** que integra:
> 1. `PLAN_MAESTRO_TEMAS_SUBTEMAS_MATEMATICAS.md` (progresión Baldor / Serie Schaum sin saltos).
> 2. `ESTRUCTURA_DIDACTICA_SOCRATICA_CAMPAMENTOS.md` (Micro-Lección de 3 tarjetas + Pistas progresivas + Resolución destapable + Tutor Azriel a $0 tokens).
> 3. `CURRICULA_MATEMATICAS_REVISADA_DEEPSEEK.md` (auditoría pedagógica con puentes previos, criterios observables y verificación).
> 4. `CURRICULA_MATEMATICAS_COMPLETA.md` + `svgDiagramResolver.ts` (gráficos vectoriales en vivo y verticalidad matemática).

---

## 🎯 1. Principios Didácticos Obligatorios (Cero Confusión)

1. **Verticalidad Matemática (Siempre hacia abajo):**
   - ❌ **Prohibido:** cadenas horizontales largas como `2x + 4 = 10 -> 2x = 6 -> x = 3`.
   - ✅ **Obligatorio:** cada paso en su propia línea, con un solo cambio por renglón y ecuaciones centradas en bloque (`$$...$$`) para que el ojo siga el descenso sin perderse.
2. **Gráfico Primero, Fórmula Después:**
   - Todo concepto abstracto se apoya en un gráfico vivo (`svg://...` de `svgDiagramResolver.ts`) o en un laboratorio interactivo antes de pedir cálculo simbólico.
3. **Progresión "Cero Saltos":**
   - Cada campamento arranca con un **Puente Previo** (lo mínimo indispensable) y avanza de 1 cifra / caso base → caso con dificultad → caso especial → nivel examen → **Checkpoint de cierre**.
4. **Cero Espacios Vacíos:**
   - Cada tema tiene: **Puente previo**, **Micro-pasos**, **Gráfico SVG**, **Juego/Laboratorio con Criterio Observable** (tiempo y meta exacta), **Ejemplo Maestro Vertical**, **Pistas 1 y 2 sin spoiler**, **Contraste `❌ vs ✅`**, y **3 Dudas Frecuentes para Azriel**.

---

## 🧭 2. Flujo del Estudiante en Cada Tema (`CampTopicPracticeModal`)

```mermaid
flowchart TD
    A["1. MICRO-LECCIÓN (3 Tarjetas)"] --> A1["Tarjeta 1: Gancho Real + Cómic Mateo/Profe + Gráfico SVG"]
    A1 --> A2["Tarjeta 2: Regla de Oro + Pasos Verticales + Mini-Checks sin nota"]
    A2 --> A3["Tarjeta 3: Ejemplos Destapables (Básico/Examen) + Contraste ❌ vs ✅"]
    A3 --> B["2. PRÁCTICA SOCRÁTICA (5 Ejercicios Infinitos)"]
    B --> B1["Antes de responder: Pista 1 (Regla) → Pista 2 (Arranque) + Borrador"]
    B1 --> B2{"¿Acertó?"}
    B2 -- "Sí ✅" --> C1["Celebración Mateo + Explicación breve + Ver paso a paso opcional"]
    B2 -- "No ❌" --> C2["Diagnóstico de Trampa + Resolución Vertical Destapable (Paso 1 → N)"]
    C2 --> C3["Ayudante Socrático Azriel ($0 tokens) + Buzón Docente"]
    C1 --> D["3. RESUMEN + JUEGO CON CRITERIO + CHECKPOINT"]
    C3 --> D
```

---

# 🧱 BLOQUE 1: BASES NUMÉRICAS (Campamentos 1 a 5)

---

## 🏕️ Campamento 1: Suma y Resta desde Cero — *"Las Casas de los Números"*

- **Grado sugerido:** 4° – 5° Primaria (remedial hasta 6° Sec.) | **Duración:** 4 semanas (16 sesiones)
- **Objetivo:** Dominar el valor posicional, la suma con acarreos múltiples, la resta con préstamo simple y en cadena (ceros internos) y el Truco Ninja (`-1`), verificando siempre con la operación inversa.
- **Analogía divertida (Mashal):** Cada columna es una **casa** (Unidades = monedas de Bs 1, Decenas = billetes de Bs 10, Centenas = billetes de Bs 100). En una casa solo caben dígitos del 0 al 9; si juntas 10 monedas de Bs 1, las cambias por 1 billete de Bs 10 y lo mudas a la casa de la izquierda.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Casas de los Números** | U, D, C, UM, DM · descomposición aditiva (`358 = 300+50+8`) · ceros internos (`3 005`) | Conteo 1–20 | `svg://number-line?min=0&max=100&step=10` | `VERTICAL_MATH_TRAINER` (Modo Lectura) — **Criterio:** Ubicar 5/5 números en columnas C-D-U sin errores. |
| 1 | **Suma con Llevadas (Acarreo)** | 1 cifra → 2 cifras sin llevar → 2 cifras llevando (`27+15`) → 3 cifras en cadena (`367+285`) → 3–4 sumandos | Tema 0 | `svg://column-math?op=add&a=268&b=157` | `VERTICAL_MATH_TRAINER` (Nivel 1–3) — **Criterio:** 5 sumas verticales en < 90 s registrando el `+1` arriba. |
| 2 | **Resta Prestando del Vecino** | Resta como quitar/cuánto falta → sin prestar → préstamo simple (`52-27`) → vecino `0` en cadena (`402-178`) → prueba sumando | Tema 1 | `svg://column-math?op=sub&a=432&b=158` | `VERTICAL_MATH_TRAINER` (Nivel 5–6) — **Criterio:** 4/4 restas verificadas con suma inversa. |
| 3 | **Resta con Ceros (Truco Ninja -1)** | Por qué `500-168 = 499-167` (misma distancia en la recta) → `1000-437` → cuándo conviene usarlo | Tema 2 | `svg://number-line?min=160&max=510&step=50` | `VERTICAL_MATH_TRAINER` (Modo Truco Ninja) — **Criterio:** Resolver 3/3 restas con ceros en < 45 s. |
| 4 | **Problemas de Feria y Cambio** | Subrayar la pregunta → Paso 1: sumar compras → Paso 2: restar al billete (Bs 100/200) → comprobar | Temas 1–3 | `svg://bar-chart?labels=Pan,Queso,Verdura&values=12,27,45` | `MATH_BLITZ_60_GAME` (Temática Suma/Resta) — **Criterio:** 8 aciertos en 60 s sin perder racha. |

### 🪜 Ejemplo Maestro Vertical (Paso a Paso hacia Abajo)
**Problema:** Compraste pan (Bs 12), queso (Bs 27) y verduras (Bs 45). Pagas con Bs 100. ¿Cuánto cambio te devuelven?

- **Paso 1 — Identifico qué me piden:** Primero **sumo** lo gastado; luego **resto** a Bs 100.
- **Paso 2 — Sumo alineando por la derecha:**
$$
\begin{array}{r}
  12 \\
  27 \\
+\ 45 \\
\hline
  84
\end{array}
$$
  - Columna Unidades: $2 + 7 + 5 = 14$ → escribo **4** abajo y llevo **+1** arriba.
  - Columna Decenas: $1 + 2 + 4 + 1 = 8$ → total **Bs 84**.
- **Paso 3 — Resto al billete (Truco Ninja `-1` a ambos):**
$$
\begin{array}{r}
  100 - 1 = \ \ 99 \\
-\ \ 84 - 1 = -\ 83 \\
\hline
  16
\end{array}
$$
- **Paso 4 — Compruebo sumando:** $84 + 16 = 100$ ✅. **Respuesta:** Te devuelven **Bs 16**.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Cada columna solo acepta un dígito (0–9). Si sumas 10 o más, la decena sube a la casa izquierda.
- **Pista 2 (Arranque):** En `100 - 84`, si restas 1 a ambos números obtienes `99 - 83` y ya no necesitas pedir prestado.
- **Contraste:** ❌ `268 + 157 = 31115` (escribir 15 completo abajo) vs. ✅ dejar el `5` y subir `+1` → `425`.
- **Dudas frecuentes para Azriel ($0 tokens):**
  1. *"¿Por qué el 1 que llevo va en la columna de al lado?"* → Porque 10 unidades equivalen exactamente a 1 decena.
  2. *"¿El Truco Ninja sirve siempre?"* → Sí, siempre que restes 1 tanto al número de arriba como al de abajo (la distancia no cambia).
  3. *"¿Cómo sé si mi resta quedó bien?"* → Suma tu resultado + el número que restaste; debe darte el de arriba.

**🏁 Checkpoint de Cierre:** (1) `389 + 247`, (2) `700 - 256`, (3) Problema de vuelto con billete de Bs 50.

---

## 🏕️ Campamento 2: Multiplicación y División — *"La Fábrica de Grupos y Repartos"*

- **Grado sugerido:** 4° – 6° Primaria | **Duración:** 6 semanas (24 sesiones)
- **Objetivo:** Construir la multiplicación como arreglos rectangulares y grupos iguales, dominar hasta 3×3 cifras ("Escalera de Ceros") y la división hasta 2 cifras en el divisor con prueba $D = d \cdot c + r$.
- **Analogía divertida (Mashal):** Multiplicar es empacar cajas iguales en una fábrica; dividir es repartir esas cajas en partes iguales entre camiones, y el **residuo** son las cajas que sobran porque no alcanzan para darle una más a cada camión.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Grupos Iguales y Tablas con Sentido** | Suma repetida → arreglos filas×columnas → estrategias de tablas (×4 doble del doble, ×9 = ×10 menos el número) | Suma rápida (Camp. 1) | `svg://number-line?min=0&max=36&step=6` | `MATH_BLITZ_60_GAME` (Tablas) — **Criterio:** 12 aciertos de tablas en 60 s. |
| 1 | **Multiplicación 2×1 y 3×1 (con llevadas)** | Sin llevadas (`23×3`) → llevada en U (`24×3`) → llevadas encadenadas (`789×4`) | Tema 0 | `svg://column-math?op=mul&a=24&b=3` | `VERTICAL_MATH_TRAINER` (Modo 2×1 / 3×1) — **Criterio:** 4/4 sin olvidar sumar la llevada. |
| 2 | **Multiplicación 2×2 y 3×3 (Escalera de Ceros)** | Multiplicar por decenas (`×20`) → por qué se corre un lugar / pone `0` → 2 parciales → 3 parciales | Tema 1 | `svg://column-math?op=mul&a=47&b=36` | `VERTICAL_MATH_TRAINER` (Modo Escalera) — **Criterio:** 3/3 con los ceros de escalón bien alineados. |
| 3 | **División Exacta y con Residuo (1 cifra)** | Reparto concreto → `residuo < divisor` → caso **0 al cociente** (`612÷6 = 102`) → prueba $D=d\cdot c+r$ | Tablas + Resta | `svg://column-math?op=div&a=612&b=6` | `VERTICAL_MATH_TRAINER` (División 1 cifra) — **Criterio:** 3/3 incluyendo un caso con `0` al cociente. |
| 4 | **División por 2 Cifras y Problemas de 4 Ops** | Redondear divisor para estimar → ajustar si se pasa → problemas combinados de 2–3 pasos | Tema 3 | `svg://column-math?op=div&a=748&b=23` | `MATH_BLITZ_60_GAME` (4 Operaciones) — **Criterio:** 3/3 problemas mixtos verificados. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Calcula $47 \times 36$ usando la Escalera de Ceros.
$$
\begin{array}{r}
  47 \\
\times\ 36 \\
\hline
  282 \quad \leftarrow\ (47 \times 6) \\
+\ 1410 \quad \leftarrow\ (47 \times 30,\ \text{con el } 0 \text{ del escalón}) \\
\hline
  1692
\end{array}
$$
- **Estimación de seguridad:** $50 \times 40 = 2\,000$, así que $1\,692$ es totalmente coherente ✅.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Cuando multiplicas por la cifra de las decenas, en realidad multiplicas por 10, 20, 30… por eso dejas un espacio (o escribes un `0`) a la derecha.
- **Pista 2 (Arranque):** En `612 ÷ 6`, cuando bajas el `1` y no alcanza para `6`, escribe `0` en el cociente antes de bajar el `2`.
- **Contraste:** ❌ `612 ÷ 6 = 12` (comerse el cero del medio) vs. ✅ `102` (comprobar: `6 × 102 = 612`).
- **Dudas para Azriel:** (1) *"¿Por qué en el segundo renglón corro un espacio?"* (2) *"¿Qué hago si el residuo me sale más grande que el divisor?"* (3) *"¿Cómo sé qué número probar en una división de 2 cifras?"*

**🏁 Checkpoint de Cierre:** (1) `58 × 24`, (2) `816 ÷ 8`, (3) Problema de reparto con sobrante.

---

## 🏕️ Campamento 3: Fracciones desde Cero — *"El Arte de Partir y Unir"*

- **Grado sugerido:** 5° Primaria – 1° Secundaria | **Duración:** 6 semanas
- **Objetivo:** Dominar desde el reparto concreto y recta numérica hasta suma/resta heterogénea (Mariposa y MCM), mixtas, multiplicación y división con simplificación cruzada.
- **Analogía divertida (Mashal):** El **denominador** es el apellido de la familia (te dice de qué tamaño son los pedazos: cuartos, quintos) y el **numerador** es cuántas personas de esa familia vinieron a la fiesta. Solo puedes sumar directamente si tienen el mismo apellido.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Reparto, Partes y Recta Numérica** | Partes iguales → numerador/denominador → ubicar en `[0,1]` y `>1` | División como reparto | `svg://fraction-bar?num=3&den=4` | `FRACTION_DECIMAL_PAINTER` (Nivel 1–2) — **Criterio:** Pintar 5/5 fracciones exactas en barras y círculos. |
| 1 | **Equivalentes, Simplificación (MCD) y Mixtas** | Amplificar (`×2, ×3`) → producto cruzado → simplificar con MCD → impropia ↔ mixta | Tema 0 | `svg://fraction-bar?num=2&den=4` | `FRACTION_DECIMAL_PAINTER` (Nivel 4) — **Criterio:** Emparejar 5 pares equivalentes en < 60 s. |
| 2 | **Suma y Resta Homogénea** | Mismo denominador → conservar apellido y operar numeradores → préstamo desde entero (`1 - 2/5`) | Tema 0 | `svg://fraction-bar?num=3&den=5` | `MATH_BLITZ_60_GAME` (Homogéneas) — **Criterio:** 10 aciertos en 60 s. |
| 3 | **Heterogéneas: Mariposa (2 frac.) y MCM (3+ frac.)** | Por qué NO se suman denominadores → Mariposa para 2 → MCM para 3 o denominadores grandes | Temas 1–2 | `svg://fraction-bar?num=5&den=6` | `FRACTION_DECIMAL_PAINTER` (Nivel 6) — **Criterio:** Resolver 4/4 heterogéneas simplificando el final. |
| 4 | **Multiplicación y División de Fracciones** | Multiplicar recto (`num×num / den×den`) → simplificar cruzado antes → División: invertir segunda | Tema 1 | `svg://fraction-bar?num=2&den=3` | `MATH_BLITZ_60_GAME` (Mult/Div Frac.) — **Criterio:** 4/4 con simplificación final. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Calcula $\frac{1}{4} + \frac{1}{6} - \frac{1}{12}$ usando MCM.
- **Paso 1 — Hallo el denominador común $\text{MCM}(4, 6, 12) = 12$.**
- **Paso 2 — Amplifico cada fracción al mismo apellido (`12`):**
$$
\frac{1}{4} = \frac{1 \times 3}{4 \times 3} = \frac{3}{12}
$$
$$
\frac{1}{6} = \frac{1 \times 2}{6 \times 2} = \frac{2}{12}
$$
- **Paso 3 — Opero solo los numeradores:**
$$
\frac{3}{12} + \frac{2}{12} - \frac{1}{12} = \frac{3 + 2 - 1}{12} = \frac{4}{12}
$$
- **Paso 4 — Simplifico dividiendo entre 4:**
$$
\frac{4 \div 4}{12 \div 4} = \frac{1}{3}
$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Nunca sumes denominadores entre sí; primero busca que todas las fracciones tengan el mismo denominador.
- **Pista 2 (Arranque):** Para dividir $\frac{2}{3} \div \frac{4}{5}$, deja igual $\frac{2}{3}$, cambia $\div$ por $\times$ e invierte la segunda a $\frac{5}{4}$.
- **Contraste:** ❌ $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ vs. ✅ $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.
- **Dudas para Azriel:** (1) *"¿Cuándo uso Mariposa y cuándo MCM?"* (2) *"¿Por qué al dividir fracciones se da la vuelta a la segunda?"* (3) *"¿Cómo sumo un entero con una fracción?"*

**🏁 Checkpoint de Cierre:** (1) $\frac{3}{4} + \frac{5}{6}$, (2) $2\frac{1}{3} - \frac{2}{3}$, (3) $\frac{3}{5} \div \frac{9}{10}$.

---

## 🏕️ Campamento 4: Decimales sin Errores — *"La Cuadrícula 10×10 y la Coma Guardiana"*

- **Grado sugerido:** 5° Primaria – 1° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Visualizar décimos, centésimos y milésimos en cuadrícula 10×10, comparar igualando ceros, redondear, sumar/restar alineando la coma y multiplicar/dividir corriendo la coma sin confusiones.
- **Analogía divertida (Mashal):** La coma decimal es una **columna de cemento inamovible** en suma y resta; en multiplicación es una **rana saltarina** que cuenta cuántos saltos totales dieron los decimales.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Décimos, Centésimos y Milésimos** | Cuadrícula `10×10`: 1 columna = `0.1`, 1 casilla = `0.01` → `0.1 = 0.10 = 0.100` | Fracciones `/10, /100` | `svg://decimal-grid?value=0.35` | `FRACTION_DECIMAL_PAINTER` (10×10) — **Criterio:** Pintar 5/5 decimales y leerlos en voz alta. |
| 1 | **Comparación, Orden y Redondeo** | Igualar cifras con ceros a la derecha (`0.5` vs `0.45` → `0.50 > 0.45`) → regla del 5 para redondear | Tema 0 | `svg://number-line?min=0&max=1&step=0.1` | `FRACTION_DECIMAL_PAINTER` (Ordenar) — **Criterio:** Ordenar 4/4 listas heterogéneas. |
| 2 | **Suma y Resta Alineando la Coma** | Coma bajo coma → rellenar huecos con ceros (`12.5 - 3.75` → `12.50 - 3.75`) | Tema 1 + Camp. 1 | `svg://column-math?op=add&a=12.50&b=3.75` | `VERTICAL_MATH_TRAINER` (Modo Coma) — **Criterio:** 4/4 cuentas con distinta cantidad de decimales. |
| 3 | **Multiplicación de Decimales** | Multiplicar como enteros ignorando la coma → contar cifras decimales totales → colocar la coma | Camp. 2 + Tema 0 | `svg://decimal-grid?value=0.6` | `MATH_BLITZ_60_GAME` (Decimales ×) — **Criterio:** 5/5 ubicando la coma en la posición exacta. |
| 4 | **División con Decimales** | Decimal ÷ entero (subir la coma) → entero/decimal ÷ decimal (multiplicar ×10/×100 para quitar coma del divisor) | Camp. 2 + Tema 3 | `svg://column-math?op=div&a=7.5&b=1.5` | `VERTICAL_MATH_TRAINER` (Div. Decimal) — **Criterio:** 3/3 transformando el divisor en entero. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Calcula $12.5 - 3.78$.
- **Paso 1 — Alineo coma bajo coma y completo con cero:**
$$
\begin{array}{r}
  12.50 \\
-\ \ 3.78 \\
\hline
  8.72
\end{array}
$$
- **Paso 2 — Verifico sumando:** $8.72 + 3.78 = 12.50$ ✅.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** En suma y resta la coma manda la alineación; en multiplicación se cuentan las cifras decimales de *ambos* factores al final.
- **Pista 2 (Arranque):** En `7.5 ÷ 1.5`, multiplica ambos por `10` para convertirlo en `75 ÷ 15`.
- **Contraste:** ❌ `1.5 + 0.25 = 0.40` (alinear a la derecha) vs. ✅ `1.50 + 0.25 = 1.75` (alinear la coma).
- **Dudas para Azriel:** (1) *"¿Por qué 0.5 es mayor que 0.45 si 45 es mayor que 5?"* (2) *"¿Puedo agregar ceros al final sin cambiar el número?"* (3) *"¿Por qué al dividir por 0.5 el resultado sale más grande?"*

**🏁 Checkpoint de Cierre:** (1) Ordenar `0.4, 0.38, 0.405`, (2) `2.4 × 0.3`, (3) `6.4 ÷ 0.8`.

---

## 🏕️ Campamento 5: Porcentajes y Vida Real — *"El Mundo en Base 100"*

- **Grado sugerido:** 6° Primaria – 2° Secundaria | **Duración:** 3 semanas
- **Objetivo:** Dominar la equivalencia Fracción ↔ Decimal ↔ %, atajos mentales (50%, 25%, 10%, 5%, 1%), descuentos, IVA (13% Bolivia), variación porcentual y porcentaje inverso (hallar el 100%).
- **Analogía divertida (Mashal):** El `%` son **lentes de aumento** que convierten cualquier grupo en una barra de 100 cuadraditos para poder comparar precios, notas y encuestas de forma justa.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Significado de % y Conversión 3-en-1** | `p% = p/100 = 0.0p` → fracciones amigas (`1/2=50%, 1/4=25%, 1/5=20%`) | Decimales + Fracciones | `svg://decimal-grid?value=0.25` | `FRACTION_DECIMAL_PAINTER` (Modo %) — **Criterio:** Completar tabla de 6 filas Fracción/Decimal/% sin error. |
| 1 | **Atajos Mentales (10%, 50%, 25%, 5%, 1%)** | `10%` corre coma 1 lugar → `5%` mitad del `10%` → `15% = 10%+5%` → `1%` corre 2 lugares | Tema 0 | `svg://bar-chart?labels=10%,25%,50%,100%&values=10,25,50,100` | `MATH_BLITZ_60_GAME` (Atajos %) — **Criterio:** 10 cálculos mentales en 60 s. |
| 2 | **Descuentos, Recargos e IVA (13%)** | Descuento = `100% - d%` (multiplicar directo por factor `0.80`) → recargo `100% + r%` → IVA 13% | Tema 1 | `svg://rule-of-three?a=100%&b=200&c=80%&d=x` | `EQUATION_BALANCE_GAME` (Descuentos) — **Criterio:** 4/4 precios finales calculados en 1 paso. |
| 3 | **¿Qué % es A de B? y Variación Porcentual** | `(Parte / Total) × 100%` → Variación: `((Nuevo - Viejo) / Viejo) × 100%` | Temas 0–2 | `svg://bar-chart?labels=Antes,Despues&values=80,100` | `MATH_BLITZ_60_GAME` (Variación %) — **Criterio:** 3/3 problemas de subida/bajada sin dividir por el número nuevo. |
| 4 | **Porcentaje Inverso (Hallar el 100% original)** | Si pagaste Bs 160 con 20% de descuento, pagaste el `80%` → `160 ÷ 0.80 = 200` | Tema 2 | `svg://rule-of-three?a=80%&b=160&c=100%&d=x` | `EQUATION_BALANCE_GAME` (Inverso) — **Criterio:** 3/3 precios originales recuperados. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Una mochila cuesta Bs 250 pero tiene 20% de descuento. ¿Cuánto pagas?
- **Paso 1 — Calculo cuánto % SÍ pago:** $100\% - 20\% = 80\%$.
- **Paso 2 — Calculo el 10% mentalmente:** $10\% \text{ de } 250 = 25$.
- **Paso 3 — Multiplico por 8 (para 80%) o resto $2 \times 25 = 50$:**
$$250 - 50 = \text{Bs } 200$$
- **Verificación rápida:** $250 \times 0.80 = 200$ ✅.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Si te descuentan 20%, el precio que pagas representa el **80%** del original, no el 100%.
- **Pista 2 (Arranque):** Para hallar el 15% de 120, saca primero el 10% (12) y luego su mitad que es el 5% (6).
- **Contraste:** ❌ "Subir 20% y luego bajar 20% vuelve al precio original" vs. ✅ $100 \to 120 \to 96$ (se pierde 4% porque el segundo porcentaje se aplica sobre 120).
- **Dudas para Azriel:** (1) *"¿Por qué subir 10% y bajar 10% no da lo mismo?"* (2) *"¿Cómo saco el precio sin descuento si ya me dieron el precio rebajado?"* (3) *"¿Cómo calculo el 13% de IVA rápido?"*

**🏁 Checkpoint de Cierre:** (1) 15% de 240, (2) Precio final de Bs 300 con 25% de descuento, (3) Hallar el 100% si el 80% es Bs 120.

---

# 🧱 BLOQUE 2: PROPORCIONALIDAD Y ARITMÉTICA DE SECUNDARIA (Campamentos 6 a 9)

---

## 🏕️ Campamento 6: Sistemas de Unidades — *"La Escalera Métrica"*

- **Grado sugerido:** 6° Primaria – 3° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Dominar conversiones de longitud, masa, capacidad, tiempo (sexagesimal), áreas ($\times 100$), volúmenes ($\times 1000$, $1\text{ L} = 1\text{ dm}^3$) y velocidad ($\text{km/h} \leftrightarrow \text{m/s}$ con factor $3.6$).
- **Analogía divertida (Mashal):** Cada escalón que **bajas** hacia unidades más chicas, el número **crece** ($\times 10$, $\times 100$ o $\times 1000$ según sea línea, cuadrado o cubo); cada escalón que **subes**, el número **se encoge** ($\div 10$, $\div 100$ o $\div 1000$).

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Potencias de 10 y la Escalera** | Correr la coma a la derecha ($\times 10^n$) o izquierda ($\div 10^n$) sin error | Decimales (Camp. 4) | `svg://metric-stairs?unit=m&from=km&to=m` | `METRIC_STAIRS_INTERACTIVE` (Nivel 1) — **Criterio:** 5/5 saltos de coma exactos. |
| 1 | **Longitud, Masa y Capacidad** | Escalera `km-hm-dam-m-dm-cm-mm` → `kg-g-mg` → `kL-L-mL` | Tema 0 | `svg://metric-stairs?unit=g&from=kg&to=g` | `METRIC_STAIRS_INTERACTIVE` (Nivel 2) — **Criterio:** 6/6 conversiones en < 90 s. |
| 2 | **Tiempo (Sistema Sexagesimal Base 60)** | `1 h = 60 min`, `1 min = 60 s` → `2.5 h = 2 h 30 min` (NO `2 h 50 min`) → sumar/restar horas | Multiplicación/División por 60 | `svg://number-line?min=0&max=60&step=15` | `MATH_BLITZ_60_GAME` (Tiempo) — **Criterio:** 4/4 conversiones decimales de hora a min. |
| 3 | **Áreas ($\times 100$) y Volúmenes ($\times 1000$)** | `1 m² = 10 000 cm²` (2 ceros por escalón) → `1 m³ = 1 000 L` → `1 dm³ = 1 L` | Tema 1 + Potencias | `svg://solid-3d?shape=cube&a=1` | `METRIC_STAIRS_INTERACTIVE` (Modo 2D/3D) — **Criterio:** 4/4 conversiones de $\text{m}^2$ y litros. |
| 4 | **Velocidad ($\text{km/h} \leftrightarrow \text{m/s}$) y Sistema Inglés** | Factor mágico `3.6` (`÷ 3.6` para m/s; `× 3.6` para km/h) → pulgada (`2.54 cm`), pie, milla | Temas 1–2 | `svg://rule-of-three?a=1000m&b=3600s&c=36km/h&d=10m/s` | `MATH_BLITZ_60_GAME` (Velocidades) — **Criterio:** 4/4 conversiones exactas con factor `3.6`. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Convierte $72\text{ km/h}$ a $\text{m/s}$.
- **Paso 1 — Transformo km a m y h a s:**
$$72\text{ km/h} = \frac{72 \times 1\,000\text{ m}}{3\,600\text{ s}}$$
- **Paso 2 — Simplifico usando el factor $3.6$:**
$$\frac{72}{3.6} = 20\text{ m/s}$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** De unidad grande a chica se **multiplica** (habrá más unidades); de chica a grande se **divide**.
- **Pista 2 (Arranque):** En áreas cada escalón vale $\times 100$; en volúmenes vale $\times 1\,000$.
- **Contraste:** ❌ $1.5\text{ h} = 1\text{ h } 50\text{ min}$ vs. ✅ $0.5 \times 60 = 30\text{ min} \Rightarrow 1\text{ h } 30\text{ min}$.
- **Dudas para Azriel:** (1) *"¿Por qué se divide entre 3.6 para pasar a m/s?"* (2) *"¿Por qué $1\text{ m}^2$ son $10\,000\text{ cm}^2$ y no $100\text{ cm}^2$?"* (3) *"¿Cómo paso litros a metros cúbicos?"*

**🏁 Checkpoint de Cierre:** (1) `3.5 km` a `cm`, (2) `2.25 h` a `h y min`, (3) `108 km/h` a `m/s`.

---

## 🏕️ Campamento 7: Regla de Tres y Proporcionalidad — *"¿Sube o Baja?"*

- **Grado sugerido:** 1° – 3° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Distinguir con certeza proporcionalidad directa vs. inversa, resolver regla de tres simple, compuesta (método de los signos), repartos proporcionales y escalas de mapas.
- **Analogía divertida (Mashal):** En la proporción **directa** ambas magnitudes caminan juntas (más panes = más dinero); en la **inversa** juegan al sube y baja (más obreros = menos días).

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Razones y Proporciones** | Razón `a/b` → proporción `a/b = c/d` → propiedad fundamental `a·d = b·c` | Fracciones equivalentes | `svg://rule-of-three?a=2&b=10&c=5&d=x` | `EQUATION_BALANCE_GAME` (Proporciones) — **Criterio:** 5/5 incógnitas halladas por producto cruzado. |
| 1 | **Regla de Tres Simple Directa** | Identificar "más → más" → multiplicar en cruz y dividir por el que sobra | Tema 0 | `svg://rule-of-three?a=3&b=15&c=7&d=x` | `MATH_BLITZ_60_GAME` (Directa) — **Criterio:** 4/4 problemas cotidianos sin invertir la razón. |
| 2 | **Regla de Tres Simple Inversa** | Identificar "más → menos" (obreros/días, velocidad/tiempo) → multiplicar en línea recta | Tema 1 | `svg://rule-of-three?a=4&b=12&c=6&d=x` | `EQUATION_BALANCE_GAME` (Inversa) — **Criterio:** 4/4 problemas distinguiendo directa vs. inversa. |
| 3 | **Regla de Tres Compuesta** | Ordenar 3+ columnas → comparar cada columna con la incógnita (`D` o `I`) → despejar | Temas 1–2 | `svg://rule-of-three?a=4&b=6&c=8&d=x` | `MATH_BLITZ_60_GAME` (Compuesta) — **Criterio:** 3/3 problemas de 3 variables resueltos. |
| 4 | **Repartos Proporcionales y Escalas** | Índice de reparto `k = Total / Suma` → Escala `1 : 50 000` (mapa ↔ realidad) | Tema 0 + Camp. 6 | `svg://bar-chart?labels=Ana(2),Luis(3),Sol(5)&values=20,30,50` | `EQUATION_BALANCE_GAME` (Repartos) — **Criterio:** 3/3 repartos cuya suma reconstruye el total. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** 4 obreros pintan un muro en 6 días. ¿Cuántos días tardarán 8 obreros al mismo ritmo?
- **Paso 1 — Analizo el sentido:** Más obreros → **menos** días (**Inversa**).
- **Paso 2 — Planteo en tabla y multiplico en línea:**
$$4\text{ obreros} \longrightarrow 6\text{ días}$$
$$8\text{ obreros} \longrightarrow x\text{ días}$$
- **Paso 3 — Despejo:**
$$x = \frac{4 \times 6}{8} = \frac{24}{8} = 3\text{ días}$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Pregúntate antes de calcular: *"Si duplico A, ¿B se duplica (Directa) o se parte a la mitad (Inversa)?"*
- **Pista 2 (Arranque):** En regla de tres inversa no multipliques en cruz; multiplica horizontalmente la fila conocida.
- **Contraste:** ❌ $x = \frac{8 \times 6}{4} = 12\text{ días}$ (usar cruzada en inversa) vs. ✅ $x = \frac{4 \times 6}{8} = 3\text{ días}$.
- **Dudas para Azriel:** (1) *"¿Cómo sé rápido si es directa o inversa?"* (2) *"¿Qué pasa en la regla de tres compuesta si una columna es directa y otra inversa?"* (3) *"¿Cómo leo una escala 1:25 000?"*

**🏁 Checkpoint de Cierre:** (1) 5 cuadernos cuestan Bs 35, ¿cuánto cuestan 8? (2) A 60 km/h tardo 4 h, ¿a 80 km/h? (3) Repartir Bs 120 proporcional a 1, 2 y 3.

---

## 🏕️ Campamento 8: Aritmética de Secundaria — *"Los Signos, el Orden y las Potencias"*

- **Grado sugerido:** 1° – 2° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Dominar números enteros con signos (recta y deuda/haber), jerarquía PEMDAS, divisibilidad y primos, MCM/MCD, potencias/raíces exactas y notación científica.
- **Analogía divertida (Mashal):** Los positivos son dinero que tienes en el bolsillo y los negativos son deudas; PEMDAS es el semáforo de tránsito que decide quién pasa primero para no chocar.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Enteros y Recta Numérica** | Negativos vs positivos → sumar (juntar/restar según signo) → ley de signos SOLO en `×` y `÷` | Suma/Resta natural | `svg://number-line?min=-10&max=10&step=2` | `EQUATION_BALANCE_GAME` (Enteros) — **Criterio:** 6/6 operaciones sin confundir suma con multiplicación de signos. |
| 1 | **Jerarquía PEMDAS** | Paréntesis → Exponentes → Mult/Div (izq. a der.) → Suma/Resta (izq. a der.) | Tema 0 | `svg://column-math?op=add&a=3&b=10` | `MATH_BLITZ_60_GAME` (PEMDAS) — **Criterio:** 5/5 expresiones sin caer en sumar antes de multiplicar. |
| 2 | **Divisibilidad, Primos, MCM y MCD** | Criterios 2,3,5,10 → descomposición prima → `MCD` (comunes menor exp.) vs `MCM` (todos mayor exp.) | Tablas (Camp. 2) | `svg://number-line?min=0&max=24&step=4` | `MATH_BLITZ_60_GAME` (MCM/MCD) — **Criterio:** 4/4 pares resueltos por factores primos. |
| 3 | **Potencias y Raíces Exactas** | Base y exponente → signos `(-2)^2 = +4` vs `-2^2 = -4` → raíz cuadrada exacta | Tema 0 + Camp. 2 | `svg://number-line?min=0&max=25&step=5` | `MATH_BLITZ_60_GAME` (Potencias) — **Criterio:** 5/5 ejercicios distinguiendo paréntesis. |
| 4 | **Notación Científica** | Formato `a × 10^n` con `1 ≤ a < 10` → números gigantes (`n > 0`) y microscópicos (`n < 0`) | Decimales + Tema 3 | `svg://number-line?min=-5&max=5&step=1` | `MATH_BLITZ_60_GAME` (Not. Cient.) — **Criterio:** 4/4 conversiones exactas. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Evalúa $3 + 2 \times (5 - 8)^2$.
- **Paso 1 — Paréntesis:** $5 - 8 = -3$
$$3 + 2 \times (-3)^2$$
- **Paso 2 — Exponente:** $(-3)^2 = (-3)(-3) = +9$
$$3 + 2 \times 9$$
- **Paso 3 — Multiplicación:** $2 \times 9 = 18$
$$3 + 18$$
- **Paso 4 — Suma final:**
$$= 21$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** `-3 - 5 = -8` (sumas dos deudas, NO es "menos por menos = más"). La ley de signos solo aplica al multiplicar o dividir.
- **Pista 2 (Arranque):** En PEMDAS, multiplicación y división tienen la misma prioridad: se hacen de izquierda a derecha.
- **Contraste:** ❌ `-3 - 5 = +8` y ❌ `-2^2 = +4` vs. ✅ `-3 - 5 = -8` y ✅ `-2^2 = -(2·2) = -4`.
- **Dudas para Azriel:** (1) *"¿Por qué `-3 - 5` da `-8` y no `+8`?"* (2) *"¿Cuál es la diferencia entre `(-3)^2` y `-3^2`?"* (3) *"¿Cómo recuerdo cuándo usar MCM y cuándo MCD en un problema?"*

**🏁 Checkpoint de Cierre:** (1) `4 - 3 × (-2)^3`, (2) `MCM` y `MCD` de `24` y `36`, (3) `0.00045` en notación científica.

---

## 🏕️ Campamento 9: Álgebra Básica y Polinomios — *"Las Letras como Cajas"*

- **Grado sugerido:** 2° – 3° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Traducir lenguaje cotidiano a algebraico, reducir términos semejantes, calcular valor numérico, aplicar leyes de exponentes y multiplicar/dividir monomios y polinomios.
- **Analogía divertida (Mashal):** Una letra como $x$ es una **caja cerrada** que guarda un número secreto; $x^2$ es una caja cuadrada distinta de $x$, por eso no se pueden mezclar manzanas ($x$) con peras ($x^2$).

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Lenguaje Algebraico y Términos Semejantes** | Partes del monomio (signo, coef, literal) → misma letra Y mismo exponente → reducir | Enteros (Camp. 8) | `svg://equation-balance?left=3x+2x&right=5x` | `EQUATION_BALANCE_GAME` (Semejantes) — **Criterio:** 5/5 reducciones sin mezclar $x$ con $x^2$. |
| 1 | **Valor Numérico** | Reemplazar la letra entre **paréntesis** (`x = -2` → `3(-2)^2`) → evaluar con PEMDAS | Camp. 8 + Tema 0 | `svg://cartesian-line?m=2&b=1&label=y%3D2x%2B1` | `MATH_BLITZ_60_GAME` (Valor Num.) — **Criterio:** 4/4 evaluaciones con negativos usando paréntesis. |
| 2 | **Leyes de Exponentes** | Producto (`a^m·a^n = a^{m+n}`) → cociente (`a^{m-n}`) → potencia de potencia (`a^{m·n}`) → exponente `0` y negativo | Potencias (Camp. 8) | `svg://number-line?min=-3&max=5&step=1` | `MATH_BLITZ_60_GAME` (Exponentes) — **Criterio:** 5/5 simplificaciones sin calcular potencias gigantes. |
| 3 | **Suma, Resta y Multiplicación de Polinomios** | Quitar paréntesis (signo `-` cambia todo adentro) → distributiva monomio×polinomio → binomio×binomio | Temas 0–2 | `svg://equation-balance?left=2(x+3)&right=2x+6` | `EQUATION_BALANCE_GAME` (Distributiva) — **Criterio:** 4/4 expansiones sin olvidar el segundo término. |
| 4 | **División de Monomios y Polinomio ÷ Monomio** | Dividir coeficientes + restar exponentes de cada letra → repartir denominador | Temas 2–3 | `svg://fraction-bar?num=2&den=3` | `MATH_BLITZ_60_GAME` (Div. Monomios) — **Criterio:** 4/4 divisiones exactas. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Simplifica $3x^2 - (2x^2 - 5x) + 4x$.
- **Paso 1 — El signo menos delante del paréntesis cambia los signos internos:**
$$3x^2 - 2x^2 + 5x + 4x$$
- **Paso 2 — Agrupo términos semejantes (cada familia por separado):**
$$(3 - 2)x^2 + (5 + 4)x$$
- **Paso 3 — Resultado final:**
$$x^2 + 9x$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Para sumar o restar términos, deben tener exactamente la misma letra con el mismo exponente.
- **Pista 2 (Arranque):** Al evaluar $x = -3$, escribe siempre el número dentro de un paréntesis `(-3)` antes de elevarlo o multiplicarlo.
- **Contraste:** ❌ `2x + 3x^2 = 5x^3` vs. ✅ `2x + 3x^2` no se puede reducir (solo al multiplicar se suman exponentes).
- **Dudas para Azriel:** (1) *"¿Por qué `x + x` es `2x` y no `x^2`?"* (2) *"¿Qué pasa cuando un signo menos está antes de un paréntesis?"* (3) *"¿Por qué $x^0 = 1$?"*

**🏁 Checkpoint de Cierre:** (1) Reducir `5a - 3b - 2a + 7b`, (2) Valor numérico de `2x^2 - 3x` para `x = -2`, (3) Multiplicar `3x(2x - 5)`.

---

# 🧱 BLOQUE 3: ÁLGEBRA, FACTORIZACIÓN Y ECUACIONES (Campamentos 10 a 12)

---

## 🏕️ Campamento 10: Productos Notables y Factorización — *"Armar y Desarmar Rectángulos"*

- **Grado sugerido:** 2° – 4° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Dominar la multiplicación rápida (productos notables) y su proceso inverso (factorización: factor común, diferencia de cuadrados, trinomio $x^2+bx+c$ y Aspa Simple).
- **Analogía divertida (Mashal):** **Producto notable** es armar un rompecabezas rectangular conociendo sus lados; **factorizar** es mirar el área terminada y descubrir qué lados la formaron.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Factor Común** | MCD de coeficientes + letra repetida con menor exponente → verificar multiplicando | Camp. 8 (MCD) + Camp. 9 | `svg://equation-balance?left=6x^2+9x&right=3x(2x+3)` | `EQUATION_BALANCE_GAME` (Factor Común) — **Criterio:** 5/5 factorizaciones comprobadas al multiplicar. |
| 1 | **Binomio al Cuadrado** | $(a\pm b)^2 = a^2 \pm 2ab + b^2$ → por qué existe el doble producto `2ab` (no es `a^2+b^2`) | Distributiva (Camp. 9) | `svg://triangle-area?b=a+b&h=a+b` | `MATH_BLITZ_60_GAME` (Binomio²) — **Criterio:** 5/5 sin olvidar el término `2ab`. |
| 2 | **Diferencia de Cuadrados** | $(a+b)(a-b) = a^2 - b^2$ → reconocer 2 términos restándose con raíz exacta | Tema 1 | `svg://equation-balance?left=x^2-9&right=(x+3)(x-3)` | `MATH_BLITZ_60_GAME` (Dif. Cuadrados) — **Criterio:** 5/5 en < 60 s. |
| 3 | **Trinomio $x^2 + bx + c$** | Buscar 2 números que sumados den `b` y multiplicados den `c` → regla de signos | Enteros (Camp. 8) | `svg://cartesian-parabola?a=1&h=-2&k=-1&label=raices` | `EQUATION_BALANCE_GAME` (Trinomios) — **Criterio:** 4/4 con signos mixtos. |
| 4 | **Aspa Simple ($ax^2 + bx + c$)** | Descomponer extremos `ax^2` y `c` → multiplicar en aspa y verificar que sume `bx` | Tema 3 | `svg://column-math?op=mul&a=2&b=3` | `MATH_BLITZ_60_GAME` (Aspa Simple) — **Criterio:** 3/3 trinomios con $a > 1$. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Factoriza $x^2 - 5x - 14$.
- **Paso 1 — Busco dos números $p$ y $q$ tal que:**
  - Producto: $p \cdot q = -14$ (uno es positivo y otro negativo).
  - Suma: $p + q = -5$ (el mayor en valor absoluto es negativo).
- **Paso 2 — Pruebo divisores de 14:** $-7$ y $+2$:
$$(-7) \cdot (+2) = -14 \quad \checkmark$$
$$-7 + 2 = -5 \quad \checkmark$$
- **Paso 3 — Escribo los factores:**
$$(x - 7)(x + 2)$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Antes de probar otro método, pregunta siempre: *"¿Hay algún factor común en todos los términos?"*
- **Pista 2 (Arranque):** En $(x + 3)^2$, multiplica $(x+3)(x+3)$ paso a paso si dudas: nunca te saltes el término del medio.
- **Contraste:** ❌ `(x + 3)^2 = x^2 + 9` vs. ✅ `x^2 + 6x + 9`.
- **Dudas para Azriel:** (1) *"¿Por qué `a^2 + b^2` no se puede factorizar como `(a+b)(a-b)`?"* (2) *"¿Cómo sé qué signos poner en los dos paréntesis del trinomio?"* (3) *"¿Cómo decido qué método de factorización usar?"*

**🏁 Checkpoint de Cierre:** (1) `(2x - 5)^2`, (2) Factorizar `4x^2 - 25`, (3) Factorizar `x^2 + x - 12`.

---

## 🏕️ Campamento 11: Ecuaciones (1° y 2° Grado) e Inecuaciones — *"La Balanza en Equilibrio"*

- **Grado sugerido:** 2° – 5° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Resolver ecuaciones lineales (simples, con paréntesis y con fracciones usando MCM), inecuaciones (cuidado al multiplicar/dividir por negativo), y cuadráticas por factorización y Fórmula General.
- **Analogía divertida (Mashal):** Una ecuación es una **balanza de dos platillos**: lo que hagas en un platillo debes hacerlo exactamente igual en el otro para que no se caiga.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Ecuación Lineal Simple** | Despejar `ax + b = c` → transponer sumando/restando → dividir → verificar | Camp. 9 | `svg://equation-balance?left=2x+3&right=11` | `EQUATION_BALANCE_GAME` (Nivel 1) — **Criterio:** 5/5 verificadas sustituyendo `x`. |
| 1 | **Ecuaciones con Paréntesis y Denominadores** | Aplicar distributiva → multiplicar toda la ecuación por el `MCM` para eliminar fracciones | Camp. 3 (MCM) + Tema 0 | `svg://equation-balance?left=3(x-2)&right=12` | `EQUATION_BALANCE_GAME` (Nivel 2) — **Criterio:** 4/4 ecuaciones fraccionarias sin olvidar multiplicar los enteros. |
| 2 | **Inecuaciones Lineales** | Desigualdades `<, >, ≤, ≥` → **Regla crítica:** al multiplicar/dividir por negativo, la flecha se voltea → recta | Enteros + Tema 0 | `svg://number-line?min=-5&max=8&step=1` | `MATH_BLITZ_60_GAME` (Inecuaciones) — **Criterio:** 4/4 volteando el signo cuando corresponde. |
| 3 | **Ecuaciones Cuadráticas (Factorización y Fórmula)** | Igualar a `0` → factorizar o usar $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ → discriminante $\Delta$ | Camp. 10 | `svg://cartesian-parabola?a=1&h=2&k=-4&label=raices` | `EQUATION_BALANCE_GAME` (Cuadráticas) — **Criterio:** 3/3 con dos soluciones verificadas. |
| 4 | **Planteo de Problemas Reales** | Definir `x` → traducir frase a ecuación → resolver → comprobar sentido | Temas 0–3 | `svg://cartesian-line?m=2&b=5&label=problema` | `MATH_BLITZ_60_GAME` (Planteo) — **Criterio:** 3/3 problemas de edades/precios resueltos. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Resuelve $\frac{x}{2} + \frac{x}{3} = 5$.
- **Paso 1 — Hallo $\text{MCM}(2, 3) = 6$ y multiplico TODA la ecuación por 6:**
$$6\left(\frac{x}{2}\right) + 6\left(\frac{x}{3}\right) = 6(5)$$
- **Paso 2 — Simplifico denominadores:**
$$3x + 2x = 30$$
- **Paso 3 — Reduzco y despejo:**
$$5x = 30$$
$$x = \frac{30}{5} = 6$$
- **Paso 4 — Compruebo:** $\frac{6}{2} + \frac{6}{3} = 3 + 2 = 5$ ✅.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Para eliminar fracciones en una ecuación, multiplica *todos* los términos (incluidos los enteros) por el MCM.
- **Pista 2 (Arranque):** En una cuadrática, primero ordena todo a un lado para que quede igualado a `0` antes de aplicar la fórmula.
- **Contraste:** ❌ `-2x > 6 ⇒ x > -3` vs. ✅ al dividir entre `-2` el signo gira: `x < -3`.
- **Dudas para Azriel:** (1) *"¿Por qué cambia el sentido de la inecuación al dividir por un negativo?"* (2) *"¿Qué pasa si dentro de la raíz de la fórmula general sale un número negativo?"* (3) *"¿Cómo verifico si mi ecuación está bien?"*

**🏁 Checkpoint de Cierre:** (1) `4(x - 1) = 2x + 10`, (2) `-3x + 2 ≤ 11`, (3) `x^2 - 7x + 10 = 0`.

---

## 🏕️ Campamento 12: Sistemas de Ecuaciones 2×2 — *"El Cruce de Dos Caminos"*

- **Grado sugerido:** 3° – 5° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Resolver sistemas lineales 2×2 por Reducción, Sustitución, Igualación e interpretación gráfica (punto de corte $(x,y)$), y modelar problemas reales de dos incógnitas.
- **Analogía divertida (Mashal):** Cada ecuación es una carretera recta en el mapa; resolver el sistema es encontrar la **esquina exacta $(x,y)$** donde ambas carreteras se cruzan.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Qué es un Sistema 2×2 y su Gráfica** | Verificar si un par `(x,y)` cumple AMBAS ecuaciones → interpretación como intersección | Ecuaciones 1° grado | `svg://cartesian-line?m=1&b=1&label=cruce` | `GEOMETRY_VISUAL_CALC` (Rectas) — **Criterio:** Comprobar 4/4 pares solución en ambas ecuaciones. |
| 1 | **Método de Reducción (Eliminación)** | Alinear `x, y, =` → multiplicar para lograr coeficientes opuestos (`+y` y `-y`) → sumar vertical | Camp. 11 | `svg://equation-balance?left=2x&right=14` | `EQUATION_BALANCE_GAME` (Reducción) — **Criterio:** 4/4 sistemas resueltos eliminando una variable. |
| 2 | **Método de Sustitución e Igualación** | Sustitución: despejar 1 letra e inyectar en la otra → Igualación: despejar la misma en ambas | Tema 1 | `svg://equation-balance?left=y1&right=y2` | `EQUATION_BALANCE_GAME` (Sust/Igual) — **Criterio:** 4/4 eligiendo el método más corto. |
| 3 | **Problemas Reales de 2 Incógnitas** | Definir `x` e `y` → escribir 2 ecuaciones (total cantidad + total dinero/patas) → resolver y verificar | Temas 1–2 | `svg://bar-chart?labels=Billetes10,Billetes20&values=7,5` | `MATH_BLITZ_60_GAME` (Sistemas) — **Criterio:** 3/3 problemas clásicos (monedas, edades, animales). |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Resuelve por Reducción:
$$
\begin{cases}
x + y = 10 \\
x - y = 4
\end{cases}
$$
- **Paso 1 — Sumo ambas ecuaciones verticalmente (se cancela $+y$ con $-y$):**
$$2x = 14$$
- **Paso 2 — Despejo $x$:**
$$x = \frac{14}{2} = 7$$
- **Paso 3 — Reemplazo $x=7$ en la primera ecuación:**
$$7 + y = 10$$
$$y = 3$$
- **Paso 4 — Compruebo en ambas:** $7+3=10$ ✅ y $7-3=4$ ✅.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** No te conformes con hallar `x`; todo sistema 2×2 necesita el valor de `x` **y** de `y`.
- **Pista 2 (Arranque):** Si una letra ya está sola (`y = ...`), usa Sustitución; si tienen coeficientes opuestos (`+3y` y `-3y`), usa Reducción.
- **Contraste:** ❌ Multiplicar solo un lado de la ecuación al reducir vs. ✅ multiplicar *toda* la ecuación (izquierda y derecha).
- **Dudas para Azriel:** (1) *"¿Cuál método es mejor: reducción, sustitución o igualación?"* (2) *"¿Qué significa si al sumar se me cancelan tanto la `x` como la `y`?"* (3) *"¿Cómo planteo las dos ecuaciones de un problema con palabras?"*

**🏁 Checkpoint de Cierre:** (1) `2x+y=9, x-y=3`, (2) `y=2x+1, x+y=10`, (3) Problema de 20 entradas de cine.

---

# 🧱 BLOQUE 4: GEOMETRÍA 2D/3D Y ESTADÍSTICA (Campamentos 13 a 15)

---

## 🏕️ Campamento 13: Geometría Plana — *"Formas, Ángulos y Pitágoras"*

- **Grado sugerido:** 2° – 5° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Dominar ángulos (complementarios, suplementarios, paralelas), triángulos y cuadriláteros (perímetros y áreas), Teorema de Pitágoras (hipotenusa y catetos) y circunferencia (longitud, área y sectores).
- **Analogía divertida (Mashal):** El **perímetro** es la cerca alrededor del terreno (se mide en $\text{m}$); el **área** es el pasto que cubre el piso por dentro (se mide en $\text{m}^2$).

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Ángulos y Rectas Paralelas** | Agudo/recto/obtuso → complementarios (`90°`), suplementarios (`180°`) → opuestos por el vértice y paralelas | Operaciones básicas | `svg://circle-geometry?r=5&angle=60` | `GEOMETRY_VISUAL_CALC` (Ángulos) — **Criterio:** 5/5 ángulos faltantes hallados sin transportador. |
| 1 | **Triángulos, Cuadriláteros y Polígonos** | Suma interna `180°` → áreas de rectángulo, triángulo (`b·h/2`), trapecio y rombo → polígonos | Ecuaciones 1° grado | `svg://triangle-area?b=10+cm&h=6+cm` | `GEOMETRY_VISUAL_CALC` (Áreas 2D) — **Criterio:** 5/5 áreas con unidades cuadradas correctas. |
| 2 | **Teorema de Pitágoras** | Identificar hipotenusa `c` (frente a `90°`) → hallar `c` (sumar cuadrados) → hallar cateto (restar cuadrados) → ternas `3-4-5` | Raíces (Camp. 8) | `svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F` | `GEOMETRY_VISUAL_CALC` (Pitágoras) — **Criterio:** 4/4 alternando hipotenusa y cateto. |
| 3 | **Circunferencia, Círculo y Áreas Sombreadas** | Radio vs diámetro → longitud `2πr` → área `πr²` → áreas sombreadas (grande menos chico) | Tema 1 | `svg://circle-geometry?r=6+cm&angle=90` | `GEOMETRY_VISUAL_CALC` (Círculo) — **Criterio:** 4/4 áreas sombreadas resueltas por resta de figuras. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** En un triángulo rectángulo la hipotenusa mide $13\text{ cm}$ y un cateto mide $5\text{ cm}$. Halla el otro cateto $b$.
- **Paso 1 — Escribo Pitágoras:**
$$a^2 + b^2 = c^2$$
- **Paso 2 — Reemplazo ($a=5,\ c=13$):**
$$5^2 + b^2 = 13^2$$
$$25 + b^2 = 169$$
- **Paso 3 — Despejo $b^2$ (resto porque busco un cateto):**
$$b^2 = 169 - 25 = 144$$
- **Paso 4 — Saco raíz cuadrada:**
$$b = \sqrt{144} = 12\text{ cm}$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** La hipotenusa siempre es el lado más largo y está frente al ángulo de `90°`. Si buscas un cateto, debes **restar** los cuadrados.
- **Pista 2 (Arranque):** Si el problema te da el diámetro `d`, divídelo entre `2` para obtener el radio `r` antes de usar `πr²`.
- **Contraste:** ❌ Usar $5^2 + 13^2$ para hallar un cateto vs. ✅ $13^2 - 5^2$.
- **Dudas para Azriel:** (1) *"¿Cuándo sumo y cuándo resto en Pitágoras?"* (2) *"¿Cómo no confundir $2\pi r$ con $\pi r^2$?"* (3) *"¿Cómo calculo un área sombreada?"*

**🏁 Checkpoint de Cierre:** (1) Ángulo faltante en triángulo con `45°` y `70°`, (2) Hipotenusa de catetos `6` y `8`, (3) Área de círculo de diámetro `10 cm`.

---

## 🏕️ Campamento 14: Geometría del Espacio (3D) — *"Volumen y Cajas"*

- **Grado sugerido:** 3° – 6° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Calcular volumen ($\text{u}^3$) y área superficial total ($\text{u}^2$) de cubos, prismas, cilindros, pirámides/conos (factor $\frac{1}{3}$) y esferas ($\frac{4}{3}\pi r^3$), conectando con litros ($1\text{ dm}^3 = 1\text{ L}$).
- **Analogía divertida (Mashal):** El **área superficial** es cuánto papel regalo necesitas para forrar la caja; el **volumen** es cuánta agua cabe adentro. Un cono es exactamente la tercera parte ($\frac{1}{3}$) de un cilindro de igual base y altura.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Del 2D al 3D (Caras, Aristas, Vértices)** | Distinguir área (`cm²`) de volumen (`cm³`) → principio `V = Área_base × altura` | Camp. 13 + Camp. 6 | `svg://solid-3d?shape=cube&a=4` | `GEOMETRY_VISUAL_CALC` (3D) — **Criterio:** Identificar base y altura en 5/5 sólidos. |
| 1 | **Cubos, Prismas y Cilindros** | Cubo `a³` → prisma `l·a·h` → cilindro `πr²·h` → convertir `cm³` o `m³` a litros | Tema 0 | `svg://solid-3d?shape=cylinder&r=3&h=8` | `GEOMETRY_VISUAL_CALC` (Prismas/Cilindro) — **Criterio:** 4/4 volúmenes con unidades cúbicas. |
| 2 | **Pirámides y Conos (La Regla de $\frac{1}{3}$)** | `V = (1/3) · Área_base · h` → distinguir altura `h` de generatriz/apotema `g` (con Pitágoras) | Tema 1 + Pitágoras | `svg://solid-3d?shape=cone&r=3&h=4` | `GEOMETRY_VISUAL_CALC` (Conos/Pirámide) — **Criterio:** 4/4 recordando dividir entre `3`. |
| 3 | **Esfera y Área Superficial Total** | Esfera: `V = (4/3)πr³` y `A = 4πr²` → área total de prisma y cilindro (`2·Base + Lateral`) | Temas 1–2 | `svg://solid-3d?shape=sphere&r=5` | `MATH_BLITZ_60_GAME` (3D Mix) — **Criterio:** 3/3 problemas de capacidad/pintura. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Calcula el volumen de un cono de radio $r = 3\text{ cm}$ y altura $h = 7\text{ cm}$ (usa $\pi \approx \frac{22}{7}$ o deja en función de $\pi$).
- **Paso 1 — Escribo la fórmula del cono:**
$$V = \frac{1}{3}\pi r^2 h$$
- **Paso 2 — Reemplazo valores:**
$$V = \frac{1}{3}\pi (3)^2 (7)$$
- **Paso 3 — Calculo potencia y simplifico el `3`:**
$$V = \frac{1}{3}\pi (9)(7) = 3 \cdot 7 \cdot \pi = 21\pi\text{ cm}^3$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Todo sólido que termina en punta (pirámide o cono) lleva el factor $\frac{1}{3}$ delante de `Área_base × altura`.
- **Pista 2 (Arranque):** Si un problema pregunta *"¿cuántos litros caben?"*, calcula primero el volumen en $\text{dm}^3$ (o divide $\text{cm}^3$ entre $1\,000$).
- **Contraste:** ❌ Olvidar dividir entre 3 en el cono vs. ✅ dividir entre 3; ❌ usar `r²` en la esfera vs. ✅ `r³` para volumen.
- **Dudas para Azriel:** (1) *"¿Por qué el cono se divide entre 3 y el cilindro no?"* (2) *"¿Cómo hallo la altura si solo me dan la generatriz y el radio?"* (3) *"¿Cómo paso $\text{cm}^3$ a litros?"*

**🏁 Checkpoint de Cierre:** (1) Volumen de prisma `4×5×10 cm`, (2) Volumen de cilindro `r=2, h=5`, (3) Volumen de esfera `r=3`.

---

## 🏕️ Campamento 15: Estadística y Probabilidad — *"Del Dato a la Decisión"*

- **Grado sugerido:** 2° – 5° Secundaria | **Duración:** 3 semanas
- **Objetivo:** Calcular e interpretar media, mediana (ordenando primero), moda, rango, tablas de frecuencia porcentual y probabilidad clásica $P(A) = \frac{\text{favorables}}{\text{totales}}$.
- **Analogía divertida (Mashal):** La **media** es repartir todos los dulces por igual; la **mediana** es quien queda justo al centro de la fila ordenada por estatura; la **moda** es la canción que más suena.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Tablas de Frecuencia y Gráficos** | Frecuencia absoluta `f` → relativa `f/N` → porcentaje `%` → leer barras | Porcentajes (Camp. 5) | `svg://bar-chart?labels=A,B,C&values=4,7,5` | `MATH_BLITZ_60_GAME` (Tablas) — **Criterio:** Completar tabla con suma `100%`. |
| 1 | **Media, Mediana, Moda y Rango** | Media (promedio) → Mediana (¡ordenar primero!; caso par = promedio de 2 centrales) → Moda → Rango (`Máx - Mín`) | Suma y División | `svg://bar-chart?labels=12,14,14,16,19&values=12,14,14,16,19` | `MATH_BLITZ_60_GAME` (Tend. Central) — **Criterio:** 5/5 medianas ordenando los datos antes. |
| 2 | **Probabilidad Clásica (Laplace)** | Espacio muestral (monedas, dados, bolsas) → `P = favorables / totales` → expresar en fracción, decimal y `%` | Fracciones + % | `svg://fraction-bar?num=2&den=6` | `FRACTION_DECIMAL_PAINTER` (Prob.) — **Criterio:** 5/5 probabilidades simplificadas. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Notas de un estudiante: `18, 12, 15, 12, 18, 15, 15`. Halla media, mediana y moda.
- **Paso 1 — Ordeno de menor a mayor (obligatorio para mediana):**
$$12,\ 12,\ 15,\ \mathbf{15},\ 15,\ 18,\ 18$$
- **Paso 2 — Mediana (dato central, posición 4 de 7):** $\mathbf{15}$.
- **Paso 3 — Moda (el que más se repite, 3 veces):** $\mathbf{15}$.
- **Paso 4 — Media (suma ÷ cantidad):**
$$\bar{x} = \frac{12 + 12 + 15 + 15 + 15 + 18 + 18}{7} = \frac{105}{7} = 15$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Nunca calcules la mediana sobre la lista desordenada; ordénala primero de menor a mayor.
- **Pista 2 (Arranque):** La probabilidad siempre está entre `0` (imposible) y `1` (seguro), o entre `0%` y `100%`.
- **Contraste:** ❌ Tomar el número del medio sin ordenar vs. ✅ ordenar primero; ❌ probabilidad `> 1` vs. ✅ `favorables ≤ totales`.
- **Dudas para Azriel:** (1) *"¿Qué hago si hay dos números en el medio al buscar la mediana?"* (2) *"¿Qué pasa si ningún número se repite en la moda?"* (3) *"¿Cómo calculo la probabilidad con dos dados?"*

**🏁 Checkpoint de Cierre:** (1) Media/mediana de `4, 10, 6, 8`, (2) Probabilidad de sacar bola roja de 3 rojas y 5 azules, (3) Leer gráfico de barras.

---

# 🧱 BLOQUE 5: TRIGONOMETRÍA, FUNCIONES, LOGARITMOS Y FINANZAS (Campamentos 16 a 19)

---

## 🏕️ Campamento 16: Trigonometría 1: Fundamentos — *"El Poder del Triángulo Rectángulo"*

- **Grado sugerido:** 4° – 5° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Convertir grados y radianes, dominar SOH-CAH-TOA en triángulos rectángulos, memorizar con sentido ángulos notables (30°, 45°, 60°) y signos por cuadrante en el círculo unitario.
- **Analogía divertida (Mashal):** El ángulo es el **observador** parado en una esquina: el cateto **Opuesto** es la pared que mira de frente, el **Adyacente** es la pared que toca con su hombro, y la **Hipotenusa** es siempre el tobogán más largo frente a `90°`.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Grados ↔ Radianes** | `180° = π rad` → regla de conversión `× (π/180°)` y `× (180°/π)` | Fracciones + Regla de 3 | `svg://trig-circle?deg=60` | `TRIG_UNIT_CIRCLE` (Nivel 1) — **Criterio:** 6/6 ángulos notables en radianes sin dudar. |
| 1 | **SOH-CAH-TOA en Triángulo Rectángulo** | Identificar CO, CA, H según el ángulo → calcular `sen, cos, tan` → hallar lado faltante | Pitágoras (Camp. 13) | `svg://pitagoras?a=3&b=4&c=5` | `GEOMETRY_VISUAL_CALC` (SOHCAHTOA) — **Criterio:** 5/5 identificando CO y CA correctamente. |
| 2 | **Ángulos Notables (30°, 45°, 60°)** | Triángulo mitad de cuadrado (`45°`) y mitad de equilátero (`30°/60°`) → truco de la mano/tabla $\frac{\sqrt{n}}{2}$ | Tema 1 + Radicales | `svg://trig-circle?deg=45` | `TRIG_UNIT_CIRCLE` (Notables) — **Criterio:** 6/6 valores exactos sin calculadora. |
| 3 | **Círculo Unitario y Signos por Cuadrante** | `(cos θ, sen θ)` en el círculo de radio 1 → regla "Todas Sin Tacos" (I: todas+, II: sen+, III: tan+, IV: cos+) | Tema 0 + Plano Cartesiano | `svg://trig-circle?deg=120` | `TRIG_UNIT_CIRCLE` (Cuadrantes) — **Criterio:** 5/5 signos exactos en los 4 cuadrantes. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Convierte $150^\circ$ a radianes y determina el signo de $\text{sen}(150^\circ)$ y $\cos(150^\circ)$.
- **Paso 1 — Multiplico por $\frac{\pi}{180^\circ}$ y simplifico entre $30^\circ$:**
$$150^\circ \times \frac{\pi}{180^\circ} = \frac{150\pi}{180} = \frac{5\pi}{6}\text{ rad}$$
- **Paso 2 — Ubico $150^\circ$ en el Cuadrante II** (entre $90^\circ$ y $180^\circ$):
  - $\text{sen}(150^\circ)$ (altura $y$) es **positivo ($+$)**.
  - $\cos(150^\circ)$ (horizontal $x$) es **negativo ($-$)**.

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** `CO` y `CA` cambian si cambias de ángulo agudo; solo la Hipotenusa `H` es fija.
- **Pista 2 (Arranque):** Recuerda que $180^\circ$ equivale exactamente a $\pi\text{ rad}$, así que $90^\circ = \frac{\pi}{2}$ y $60^\circ = \frac{\pi}{3}$.
- **Contraste:** ❌ Creer que `sen(θ)` siempre es mayor que `cos(θ)` o que el cateto opuesto siempre está abajo vs. ✅ mirar qué ángulo pide el problema.
- **Dudas para Azriel:** (1) *"¿Cómo sé cuál es el cateto opuesto y cuál el adyacente?"* (2) *"¿Cómo recuerdo la tabla de 30°, 45° y 60° sin memorizarla a la fuerza?"* (3) *"¿Por qué el coseno es negativo en el segundo cuadrante?"*

**🏁 Checkpoint de Cierre:** (1) `120°` a radianes, (2) `sen(30°) + cos(60°)` exacto, (3) Signo de `tan(210°)`.

---

## 🏕️ Campamento 17: Trigonometría 2: Identidades y Leyes — *"Más Allá de los 90°"*

- **Grado sugerido:** 5° – 6° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Usar la identidad pitagórica ($\text{sen}^2\theta + \cos^2\theta = 1$), resolver triángulos oblicuángulos con Ley de Senos y Ley de Cosenos, y resolver problemas de ángulos de elevación y depresión.
- **Analogía divertida (Mashal):** Cuando un triángulo **no tiene ángulo recto**, Pitágoras no alcanza; la **Ley de Senos** (parejas ángulo-lado opuesto) y la **Ley de Cosenos** (un "Pitágoras corregido") toman el relevo.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Identidad Pitagórica y Cociente** | `sen²θ + cos²θ = 1` → `tan θ = sen θ / cos θ` → hallar razón faltante con cuadrante | Camp. 16 | `svg://trig-circle?deg=30` | `TRIG_UNIT_CIRCLE` (Identidades) — **Criterio:** 4/4 identidades simplificadas. |
| 1 | **Ley de Senos** | `a/sen(A) = b/sen(B) = c/sen(C)` → cuándo usarla (conoces una pareja lado-ángulo opuesto) | Regla de 3 + Camp. 16 | `svg://triangle-area?b=a&h=h` | `GEOMETRY_VISUAL_CALC` (Ley Senos) — **Criterio:** 3/3 triángulos oblicuángulos resueltos. |
| 2 | **Ley de Cosenos** | `c² = a² + b² - 2ab·cos(C)` → cuándo usarla (2 lados y ángulo entre ellos, o 3 lados) | Pitágoras + Tema 1 | `svg://pitagoras?a=a&b=b&c=c` | `GEOMETRY_VISUAL_CALC` (Ley Cosenos) — **Criterio:** 3/3 eligiendo entre Ley de Senos y Cosenos. |
| 3 | **Problemas de Elevación y Depresión** | Dibujar horizontal del observador → ángulo hacia arriba (elevación) o abajo (depresión) → resolver | Camp. 16 + Temas 1–2 | `svg://pitagoras?a=h&b=d&c=visual` | `MATH_BLITZ_60_GAME` (Alturas) — **Criterio:** 3/3 problemas reales bien dibujados. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Si $\text{sen}(\theta) = \frac{3}{5}$ y $\theta$ está en el Cuadrante I, calcula $\cos(\theta)$ y $\tan(\theta)$.
- **Paso 1 — Aplico la identidad pitagórica:**
$$\text{sen}^2(\theta) + \cos^2(\theta) = 1$$
$$\left(\frac{3}{5}\right)^2 + \cos^2(\theta) = 1$$
- **Paso 2 — Despejo $\cos^2(\theta)$:**
$$\cos^2(\theta) = 1 - \frac{9}{25} = \frac{16}{25}$$
- **Paso 3 — Raíz positiva (Cuadrante I):**
$$\cos(\theta) = +\frac{4}{5}$$
- **Paso 4 — Calculo tangente:**
$$\tan(\theta) = \frac{\text{sen}(\theta)}{\cos(\theta)} = \frac{3/5}{4/5} = \frac{3}{4}$$

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Si conoces un lado y su ángulo de enfrente → **Ley de Senos**. Si conoces 2 lados y el ángulo *en medio* (o los 3 lados) → **Ley de Cosenos**.
- **Pista 2 (Arranque):** El ángulo de depresión siempre se mide desde la línea **horizontal** hacia abajo, nunca desde la pared vertical.
- **Contraste:** ❌ Usar `SOHCAHTOA` en un triángulo sin ángulo de `90°` vs. ✅ usar Ley de Senos o Cosenos.
- **Dudas para Azriel:** (1) *"¿Cómo decido rápido entre Ley de Senos y Ley de Cosenos?"* (2) *"¿Por qué $\cos(90^\circ)=0$ convierte la Ley de Cosenos en Pitágoras?"* (3) *"¿Dónde dibujo el ángulo de depresión?"*

**🏁 Checkpoint de Cierre:** (1) Hallar `sen(θ)` si `cos(θ)=5/13` en Cuad. I, (2) Elegir ley para `a=7, b=9, C=60°`, (3) Altura de torre con elevación `45°` a `20 m`.

---

## 🏕️ Campamento 18: Funciones, Gráficas y Logaritmos — *"La Máquina de Transformar Números"*

- **Grado sugerido:** 5° – 6° Secundaria | **Duración:** 4 semanas
- **Objetivo:** Evaluar funciones y hallar dominio sin errores (división por cero / raíz negativa), graficar rectas ($y=mx+b$) y parábolas (vértice $x_v = -\frac{b}{2a}$), y dominar la definición y propiedades de logaritmos.
- **Analogía divertida (Mashal):** Una función es una **licuadora**: metes un número $x$ (dominio), la máquina aplica su receta $f(x)$ y sale un resultado $y$. El logaritmo es el **detector de exponentes** que pregunta *"¿a qué potencia elevo la base para obtener este número?"*.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Evaluación y Dominio de Funciones** | `f(x)` como máquina → restricciones: denominador `≠ 0` y raíz par `≥ 0` | Ecuaciones + Inecuaciones | `svg://cartesian-line?m=1&b=0&label=f(x)` | `GEOMETRY_VISUAL_CALC` (Funciones) — **Criterio:** 5/5 dominios restringidos correctamente. |
| 1 | **Función Lineal ($y = mx + b$)** | Pendiente `m` (sube/baja) e intercepto `b` (corte en `Y`) → hallar pendiente con 2 puntos | Camp. 12 | `svg://cartesian-line?m=2&b=-2&label=y%3D2x-2` | `GEOMETRY_VISUAL_CALC` (Recta) — **Criterio:** 4/4 rectas graficadas desde `b` y `m`. |
| 2 | **Función Cuadrática (Parábola y Vértice)** | Concavidad (`a>0` sonrisa, `a<0` triste) → vértice $x_v=-b/(2a)$, $y_v=f(x_v)$ → máximo/mínimo | Camp. 11 | `svg://cartesian-parabola?a=1&h=1&k=-2&label=V(1,-2)` | `GEOMETRY_VISUAL_CALC` (Parábola) — **Criterio:** 4/4 vértices y cortes hallados. |
| 3 | **Logaritmos y Propiedades** | Definición $\log_b(N)=x \iff b^x=N$ → producto (`+`), cociente (`-`), potencia (baja adelante) → ecuaciones | Potencias (Camp. 8) | `svg://cartesian-line?m=1&b=1&label=log` | `MATH_BLITZ_60_GAME` (Logaritmos) — **Criterio:** 6/6 logaritmos evaluados mentalmente. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** Halla el vértice de la parábola $f(x) = x^2 - 4x + 1$.
- **Paso 1 — Identifico coeficientes:** $a = 1,\ b = -4,\ c = 1$.
- **Paso 2 — Calculo la coordenada $x_v$ del vértice:**
$$x_v = -\frac{b}{2a} = -\frac{-4}{2(1)} = \frac{4}{2} = 2$$
- **Paso 3 — Evalúo $f(2)$ para hallar $y_v$:**
$$y_v = (2)^2 - 4(2) + 1 = 4 - 8 + 1 = -3$$
- **Respuesta:** El vértice es $V(2, -3)$ y abre hacia arriba ($a > 0$, es un **mínimo**).

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** En $x_v = -\frac{b}{2a}$, respeta el signo menos de la fórmula y el signo propio de `b`.
- **Pista 2 (Arranque):** Lee $\log_2(8)$ como la pregunta: *"¿2 elevado a qué número da 8?"*
- **Contraste:** ❌ $\log(A + B) = \log A + \log B$ vs. ✅ $\log(A \cdot B) = \log A + \log B$.
- **Dudas para Azriel:** (1) *"¿Por qué $\log(1) = 0$ en cualquier base?"* (2) *"¿Cómo sé si el vértice de una parábola es un máximo o un mínimo?"* (3) *"¿Qué números están prohibidos en el dominio de $\frac{1}{x-3}$?"*

**🏁 Checkpoint de Cierre:** (1) Dominio de $\sqrt{x-4}$, (2) Pendiente entre `(1,2)` y `(3,8)`, (3) $\log_3(27) + \log_2(16)$.

---

## 🏕️ Campamento 19: Educación Financiera Escolar — *"Tu Dinero con Inteligencia"*

- **Grado sugerido:** 5° Primaria – 3° Secundaria | **Duración:** 3 semanas
- **Objetivo:** Armar presupuestos reales en Bolivianos (Bs.), calcular metas de ahorro semanal, comparar ofertas por **precio unitario** (no dejarse engañar por envases grandes) y calcular interés simple ($I = C \cdot r \cdot t$).
- **Analogía divertida (Mashal):** El dinero es como una **semilla**: si te la comes toda hoy (gastos hormiga), no crece; si guardas una parte con paciencia (ahorro e interés), da frutos.

| # | Tema | Micro-pasos (Cero Saltos) | Puente previo | Gráfico SVG | Juego / Laboratorio + Criterio Observable |
|---:|---|---|---|---|---|
| 0 | **Puente: Ingresos, Gastos y Presupuesto** | Necesidad vs deseo → gastos hormiga → regla `Ingreso - Ahorro = Gasto` | Suma/Resta (Camp. 1) | `svg://bar-chart?labels=Ahorro,Necesidad,Deseo&values=20,50,30` | `MATH_BLITZ_60_GAME` (Presupuesto) — **Criterio:** 4/4 presupuestos balanceados sin saldo negativo. |
| 1 | **Comparar Ofertas por Precio Unitario** | Dividir `Precio Total ÷ Cantidad` (g, mL, unidades) → elegir el más barato por unidad | Decimales + División | `svg://rule-of-three?a=500g&b=15Bs&c=100g&d=3Bs` | `EQUATION_BALANCE_GAME` (Ofertas) — **Criterio:** 4/4 compras inteligentes detectando falsas promociones. |
| 2 | **Interés Simple ($I = C \cdot r \cdot t$)** | Capital `C`, tasa `r` (en decimal), tiempo `t` (en la misma unidad) → Monto final `M = C + I` | Porcentajes (Camp. 5) | `svg://bar-chart?labels=Capital,Interes1,Interes2&values=1000,100,200` | `MATH_BLITZ_60_GAME` (Interés) — **Criterio:** 3/3 cálculos con `r` y `t` en años compatibles. |

### 🪜 Ejemplo Maestro Vertical
**Problema:** ¿Qué conviene más: un paquete de 4 cuadernos a Bs 28 o un paquete de 6 cuadernos a Bs 39?
- **Paso 1 — Calculo el precio unitario de la Opción A:**
$$\frac{28\text{ Bs}}{4\text{ cuadernos}} = \text{Bs } 7.00\text{ c/u}$$
- **Paso 2 — Calculo el precio unitario de la Opción B:**
$$\frac{39\text{ Bs}}{6\text{ cuadernos}} = \text{Bs } 6.50\text{ c/u}$$
- **Respuesta:** Conviene la **Opción B** (ahorras Bs 0.50 en cada cuaderno).

### 🧠 Andamiaje Socrático y Contraste
- **Pista 1 (Regla):** Nunca compares dos productos por su precio total si tienen distinto tamaño; divide siempre entre la cantidad para hallar el precio de 1 unidad.
- **Pista 2 (Arranque):** En $I = C \cdot r \cdot t$, convierte siempre el `%` a decimal (ej. `5% = 0.05`) y verifica que tasa y tiempo estén en la misma unidad (ej. ambos anuales).
- **Contraste:** ❌ "El envase familiar siempre sale más barato" vs. ✅ verificar dividiendo precio ÷ gramos.
- **Dudas para Azriel:** (1) *"¿Qué es un gasto hormiga?"* (2) *"¿Por qué debo pasar la tasa de porcentaje a decimal en interés simple?"* (3) *"¿Cómo sé cuánto ahorrar por semana para comprar algo en 2 meses?"*

**🏁 Checkpoint de Cierre:** (1) Meta de Bs 160 en 8 semanas, (2) Comparar 500 mL a Bs 12 vs 750 mL a Bs 16.50, (3) Interés de Bs 1 000 al 6% anual en 2 años.


---

## Expansión Profunda 2026 — Factorización II, Trigonometría, Exponencial y Logaritmos

Se amplió la Escuela de Matemáticas a **21 campamentos y 97 temas** (conservando intactos todos los IDs existentes para retrocompatibilidad con Supabase):

- **Campamento 10 (`camp-mat-factorizacion`) — Productos Notables y Factorización I (Casos I–IV):**
  - Se agregó `tema-mat-fac-agrupacion` (Caso II: Agrupación de Términos) y `tema-mat-fac-tcp` (Caso III: Trinomio Cuadrado Perfecto).
- **Campamento 11 (`camp-mat-factorizacion-2`) — Factorización II: Trinomios, Cubos y Ruffini:**
  - `tema-mat-factorizacion` (Caso VI), `tema-mat-fac-aspa` (Caso VII), `tema-mat-fac-cubos` (**NEW** Caso IX) y `tema-mat-fac-ruffini` (**NEW** Regla de Ruffini grado 3).
  - **Laboratorio:** `lab-mat-factorizacion-2-sprint` — *Meta observable: 4/4 aciertos en < 90 s verificando signos MOP y resto 0 en Ruffini.*
- **Trigonometría I & II (`camp-mat-trigonometria`, `camp-mat-trig-2`):**
  - Se agregó `tema-mat-trig-lados` (identificar CO, CA e H) y `tema-mat-trig2-reciprocas` (csc, sec, cot y reducción al I cuadrante).
- **Campamento 19 (`camp-mat-funciones-log`) — Funciones: Dominio, Recta, Parábola y Exponencial:**
  - Se agregó `tema-mat-fun-exponencial` ($f(x) = b^x$).
- **Campamento 20 (`camp-mat-logaritmos`) — Logaritmos y Ecuaciones Logarítmicas:**
  - `tema-mat-logaritmos`, `tema-mat-log-propiedades`, `tema-mat-log-cambio-base` (**NEW**) y `tema-mat-log-ecuaciones` (**NEW**).
  - **Laboratorio:** `lab-mat-logaritmos-sprint` — *Meta observable: 4/4 aciertos en < 60 s convirtiendo $\log_b(x)=y$ a $x=b^y$.*
- **Cierre Bíblico Gozoso:** Todos los temas, laboratorios y exámenes finales incluyen `JoyfulBiblicalBlessingCard` con 36 frases bíblicas alegres y mesiánicas.
