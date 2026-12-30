# 📐 Currícula de Matemáticas Revisada y Mejorada con DeepSeek (Enfoque Socrático + Cero Saltos)



> Documento generado mediante auditoría pedagógica con **DeepSeek (`deepseek-chat`)** sobre los **19 campamentos, 87 temas y 20 laboratorios gamificados** de la Escuela de Matemáticas.

> Combina la **Micro-Lección "Cero Saltos"**, los **Juegos Interactivos** y el **Andamiaje Socrático (Pistas + Azriel)**.



---



# Bloque 1: Bases Numéricas (Campamentos 1 a 5)

# Auditoría Curricular — Bloque 1: Bases Numéricas (Campamentos 1 a 5)
### Método "Cero Saltos" + Enfoque Socrático (Tutor Azriel)
**Nivel:** 4° Primaria → 6° Secundaria (Bolivia) · **Revisor:** Dirección Académica de Matemáticas

---

## 🔎 Diagnóstico Global del Bloque (lectura rápida antes de entrar campamento por campamento)

| # | Problema transversal detectado | Impacto en el alumno | Corrección propuesta |
|---|---|---|---|
| A | **Un solo juego (`VERTICAL_MATH_TRAINER`) cubre 11 subtemas distintos** de suma, resta, multiplicación y división. | Fatiga de interfaz y falsa sensación de dominio: el alumno "juega" pero no aísla el error. | Segmentar por **modo dirigido** (ej. `VERTICAL_ADD_CARRY`, `VERTICAL_SUB_BORROW`, `VERTICAL_SUB_ZEROS`, `VERTICAL_MUL_2DIG`, `VERTICAL_DIV_1DIG`, `VERTICAL_DIV_2DIG`). |
| B | **Faltan prerrequisitos explícitos** (valor posicional, tablas, descomposición, múltiplos/divisores, MCD/MCM previos). | El alumno "salta" de sumar a dividir por 2 cifras sin puente. | Insertar **"Puente previo"** en cada tema (columna nueva en la tabla). |
| C | **Reglas vacías en los Laboratorios** (`Regla:` en blanco). | El alumno entra al juego sin criterio de éxito. | Definir **criterio de logro observable** (ej. "3/3 cuentas correctas en < 90 s"). |
| D | **Mezcla de niveles** (4° Primaria con 6° Secundaria en el mismo bloque). | El de 4° se pierde en MCM; el de 6° se aburre en "sumas con llevadas". | Etiquetar cada subtema con **grado sugerido** y **ruta alternativa** (Básico / Refuerzo / Reto). |
| E | **Falta el "por qué"** en varias reglas (Truco Ninja, invertir y multiplicar, quitar la coma). | El alumno memoriza sin comprender → olvida en 2 semanas. | Añadir **"¿Por qué funciona?"** en 1 línea por regla. |
| F | **No hay evaluación formativa intermedia** entre campamentos. | Se acumulan vacíos hasta el Examen Final. | Insertar **"Checkpoint de 3 preguntas"** al cierre de cada campamento. |

---

# 🏕️ CAMPAMENTO 1 — Suma y Resta

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La progresión **suma con llevadas → resta prestando → resta con ceros (Truco Ninja)** es la secuencia clásica correcta.
- El **Truco Ninja** ($500 - 168 = 499 - 167$) es un atajo elegante y motivador.
- El cierre con **problemas de feria y cambio** conecta con la vida real boliviana (billetes de 10, 20, 50, 100, 200 Bs).

**⚠️ Saltos y puentes faltantes detectados**
1. **Salto 1 — Valor posicional no declarado como prerrequisito.** Se pide "alinear unidades, decenas y centenas" pero no se verifica que el alumno sepa *qué es* una unidad/decena/centena. **Puente faltante:** tema 0 "Casas de los números (U, D, C, UM)".
2. **Salto 2 — "Llevar 1" sin justificación.** La regla dice "anota el 1 que llevas" pero no explica *por qué* se lleva 1 (porque 10 unidades = 1 decena). Sin esto, el alumno lleva "porque sí".
3. **Salto 3 — Resta prestando: falta el caso "el vecino es 0".** El subtema dice "cuando el de arriba es menor", pero el caso crítico es $402 - 178$ (el vecino inmediato es 0 y hay que saltar dos casas). Esto es exactamente lo que el Truco Ninja intenta evitar, pero **el alumno debe verlo primero** para entender por qué el truco sirve.
4. **Salto 4 — Laboratorio sin criterio de logro.** "Supera 3 cuentas rápidas" no dice tiempo, ni tipo de error permitido, ni qué hacer si falla.
5. **Salto 5 — Problemas reales sin modelo de lectura.** "Paso 1: suma · Paso 2: resta" es un algoritmo, no una estrategia de comprensión lectora matemática. Falta el **"¿qué me preguntan?"** antes de operar.
6. **Salto 6 — No hay verificación.** Ningún subtema enseña a **comprobar** la resta sumando ($332 + 168 = 500$). Sin verificación, el error pasa desapercibido.

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 0 | **Puente: Casas de los números** *(nuevo)* | U, D, C, UM · valor de cada cifra · alinear columnas | — (entrada) | `VERTICAL_MATH_TRAINER` (modo "leer número") |
| 1 | **Suma con llevadas** | (a) 2 cifras + 2 cifras · (b) 3 cifras + 3 cifras · (c) **¿por qué se lleva 1?** (10 U = 1 D) · (d) verificación por resta | Tema 0 | `VERTICAL_ADD_CARRY` |
| 2 | **Resta prestando del vecino** | (a) vecino ≥ 1 · (b) **vecino = 0 (cadena de préstamos)** · (c) verificación sumando | Tema 1 | `VERTICAL_SUB_BORROW` |
| 3 | **Resta con ceros — Truco Ninja (−1)** | (a) $500 - 168$ · (b) $1000 - 437$ · (c) **¿por qué funciona?** (restar 1 a ambos no cambia la diferencia) | Tema 2 (caso b) | `VERTICAL_SUB_ZEROS` |
| 4 | **Laboratorio: Desafío Cuaderno Vertical** | 3 cuentas alternadas · **criterio: 3/3 en < 90 s, sin errores de acarreo** | Temas 1–3 | `VERTICAL_ADD_SUB` |
| 5 | **Problemas reales (feria y cambio)** | (a) "¿cuánto gasto?" (suma) · (b) "¿cuánto cambio?" (resta) · (c) **lectura: subrayar la pregunta** · (d) verificación con la prueba de la suma | Temas 1–3 | `VERTICAL_MATH_TRAINER` (modo problema) |
| 6 | **Checkpoint de cierre** *(nuevo)* | 3 preguntas mixtas (1 suma con llevada, 1 resta prestando, 1 problema de cambio) | Temas 1–5 | `MATH_BLITZ_60_GAME` (temática `ADD_SUB`) |

## 3. Ejemplo Maestro Paso a Paso

**Problema:** En la feria compraste 3 cosas: pan (Bs 12), queso (Bs 27) y verduras (Bs 45). Pagaste con un billete de Bs 100. ¿Cuánto cambio te devuelven?

**Paso 0 — Leo y subrayo la pregunta.**
La pregunta es *"¿cuánto cambio te devuelven?"*. Eso significa: primero **sumo** lo que gasté, luego **resto** al billete.

**Paso 1 — Sumo las compras (con llevadas).**
Alineo por la derecha (unidades con unidades):

```
   12
   27
+  45
-----
```

- **Unidades:** $2 + 7 + 5 = 14$. Escribo **4** y **llevo 1** decena (porque 14 = 1 decena + 4 unidades).
- **Decenas:** $1 + 2 + 4 + 1\text{ (que llevo)} = 8$. Escribo **8**.
- **Resultado:** **Bs 84** gastados.

**Paso 2 — Resto al billete (prestando).**
$100 - 84$:

```
  100
-  84
-----
```

- **Unidades:** $0 - 4$ no se puede → pido prestado a las decenas. Pero las decenas son **0**, así que pido a las centenas: el **1** de las centenas se convierte en **0**, las decenas pasan a **10**, y de esas 10 decenas presto 1 a las unidades (quedan **9** decenas), y las unidades reciben **10**.
- **Unidades:** $10 - 4 = 6$.
- **Decenas:** $9 - 8 = 1$.
- **Centenas:** $0 - 0 = 0$.
- **Resultado:** **Bs 16** de cambio.

**Paso 3 — Verifico (prueba de la suma).**
$84 + 16 = 100$. ✅ Correcto.

**Paso 4 — Respondo con unidades.**
"Te devuelven **Bs 16** de cambio."

> 💡 *Alternativa Truco Ninja:* $100 - 84 = 99 - 83 = 16$. Mismo resultado, cero préstamos. Pero **primero** hay que entender el préstamo (Paso 2) para valorar el truco.

## 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**🪜 Pista 1 (sin spoiler):** "Antes de restar, mira las unidades. ¿El número de arriba es más grande o más chico que el de abajo? Si es más chico, ¿de dónde le puedes pedir ayuda?"

**🪜 Pista 2 (sin spoiler):** "Cuando el vecino de al lado es 0, ese 0 no tiene nada para prestar. ¿Quién está más a la izquierda y sí tiene? ¿Qué pasa si ese 1 se convierte en 10 decenas?"

**❓ Dudas frecuentes que el alumno le hará a Azriel**
1. *"Azriel, ¿por qué cuando llevo 1 no lo escribo en la misma columna sino en la de al lado?"* → Porque 10 unidades **son** 1 decena; cambian de "casa".
2. *"Azriel, ¿el Truco Ninja siempre funciona o hay trampas?"* → Funciona siempre que restes 1 a **ambos** números; la diferencia no cambia.
3. *"Azriel, ¿cómo sé si me equivoqué en una resta?"* → Suma el resultado con lo que restaste; debe darte el número de arriba.

---

# 🏕️ CAMPAMENTO 2 — Multiplicación y División

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La **descomposición mental** ($24 \times 6 = 20\times6 + 4\times6$) es el puente correcto hacia la multiplicación vertical.
- La **"Escalera de Ceros"** (segunda fila corre un lugar) es una regla clara y visual.
- La **prueba de la división** ($D = d \cdot c + r$, con $r < d$) es el estándar correcto.

**⚠️ Saltos y puentes faltantes detectados**
1. **Salto 1 — Tablas de multiplicar no verificadas.** Se asume dominio de tablas del 1 al 10. **Puente faltante:** "Tablas con sentido" (no memorizar, sino construir: $7\times8 = 7\times4\times2$).
2. **Salto 2 — Multiplicación por 2 cifras: falta el "por qué" del cero.** La regla dice "agrega 0" pero no explica que $24 \times 30 = 24 \times 3 \times 10$. Sin esto, el alumno olvida el cero.
3. **Salto 3 — División: falta el concepto de "reparto" antes del algoritmo.** Se salta de multiplicar a dividir vertical sin pasar por "repartir en partes iguales" (concreto → pictórico → abstracto).
4. **Salto 4 — División por 2 cifras: "estimar" sin método.** "Prueba rápida" no dice *cómo* estimar. **Puente faltante:** redondear el divisor (12 ≈ 10, 25 ≈ 25) y probar cociente.
5. **Salto 5 — División con residuo: falta interpretar el residuo en contexto.** "Sobran 3" ¿qué significa en un problema real? (ej. "sobran 3 caramelos, no alcanzan para otro niño").
6. **Salto 6 — Problemas con 4 operaciones: falta el modelo "¿qué operación pide el verbo?"** (repartir → ÷, juntar → +, quitar → −, veces → ×).

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 0 | **Puente: Tablas con sentido** *(nuevo)* | Tablas del 1–10 · trucos ($\times 9$, $\times 5$, dobles) · **¿qué significa $a\times b$?** (suma repetida) | Tema 0 Camp. 1 | `MATH_BLITZ_60_GAME` (temática `TABLES`) |
| 1 | **Multiplicación por 1 cifra** | (a) descomposición mental · (b) vertical con llevadas · (c) verificación por suma repetida | Tema 0 | `VERTICAL_MUL_1DIG` |
| 2 | **Multiplicación por 2 cifras (Escalera de Ceros)** | (a) productos parciales · (b) **¿por qué el 0?** ($24\times30 = 24\times3\times10$) · (c) suma de parciales | Tema 1 | `VERTICAL_MUL_2DIG` |
| 3 | **Laboratorio: Cuaderno de Multiplicación Rápida** | 3 multiplicaciones verticales · **criterio: 3/3 en < 2 min, con cero bien ubicado** | Temas 1–2 | `VERTICAL_MUL` |
| 4 | **División exacta y con residuo (1 cifra)** | (a) reparto concreto (fichas) · (b) algoritmo vertical · (c) prueba $D = d\cdot c + r$, $r<d$ · (d) **interpretar el residuo en contexto** | Tema 0 (tablas) | `VERTICAL_DIV_1DIG` |
| 5 | **División por 2 cifras (Estimación)** | (a) redondear divisor (12≈10, 25≈25) · (b) probar cociente · (c) ajustar si $c\cdot d > D$ · (d) prueba final | Tema 4 | `VERTICAL_DIV_2DIG` |
| 6 | **Problemas con las 4 operaciones** | (a) verbo → operación (repartir ÷, juntar +, quitar −, veces ×) · (b) subrayar la pregunta · (c) verificación | Temas 1–5 | `VERTICAL_MATH_TRAINER` (modo problema) |
| 7 | **Checkpoint de cierre** *(nuevo)* | 3 preguntas mixtas (1 mult. 2 cifras, 1 div. con residuo, 1 problema) | Temas 1–6 | `MATH_BLITZ_60_GAME` (temática `MUL_DIV`) |

## 3. Ejemplo Maestro Paso a Paso

**Problema:** Una caja trae 24 chocolates. Compraste 36 cajas. ¿Cuántos chocolates tienes? Si los repartes entre 15 amigos, ¿cuántos le tocan a cada uno y cuántos sobran?

**Paso 1 — Multiplico $24 \times 36$ (2 cifras).**

```
    24
  × 36
  ----
```

- **Primera fila (× 6):** $6\times4 = 24$ → escribo **4**, llevo **2**. $6\times2 = 12$, más 2 que llevo = **14**. Fila: **144**.
- **Segunda fila (× 3 decenas = × 30):** $3\times4 = 12$ → escribo **2**, llevo **1**. $3\times2 = 6$, más 1 = **7**. Fila: **72**, pero **corrida un lugar a la izquierda** (porque es ×30, no ×3): **720**.
  - *¿Por qué?* $24\times

# Bloque 2: Proporcionalidad y Aritmética Secundaria (Campamentos 6 a 9)

# Auditoría Curricular — Bloque 2: Proporcionalidad y Aritmética Secundaria (Campamentos 6 a 9)

> **Criterio de auditoría "Cero Saltos":** cada tema debe poder resolverse con lo que el alumno ya domina. Si aparece un símbolo, regla o procedimiento que no fue enseñado antes, se marca como **puente faltante** y se propone cómo cubrirlo.

---

## 🧭 Diagnóstico transversal del bloque (antes de entrar campamento por campamento)

| Problema detectado | Dónde aparece | Impacto |
|---|---|---|
| **Juego repetido sin propósito pedagógico** | Campamento 6: `METRIC_STAIRS_INTERACTIVE` se repite en los 6 temas, incluso en *Tiempo (base 60)* y *Velocidad (3.6)*, donde la escalera decimal **no aplica** | El alumno intenta "bajar escalones ×10" en horas o en km/h → **error conceptual grave** |
| **Juego repetido en Campamento 7 y 8** | `MATH_BLITZ_60_GAME` en 5 temas seguidos | El juego entrena velocidad, no comprensión; se pierde el anclaje visual |
| **Reglas vacías** | "Laboratorio: Escalera Métrica", "Juego Relámpago: Proporciones", "Duelo de Signos", "Polinomios y Exponentes" tienen `Regla:` en blanco | El alumno no tiene resumen consultable |
| **Saltos lógicos internos** | Ver detalle por campamento (raíz cúbica sin potencias previas, MCM/MCD sin factorización, escala de mapa sin razón, etc.) | Rompe el método "Cero Saltos" |
| **Falta prerrequisito explícito** | Ningún tema declara "vienes de…" | El docente no sabe qué repasar antes |

---

# 🏗️ Campamento 6 — Sistemas de Unidades

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La escalera métrica de longitud está bien formulada ($\times 10^n$ al bajar, $\div 10^n$ al subir).
- La inclusión de masa, capacidad, superficie y volumen es coherente con el currículo boliviano de 1°–2° de secundaria.
- El factor 3.6 (km/h ↔ m/s) es un clásico bien elegido.

**⚠️ Saltos y puentes faltantes detectados**

1. **Salto en "Tiempo (Base 60)"**: se le asigna el mismo juego de escalera decimal (`METRIC_STAIRS_INTERACTIVE`), pero **la base 60 no es decimal**. El alumno que "baja un escalón ×10" en horas comete un error estructural. → **Puente faltante:** distinguir *sistema decimal* (longitud/masa/capacidad) de *sistema sexagesimal* (tiempo) y de *sistema no decimal* (superficie/volumen, inglés).
2. **Salto en "Superficie y Volumen"**: se dice "escalones al cuadrado (×100) y al cubo (×1000)" sin haber enseñado **por qué** (potencias de 10 elevadas a 2 o 3). Requiere que el alumno ya maneje $10^2=100$, $10^3=1000$. → **Puente:** repaso de potencias de 10 (que en el bloque aparece recién en Campamento 8, ¡tarde!).
3. **Salto en "Velocidad km/h ↔ m/s"**: se da el factor 3.6 como "mágico" sin deducirlo. El alumno no entiende de dónde sale. → **Puente:** deducción $\frac{1\text{ km}}{1\text{ h}} = \frac{1000\text{ m}}{3600\text{ s}} = \frac{1}{3.6}\text{ m/s}$.
4. **Salto en "Sistema Inglés"**: se introduce "pulgada = 2.54 cm" sin contexto de por qué existe otro sistema. → **Puente:** breve nota histórica/comercial (importaciones, pantallas, llantas).
5. **Falta el puente de "coma decimal"**: el juego dice "mira cómo salta la coma decimal", pero el alumno de 1° de secundaria puede no dominar multiplicar/dividir por 10, 100, 1000 con decimales. → **Puente:** repaso de corrimiento de coma (2–3 ejercicios previos).
6. **Regla vacía** en "Laboratorio: Escalera Métrica Interactiva" → debe llenarse con el resumen operativo.

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 6.1 | **Escalera Métrica de Longitud** | (a) Órdenes: km, hm, dam, m, dm, cm, mm; (b) Bajar = ×10 por escalón; (c) Subir = ÷10 por escalón; (d) Corrimiento de coma decimal | Repaso: multiplicar/dividir por 10, 100, 1000 con decimales | 🪜 `METRIC_STAIRS_INTERACTIVE` (modo longitud) |
| 6.2 | **Masa y Capacidad** | (a) kg → g → mg (×1000); (b) L → mL (×1000); (c) Escalera de 3 escalones (no 10) | Escalera de longitud ya vista (6.1) | 🪜 `METRIC_STAIRS_INTERACTIVE` (modo masa/capacidad) |
| 6.3 | **Laboratorio: Escalera Métrica** | (a) Subir/bajar km–mm; (b) kg–g; (c) L–mL; (d) **Regla resumen:** *bajar $n$ escalones = $\times 10^n$; subir $n$ escalones = $\div 10^n$* | 6.1 y 6.2 | 🪜 `METRIC_STAIRS_INTERACTIVE` (modo mixto) |
| 6.4 | **Conversiones de Tiempo (Base 60)** | (a) 1 día = 24 h; (b) 1 h = 60 min = 3600 s; (c) Decimales de hora (0.5 h = 30 min); (d) **Por qué NO se usa ×10 aquí** | Repaso: multiplicar por 60 y dividir entre 60 | 🕐 **NUEVO:** `TIME_CONVERTER_INTERACTIVE` (reloj analógico-digital) — *no usar escalera decimal* |
| 6.5 | **Superficie (m²) y Volumen (m³ ↔ L)** | (a) $1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2$; (b) $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ L}$; (c) $1\text{ L} = 1000\text{ cm}^3$; (d) **Por qué ×100 y ×1000** (potencias de 10 al cuadrado/cubo) | Potencias de 10: $10^2=100$, $10^3=1000$ | 🧊 **NUEVO:** `AREA_VOLUME_STAIRS` (escalera 2D/3D) |
| 6.6 | **Velocidad (km/h ↔ m/s) y Sistema Inglés** | (a) Deducción del factor 3.6; (b) $\text{km/h} \div 3.6 = \text{m/s}$; (c) $\text{m/s} \times 3.6 = \text{km/h}$; (d) 1 pulg = 2.54 cm; (e) 1 pie = 30.48 cm; (f) 1 milla ≈ 1.609 km | Fracciones y división con decimales | 🚗 **NUEVO:** `SPEED_CONVERTER_GAME` (carrera con velocímetro) |

## 3. Ejemplo Maestro Paso a Paso

**Problema:** *Un ciclista va a 36 km/h. ¿Cuántos metros recorre en 1 minuto?*

**Paso 1 — Identificar lo que piden.** Piden **metros** en **1 minuto**. Tengo velocidad en **km/h**. Hay que convertir dos cosas: km → m y h → min.

**Paso 2 — Convertir la velocidad a m/s (unidad más cómoda).**
$$\text{km/h} \xrightarrow{\div 3.6} \text{m/s}$$
$$36 \div 3.6 = 10\ \text{m/s}$$
*Verificación con la deducción:* $36\ \frac{\text{km}}{\text{h}} = 36 \cdot \frac{1000\text{ m}}{3600\text{ s}} = \frac{36\,000}{3600} = 10\ \text{m/s}$. ✔

**Paso 3 — Convertir el tiempo a segundos.**
$$1\text{ min} = 60\text{ s}$$

**Paso 4 — Aplicar la fórmula de distancia.**
$$d = v \cdot t = 10\ \frac{\text{m}}{\text{s}} \cdot 60\text{ s} = 600\text{ m}$$

**Paso 5 — Verificar con lógica.** A 36 km/h en 1 hora recorrería 36 km = 36 000 m. En 1 minuto (1/60 de hora) recorre $36\,000 \div 60 = 600$ m. ✔ Coincide.

**Respuesta:** el ciclista recorre **600 metros** en 1 minuto.

## 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**🪜 Pistas progresivas (sin spoiler)**

- **Pista 1:** *"Antes de calcular, pregúntate: ¿las unidades de tu velocidad y las unidades de tu respuesta son 'amigas' o 'enemigas'? Si son enemigas, hay que traducir."*
- **Pista 2:** *"Cuando conviertas km/h a m/s, recuerda que 1 km son 1000 m y 1 hora son 3600 s. ¿Qué fracción te queda si divides 1000 entre 3600?"*

**❓ Preguntas frecuentes que el alumno le hará a Azriel**

1. *"Azriel, ¿por qué en tiempo no bajamos la escalera ×10 como en metros?"* → Porque el tiempo no se organiza de 10 en 10 sino de 60 en 60 (base sexagesimal). La escalera decimal solo sirve para longitud, masa y capacidad.
2. *"Azriel, ¿de dónde sale el 3.6? ¿Es magia?"* → No es magia: sale de $\frac{1000\text{ m}}{3600\text{ s}} = \frac{1}{3.6}$. Por eso dividir entre 3.6 pasa de km/h a m/s.
3. *"Azriel, ¿por qué 1 m² son 10 000 cm² y no 100 cm²?"* → Porque el área tiene **dos dimensiones**: 1 m = 100 cm, entonces 1 m² = 100 cm × 100 cm = 10 000 cm². Se multiplica dos veces.

---

# ⚖️ Campamento 7 — Regla de Tres y Proporcionalidad

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La secuencia razón → proporción → regla de tres directa → inversa → compuesta es la correcta.
- El producto cruzado está bien enunciado.
- El reparto proporcional con $k = \frac{\text{Total}}{\text{Suma de partes}}$ es claro.

**⚠️ Saltos y puentes faltantes detectados**

1. **Salto en "Razones y Proporciones"**: se introduce $\frac{a}{b}=\frac{c}{d} \iff ad=bc$ sin haber trabajado **fracciones equivalentes** ni **simplificación**. → **Puente:** repaso de fracciones equivalentes y amplificación.
2. **Salto en "Regla de Tres Inversa"**: la regla $A_1 B_1 = A_2 x$ aparece sin explicar **por qué** el producto es constante (magnitudes inversamente proporcionales). → **Puente:** tabla de valores (más obreros → menos días) y observación de que el producto se mantiene.
3. **Salto en "Regla de Tres Compuesta"**: la regla dice "calcula el rendimiento de 1 unidad en 1 hora/día" pero **no se enseña el método de reducción a la unidad** ni el método de comparación por columnas. → **Puente:** enseñar explícitamente el **método de reducción a la unidad** (un obrero, un día) antes de la compuesta.
4. **Salto en "Escalas de Mapas"**: "tacha 5 ceros para pasar cm a km" es un truco nemotécnico sin base. → **Puente:** deducir que 1 km = 100 000 cm (5 ceros) usando la escalera métrica del Campamento 6.
5. **Salto en "Reparto Proporcional"**: no se distingue reparto **directo** de **inverso**. → **Puente:** agregar subtema de reparto inverso (o al menos mencionarlo).
6. **Juego mal asignado**: `MATH_BLITZ_60_GAME` en los 5 temas. La regla de tres compuesta y el reparto proporcional **no se entrenan bien con velocidad**; requieren razonamiento. → **Puente:** juegos específicos de proporcionalidad.
7. **Regla vacía** en "Juego Relámpago: Proporciones al Instante".

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 7.1 | **Razones y Proporciones** | (a) Razón como cociente; (b) Fracciones equivalentes; (c) Proporción y producto cruzado; (d) Verificación | Fracciones equivalentes y simplificación | ⚔️ `MATH_BLITZ_60_GAME` (temática `PROPORTIONS`) |
| 7.2 | **Regla de Tres Simple Directa** | (a) Identificar magnitudes que crecen juntas; (b) Multiplicar en cruz; (c) Despejar $x$; (d) Verificación por reducción a la unidad | 7.1 | ⚔️ `MATH_BLITZ_60_GAME` (temática `RULE_OF_THREE_DIRECT`) |
| 7.3 | **Regla de Tres Simple Inversa** | (a) Identificar magnitudes que crecen al revés; (b) Producto constante $A_1 B_1 = A_2 B_2$; (c) Tabla de valores; (d) Verificación | 7.2 + tabla de valores | ⚔️ `MATH_BLITZ_60_GAME` (temática `RULE_OF_THREE_INVERSE`) |
| 7.4 | **Juego Relámpago: Proporciones al Instante** | (a) 4 retos: 2 directas + 2 inversas; (b) **Regla resumen:** *directa → cruz; inversa → producto constante* | 7.2 y 7.3 | ⚔️ `BLITZ_SPRINT` (temática `RULE_OF_THREE`) |
| 7.5 | **Regla de Tres Compuesta** | (a) Método de reducción a la unidad (1 obrero, 1 día); (b) Método de comparación por columnas; (c) Signos + / − por columna; (d) Verificación | 7.2, 7.3 y reducción a la unidad | 🧩 **NUEVO:** `COMPOUND_RULE_BUILDER` (armar tabla de 3 columnas) |
| 7.6 | **Reparto Proporcional y Escalas de Mapas** | (a) Reparto directo: $k = \frac{\text{Total}}{\sum \text{partes}}$; (b) Reparto inverso (mención); (c) Escala $1:n$; (d) Deducción: 1 km = 100 000 cm; (e) Aplicación a mapas | 7.1 + escalera métrica (Campamento 6) | 🗺️ **NUEVO:** `MAP_SCALE_EXPLORER` (medir y convertir en mapa) |

## 3. Ejemplo Maestro Paso a Paso

**Problema (regla de tres compuesta):** *Si 4 obreros construyen 120 m de muro en 6 días, ¿cuántos metros construirán 6 obreros en 10 días?*

**Paso 1 — Identificar magnitudes.**
- Obreros: 4 → 6
- Días: 6 → 10
- Metros: 120 → $x$

**Paso 2 — Reducción a la unidad (1 obrero, 1 día).**
Primero: ¿cuánto hacen 4 obreros en 1 día?
$$120\text{ m} \div 6\text{ días} = 20\text{ m/día (los 4

# Bloque 3: Álgebra, Factorización, Ecuaciones y Sistemas (Campamentos 10 a 12)

# Auditoría Curricular y Mejora — Bloque 3: Álgebra, Factorización, Ecuaciones y Sistemas (Campamentos 10 a 12)

> **Criterio rector:** Método "Cero Saltos" (cada regla se construye desde un prerrequisito explícito) + Enfoque Socrático (el alumno descubre, Azriel guía con preguntas).
> **Diagnóstico global del bloque:** la secuencia conceptual es correcta (factorización → ecuaciones → sistemas), pero hay **tres saltos estructurales** y un **uso mecánico del mismo juego** (`EQUATION_BALANCE_GAME`) repetido 14 veces, lo que rompe la motivación y desaprovecha herramientas ya disponibles (`FRACTION_DECIMAL_PAINTER`, `MATH_BLITZ_60_GAME`). Además, faltan **puentes explícitos** entre factorización y ecuaciones (¿para qué factorizo?), y entre productos notables y factorización (son operaciones inversas).

---

## 🧭 Diagnóstico Global del Bloque (antes de entrar campamento por campamento)

| Problema detectado | Impacto en el alumno | Corrección propuesta |
|---|---|---|
| `EQUATION_BALANCE_GAME` se usa para **todo** (factorización, productos notables, sistemas) | El juego no representa el concepto; el alumno juega "a otra cosa" | Reservar la balanza **solo** para ecuaciones lineales y sistemas; usar juegos específicos o modos temáticos para factorización |
| No se declara el **prerrequisito** de cada tema | El alumno llega a "Aspa Simple" sin dominar multiplicación de binomios | Añadir columna "Puente previo" en cada tabla |
| **Productos Notables** aparecen *dentro* de Factorización sin marcar que son la operación **inversa** | Confusión: "¿factorizo o desarrollo?" | Separar en dos sub-bloques: "Desarrollar" (productos notables) y "Factorizar" (casos), con un puente explícito de ida y vuelta |
| **Ecuaciones cuadráticas** se enseñan con fórmula general sin conectar con factorización del Campamento 10 | El alumno ve dos mundos separados | Puente explícito: "factorizar = resolver sin fórmula" |
| **Inecuaciones** metidas dentro de "Problemas de planteo" | Se diluye un tema con reglas propias (cambio de signo al multiplicar por negativo) | Separar como subtema propio con regla de inversión de desigualdad |
| **Sistemas 2×2**: los 3 métodos se enseñan en paralelo sin criterio de elección | El alumno no sabe *cuándo* usar cada uno | Añadir subtema "¿Qué método elijo?" con tabla de decisión |
| Falta un **ejemplo maestro resuelto** por campamento | El alumno no tiene modelo mental completo | Se entrega uno por campamento (sección 3 de cada uno) |

---

# 🏕️ CAMPAMENTO 10 — Factorización y Productos Notables

## 1. Evaluación Pedagógica ("Cero Saltos")

**Lo que está bien:**
- El orden de casos (Factor Común → Binomio al Cuadrado → Diferencia de Cuadrados → Trinomio x²+bx+c → Aspa Simple) respeta la dificultad creciente.
- La regla del Factor Común ("MCD de coeficientes + letras repetidas con menor exponente") es precisa y operativa.
- Incluir un `BLITZ_SPRINT` de cierre es adecuado para consolidar reconocimiento rápido de patrones.

**Saltos y puentes faltantes detectados:**

1. **Salto de entrada (grave):** se arranca con "Factor Común" sin haber declarado qué es **factorizar**. El alumno de 1°–2° de secundaria necesita primero: *"factorizar = escribir una suma como producto"*, con analogía numérica ($12 = 3 \cdot 4$) antes de la algebraica ($6x^2 = 2x \cdot 3x$).
2. **Salto de prerrequisito:** se asume dominio de **potencias y exponentes** ($x \cdot x = x^2$, $(x^2)^3 = x^6$) y de **MCD de números**. Si el alumno viene flojo de Campamentos previos, el Factor Común se vuelve mecánico sin comprensión.
3. **Salto conceptual grave:** los **Productos Notables** (desarrollar) y la **Factorización** (descomponer) son operaciones **inversas**, pero aparecen mezclados en la misma lista sin marcarlo. El alumno no entiende por qué $(a+b)^2$ está junto a $a^2-b^2$ como "casos".
4. **Salto de notación:** se escribe $a^2 - b^2 = (a+b)(a-b)$ sin haber mostrado *por qué* funciona (multiplicación de binomios que cancela el término central). Falta el puente "multiplica y verifica".
5. **Salto en Aspa Simple:** se enuncia "producto en cruz de los extremos = término central" sin haber practicado antes **multiplicación de binomios con coeficiente distinto de 1** $(2x+3)(x-5)$. El aspa es la *inversa* de eso.
6. **Juego mal asignado:** `EQUATION_BALANCE_GAME` no representa factorización ni productos notables. Debe reservarse para ecuaciones (Campamento 11). Para este campamento se sugiere un **modo temático de factorización** dentro de `MATH_BLITZ_60_GAME` (temática `ALGEBRA`) y un juego de emparejamiento "expresión ↔ factorización".

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 10.1 | **¿Qué es factorizar?** | • Factorizar = suma → producto<br>• Analogía numérica ($12 = 3\cdot4$)<br>• Vocabulario: factor, producto, término | Repaso de multiplicación y potencias ($x\cdot x = x^2$) | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, modo "¿producto o suma?") |
| 10.2 | **Caso I: Factor Común** | • Monomio: MCD de coeficientes<br>• Letras repetidas con **menor** exponente<br>• Factor común **polinomio** $(x+2)$<br>• Verificación: multiplicar de vuelta | MCD numérico + propiedades de exponentes | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, ronda "saca el factor común") |
| 10.3 | **Productos Notables (desarrollar)** | • Binomio al cuadrado $(a+b)^2$<br>• Por qué aparece $2ab$ (multiplicación cruzada)<br>• Binomio al cuadrado con resta $(a-b)^2$<br>• Verificación con números | Multiplicación de binomios (FOIL / distributiva) | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, ronda "desarrolla rápido") |
| 10.4 | **Caso IV: Diferencia de Cuadrados** | • Forma $a^2 - b^2$<br>• Por qué se cancela el término central<br>• Reconocer cuadrados perfectos ($9x^2$, $25$)<br>• **Puente inverso:** es la factorización de $(a+b)(a-b)$ | Productos notables (10.3) + raíces cuadradas | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, ronda "suma por diferencia") |
| 10.5 | **Caso VI: Trinomio $x^2+bx+c$** | • Buscar dos números: suman $b$, multiplican $c$<br>• Signos (regla de signos del producto y la suma)<br>• Verificación multiplicando<br>• Cuándo NO factoriza (discriminante no cuadrado) | Diferencia de cuadrados + suma/producto de enteros | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, ronda "dos números que…") |
| 10.6 | **Caso VII: Aspa Simple $ax^2+bx+c$** | • Cuándo $a \neq 1$<br>• Producto en cruz = término central<br>• Prueba y error organizado<br>• Verificación | Multiplicación de binomios con coeficiente $\neq 1$ | `MATH_BLITZ_60_GAME` (temática `ALGEBRA`, ronda "aspa simple") |
| 10.7 | **Cierre: Blitz de reconocimiento** | • Identificar el caso correcto en 5 segundos<br>• Mezcla de los 5 casos<br>• Errores frecuentes (olvidar factor común primero) | Todos los anteriores | `BLITZ_SPRINT` (`MATH_BLITZ_60_GAME`, temática `ALGEBRA`) |

> **Regla de oro del campamento (para el alumno):** *"Antes de cualquier caso, mira si hay factor común. Siempre."*

## 3. Ejemplo Maestro Paso a Paso

**Problema:** Factorizar completamente $6x^3 - 24x$.

**Paso 0 — ¿Qué me piden?** "Factorizar completamente" = escribir como producto de factores que ya no se puedan descomponer más.

**Paso 1 — Factor común (obligatorio primero).**
- Coeficientes: $6$ y $24$. El MCD de $6$ y $24$ es $6$.
- Letras: $x^3$ y $x$. La letra repetida es $x$; el **menor** exponente es $1$ (porque $x = x^1$).
- Factor común: $6x$.

**Paso 2 — Sacar el factor común.**
$$6x^3 - 24x = 6x \cdot (\;\; - \;\;)$$
- $6x^3 \div 6x = x^2$ (porque $6\div6=1$ y $x^3\div x = x^{3-1}=x^2$).
- $-24x \div 6x = -4$ (porque $24\div6=4$ y $x\div x = 1$).
$$6x^3 - 24x = 6x\,(x^2 - 4)$$

**Paso 3 — ¿Se puede seguir factorizando?** Mira el paréntesis: $x^2 - 4$.
- $x^2$ es cuadrado perfecto: $(x)^2$.
- $4$ es cuadrado perfecto: $(2)^2$.
- Es una **diferencia de cuadrados**: $a^2 - b^2 = (a+b)(a-b)$ con $a=x$, $b=2$.
$$x^2 - 4 = (x+2)(x-2)$$

**Paso 4 — Resultado final.**
$$6x^3 - 24x = 6x\,(x+2)(x-2)$$

**Paso 5 — Verificación (multiplicar de vuelta).**
- $(x+2)(x-2) = x^2 - 2x + 2x - 4 = x^2 - 4$.
- $6x \cdot (x^2 - 4) = 6x^3 - 24x$. ✔ Coincide con el original.

**Moraleja del ejemplo:** el factor común **siempre** va primero; si lo olvidas, la diferencia de cuadrados no aparece.

## 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**Pista 1 (sin spoiler):** *"Antes de mirar los paréntesis, pregúntate: ¿todos los términos tienen algo en común? Si sí, ese algo sale afuera primero."*

**Pista 2 (sin spoiler):** *"Cuando veas una resta de dos cosas que son cuadrados perfectos, pregúntate: ¿qué número multiplicado por sí mismo da eso? Esos son tus $a$ y $b$."*

**Preguntas frecuentes que el alumno le hará a Azriel:**
1. *"¿Cómo sé si ya terminé de factorizar?"* → Azriel responde con pregunta: "¿Alguno de tus factores todavía se puede escribir como producto de algo más simple? Si no, ya terminaste."
2. *"¿Por qué el factor común lleva el exponente **menor** y no el mayor?"* → "Si sacaras el mayor, ¿te quedaría exponente negativo adentro? ¿Eso te sirve?"
3. *"¿Por qué en $(a+b)^2$ aparece $2ab$ si yo solo multipliqué $a\cdot a$ y $b\cdot b$?"* → "Multiplica $(a+b)(a+b)$ término por término y cuéntame cuántas veces aparece $ab$."

---

# 🏕️ CAMPAMENTO 11 — Ecuaciones (1° y 2° Grado)

## 1. Evaluación Pedagógica ("Cero Saltos")

**Lo que está bien:**
- La metáfora de la **balanza** es la mejor herramienta didáctica para ecuaciones lineales; aquí `EQUATION_BALANCE_GAME` sí está bien asignado.
- La progresión lineal → paréntesis → fracciones → planteo es lógica.
- Incluir la fórmula general para cuadráticas cierra el bloque.

**Saltos y puentes faltantes detectados:**

1. **Salto de entrada:** se asume que el alumno ya sabe **qué es una ecuación** (igualdad con incógnita) y **qué significa "despejar"**. Falta un puente explícito: *"una ecuación es una balanza en equilibrio; lo que haces a un lado lo haces al otro"*.
2. **Salto en ecuaciones con fracciones:** la regla $\frac{x}{d}+b=c \Rightarrow x=(c-b)\cdot d$ es un caso particular. Falta el puente general: **multiplicar toda la ecuación por el MCM de los denominadores** (o "pasar multiplicando"). Sin eso, el alumno se pierde cuando hay dos fracciones.
3. **Salto grave en inecuaciones:** se mezclan con planteo y se da la regla $2x-3>7 \Rightarrow x>5$ sin explicar **la regla de inversión** (al multiplicar o dividir por negativo, el signo se voltea). Es el error #1 de los estudiantes de secundaria.
4. **Salto entre Campamento 10 y 11:** las **ecuaciones cuadráticas** se resuelven con fórmula general sin conectar con la factorización ya aprendida. Falta el puente: *"si $x^2-5x+6=0$ y factorizo $(x-2)(x-3)=0$, entonces $x=2$ o $x=3$ — sin fórmula"*.
5. **Salto en la fórmula general:** se presenta $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ sin explicar **de dónde sale** (completar cuadrados) ni qué significa el **discriminante** ($b^2-4ac$: cuántas soluciones hay). Para 4°–6° de secundaria, al menos el discriminante debe explicarse.
6. **Juego repetido:** `EQUATION_BALANCE_GAME` aparece 5 veces seguidas en el campamento. Conviene alternar con `FRACTION_DECIMAL_PAINTER` (fracciones) y un modo de "despeje rápido" en `MATH_BLITZ_60_GAME`.

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo sugerido | Juego interactivo |
|---|---|---|---|---|
| 11.1 | **¿Qué es una ecuación?** | • Igualdad y balanza<br>• Incógnita y solución<br>• Propiedades de la igualdad (sumar/restar/multiplicar/dividir ambos lados) | Operaciones con enteros y signos | `EQUATION_BALANCE_GAME` (modo tutorial) |
| 11.2 | **Ecuaciones lineales (1° grado)** | • Forma $ax+b=c$<br>• Despeje paso a paso<br>• Verificación sustituyendo<br>• Ecuaciones con $x$ en ambos lados | 11.1 | `EQUATION_BALANCE_GAME` (modo lineal) |
| 11.3 | **Ecuaciones con paréntesis** | • Propiedad distributiva $k(x+a)=kx+ka$<br>• Orden: primero distribuir, luego despejar<br>• Errores típicos (olvidar el segundo término) | 11.2 + distributiva | `EQUATION_BALANCE_GAME` (modo paréntesis) |
| 11.4 | **Ecuaciones con fracciones** | • Multiplicar por el MCM de denominadores<br>• Caso simple $\frac{x}{d}+b=c$<br>• Caso con dos fracciones<br>• Verificación | 11.2 + MCM + `FRACTION_DECIMAL_PAINTER` | `FRACTION_DECIMAL_PAINTER` (modo reto) + `EQUATION_BALANCE_GAME` |
| 11.5 | **Problemas de

# Bloque 4: Geometría 2D/3D y Estadística (Campamentos 13 a 15)

# Auditoría Curricular — Bloque 4: Geometría 2D/3D y Estadística (Campamentos 13 a 15)

> **Criterio rector:** *Cero Saltos* (cada fórmula se construye desde una intuición física o visual antes de simbolizarla) + *Enfoque Socrático* (Azriel pregunta antes de explicar; el alumno descubre la regla).

---

## 🧭 Diagnóstico Global del Bloque

Antes de entrar campamento por campamento, tres observaciones transversales:

1. **Reutilización excesiva de un solo juego.** Los campamentos 13 y 14 usan `GEOMETRY_VISUAL_CALCULATOR` para *todos* los temas. Un alumno de colegio necesita **variedad de mecánicas** (construir, estimar, comparar, demostrar). Recomiendo diversificar: calculadora visual para *explorar*, laboratorio para *resolver retos*, y un juego nuevo de *clasificación/emparejamiento* para ángulos.
2. **Falta el puente "unidades y perímetro" antes de área.** El bloque arranca directamente en ángulos y áreas sin asegurar que el alumno domine: (a) qué es una unidad cuadrada, (b) diferencia perímetro vs. área, (c) conversión de unidades de longitud. Sin esto, $\pi r^2$ es magia.
3. **Estadística con juego desalineado.** `MATH_BLITZ_60_GAME` (velocidad mental) es excelente para media/moda, pero **contraproducente** para mediana (requiere ordenar) y para tablas de frecuencia (requiere conteo organizado). Hay que separar mecánicas.

---

# 🏕️ CAMPAMENTO 13 — Geometría Plana

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La progresión ángulos → triángulos → cuadriláteros → Pitágoras → círculo es lógica y respeta la jerarquía histórica del tema.
- Las reglas están escritas en forma compacta y verificable.
- El laboratorio final integra los subtemas (buena práctica de cierre).

**⚠️ Saltos y puentes faltantes detectados**

| # | Salto detectado | Por qué duele al alumno de colegio | Puente sugerido |
|---|---|---|---|
| S1 | Se salta **"qué es un ángulo"** y la clasificación básica (agudo, recto, obtuso, llano). | El alumno memoriza "complementarios = 90°" sin saber *por qué* 90° es especial. | Tema 0: Ángulo como giro; clasificación con transportador. |
| S2 | Se salta **perímetro vs. área** y la noción de **unidad cuadrada** ($\text{cm}^2$). | Confunde $b\cdot h$ con "sumar lados"; no entiende por qué el área se mide en unidades al cuadrado. | Tema 0: Contar cuadraditos en una cuadrícula. |
| S3 | **Trapecio y rombo aparecen sin construcción.** El alumno no sabe *de dónde* sale $\frac{(B+b)h}{2}$. | Fórmula huérfana = memorización frágil. | Puente: descomponer el trapecio en un rectángulo + dos triángulos (o duplicarlo y formar un paralelogramo). |
| S4 | **Pitágoras sin demostración visual.** Se enuncia $a^2+b^2=c^2$ sin mostrar los cuadrados sobre los lados. | El alumno no cree la fórmula; solo la repite. | Puente: cuadrícula con cuadrados de 3-4-5 (terna pitagórica) contando cuadraditos. |
| S5 | **$\pi$ aparece sin definición.** Se usa $\pi r^2$ sin decir qué es $\pi$. | "¿De dónde sale ese 3,14?" | Puente: medir circunferencia y diámetro de objetos redondos (tapa, moneda) → cociente ≈ 3,14. |
| S6 | **Suma de ángulos internos $(n-2)\cdot 180°$** se da como regla sin triangulación. | El alumno no ve por qué $(n-2)$. | Puente: dividir un pentágono en 3 triángulos desde un vértice. |
| S7 | **Falta el tema "ángulos en polígonos regulares"** (ángulo interior = $\frac{(n-2)180°}{n}$), que suele evaluarse en colegio. | Vacío frente a exámenes. | Agregar como subtema del polígono. |
| S8 | **Un solo juego para 6 temas.** | Fatiga y baja transferencia. | Diversificar (ver plan). |

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo | Juego / Herramienta |
|---|---|---|---|---|
| 0 | **Puente: Unidades, Perímetro y Área** *(nuevo)* | (a) Unidad de longitud vs. unidad cuadrada; (b) contar cuadraditos en cuadrícula; (c) perímetro = borde, área = superficie; (d) por qué el área va en $\text{cm}^2$ | — | `GEOMETRY_VISUAL_CALCULATOR` (modo cuadrícula) |
| 1 | **Ángulos: clasificación y relaciones** | (a) Ángulo como giro; (b) agudo/recto/obtuso/llano; (c) complementarios ($90°$); (d) suplementarios ($180°$); (e) opuestos por el vértice (X); (f) ángulos entre paralelas cortadas por transversal *(opcional avanzado)* | Tema 0 | 🆕 `ANGLE_MATCH_GAME` (emparejar ángulos que suman 90°/180°) |
| 2 | **Triángulos: área y ángulos** | (a) $A=\frac{b\cdot h}{2}$ con demostración por rectángulo partido; (b) suma de ángulos $=180°$ (rasgar las esquinas y alinear); (c) triángulo rectángulo vs. oblicuángulo; (d) altura dentro/fuera del triángulo | Tema 0 y 1 | `GEOMETRY_VISUAL_CALCULATOR` |
| 3 | **Cuadriláteros y polígonos** | (a) Paralelogramo $A=b\cdot h$; (b) trapecio $\frac{(B+b)h}{2}$ (duplicar y formar paralelogramo); (c) rombo $\frac{D\cdot d}{2}$ (como 4 triángulos); (d) suma de ángulos internos $(n-2)\cdot180°$ por triangulación; (e) ángulo interior de polígono regular $\frac{(n-2)180°}{n}$ | Tema 2 | `GEOMETRY_LAB` (retos de descomposición) |
| 4 | **Teorema de Pitágoras** | (a) Cuadrados sobre los lados (demostración visual 3-4-5); (b) identificar catetos e hipotenusa; (c) calcular el lado faltante; (d) ternas pitagóricas (3-4-5, 5-12-13, 8-15-17); (e) verificación: ¿es rectángulo? | Tema 2 | `GEOMETRY_LAB` (modo Pitágoras) |
| 5 | **Circunferencia y círculo** | (a) Radio vs. diámetro ($r=D/2$); (b) descubrir $\pi$ midiendo objetos; (c) perímetro $P=2\pi r$; (d) área $A=\pi r^2$ (sector circular como "rebanadas" que forman un rectángulo); (e) semicírculo y cuarto de círculo | Tema 0 | `GEOMETRY_VISUAL_CALCULATOR` (modo círculo) |
| 6 | **Laboratorio integrador 2D** | Retos que combinan ángulos + áreas + Pitágoras + círculo | Temas 1–5 | `GEOMETRY_LAB` |

## 3. Ejemplo Maestro Paso a Paso

**Problema:** Un trapecio tiene base mayor $B=10\text{ cm}$, base menor $b=6\text{ cm}$ y altura $h=4\text{ cm}$. Calcula su área. Luego, si sus ángulos de la base mayor miden $70°$ cada uno, ¿cuánto mide cada ángulo de la base menor?

**Paso 1 — Entender la figura.**
Un trapecio es un cuadrilátero con **dos lados paralelos** (las bases). La altura $h$ es la distancia *perpendicular* entre esas bases (no es un lado inclinado).

**Paso 2 — Recordar de dónde sale la fórmula (puente).**
Si copiamos el trapecio y lo giramos 180°, al pegarlo con el original formamos un **paralelogramo** de base $(B+b)$ y altura $h$. Ese paralelogramo tiene área $(B+b)\cdot h$. Como nuestro trapecio es **la mitad**, su área es:
$$A=\frac{(B+b)\cdot h}{2}$$

**Paso 3 — Sustituir con cuidado.**
$$A=\frac{(10+6)\cdot 4}{2}$$

**Paso 4 — Resolver por partes (sin saltos).**
- Suma de bases: $10+6=16$
- Multiplicar por altura: $16\cdot 4=64$
- Dividir entre 2: $64\div 2=32$

**Paso 5 — Unidades.**
Como las medidas están en cm, el área va en **cm²**:
$$A=32\text{ cm}^2$$

**Paso 6 — Ángulos.**
Un cuadrilátero tiene suma de ángulos internos $=360°$ (o por fórmula: $(4-2)\cdot180°=360°$).
Los dos ángulos de la base mayor suman $70°+70°=140°$.
Lo que queda para los dos ángulos de la base menor: $360°-140°=220°$.
Como en un trapecio isósceles los ángulos de cada base son iguales:
$$220°\div 2=110°$$

**Respuesta:** Área $=32\text{ cm}^2$; cada ángulo de la base menor mide $110°$.

**Verificación rápida:** $70°+70°+110°+110°=360°$ ✅

## 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**🪜 Pista 1 (sin spoiler):**
*"Antes de usar la fórmula del trapecio, dibuja el trapecio y su 'gemelo' girado. ¿Qué figura forman juntos? ¿Cuánto mide la base de esa figura nueva?"*

**🪜 Pista 2 (sin spoiler):**
*"Si ya sabes el área del paralelogramo que forman los dos trapecios, ¿qué operación te devuelve el área de UNO solo? Fíjate en el número 2."*

**❓ Preguntas frecuentes que el alumno le hará a Azriel**

1. *"Profe, ¿por qué el área se mide en cm² y no en cm?"*
   → Azriel responde con pregunta: *"Si cubres una mesa con cuadraditos de 1 cm por lado, ¿cuántos caben a lo largo y cuántos a lo ancho? ¿Qué operación hiciste?"*

2. *"¿Por qué en el trapecio se suman las bases en vez de restarlas?"*
   → *"Cuando pegas el trapecio con su gemelo girado, ¿la base nueva es más larga o más corta que la base mayor original? ¿Qué operación produce ese largo?"*

3. *"¿Siempre los ángulos de la base menor son iguales?"*
   → *"Eso es cierto solo si el trapecio es isósceles. ¿Qué pasaría si un lado fuera más inclinado que el otro? ¿Podríamos seguir usando 360°?"* (Sí, la suma siempre es 360°, pero el reparto cambia.)

---

# 🏕️ CAMPAMENTO 14 — Geometría del Espacio (3D)

## 1. Evaluación Pedagógica ("Cero Saltos")

**✅ Lo que está bien**
- La secuencia cubo → prisma → cilindro → cono/pirámide → esfera es la estándar y correcta.
- El factor $\frac{1}{3}$ en conos y pirámides está bien señalado como "cuerpos terminados en punta".
- Incluir área superficial total es valioso (suele olvidarse).

**⚠️ Saltos y puentes faltantes detectados**

| # | Salto detectado | Por qué duele | Puente sugerido |
|---|---|---|---|
| S1 | Se salta **"qué es volumen"** y la **unidad cúbica** ($\text{cm}^3$). | El alumno no distingue área (2D) de volumen (3D); no entiende por qué se multiplican *tres* medidas. | Tema 0: llenar una caja con cubitos de 1 cm. |
| S2 | **$V_{\text{prisma}}=A_{\text{base}}\cdot h$** aparece sin conectar con el cubo. | Parece una fórmula nueva cuando es la *misma idea* generalizada. | Puente: del cubo ($a\cdot a\cdot a$) al prisma (área de la base × altura). |
| S3 | **Cilindro** se da como $\pi r^2 h$ sin ver que es "un prisma con base circular". | El alumno no ve la continuidad. | Puente: apilar monedas iguales → cilindro. |
| S4 | **El factor $\frac{1}{3}$** se enuncia sin justificación. | Es el salto más grande del campamento. | Puente: llenar un cono con agua y vaciarlo en un cilindro de misma base y altura → cabe 3 veces. |
| S5 | **Esfera** aparece con $\frac{4}{3}\pi r^3$ sin ninguna intuición. | Fórmula "caída del cielo". | Puente aceptable para colegio: comparar con cilindro circunscrito (la esfera ocupa $\frac{2}{3}$ del cilindro) — verificación numérica, no demostración. |
| S6 | **Área superficial** se mezcla con volumen en el mismo tema de esfera. | Confusión de magnitudes. | Separar: "Volumen = lo que cabe dentro" vs. "Área superficial = lo que se pinta por fuera". |
| S7 | **Falta área superficial de prisma y cilindro** (solo se da cubo y esfera). | Vacío frente a exámenes. | Agregar: $A_{\text{prisma}}=2A_{\text{base}}+P_{\text{base}}\cdot h$; $A_{\text{cilindro}}=2\pi r^2+2\pi r h$. |
| S8 | **Un solo juego para 5 temas.** | Fatiga. | Diversificar con laboratorio 3D y un juego de "¿cuántos cubitos caben?". |

## 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo | Juego / Herramienta |
|---|---|---|---|---|
| 0 | **Puente: ¿Qué es volumen?** *(nuevo)* | (a) Cubito unidad ($\text{cm}^3$); (b) llenar cajas contando cubitos; (c) volumen vs. área superficial (dentro vs. fuera); (d) por qué se multiplican 3 medidas | Campamento 13 (área) | `GEOMETRY_VISUAL_CALCULATOR` (modo cubitos) |
| 1 | **Cubos y prismas rectangulares** | (a) $V_{\text{cubo}}=a^3$; (b) $V_{\text{prisma}}=l\cdot a\cdot h$; (c) generalización $V=A_{\text{base}}\cdot h$; (d) área superficial del cubo $6a^2$; (e) área superficial del prisma $2A_{\text{base}}+P_{\text{base}}\cdot h$ | Tema 0 | `GEOMETRY_VISUAL_CALCULATOR` |
| 2 | **Cilindros** | (a) Cilindro = prisma de base circular; (b) $V=\pi r^2 h$; (c) área lateral $2\pi r h$; (d) área total $2\pi r^2+2\pi r h$; (e) radio vs. diámetro en el volumen | Tema 1 y Camp. 13 (círculo) | `GEOMETRY_VISUAL_CALCULATOR` |
| 3 | **Conos y pirámides (factor 1/3)** | (a) Experimento del agua (3 conos = 1 cilindro); (b) $V_{\text{cono}}=\frac{1}{3}\pi r^2 h$; (c) $V_{\text{pirámide}}=\frac{1}{3}A_{\text{base}}\cdot h

# Bloque 5: Trigonometría, Funciones, Logaritmos y Finanzas (Campamentos 16 a 19)

# Auditoría Curricular — Bloque 5: Trigonometría, Funciones, Logaritmos y Finanzas (Campamentos 16–19)

> **Criterio rector:** *Cero Saltos* (cada regla debe poder deducirse desde un prerrequisito ya dominado) + *Enfoque Socrático* (el alumno descubre, Azriel pregunta).  
> **Problema estructural detectado en todo el bloque:** el juego asignado es **idéntico para todos los subtemas** de un campamento (p. ej. `TRIG_UNIT_CIRCLE` aparece 4 veces en el Campamento 16 y 4 veces en el 17, incluso para Ley de Senos y Ley de Cosenos, donde el círculo unitario **no aplica**). Esto rompe la motivación y confunde la herramienta con el concepto. Se corrige asignando juego por subtema.

---

## 🏕️ Campamento 16 — Trigonometría 1: Fundamentos

### 1. Evaluación Pedagógica ("Cero Saltos")

**Lo que está bien**
- La secuencia grados → radianes → SOHCAHTOA → ángulos notables → cuadrantes es la estándar y correcta.
- La regla de conversión y la mnemotecnia "Todas Sin TaCos" son claras y memorizables.
- El uso del círculo unitario táctil como laboratorio es excelente para visualizar.

**Saltos y puentes faltantes detectados**
1. **Salto de "triángulo rectángulo" a "círculo unitario":** se introduce SOHCAHTOA (triángulo) y luego se salta al círculo sin explicar *por qué* el seno de un ángulo de 120° tiene sentido (un triángulo rectángulo no puede tener un ángulo de 120°). **Falta el puente: "ángulo de referencia" y "proyección sobre ejes".**
2. **Salto de radianes:** se da la fórmula $\text{rad}=\text{grados}\cdot\frac{\pi}{180^\circ}$ pero **no se explica qué es un radián** (ángulo cuyo arco mide lo mismo que el radio). Sin esa idea, la fórmula es magia.
3. **Salto de "ángulos notables":** se dan los valores de seno pero **no se muestra de dónde salen** (triángulo equilátero partido a la mitad para 30°/60°, y cuadrado partido por diagonal para 45°). Sin esa construcción, el alumno memoriza sin comprender.
4. **Salto de "Todas Sin TaCos":** se enuncia la regla de signos pero **no se conecta con las coordenadas $(x,y)$ del círculo** (cos = x, sen = y). El alumno no ve *por qué* el seno es positivo en el II cuadrante.
5. **Falta prerrequisito explícito:** Teorema de Pitágoras y semejanza de triángulos (de Campamentos previos) deben declararse como puente obligatorio antes de SOHCAHTOA.

### 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo (si falta) | Juego interactivo |
|---|------|----------------------|--------------------------|-------------------|
| 16.1 | **¿Qué es un ángulo y qué es un radián?** | • Ángulo como giro • Radián = arco igual al radio • Por qué $180^\circ=\pi$ rad (media circunferencia) • Conversión en ambos sentidos | Circunferencia y longitud de arco ($L=2\pi r$) | `TRIG_UNIT_CIRCLE` (modo "arrastra el arco") |
| 16.2 | **Triángulos rectángulos y SOHCAHTOA** | • Identificar CO, CA, H respecto a un ángulo • Definir sen, cos, tan como **razones** • Semejanza: la razón no depende del tamaño | Teorema de Pitágoras + semejanza de triángulos | `TRIG_UNIT_CIRCLE` (modo triángulo) |
| 16.3 | **Ángulos notables construidos, no memorizados** | • 45° desde cuadrado partido por diagonal • 30° y 60° desde triángulo equilátero partido • Tabla exacta con $\sqrt{2},\sqrt{3}$ | Radicales y racionalización básica | `TRIG_UNIT_CIRCLE` (modo "acertijo exacto") |
| 16.4 | **Del triángulo al círculo unitario** | • Coordenadas $(x,y)=(\cos\theta,\sin\theta)$ • Ángulo de referencia • Por qué sen 120° existe | Plano cartesiano y coordenadas | `TRIG_UNIT_CIRCLE` (modo cuadrantes) |
| 16.5 | **Signos en los 4 cuadrantes ("Todas Sin TaCos")** | • Signo de x e y por cuadrante • Regla mnemotécnica conectada a coordenadas • Ángulos de 0° a 360° | 16.4 | `TRIG_UNIT_CIRCLE` (modo "¿en qué cuadrante?") |
| 16.6 | **Laboratorio integrador** | • Reto: mover ángulo hasta acertar sen, cos y tan de notables • Autoevaluación | 16.1–16.5 | `TRIG_CIRCLE` (herramienta `TRIG_UNIT_CIRCLE`) |

### 3. Ejemplo Maestro Paso a Paso

**Problema:** Un alumno debe hallar $\sin 60^\circ$, $\cos 60^\circ$ y $\tan 60^\circ$ **sin calculadora**, y luego convertir $60^\circ$ a radianes.

**Paso 1 — Construir el triángulo (no memorizar).**  
Tomamos un triángulo equilátero de lado $2$ (elegimos $2$ para evitar fracciones). Todos sus ángulos miden $60^\circ$.

**Paso 2 — Partirlo por la mitad.**  
Trazamos la altura desde el vértice superior. Esta altura:
- divide la base en dos mitades de longitud $1$;
- forma un ángulo recto con la base;
- divide el ángulo superior de $60^\circ$ en dos de $30^\circ$.

Obtenemos un triángulo rectángulo con:
- hipotenusa $H = 2$ (el lado original),
- cateto adyacente al ángulo de $60^\circ$: $CA = 1$ (la mitad de la base),
- cateto opuesto al ángulo de $60^\circ$: $CO = ?$

**Paso 3 — Pitágoras para el cateto opuesto.**  
$$CO^2 + 1^2 = 2^2 \;\Rightarrow\; CO^2 + 1 = 4 \;\Rightarrow\; CO^2 = 3 \;\Rightarrow\; CO = \sqrt{3}.$$

**Paso 4 — Aplicar SOHCAHTOA (ángulo de $60^\circ$).**  
$$\sin 60^\circ = \frac{CO}{H} = \frac{\sqrt{3}}{2}, \qquad \cos 60^\circ = \frac{CA}{H} = \frac{1}{2}, \qquad \tan 60^\circ = \frac{CO}{CA} = \frac{\sqrt{3}}{1} = \sqrt{3}.$$

**Paso 5 — Verificación con la identidad pitagórica.**  
$$\left(\frac{\sqrt{3}}{2}\right)^2 + \left(\frac{1}{2}\right)^2 = \frac{3}{4} + \frac{1}{4} = 1.\;\checkmark$$

**Paso 6 — Conversión a radianes.**  
$$\text{rad} = 60^\circ \cdot \frac{\pi}{180^\circ} = \frac{60\pi}{180} = \frac{\pi}{3}.$$  
*Interpretación:* $60^\circ$ es un tercio de media circunferencia ($\pi$), por eso $\pi/3$.

### 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**Pistas progresivas (sin spoiler)**
- 🪜 **Pista 1:** "Si un triángulo equilátero tiene todos sus lados iguales, ¿qué pasa si lo cortas justo por la mitad? ¿Qué figura nueva aparece?"
- 🪜 **Pista 2:** "En ese triángulo rectángulo ya conoces dos lados. ¿Qué teorema te da el tercero sin medir con regla?"

**Preguntas frecuentes que el alumno le hará a Azriel**
1. *"Profe, ¿por qué $\sin 60^\circ$ lleva raíz de 3 y no un número simple?"* → Azriel responde con la construcción del triángulo equilátero partido (Paso 1–3), no con la tabla.
2. *"¿Para qué sirve pasar grados a radianes si igual uso grados?"* → Azriel conecta con la longitud de arco: en radianes, $L = r\cdot\theta$ es directo; en grados hay que multiplicar por $\pi/180$.
3. *"¿Cómo sé si el seno es positivo o negativo si el triángulo no puede tener 120°?"* → Azriel lleva al círculo unitario: "el seno es la altura $y$; si el punto está arriba del eje X, es positivo".

---

## 🏕️ Campamento 17 — Trigonometría 2: Identidades y Leyes

### 1. Evaluación Pedagógica ("Cero Saltos")

**Lo que está bien**
- La secuencia identidad pitagórica → Ley de Senos → Ley de Cosenos → alturas es lógica y creciente.
- La nota "si $C=90^\circ$ vuelve a ser Pitágoras" es un excelente puente conceptual.
- El juego relámpago final consolida.

**Saltos y puentes faltantes detectados**
1. **Salto crítico en la identidad pitagórica:** se da $\cos\theta=\sqrt{1-\sin^2\theta}$ **sin signo $\pm$**. Esto es **matemáticamente incompleto**: el signo depende del cuadrante (contenido del Campamento 16.5). **Falta el puente explícito: "el signo lo decide el cuadrante".**
2. **Salto de "triángulo rectángulo" a "triángulo oblicuángulo":** las Leyes de Senos y Cosenos se aplican a triángulos **sin ángulo recto**, pero no se explica *por qué* SOHCAHTOA ya no basta. **Falta el puente: "¿qué hago si no hay ángulo de 90°?"**
3. **Salto en Ley de Senos:** se da la fórmula pero **no se explica el caso ambiguo** (cuándo hay 0, 1 o 2 soluciones). Para colegio es opcional, pero debe mencionarse al menos como advertencia.
4. **Salto en "alturas y elevación":** se da $h = d\cdot\tan\theta$ pero **no se define "ángulo de elevación"** ni se dibuja el triángulo (observador–base–cima). Sin el dibujo, la fórmula es abstracta.
5. **Juego mal asignado:** `TRIG_UNIT_CIRCLE` no sirve para Ley de Senos/Cosenos ni para alturas. Se requiere un juego de "resolver triángulos" o "medir con teodolito virtual".

### 2. Plan de Estudios Mejorado

| # | Tema | Subtemas desglosados | Puente previo (si falta) | Juego interactivo |
|---|------|----------------------|--------------------------|-------------------|
| 17.1 | **Identidad pitagórica con signo** | • Deducción desde Pitágoras en el círculo unitario • $\sin^2+\cos^2=1$ • **Signo $\pm$ según cuadrante** • Despejar sen o cos | 16.4 y 16.5 (cuadrantes) | `TRIG_UNIT_CIRCLE` (modo "despeja y elige signo") |
| 17.2 | **¿Qué hago si no hay ángulo recto?** | • Triángulo oblicuángulo • Por qué SOHCAHTOA no aplica • Estrategia: trazar altura para crear dos rectángulos | 16.2 | `TRIANGLE_SOLVER` (nuevo) |
| 17.3 | **Ley de Senos** | • Fórmula $\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}$ • Cuándo usarla (AAL, ALA) • Advertencia del caso ambiguo | 17.2 | `TRIANGLE_SOLVER` (modo "ley de senos") |
| 17.4 | **Ley de Cosenos** | • Fórmula $c^2=a^2+b^2-2ab\cos C$ • Cuándo usarla (LAL, LLL) • Verificar que con $C=90^\circ$ vuelve a Pitágoras | 17.2 + Pitágoras | `TRIANGLE_SOLVER` (modo "ley de cosenos") |
| 17.5 | **Alturas y ángulos de elevación** | • Definir ángulo de elevación/depresión • Dibujar el triángulo observador–base–cima • $h=d\cdot\tan\theta$ • Aplicación: edificios, árboles, cerros | 16.2 (tangente) | `HEIGHT_MEASURE` (teodolito virtual) |
| 17.6 | **Juego relámpago integrador** | • 4 retos: identidad, senos, cosenos, altura | 17.1–17.5 | `BLITZ_SPRINT` (temática `TRIG_2`) |

### 3. Ejemplo Maestro Paso a Paso

**Problema:** Un alumno está a $30\text{ m}$ de la base de un edificio y mide un ángulo de elevación de $40^\circ$ hacia la cima. ¿Cuánto mide el edificio? (Usar $\tan 40^\circ \approx 0{,}8391$.)

**Paso 1 — Dibujar el triángulo.**  
- Punto $O$: ojos del observador (a nivel del suelo, simplificamos).  
- Punto $B$: base del edificio, a $30\text{ m}$ de $O$.  
- Punto $C$: cima del edificio.  
- El triángulo $OBC$ es **rectángulo en $B$** (el edificio es vertical, el suelo horizontal).  
- Ángulo en $O$: $40^\circ$ (ángulo de elevación).  
- Lado $OB = 30\text{ m}$ = **cateto adyacente** al ángulo de $40^\circ$.  
- Lado $BC = h$ = **cateto opuesto** (la altura que buscamos).

**Paso 2 — Elegir la razón correcta.**  
Conocemos el cateto adyacente y queremos el opuesto → usamos **tangente**:
$$\tan\theta = \frac{CO}{CA}.$$

**Paso 3 — Sustituir.**
$$\tan 40^\circ = \frac{h}{30}.$$

**Paso 4 — Despejar $h$.**  
Multiplicamos ambos lados por $30$:
$$h = 30 \cdot \tan 40^\circ.$$

**Paso 5 — Calcular.**
$$h = 30 \cdot 0{,}8391 = 25{,}173\text{ m}.$$

**Paso 6 — Interpretar y redondear.**  
El edificio mide aproximadamente **$25{,}2\text{ m}$**.  
*Verificación de sentido:* si el ángulo fuera $45^\circ$, $\tan 45^\circ=1$ y $h=30\text{ m}$ (igual a la distancia). Como $40^\circ<45^\circ$, la altura debe ser menor que $30\text{ m}$. $25{,}2<30$. ✓

### 4. Andamiaje Socrático (Pistas + Dudas para Azriel)

**Pistas progresivas (sin spoiler)**
- 🪜 **Pista 1:** "Dibuja el edificio, tu posición y la línea de tu mirada. ¿Qué ángulo se forma en el suelo? ¿Qué lado del triángulo es el edificio?"
- 🪜 **Pista 2:** "Conoces el lado *pegado* al ángulo y buscas el lado *enfrente*. ¿Cuál de las tres razones de SOHCAHTOA usa esos dos lados?"

**Preguntas frecuentes que el alumno le hará a Azriel**
1. *"Profe, ¿por qué en la identidad pitagórica a veces es $+\sqrt{}$ y a veces $-\sqrt{}$?"* → Azriel responde: "¿En qué cuadrante está el ángulo? ¿El seno (altura) es positivo o negativo ahí?" (conecta con 16.5).
2. *"¿Cuándo uso Ley de Senos y cuándo Ley de Cosenos?"* → Azriel: "Mira qué te dan: si tienes un lado y su ángulo opuesto → Senos; si tienes dos lados y el ángulo entre ellos → Cosenos."
3. *"¿Por qué la Ley de Cosenos tiene ese