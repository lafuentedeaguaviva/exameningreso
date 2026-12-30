# GUION MAESTRO NOTEBOOKLM — 17. Trigonometría 2: Identidades y Leyes

- **Escuela:** Escuela de Matemáticas · SELAH PASAU (Método Mashal)
- **Nivel sugerido:** 5° a 6° Sec.
- **Resumen del campamento:** Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.
- **Cantidad de temas:** 4

---

## 🎯 Objetivo del Video / Audio Overview
Explicar paso a paso y sin saltarse nada los 4 temas de **17. Trigonometría 2: Identidades y Leyes**, conectándolos con la vida cotidiana en Bolivia, usando analogías claras y advirtiendo sobre los errores típicos de examen.

---

## Tema 1: Identidad Pitagórica (sen² + cos² = 1)
*Hallar seno o coseno conociendo el otro*

### 🌎 ¿Para qué sirve en la vida real?
Cuando un carpintero en Santa Cruz corta una rampa para una puerta, o cuando un estudiante de La Paz ajusta la inclinación de una antena parabólica, necesita saber cuánto mide un lado del triángulo rectángulo conociendo solo otro lado y la hipotenusa. La identidad pitagórica \sin^2\theta + \cos^2\theta = 1 es la herramienta que permite calcular esa medida sin medir directamente, usando solo una razón trigonométrica.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, si sé que \sin\theta = 3/5, ¿por qué no puedo simplemente restar 1 - 3/5 = 2/5 para hallar el coseno? ¿No que la identidad dice que suman 1?"
- **El Profe explica:** "Imagina que tienes una escalera de 5 metros apoyada en una pared. El seno es la altura que alcanza (3 m) y el coseno es la distancia del pie de la escalera a la pared. La identidad pitagórica es el teorema de Pitágoras: 3^2 + 4^2 = 5^2. Si divides todo entre 5^2, obtienes (3/5)^2 + (4/5)^2 = 1. Por eso hay que elevar al cuadrado antes de restar, ¡no es una simple resta!"
- **Mateo descubre:** "¡Ah! Entonces \sin^2\theta es como el área de un cuadrado de lado \sin\theta, no el seno a secas. ¡Tengo que elevar al cuadrado primero!"

### ⭐ Regla de Oro
> \cos\theta = raíz cuadrada de (1 - \sin^2\theta) · \sin\theta = raíz cuadrada de (1 - \cos^2\theta).

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ La identidad madre — De Pitágoras al círculo unitario: \sin^2\theta + \cos^2\theta = 1:** En un triángulo rectángulo con hipotenusa 1, los catetos miden \sin\theta y \cos\theta. Por Pitágoras: (\sin\theta)^2 + (\cos\theta)^2 = 1^2. Escribimos \sin^2\theta para abreviar (\sin\theta)^2. Esta es la identidad fundamental.
- **2️⃣ Despejar el coseno — Si conoces \sin\theta, entonces \cos\theta = raíz cuadrada de (1 - \sin^2\theta):** De \sin^2\theta + \cos^2\theta = 1, restamos \sin^2\theta a ambos lados: \cos^2\theta = 1 - \sin^2\theta. Luego sacamos raíz cuadrada: \cos\theta = \pmraíz cuadrada de (1 - \sin^2\theta). El signo depende del cuadrante, pero en ángulos agudos (0° a 90°) el coseno es positivo.
- **3️⃣ Despejar el seno — Si conoces \cos\theta, entonces \sin\theta = raíz cuadrada de (1 - \cos^2\theta):** Análogamente, de \sin^2\theta + \cos^2\theta = 1 restamos \cos^2\theta: \sin^2\theta = 1 - \cos^2\theta. Sacando raíz: \sin\theta = \pmraíz cuadrada de (1 - \cos^2\theta). Otra vez, el signo se decide según el cuadrante; para ángulos agudos, positivo.
- **4️⃣ El error común: no elevar al cuadrado — ¡Cuidado! \sin^2\theta no es \sin\theta:** Si \sin\theta = 3/5, primero eleva al cuadrado: (3/5)^2 = 9/25. Luego resta de 1: 1 - 9/25 = 16/25. Finalmente saca raíz: raíz cuadrada de (16/25) = 4/5. Nunca hagas 1 - 3/5 directamente, porque estarías mezclando el seno con su cuadrado.
- **5️⃣ Verificación con ternas pitagóricas — Las ternas 3-4-5 y 5-12-13 son atajos:** Si \sin\theta = 3/5, el cateto opuesto es 3 y la hipotenusa 5. Por Pitágoras, el cateto adyacente es raíz cuadrada de (5^2 - 3^2) = raíz cuadrada de (25 - 9) = raíz cuadrada de (16) = 4. Entonces \cos\theta = 4/5. Las ternas pitagóricas te dan la respuesta sin calcular raíces.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Hallar coseno con seno conocido**
- *Enunciado:* Si \sin\theta = (3 sobre 5) y \theta es agudo, halla \cos\theta.
  1. Partimos de la identidad: \sin^2\theta + \cos^2\theta = 1.
  2. Sustituimos \sin\theta = (3 sobre 5): \left((3 sobre 5)\right)^2 + \cos^2\theta = 1.
  3. Elevamos al cuadrado: (9 sobre 25) + \cos^2\theta = 1.
  4. Despejamos: \cos^2\theta = 1 - (9 sobre 25) = (25 sobre 25) - (9 sobre 25) = (16 sobre 25).
  5. Sacamos raíz cuadrada: \cos\theta = raíz cuadrada de ((16 sobre 25)) = (4 sobre 5) (positivo porque \theta es agudo).
- *Respuesta final:* \cos\theta = (4 sobre 5)

**Ejemplo Nivel Examen: Problema aplicado con trampa de cuadrante**
- *Enunciado:* En un triángulo rectángulo, \cos\theta = (5 sobre 13) y \theta está en el segundo cuadrante. Halla \sin\theta y verifica la identidad.
  1. Usamos \sin^2\theta = 1 - \cos^2\theta.
  2. Sustituimos \cos\theta = (5 sobre 13): \sin^2\theta = 1 - \left((5 sobre 13)\right)^2 = 1 - (25 sobre 169).
  3. Restamos: 1 = (169 sobre 169), entonces \sin^2\theta = (169 sobre 169) - (25 sobre 169) = (144 sobre 169).
  4. Raíz cuadrada: \sin\theta = \pmraíz cuadrada de ((144 sobre 169)) = \pm(12 sobre 13). En el segundo cuadrante, el seno es positivo, así que \sin\theta = (12 sobre 13).
  5. Verificación: \sin^2\theta + \cos^2\theta = \left((12 sobre 13)\right)^2 + \left((5 sobre 13)\right)^2 = (144 sobre 169) + (25 sobre 169) = (169 sobre 169) = 1. ✓
- *Respuesta final:* \sin\theta = (12 sobre 13)

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: restar sin elevar al cuadrado:** Si \sin\theta = (3 sobre 5), hacer \cos\theta = 1 - (3 sobre 5) = (2 sobre 5) (¡INCORRECTO!).
- ✅ **Forma correcta: elevar, restar y sacar raíz:** \cos\theta = raíz cuadrada de (1 - \left((3 sobre 5)\right)^2) = raíz cuadrada de (1 - (9 sobre 25)) = raíz cuadrada de ((16 sobre 25)) = (4 sobre 5).
- 💡 **Por qué ocurre:** El error surge de olvidar que la identidad involucra \sin^2\theta, no \sin\theta. Para blindarte, siempre escribe el cuadrado primero y verifica con una terna pitagórica conocida (3-4-5, 5-12-13).

---

## Tema 2: Ley de Senos en Triángulos
*Resolución de triángulos oblicuángulos*

### 🌎 ¿Para qué sirve en la vida real?
Cuando un topógrafo en Bolivia necesita medir el ancho de un río sin cruzarlo, forma un triángulo con dos puntos en la orilla y un punto en la otra orilla, y usa la Ley de Senos para calcular la distancia inaccesible. También se usa para calcular la altura de una montaña o la distancia entre dos ciudades en un mapa, conociendo ángulos y una distancia base.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, ¿por qué no puedo usar el teorema de Pitágoras para resolver cualquier triángulo? ¿No basta con saber que la suma de ángulos es 180°?"
- **El Profe explica:** "Pitágoras solo funciona en triángulos rectángulos, como una cancha de fútbol con esquina recta. La Ley de Senos es como una regla universal: en cualquier triángulo, cada lado es proporcional al seno de su ángulo opuesto, como si cada lado 'hablara' con su ángulo frente a él."
- **Mateo descubre:** "¡Ah! Entonces si conozco un lado y su ángulo opuesto, puedo encontrar los otros lados usando esa proporción."

### ⭐ Regla de Oro
> (a sobre \sin A) = (b sobre \sin B) = (c sobre \sin C).

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ La regla de oro — Ley de Senos: (a sobre \sin A) = (b sobre \sin B) = (c sobre \sin C):** En cualquier triángulo (no solo rectángulos), si llamamos a, b, c a los lados y A, B, C a los ángulos opuestos respectivos, entonces cada lado dividido entre el seno de su ángulo opuesto da el mismo valor. Esta constante es el diámetro de la circunferencia circunscrita, pero eso no lo necesitamos ahora. Lo importante: lado y ángulo deben estar enfrentados.
- **2️⃣ Identificar pares correctos — Cada lado con su ángulo OPUESTO:** Para usar la ley, debemos emparejar correctamente: el lado a está frente al ángulo A, el lado b frente a B, y c frente a C. Nunca emparejes un lado con un ángulo adyacente (que comparte un vértice con el lado). Por ejemplo, en un triángulo con vértices A, B, C, el lado a es el segmento BC, opuesto a A.
- **3️⃣ Conocer senos de ángulos comunes — Valores que debes recordar: \sin 30^\circ = 0.5, \sin 90^\circ = 1, \sin 45^\circ \approx 0.707:** Para aplicar la ley, necesitas calcular senos. Los más usados: \sin 30^\circ = (1 sobre 2) = 0.5, \sin 45^\circ = \frac{raíz cuadrada de (2)}{2} \approx 0.707, \sin 60^\circ = \frac{raíz cuadrada de (3)}{2} \approx 0.866, \sin 90^\circ = 1. Si el ángulo no es común, usa calculadora en modo grados (DEG).
- **4️⃣ Resolver para un lado desconocido — Despejar la incógnita: b = (a × \sin B sobre \sin A):** Si conocemos a, A y B, y queremos b, partimos de (a sobre \sin A) = (b sobre \sin B). Multiplicamos ambos lados por \sin B: b = (a × \sin B sobre \sin A). Siempre multiplica cruzado con cuidado: a × \sin B = b × \sin A, luego despeja b.
- **5️⃣ Resolver para un ángulo desconocido — Despejar el ángulo: \sin B = (b × \sin A sobre a):** Si conocemos a, A y b, y queremos B, de (a sobre \sin A) = (b sobre \sin B) multiplicamos cruzado: a × \sin B = b × \sin A, entonces \sin B = (b × \sin A sobre a). Luego usamos la función inversa \sin^{-1} (arcoseno) para hallar B. Ojo: la calculadora debe estar en grados.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Encontrar un lado con Ley de Senos**
- *Enunciado:* En el triángulo ABC, se conocen a = 8, A = 30^\circ y B = 90^\circ. Halla el lado b.
  1. Identificamos los pares: lado a=8 con ángulo opuesto A=30^\circ; lado b con ángulo opuesto B=90^\circ.
  2. Aplicamos la Ley de Senos: (a sobre \sin A) = (b sobre \sin B).
  3. Sustituimos: (8 sobre \sin 30^\circ) = (b sobre \sin 90^\circ).
  4. Calculamos los senos: \sin 30^\circ = 0.5, \sin 90^\circ = 1.
  5. Entonces: (8 sobre 0.5) = (b sobre 1). Como 8 ÷ 0.5 = 16, queda 16 = b.
  6. Por lo tanto, b = 16.
- *Respuesta final:* b = 16

**Ejemplo Nivel Examen: Problema aplicado con trampa de emparejamiento**
- *Enunciado:* Un topógrafo en Bolivia quiere medir la distancia entre dos puntos A y B en lados opuestos de un río. Desde un punto C en una orilla, mide el ángulo \angle ACB = 60^\circ y la distancia AC = 50 m. Si el ángulo \angle BAC = 45^\circ, ¿cuál es la distancia AB? (Nota: el lado AB es opuesto al ángulo C).
  1. Dibujamos el triángulo ABC: AC = 50 m (lado b), ángulo en C = 60^\circ (opuesto al lado c = AB), ángulo en A = 45^\circ (opuesto al lado a = BC).
  2. Cuidado: el lado AC es opuesto al ángulo B, no al A ni al C. Entonces b = 50 y B es el ángulo en B.
  3. Primero hallamos el ángulo B: suma de ángulos = 180^\circ, entonces B = 180^\circ - 60^\circ - 45^\circ = 75^\circ.
  4. Ahora emparejamos correctamente: queremos c = AB, opuesto a C = 60^\circ. Conocemos b = AC = 50, opuesto a B = 75^\circ.
  5. Aplicamos Ley de Senos: (b sobre \sin B) = (c sobre \sin C).
  6. Sustituimos: (50 sobre \sin 75^\circ) = (c sobre \sin 60^\circ).
  7. Calculamos senos: \sin 75^\circ \approx 0.9659, \sin 60^\circ \approx 0.8660.
  8. Entonces: (50 sobre 0.9659) \approx 51.765 = (c sobre 0.8660).
  9. Multiplicamos: c = 51.765 × 0.8660 \approx 44.83 m.
  10. Por lo tanto, la distancia AB \approx 44.83 m.
- *Respuesta final:* AB \approx 44.83\ \text{m}

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: emparejar lado con ángulo adyacente:** En el triángulo con a=8, A=30^\circ, B=90^\circ, alguien podría escribir (8 sobre \sin 90^\circ) = (b sobre \sin 30^\circ) (emparejando a con B en lugar de A).
- ✅ **Forma correcta: lado con su ángulo opuesto:** (8 sobre \sin 30^\circ) = (b sobre \sin 90^\circ) → (8 sobre 0.5) = (b sobre 1) → b = 16.
- 💡 **Por qué ocurre:** Es fácil confundirse porque los ángulos y lados están cerca en el dibujo. Para blindarte, siempre marca con un color el lado y su ángulo opuesto (el que está enfrente, no el que comparte vértice). Antes de aplicar la fórmula, escribe la pareja: 'lado a ↔ ángulo A'.

---

## Tema 3: Ley de Cosenos (Pitágoras Generalizado)
*Hallar el tercer lado conociendo 2 lados y el ángulo entre ellos*

### 🌎 ¿Para qué sirve en la vida real?
En Bolivia, cuando un topógrafo mide un terreno triangular desde dos esquinas y el ángulo entre ellas, usa la Ley de Cosenos para calcular el tercer lado sin cruzar el terreno. También la usan los carpinteros al construir techos inclinados o los estudiantes al resolver problemas de navegación en los ríos.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, si conozco dos lados y el ángulo entre ellos, ¿por qué no puedo usar simplemente Pitágoras?"
- **El Profe explica:** "Pitágoras solo funciona cuando el ángulo es de 90^\circ. La Ley de Cosenos es como Pitágoras pero con un descuento o recargo: el término -2ab\cos C ajusta el resultado según cuánto se aleje el ángulo de 90^\circ."
- **Mateo descubre:** "¡Ah! Entonces si el ángulo es de 60^\circ, el coseno es 0.5 y resto ese ajuste. Si es de 120^\circ, el coseno es negativo y sumo. ¡Tiene sentido!"

### ⭐ Regla de Oro
> c^2 = a^2 + b^2 - 2ab\cos C (si C=90^\circ, vuelve a ser Pitágoras).

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Fórmula clave — Ley de Cosenos: c^2 = a^2 + b^2 - 2ab\cos C:** El lado c es el que está opuesto al ángulo C. Los lados a y b son los que forman el ángulo C. Si C=90^\circ, \cos 90^\circ=0 y la fórmula se reduce a c^2=a^2+b^2 (Pitágoras).
- **2️⃣ Identificar datos — Reconocer lados y ángulo entre ellos (LAL):** Debes tener dos lados y el ángulo comprendido entre ellos. Por ejemplo, si a=3, b=8 y C=60^\circ, entonces C es el ángulo entre a y b, y c es el lado opuesto a C.
- **3️⃣ Calcular el coseno — Evaluar \cos C con calculadora o valores notables:** Para ángulos comunes: \cos 60^\circ=0.5, \cos 120^\circ=-0.5, \cos 45^\circ\approx0.707. Cuidado con el signo: si C>90^\circ, el coseno es negativo y el término -2ab\cos C se vuelve positivo.
- **4️⃣ Sustituir y operar — Reemplazar en la fórmula y hacer las multiplicaciones:** Primero calcula a^2 y b^2, luego 2ab\cos C. No olvides la raíz cuadrada al final para obtener c, no c^2.
- **5️⃣ Verificar con Pitágoras — Si C=90^\circ, la fórmula debe dar c^2=a^2+b^2:** Usa este caso como prueba rápida de que estás aplicando bien la fórmula. Si C=90^\circ y no obtienes Pitágoras, revisa signos o datos.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Ejemplo básico con ángulo de 60^\circ**
- *Enunciado:* Dados a=3, b=8 y C=60^\circ, halla el lado c.
  1. Identificamos: a=3, b=8, C=60^\circ. El lado opuesto es c.
  2. Aplicamos la fórmula: c^2 = a^2 + b^2 - 2ab\cos C.
  3. Sustituimos: c^2 = 3^2 + 8^2 - 2(3)(8)\cos 60^\circ.
  4. Calculamos: 3^2=9, 8^2=64, \cos 60^\circ=0.5.
  5. Entonces: c^2 = 9 + 64 - 2(3)(8)(0.5) = 73 - 24 = 49.
  6. Sacamos raíz cuadrada: c = raíz cuadrada de (49) = 7.
- *Respuesta final:* c = 7

**Ejemplo Nivel Examen: Problema con ángulo obtuso y trampa de signo**
- *Enunciado:* En un terreno triangular, dos lados miden 5\,\text{m} y 7\,\text{m} y el ángulo entre ellos es de 120^\circ. ¿Cuánto mide el tercer lado?
  1. Datos: a=5, b=7, C=120^\circ. Buscamos c (lado opuesto a C).
  2. Fórmula: c^2 = a^2 + b^2 - 2ab\cos C.
  3. Sustituimos: c^2 = 5^2 + 7^2 - 2(5)(7)\cos 120^\circ.
  4. Calculamos: 5^2=25, 7^2=49, \cos 120^\circ = -0.5.
  5. Entonces: c^2 = 25 + 49 - 2(5)(7)(-0.5) = 74 + 35 = 109.
  6. Raíz cuadrada: c = raíz cuadrada de (109) \approx 10.44\,\text{m}.
- *Respuesta final:* c \approx 10.44\,\text{m}

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Error típico: olvidar la raíz cuadrada:** Calcular c^2=49 y responder c=49 (en vez de c=7).
- ✅ **Forma correcta:** Después de obtener c^2=49, aplicar c=raíz cuadrada de (49)=7.
- 💡 **Por qué ocurre:** La fórmula da c^2, no c. Es común emocionarse con el resultado y olvidar el último paso. Blindaje: escribe siempre c=raíz cuadrada de (\text{resultado)} como paso obligatorio.

---

## Tema 4: Problemas de Alturas y Elevación
*Medir edificios y árboles con tangente*

### 🌎 ¿Para qué sirve en la vida real?
Cuando quieres saber la altura de un edificio en La Paz o de un árbol en el campo, no necesitas subir con una cinta métrica: basta con medir la distancia horizontal desde donde estás y el ángulo de elevación con un teodolito o una app. Con la tangente, calculas la altura en segundos.

### 💡 Analogía Mashal y Diálogo (Mateo y el Profe)
- **Mateo pregunta:** "Profe, si estoy a 15 metros de un edificio y veo la cima con un ángulo de 45°, ¿cómo sé la altura sin subir? ¿Uso seno, coseno o tangente?"
- **El Profe explica:** "Imagina que el edificio y tu sombra forman un triángulo rectángulo: la distancia horizontal es un cateto y la altura es el otro. La tangente es la razón que conecta directamente esos dos catetos: \tan(\theta) = \frac{\text{altura}}{\text{distancia}}. A 45°, la tangente vale 1, así que altura y distancia son iguales."
- **Mateo descubre:** "¡Ah! Entonces la tangente es como el puente entre lo que mido en el suelo y lo que quiero saber arriba."

### ⭐ Regla de Oro
> \tan(\theta) = \frac{\text{altura}}{\text{distancia}} → h = d × \tan(\theta).

### 🧭 Explicación Paso a Paso (Cero Saltos)
- **1️⃣ Identifica el triángulo rectángulo — Dibuja el escenario y marca los catetos:** Coloca un punto en el suelo (tu posición) y otro en la base del edificio. La distancia horizontal d es el cateto adyacente al ángulo de elevación \theta. La altura h es el cateto opuesto. La línea de visión hasta la cima es la hipotenusa. El ángulo \theta se mide desde la horizontal hacia arriba.
- **2️⃣ Elige la razón trigonométrica correcta — Tangente: \tan(\theta) = \frac{\text{opuesto}}{\text{adyacente}}:** Como conocemos la distancia horizontal (adyacente) y queremos la altura (opuesto), usamos tangente. Seno relaciona opuesto con hipotenusa; coseno relaciona adyacente con hipotenusa. Si no conoces la hipotenusa, no uses seno ni coseno.
- **3️⃣ Despeja la altura — h = d × \tan(\theta):** Partimos de \tan(\theta) = (h sobre d). Multiplicamos ambos lados por d: d × \tan(\theta) = h. Así, la altura es la distancia horizontal multiplicada por la tangente del ángulo.
- **4️⃣ Calcula la tangente del ángulo — Usa calculadora en grados o valores notables:** Asegúrate de que tu calculadora esté en grados (DEG). Valores clave: \tan(45^\circ)=1, \tan(30^\circ)=\frac{raíz cuadrada de (3)}{3}\approx 0.577, \tan(60^\circ)=raíz cuadrada de (3)\approx 1.732. Para ángulos no notables, usa la tecla \tan.
- **5️⃣ Multiplica y verifica unidades — Multiplica distancia por tangente:** Sustituye d y \tan(\theta) en h = d × \tan(\theta). La tangente no tiene unidades, así que la altura queda en las mismas unidades que la distancia (metros, por ejemplo). Revisa que el resultado sea razonable: si el ángulo es menor a 45°, la altura será menor que la distancia; si es mayor, será mayor.

### 🧩 Ejemplos Resueltos
**Ejemplo Básico: Altura de un árbol con ángulo de 45°**
- *Enunciado:* Desde un punto a 12\text{ m} de la base de un árbol, se observa la copa con un ángulo de elevación de 45^\circ. ¿Cuál es la altura del árbol?
  1. Identificamos: distancia horizontal d = 12\text{ m}, ángulo \theta = 45^\circ, altura h = ?
  2. Usamos la tangente: \tan(45^\circ) = (h sobre 12)
  3. Sabemos que \tan(45^\circ) = 1, entonces 1 = (h sobre 12)
  4. Multiplicamos por 12: h = 12 × 1 = 12\text{ m}
- *Respuesta final:* h = 12\text{ m}

**Ejemplo Nivel Examen: Altura de un edificio con ángulo de 60°**
- *Enunciado:* Un estudiante está a 20\text{ m} de la base de un edificio y mide un ángulo de elevación de 60^\circ hasta la azotea. ¿Cuál es la altura del edificio? (Usa raíz cuadrada de (3) \approx 1.732).
  1. Datos: d = 20\text{ m}, \theta = 60^\circ, h = ?
  2. Planteamos: \tan(60^\circ) = (h sobre 20)
  3. Sabemos que \tan(60^\circ) = raíz cuadrada de (3) \approx 1.732, entonces 1.732 = (h sobre 20)
  4. Multiplicamos por 20: h = 20 × 1.732 = 34.64\text{ m}
- *Respuesta final:* h \approx 34.64\text{ m}

### 🚨 Trampa #1: Qué NO hacer vs. Qué SÍ hacer
- ❌ **Usar seno o coseno cuando solo tienes los catetos:** Con d=15\text{ m} y \theta=45^\circ, usar \sin(45^\circ)=(h sobre 15) daría h=15×\frac{raíz cuadrada de (2)}{2}\approx 10.61\text{ m} (incorrecto).
- ✅ **Usar tangente: relaciona directamente los dos catetos:** \tan(45^\circ)=(h sobre 15) → h=15× 1=15\text{ m} (correcto).
- 💡 **Por qué ocurre:** Es común confundir las razones trigonométricas y usar seno o coseno por costumbre. Para blindarte, pregúntate: ¿qué lados conozco y qué lado quiero? Si son los dos catetos (horizontal y vertical), la razón es tangente. Seno y coseno siempre involucran la hipotenusa.
