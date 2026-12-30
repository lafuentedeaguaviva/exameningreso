# GUION MAESTRO NOTEBOOKLM — 18. Funciones y Logaritmos

- **Escuela:** Escuela de Matemáticas · SELAH PASAU (Método Mashal)
- **Nivel sugerido:** 5° a 6° Sec.
- **Resumen del campamento:** Evaluación y dominio, función lineal (y=mx+b), parábola/vértice, logaritmos y propiedades.
- **Cantidad de temas:** 5

---

## 🎯 Objetivo del Video / Audio Overview
Explicar paso a paso y sin saltarse nada los 5 temas de **18. Funciones y Logaritmos**, conectándolos con la vida cotidiana en Bolivia, usando analogías claras y advirtiendo sobre los errores típicos de examen.

---

## Tema 1: Evaluación f(x) y Dominio de Funciones
*Sustituir valores y reglas de denominador ≠ 0 y raíz ≥ 0*

### 🌎 ¿Para qué sirve en la vida real?
Cuando recargas tu celular en un puesto de la calle, la máquina solo acepta monedas de Bs. 1 o Bs. 2; si metes una de Bs. 5, no funciona. Así mismo, una función matemática solo acepta ciertos valores de x: su dominio son las 'monedas válidas' que no rompen las reglas. En Bolivia, calcular el dominio es clave para saber, por ejemplo, qué días puedes vender salteñas sin que se acabe la masa o a qué hora pasa la flota sin que el chofer se quede dormido.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué en f(x) = (5 sobre x-4) no puedo usar x=4? Si solo reemplazo, ¿no debería salir un número?"
- **El Profe explica:** "Imagina que la función es una máquina expendedora de salteñas: el dominio son las monedas que acepta. Si metes una moneda de Bs. 5, la máquina se atasca porque no está diseñada para eso. En f(x)=(5 sobre x-4), x=4 es como meter una moneda prohibida: haría 5/0, y dividir entre cero no tiene sentido."
- **Mateo descubre:** "¡Ah! Entonces x=4 está prohibido porque rompe la máquina. El dominio es la lista de monedas que sí funcionan."

### ⭐ Regla de Oro
> Dominio: Denominador ≠ 0 · Dentro de raíz cuadrada \ge 0.

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Evaluar una función — Sustituir x por un número y calcular con orden:** Para evaluar f(x) en un valor a, reemplazamos cada x por a y respetamos la jerarquía de operaciones: primero paréntesis, luego potencias, después multiplicaciones/divisiones y al final sumas/restas. Por ejemplo, en f(x)=2x^2+1, si x=3, primero elevamos al cuadrado: 3^2=9; luego multiplicamos: 2× 9=18; finalmente sumamos: 18+1=19. Así f(3)=19.
- **2️⃣ Ley del denominador — Denominador ≠ 0: prohibido dividir entre cero:** Si la función tiene una fracción, el denominador nunca puede ser cero. Para encontrar los valores prohibidos, planteamos la ecuación \text{denominador}=0 y resolvemos. En f(x)=(5 sobre x-4), igualamos x-4=0, de donde x=4. Ese valor queda excluido del dominio. El dominio es todos los reales menos 4: \mathbb{R}\setminus\{4\}.
- **3️⃣ Ley de la raíz par — Dentro de raíz cuadrada \ge 0: nada negativo:** Si la función tiene una raíz de índice par (como raíz cuadrada de (\ )), lo que está dentro debe ser mayor o igual a cero. Planteamos la inecuación \text{interior}\ge 0 y resolvemos. En f(x)=raíz cuadrada de (x-2), exigimos x-2\ge 0, es decir x\ge 2. El dominio es [2,\infty). Si el interior es negativo, la raíz no es real.
- **4️⃣ Combinar restricciones — Dominio con varias reglas a la vez:** Cuando una función tiene denominador y raíz, aplicamos ambas leyes y tomamos la intersección de los conjuntos permitidos. Por ejemplo, en f(x)=\frac{raíz cuadrada de (x-1)}{x-3}: la raíz exige x-1\ge 0→ x\ge 1; el denominador exige x-3≠ 0→ x≠ 3. El dominio es [1,\infty)\setminus\{3\}, es decir todos los x\ge 1 excepto 3.
- **5️⃣ Verificar con un valor — Comprobar si un número pertenece al dominio:** Para saber si a está en el dominio, lo sustituimos y verificamos que no aparezca división entre cero ni raíz par de negativo. En f(x)=(5 sobre x-4), probamos x=4: f(4)=(5 sobre 4-4)=(5 sobre 0), indefinido, así que 4 no está. Probamos x=5: f(5)=(5 sobre 5-4)=(5 sobre 1)=5, válido. Así confirmamos que 5 sí está en el dominio.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Evaluar y encontrar dominio de una fracción**
- *Enunciado:* Dada f(x)=(3 sobre x-2), a) evalúa f(5); b) halla el dominio.
  1. Para f(5), sustituimos x=5: f(5)=(3 sobre 5-2).
  2. Calculamos el denominador: 5-2=3, entonces f(5)=(3 sobre 3)=1.
  3. Para el dominio, el denominador no puede ser cero: x-2≠ 0.
  4. Resolvemos: x≠ 2. El dominio es \mathbb{R}\setminus\{2\}.
- *Respuesta final:* f(5)=1 y Dominio =\mathbb{R}\setminus\{2\}.

**Ejemplo Nivel Examen: Dominio con raíz y denominador**
- *Enunciado:* Halla el dominio de f(x)=\frac{raíz cuadrada de (x+1)}{x-4} y evalúa f(3).
  1. La raíz exige que el interior sea no negativo: x+1\ge 0.
  2. Resolvemos: x\ge -1.
  3. El denominador no puede ser cero: x-4≠ 0, entonces x≠ 4.
  4. Combinamos: x\ge -1 y x≠ 4. Dominio: [-1,\infty)\setminus\{4\}.
  5. Para f(3): f(3)=\frac{raíz cuadrada de (3+1)}{3-4}=\frac{raíz cuadrada de (4)}{-1}=(2 sobre -1)=-2.
- *Respuesta final:* Dominio =[-1,\infty)\setminus\{4\} y f(3)=-2.

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: multiplicar antes de elevar al cuadrado:** En f(x)=2x^2, con x=3, hacer 2× 3=6 y luego 6^2=36 (incorrecto).
- ✅ **Forma correcta: primero la potencia:** En f(x)=2x^2, con x=3: primero 3^2=9, luego 2× 9=18.
- 💡 **Por qué ocurre:** La jerarquía de operaciones dice que las potencias van antes que las multiplicaciones. El error ocurre por apuro; para blindarte, escribe siempre los paréntesis: 2(x^2) y resuelve de adentro hacia afuera.

---

## Tema 2: Función Lineal y Pendiente (y = mx + b)
*Lectura rápida de inclinación y corte vertical*

### 🌎 ¿Para qué sirve en la vida real?
Cuando pides un taxi en La Paz, la tarifa base (banderazo) es como b y lo que sube por cada kilómetro es m. En una cancha de fútbol, la pendiente de una rampa nos dice qué tan empinada es, y en una cuenta de luz, el cargo fijo y el costo por kWh siguen una función lineal.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué en y = 5 - 2x la pendiente es -2 y no 5? ¡Si el 5 está primero!"
- **El Profe explica:** "Imagina que y = mx + b es como un taxi: primero te cobran la tarifa base b (que puede ser negativa si te dan un descuento) y luego suman m por cada kilómetro. En y = 5 - 2x, el 5 es la tarifa base b y el -2 es lo que cambia por kilómetro, o sea m. El orden en que se escribe no importa, lo que importa es el signo que acompaña a la x."
- **Mateo descubre:** "¡Ah! Entonces m siempre es el número que multiplica a la x, aunque esté después. ¡El 5 es b!"

### ⭐ Regla de Oro
> y = mx + b: m = pendiente · b = corte con el eje Y.

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Identificar $m$ y $b$ — La forma y = mx + b:** Toda recta se escribe como y = mx + b, donde m es la pendiente (cuánto sube o baja y por cada unidad que avanza x) y b es el corte con el eje Y (el valor de y cuando x=0). Si la ecuación viene como y = 5 - 2x, reescríbela como y = -2x + 5 para ver que m = -2 y b = 5.
- **2️⃣ Calcular la pendiente — m = \frac{\text{cambio en } y}{\text{cambio en } x}:** Si tienes dos puntos (x_1, y_1) y (x_2, y_2), la pendiente es m = (y_2 - y_1 sobre x_2 - x_1). Por ejemplo, entre (1, 3) y (4, 9): m = (9 - 3 sobre 4 - 1) = (6 sobre 3) = 2. Siempre resta en el mismo orden para no equivocarte de signo.
- **3️⃣ Hallar el corte con el eje $Y$ — Sustituir x = 0:** El corte vertical b es el valor de y cuando x = 0. En y = 3x - 2, si x = 0, entonces y = 3(0) - 2 = -2. Así que b = -2. Siempre sustituye x=0 para confirmar b.
- **4️⃣ Escribir la ecuación — Armar y = mx + b:** Con m y b conocidos, la ecuación es y = mx + b. Por ejemplo, si m = 4 y b = -1, entonces y = 4x - 1. Verifica que al sustituir x=0 obtengas y=-1.
- **5️⃣ Interpretar la pendiente — Signo y valor de m:** Si m > 0, la recta sube de izquierda a derecha; si m < 0, baja; si m = 0, es horizontal. Cuanto mayor sea |m|, más empinada es. En y = -2x + 5, m = -2 indica que por cada unidad que avanzas en x, y baja 2 unidades.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Identificar m y b en y = 3x - 2**
- *Enunciado:* Dada la ecuación y = 3x - 2, identifica la pendiente m y el corte con el eje Y, b.
  1. La ecuación está en la forma y = mx + b. Aquí el número que multiplica a x es 3, así que m = 3.
  2. El término independiente (sin x) es -2, así que b = -2.
  3. Verificación: si x = 0, y = 3(0) - 2 = -2, que coincide con b.
- *Respuesta final:* m = 3, b = -2

**Ejemplo Nivel Examen: Ecuación con términos reordenados**
- *Enunciado:* En la ecuación y = 5 - 2x, ¿cuál es la pendiente y cuál es el corte con el eje Y?
  1. Reescribimos la ecuación en la forma y = mx + b: y = -2x + 5.
  2. El coeficiente de x es -2, por lo tanto m = -2.
  3. El término independiente es 5, por lo tanto b = 5.
  4. Verificación: si x = 0, y = 5 - 2(0) = 5, que coincide con b.
- *Respuesta final:* m = -2, b = 5

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: intercambiar $m$ y $b$:** En y = 5 - 2x, creer que m = 5 y b = -2.
- ✅ **Forma correcta:** Reescribir como y = -2x + 5, entonces m = -2 y b = 5.
- 💡 **Por qué ocurre:** El orden en que se escriben los términos confunde: parece que el primer número es la pendiente, pero la pendiente es el coeficiente de x. Para blindarte, siempre localiza el número que multiplica a x y el término sin x.

---

## Tema 3: Parábola y Vértice V(h, k)
*Punto máximo o mínimo de una cuadrática*

### 🌎 ¿Para qué sirve en la vida real?
Cuando lanzas una pelota en el recreo o ves una salteña volar por los aires, su trayectoria dibuja una parábola. El vértice es el punto más alto (o más bajo) de esa curva, y saber calcularlo te ayuda a predecir dónde caerá o cuál es la altura máxima. En Bolivia, los arquitectos usan parábolas para diseñar puentes y canchas, y los estudiantes lo aplican en física para calcular trayectorias.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué en y = (x - 2)^2 - 4 el vértice es (2, -4) y no (-2, -4)? ¡Si el paréntesis dice menos 2!"
- **El Profe explica:** "Imagina que el paréntesis es una balanza: para que x - 2 sea cero, necesitas que x sea 2. Ese 2 es el valor que hace que la parábola toque su punto más bajo o más alto. Es como el número que equilibra la balanza."
- **Mateo descubre:** "¡Ah! Entonces el vértice es el punto de equilibrio, y por eso cambio el signo del número dentro del paréntesis."

### ⭐ Regla de Oro
> y = (x - h)^2 + k → V(h, k).

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Forma canónica — La ecuación y = a(x - h)^2 + k:** Toda parábola se puede escribir en esta forma. Aquí a controla si abre hacia arriba (a>0) o hacia abajo (a<0). Los números h y k son las coordenadas del vértice: V(h, k).
- **2️⃣ El signo de $h$ — Cambio de signo dentro del paréntesis:** En la expresión (x - h)^2, el número que resta se toma con signo opuesto para el vértice. Si ves (x - 2)^2, entonces h = 2. Si ves (x + 3)^2, entonces h = -3. Esto pasa porque el vértice ocurre cuando el paréntesis vale cero: x - h = 0 → x = h.
- **3️⃣ El valor de $k$ — El número fuera del paréntesis:** El término k se suma o resta fuera del paréntesis y mantiene su signo. En y = (x - 2)^2 - 4, k = -4. Así, el vértice es V(2, -4).
- **4️⃣ Vértice directo — Leer el vértice sin cálculos:** Con la forma canónica, el vértice se lee al instante: V(h, k). Solo cambias el signo del número dentro del paréntesis y mantienes el de afuera. Por ejemplo, en y = 2(x + 1)^2 + 3, el vértice es V(-1, 3).
- **5️⃣ ¿Máximo o mínimo? — Depende del signo de a:** Si a > 0, la parábola abre hacia arriba y el vértice es el punto mínimo. Si a < 0, abre hacia abajo y el vértice es el punto máximo. Por ejemplo, y = -3(x - 4)^2 + 5 tiene vértice V(4, 5) y es un máximo porque a = -3 < 0.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Vértice de una parábola sencilla**
- *Enunciado:* Encuentra el vértice de y = (x - 3)^2 + 2.
  1. La ecuación está en forma canónica y = a(x - h)^2 + k.
  2. Identificamos: a = 1, dentro del paréntesis (x - 3) entonces h = 3 (cambiamos el signo de -3 a +3).
  3. El término fuera es +2, entonces k = 2.
  4. Por lo tanto, el vértice es V(3, 2).
- *Respuesta final:* V(3, 2)

**Ejemplo Nivel Examen: Vértice con coeficiente y signo negativo**
- *Enunciado:* Determina el vértice y si es máximo o mínimo para y = -2(x + 1)^2 - 5.
  1. Forma canónica: y = a(x - h)^2 + k. Aquí a = -2.
  2. Dentro del paréntesis: (x + 1) se escribe como (x - (-1)), entonces h = -1.
  3. El término fuera es -5, entonces k = -5.
  4. El vértice es V(-1, -5). Como a = -2 < 0, la parábola abre hacia abajo, así que el vértice es un punto máximo.
- *Respuesta final:* V(-1, -5), punto máximo.

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: No cambiar el signo de $h$:** En y = (x - 2)^2 - 4, escribir V(-2, -4).
- ✅ **Forma correcta:** En y = (x - 2)^2 - 4, el vértice es V(2, -4).
- 💡 **Por qué ocurre:** Es común pensar que el número dentro del paréntesis se copia tal cual. Pero el vértice ocurre cuando x - h = 0, así que x = h. Por eso, si ves (x - 2), h = 2. Para blindarte, pregúntate: ¿qué valor de x hace que el paréntesis sea cero?

---

## Tema 4: Logaritmos Básicos
*Definición exponencial inversa (5°–6° Sec.)*

### 🌎 ¿Para qué sirve en la vida real?
En Bolivia, cuando un negocio como una salteñería duplica sus ventas cada mes, los logaritmos nos dicen en cuántos meses llegará a cierto número de ventas. También los usamos para medir terremotos (escala de Richter) o el crecimiento de una población, y hasta para calcular cuánto tiempo tarda un capital en duplicarse con interés compuesto en un banco.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué no puedo simplemente dividir 8 entre 2 para resolver \log_2(8)? Si 8 dividido 2 es 4, ¿no sería 4 la respuesta?"
- **El Profe explica:** "Mateo, el logaritmo no es una división, es un buscador de exponentes. Piensa en una máquina que solo acepta la base 2 y le preguntas: ¿a qué número debo elevar 2 para que salga 8? La máquina prueba: 2^1=2, 2^2=4, 2^3=8... ¡y ahí está! La respuesta es 3, no 4."
- **Mateo descubre:** "¡Ah! Entonces \log_2(8) me dice cuántas veces multiplico 2 por sí mismo para llegar a 8. ¡Es como contar los pasos en una escalera de multiplicaciones!"

### ⭐ Regla de Oro
> \log_b(N) = x \iff b^x = N.

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ La pregunta del logaritmo — ¿Qué significa \log_b(N) = x?:** El logaritmo responde a la pregunta: ¿a qué exponente debo elevar la base b para obtener el número N? Por ejemplo, \log_2(8) pregunta: ¿a qué potencia elevo 2 para que dé 8? La respuesta es 3 porque 2^3 = 8. No es una división, es una búsqueda del exponente.
- **2️⃣ La regla de oro — Equivalencia fundamental: \log_b(N) = x \iff b^x = N:** Esta doble flecha significa que las dos expresiones son equivalentes: si el logaritmo vale x, entonces la base elevada a x da N. Siempre que veas un logaritmo, puedes reescribirlo como una potencia para resolverlo. Por ejemplo, \log_3(9) = 2 porque 3^2 = 9.
- **3️⃣ Cómo encontrar el exponente — Prueba con potencias sucesivas de la base:** Para calcular \log_b(N), prueba elevar la base b a exponentes enteros positivos: b^1, b^2, b^3, \ldots hasta que obtengas N. Si N no es una potencia exacta, el logaritmo no será un número entero, pero en estos ejercicios básicos siempre lo será. Ejemplo: \log_5(25): 5^1=5, 5^2=25, entonces \log_5(25)=2.
- **4️⃣ Logaritmos especiales — Logaritmo de 1 y logaritmo de la base:** Dos casos que siempre debes recordar: \log_b(1) = 0 porque b^0 = 1 para cualquier base b>0, b≠1. Y \log_b(b) = 1 porque b^1 = b. Por ejemplo, \log_7(1)=0 y \log_7(7)=1.
- **5️⃣ Verificación — Comprueba tu respuesta con la potencia:** Siempre que obtengas un valor para el logaritmo, verifica elevando la base a ese valor y comprueba que dé el argumento. Si \log_4(64)=3, entonces 4^3 = 4×4×4 = 64. ¡Correcto! Esta verificación evita errores como dividir en lugar de buscar el exponente.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Calcular un logaritmo exacto**
- *Enunciado:* Calcula el valor de \log_3(27).
  1. Preguntamos: ¿a qué exponente x debemos elevar la base 3 para obtener 27? Es decir, 3^x = 27.
  2. Probamos con exponentes enteros: 3^1 = 3, 3^2 = 9, 3^3 = 27.
  3. Como 3^3 = 27, entonces x = 3. Verificamos: 3^3 = 27.
- *Respuesta final:* \log_3(27) = 3

**Ejemplo Nivel Examen: Logaritmo con base fraccionaria**
- *Enunciado:* Calcula el valor de \log_{1/2}(8).
  1. Buscamos x tal que ((1 sobre 2))^x = 8.
  2. Recordamos que ((1 sobre 2))^x = (1 sobre 2^x). Entonces la ecuación es (1 sobre 2^x) = 8.
  3. Multiplicamos ambos lados por 2^x: 1 = 8 × 2^x, es decir 2^x = (1 sobre 8).
  4. Pero (1 sobre 8) = (1 sobre 2^3) = 2^{-3}. Por lo tanto, 2^x = 2^{-3}, así que x = -3.
  5. Verificamos: ((1 sobre 2))^{-3} = (2^{-1})^{-3} = 2^{3} = 8. ¡Correcto!
- *Respuesta final:* \log_{1/2}(8) = -3

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: Dividir el argumento entre la base:** \log_2(8) \stackrel{?}{=} 8 ÷ 2 = 4
- ✅ **Forma correcta: Buscar el exponente:** \log_2(8) = 3 porque 2^3 = 8
- 💡 **Por qué ocurre:** Confundimos el logaritmo con una división porque vemos dos números y pensamos en repartir. Para blindarte, siempre reescribe el logaritmo como una potencia y pregúntate: ¿a qué exponente elevo la base para obtener el argumento? Luego verifica elevando.

---

## Tema 5: Propiedades de los Logaritmos (Producto, Cociente y Potencia)
*Juntar y separar logaritmos de igual base*

### 🌎 ¿Para qué sirve en la vida real?
Cuando calculas cuánto crece tu plata en una libreta de ahorro o cuántas salteñas puedes comprar con Bs. 100 si el precio sube cada semana, los logaritmos convierten multiplicaciones gigantes en sumas manejables. En Bolivia, los ingenieros usan estas propiedades para medir la magnitud de un sismo o la intensidad de una señal de internet.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué \log_2(4) + \log_2(2) no es \log_2(6)? Si sumo 4 y 2 me da 6, ¿no?"
- **El Profe explica:** "Imagina que los logaritmos son como escaleras: multiplicar es subir dos escalones, pero el logaritmo te baja un escalón y lo convierte en sumar. Entonces, sumar logaritmos es como juntar dos montones de salteñas en una sola bolsa: el total se multiplica, no se suma."
- **Mateo descubre:** "¡Ah! Entonces \log_2(4) + \log_2(2) es como juntar 4 y 2 en un solo grupo de 8, porque 4 × 2 = 8. ¡Tiene sentido!"

### ⭐ Regla de Oro
> \log(A× B) = \log A + \log B · \log(A/B) = \log A - \log B · \log(A^n) = n\log A.

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Propiedad del producto — \log_b(A × B) = \log_b A + \log_b B:** El logaritmo de un producto es igual a la suma de los logaritmos de cada factor. Esto funciona porque si x = \log_b A y y = \log_b B, entonces A = b^x y B = b^y. Al multiplicar: A × B = b^x × b^y = b^{x+y}. Luego, \log_b(A × B) = x+y = \log_b A + \log_b B. Nunca sumes los argumentos; los argumentos se multiplican.
- **2️⃣ Propiedad del cociente — \log_b\left((A sobre B)\right) = \log_b A - \log_b B:** El logaritmo de un cociente es la resta de los logaritmos. Si A = b^x y B = b^y, entonces (A sobre B) = (b^x sobre b^y) = b^{x-y}. Por definición, \log_b\left((A sobre B)\right) = x-y = \log_b A - \log_b B. El orden importa: el logaritmo del numerador va primero.
- **3️⃣ Propiedad de la potencia — \log_b(A^n) = n × \log_b A:** El logaritmo de una potencia baja el exponente como multiplicador. Si A = b^x, entonces A^n = (b^x)^n = b^{nx}. Así, \log_b(A^n) = nx = n × \log_b A. Solo funciona si el exponente está en todo el argumento; no aplica a \log_b(A) + n.
- **4️⃣ Combinar y separar — De suma a producto y viceversa:** Puedes juntar dos logaritmos de la misma base en uno solo: \log_b A + \log_b B = \log_b(A × B). También puedes separar un logaritmo de un producto: \log_b(A × B) = \log_b A + \log_b B. Lo mismo para resta y cociente. La base debe ser la misma en todos los términos; si no, no se puede aplicar directamente.
- **5️⃣ Verificación con números — Comprobación paso a paso:** Ejemplo: \log_2(4) + \log_2(2). Calculamos cada logaritmo: \log_2(4) = 2 porque 2^2=4; \log_2(2) = 1 porque 2^1=2. Sumamos: 2+1=3. Ahora aplicamos la propiedad: \log_2(4) + \log_2(2) = \log_2(4 × 2) = \log_2(8). Como 2^3=8, \log_2(8)=3. Coincide. Si hubiéramos sumado los argumentos: \log_2(4+2)=\log_2(6), que no es 3 (es aproximadamente 2.585), error.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Juntar logaritmos en una suma**
- *Enunciado:* Simplifica: \log_3(9) + \log_3(3).
  1. Paso 1: Verificamos que las bases son iguales: ambos son base 3.
  2. Paso 2: Aplicamos la propiedad del producto: \log_3(9) + \log_3(3) = \log_3(9 × 3).
  3. Paso 3: Multiplicamos los argumentos: 9 × 3 = 27, entonces queda \log_3(27).
  4. Paso 4: Calculamos \log_3(27): como 3^3 = 27, el resultado es 3.
- *Respuesta final:* \log_3(9) + \log_3(3) = 3

**Ejemplo Nivel Examen: Separar y simplificar con potencias**
- *Enunciado:* Expresa como suma de logaritmos: \log_5\left(\frac{25 × raíz cuadrada de (5)}{5}\right).
  1. Paso 1: Simplificamos la fracción dentro del logaritmo: \frac{25 × raíz cuadrada de (5)}{5} = 5 × raíz cuadrada de (5).
  2. Paso 2: Escribimos raíz cuadrada de (5) como potencia: raíz cuadrada de (5) = 5^{1/2}. Entonces el argumento es 5 × 5^{1/2} = 5^{1 + 1/2} = 5^{3/2}.
  3. Paso 3: Aplicamos la propiedad de la potencia: \log_5(5^{3/2}) = (3 sobre 2) × \log_5(5).
  4. Paso 4: Como \log_5(5) = 1, el resultado es (3 sobre 2) × 1 = (3 sobre 2).
  5. Paso 5: También podemos expresarlo como suma: \log_5(25) + \log_5(raíz cuadrada de (5)) - \log_5(5) = 2 + (1 sobre 2) - 1 = (3 sobre 2). Ambos caminos coinciden.
- *Respuesta final:* \log_5\left(\frac{25 × raíz cuadrada de (5)}{5}\right) = (3 sobre 2)

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: Sumar los argumentos:** \log_2(4) + \log_2(2) = \log_2(4+2) = \log_2(6)
- ✅ **Forma correcta: Multiplicar los argumentos:** \log_2(4) + \log_2(2) = \log_2(4 × 2) = \log_2(8) = 3
- 💡 **Por qué ocurre:** Confundimos la suma de logaritmos con la suma de argumentos. La propiedad dice que al sumar logaritmos, los argumentos se multiplican. Para blindarte, pregúntate: '¿Estoy sumando logaritmos o sumando números dentro del logaritmo?'. Si es lo primero, multiplica los argumentos.
