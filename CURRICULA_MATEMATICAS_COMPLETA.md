# 📐 Currícula Completa — Escuela de Matemáticas (SELAH PASAU)

> Documento generado directamente desde el código fuente curricular (`campsCurriculumService.ts`, `richCampLessons.ts` y `src/data/richLessons/`).
> Incluye los **19 campamentos**, todos sus **temas, subtemas, laboratorios gamificados, reglas de oro, enseñanza paso a paso ("Cero Saltos"), ejemplos resueltos (Básico y Nivel Examen), trampas típicas y mini-checks**.

## 🗺️ Mapa General del Plan de Estudios

| # | Campamento | Grado sugerido | Duración | Descripción |
|---:|---|---|---:|---|
| 1 | **1. Suma y Resta** | 4° a 5° Prim. | 3 sem. | Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja −1) y problemas reales. (4 temas, 1 lab) |
| 2 | **2. Multiplicación y División** | 4° a 6° Prim. | 3 sem. | Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones. (5 temas, 1 lab) |
| 3 | **3. Fracciones desde Cero** | 5° Prim. a 1° Sec. | 4 sem. | Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones. (6 temas, 2 lab) |
| 4 | **4. Decimales sin Errores** | 5° Prim. a 1° Sec. | 4 sem. | Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división. (5 temas, 1 lab) |
| 5 | **5. Porcentajes y Vida Real** | 6° Prim. a 2° Sec. | 3 sem. | Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual. (4 temas, 1 lab) |
| 6 | **6. Sistemas de Unidades** | 6° Prim. a 3° Sec. | 4 sem. | Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s). (5 temas, 1 lab) |
| 7 | **7. Regla de Tres y Proporcionalidad** | 1° a 3° Sec. | 4 sem. | Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas. (5 temas, 1 lab) |
| 8 | **8. Aritmética de Secundaria** | 1° a 2° Sec. | 4 sem. | Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica. (6 temas, 1 lab) |
| 9 | **9. Álgebra Básica y Polinomios** | 2° a 3° Sec. | 4 sem. | Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios. (4 temas, 1 lab) |
| 10 | **10. Factorización y Productos Notables** | 2° a 4° Sec. | 4 sem. | Factor común, binomio al cuadrado, diferencia de cuadrados, trinomio x²+bx+c y Aspa Simple. (5 temas, 1 lab) |
| 11 | **11. Ecuaciones (1° y 2° Grado)** | 2° a 5° Sec. | 4 sem. | Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas. (5 temas, 1 lab) |
| 12 | **12. Sistemas de Ecuaciones 2×2** | 3° a 5° Sec. | 4 sem. | Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas. (4 temas, 1 lab) |
| 13 | **13. Geometría Plana** | 2° a 5° Sec. | 4 sem. | Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia. (5 temas, 1 lab) |
| 14 | **14. Geometría del Espacio (3D)** | 3° a 6° Sec. | 4 sem. | Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total. (4 temas, 1 lab) |
| 15 | **15. Estadística y Probabilidad** | 2° a 5° Sec. | 3 sem. | Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango. (4 temas, 1 lab) |
| 16 | **16. Trigonometría 1: Fundamentos** | 4° a 5° Sec. | 4 sem. | Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes. (4 temas, 1 lab) |
| 17 | **17. Trigonometría 2: Identidades y Leyes** | 5° a 6° Sec. | 4 sem. | Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación. (4 temas, 1 lab) |
| 18 | **18. Funciones y Logaritmos** | 5° a 6° Sec. | 4 sem. | Evaluación y dominio, función lineal (y=mx+b), parábola/vértice, logaritmos y propiedades. (5 temas, 1 lab) |
| 19 | **19. Educación Financiera Escolar** | 5° Prim. a 3° Sec. | 3 sem. | Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple. (3 temas, 1 lab) |

**Totales:** 19 campamentos · 87 temas curriculares · 20 laboratorios gamificados.

---

## 1. Suma y Resta

- **ID:** `camp-mat-basicas` | **Grado sugerido:** 4° a 5° Prim. | **Duración:** 3 semanas
- **Enfoque:** Sumas con llevadas, restas prestándose, restas con ceros (Truco Ninja −1) y problemas reales.

### Tema 1: Sumas con Llevadas (Acarreo)
- **Subtema:** Suma de 3 cifras alineando unidades, decenas y centenas
- **ID:** `tema-mat-bas-suma` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Regla de Oro:** De derecha a izquierda: Unidades → Decenas → Centenas (anota siempre el 1 que llevas).
- **Resumen base:** Para sumar números grandes sin equivocarte, empieza siempre por la derecha (unidades). Cada vez que una columna llega a 10 o más, anotas la unidad y llevas el 1 a la siguiente columna.
- **Analogía:** Cada vez que juntas 10 monedas de Bs. 1, las cambias por 1 billete de Bs. 10 en la columna vecina.

**🌍 ¿Para qué sirve en la vida real?**
Cada vez que sumas los precios de dos cosas en el supermercado o calculas tu puntaje total en un videojuego, usas la suma vertical con llevadas. Dominarla rápido te da seguridad para todo lo que viene en matemáticas.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, sumé 8 + 7 y me salió 15… ¿pongo el 15 completo abajo?"
- **Profe:** "¡No! Solo cabe 1 número por columna. Dejas el 5 abajo y subes el +1 arriba de la columna de al lado."
- **Mateo:** "¡Qué fácil! El de atrás se queda abajo y el 1 sube arriba."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Derecha (U) — $8 + 7 = 15$:** Pones el **$5$** abajo y subes el **$+1$** rojo a la columna del medio.
- **2️⃣ Medio (D) — $6 + 5 + 1 = 12$:** Pones el **$2$** abajo y subes el **$+1$** rojo a la izquierda.
- **3️⃣ Izquierda (C) — $2 + 1 + 1 = 4$:** ¡Listo! La respuesta es **$425$**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma con una llevada**
> **Problema:** Calcula $47 + 36$.
> 1. Unidades (derecha): $7 + 6 = 13$. Escribes $3$ y llevas $+1$ arriba del $4$.
> 2. Decenas (izquierda): $4 + 3 + 1 = 8$.
> **Respuesta final:** $83$

> **🎯 Nivel Examen — Suma con doble llevada**
> **Problema:** Calcula $268 + 157$.
> 1. Unidades: $8 + 7 = 15 \Rightarrow$ pones $5$ y llevas $+1$.
> 2. Decenas: $6 + 5 + 1 = 12 \Rightarrow$ pones $2$ y llevas $+1$.
> 3. Centenas: $2 + 1 + 1 = 4$.
> **Respuesta final:** $425$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Escribir el 15 completo abajo:** 268 + 157 \rightarrow 31115 \text{ (sin llevar)}
- ✅ **Forma correcta: Dejar la unidad (5) y subir el +1:** 8+7=15 \Rightarrow \text{queda } 5, \text{ sube } +1 \Rightarrow 425
- 💡 **Por qué pasa:** Al escribir rápido olvidamos que cada columna solo acepta un dígito del 0 al 9.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Prueba rápida (sin nota): Si sumas $7 + 8 = 15$, ¿qué número sube arriba?
- **Opciones:** **Sube el 1 (✓)** | Sube el 5 | Ninguno
- **Feedback:** ¡Exacto! El 5 queda abajo y el 1 sube arriba.

---

### Tema 2: Restas Prestándose del Vecino
- **Subtema:** Cómo pedir prestado 1 decena cuando el de arriba es menor
- **ID:** `tema-mat-bas-resta-prestamo` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `tema-mat-bas-suma`
- **Regla de Oro:** El vecino de la izquierda presta 1 (baja −1) y tu columna recibe +10.
- **Resumen base:** Si en una columna el número de arriba es menor que el de abajo, le pides prestado 1 al vecino de la izquierda: ese vecino baja en 1 y tu número suma +10.
- **Analogía:** Es como cambiar 1 billete de Bs. 10 del bolsillo vecino por 10 monedas de Bs. 1 para poder pagar exacto.

**🌍 ¿Para qué sirve en la vida real?**
Cuando pagas algo en la tienda o calculas cuántos días faltan para las vacaciones, muchas veces el número de arriba es menor que el de abajo. Pedir prestado al vecino te resuelve cualquier resta sin calculadora.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, en 432 − 158, ¿cómo le resto 8 al 2 si el 2 es más pequeño?"
- **Profe:** "¡Le pides prestado 1 al vecino de la izquierda! El 3 baja a 2 y tu 2 recibe +10, volviéndose 12."
- **Mateo:** "¡Ah! Ahora 12 − 8 = 4. Solo debo recordar que el vecino bajó en 1."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Unidades (Derecha) — $2 < 8 \Rightarrow$ pide 1 al vecino $3$:** El $3$ queda en **$2$** y el $2$ se vuelve **$12$**. Restas $12 - 8 = \mathbf{4}$.
- **2️⃣ Decenas (Centro) — $2 < 5 \Rightarrow$ pide 1 al vecino $4$:** El $4$ queda en **$3$** y el $2$ se vuelve **$12$**. Restas $12 - 5 = \mathbf{7}$.
- **3️⃣ Centenas (Izquierda) — $3 - 1 = 2$:** ¡Listo! El resultado es **$274$**. Comprueba: $274 + 158 = 432$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Resta con un préstamo**
> **Problema:** Calcula $64 - 29$.
> 1. Unidades: $4 < 9$, pide 1 al $6$. El $6$ baja a $5$ y el $4$ sube a $14$.
> 2. Restamos: $14 - 9 = 5$ y $5 - 2 = 3$.
> **Respuesta final:** $35$

> **🎯 Nivel Examen — Resta con doble préstamo**
> **Problema:** Calcula $432 - 158$.
> 1. Unidades: $2 < 8$, pide al $3$ (baja a $2$) $\Rightarrow 12 - 8 = 4$.
> 2. Decenas: $2 < 5$, pide al $4$ (baja a $3$) $\Rightarrow 12 - 5 = 7$.
> 3. Centenas: $3 - 1 = 2$.
> **Respuesta final:** $274$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Restar "al revés" (8 − 2 = 6):** 432 - 158 \rightarrow \text{restar } 8 - 2 = 6 \text{ (Incorrecto)}
- ✅ **Forma correcta: Pedir prestado +10 al vecino:** 12 - 8 = 4 \text{ (y el vecino baja 1)} \Rightarrow 274
- 💡 **Por qué pasa:** Para evitar pedir prestado, nuestro cerebro voltea los números. Siempre resta ARRIBA menos ABAJO.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Prueba rápida (sin nota): En $52 - 17$, el $5$ presta 1 al $2$. ¿En qué números se convierten?
- **Opciones:** **El 5 baja a 4 y el 2 sube a 12 (✓)** | El 5 sigue en 5 y el 2 sube a 12 | Se resta 7 − 2 = 5
- **Feedback:** ¡Exacto! El vecino 5 baja a 4 y el 2 recibe +10 para volverse 12.

---

### Tema 3: Restas con Ceros (Truco Ninja −1)
- **Subtema:** El truco infalible para restar a 500 o 1000 sin enredos
- **ID:** `tema-mat-bas-resta` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `tema-mat-bas-resta-prestamo`
- **Regla de Oro:** Truco de ceros: $500 - 168 = 499 - 167 = 332$ (¡cero préstamos!).
- **Resumen base:** Cuando hay varios ceros seguidos arriba (como 500 o 1000), pedir prestado en cadena enreda. Mejor usa el Truco Ninja: bájale 1 a AMBOS números y resta directo sin prestar.
- **Analogía:** Si ambos bajan un escalón juntos, la distancia entre los dos sigue siendo exactamente la misma.

**🌍 ¿Para qué sirve en la vida real?**
Cuando pagas con un billete redondo de Bs. 100 o Bs. 200 (lleno de ceros), pedir prestado columna por columna suele causar errores. El Truco Ninja (−1) elimina todos los ceros de golpe.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, siempre me confundo al restar 500 − 168 con tantos ceros…"
- **Profe:** "¡Truco Ninja! Bájale 1 a los dos números: 500 pasa a 499 y 168 pasa a 167. ¡Ya no hay ceros!"
- **Mateo:** "¡Increíble! 499 − 167 se resta directo sin prestar nada: ¡332!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Baja 1 a ambos — $500 \rightarrow 499$ y $168 \rightarrow 167$:** ¡Adiós ceros! Ahora todos los números de arriba son grandes.
- **2️⃣ Resta directo — $9-7=2$ · $9-6=3$ · $4-1=3$:** Resta columna por columna sin prestar nada → **$332$**.
- **3️⃣ Comprueba — $332 + 168 = 500$:** Si al sumar vuelve a dar $500$, ¡tu resta está 100% perfecta!

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Resta con ceros usando Truco Ninja**
> **Problema:** Calcula $300 - 142$.
> 1. Bajamos $1$ a ambos: $300 \to 299$ y $142 \to 141$.
> 2. Restamos directo: $299 - 141 = 158$.
> **Respuesta final:** $158$

> **🎯 Nivel Examen — Billete grande con triple cero**
> **Problema:** Calcula $1000 - 364$.
> 1. Bajamos $1$ a ambos: $1000 \to 999$ y $364 \to 363$.
> 2. Restamos columna por columna: $9-3=6$, $9-6=3$, $9-3=6$.
> **Respuesta final:** $636$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Bajar 1 solo al número de arriba:** 500 - 168 \rightarrow 499 - 168 = 331 \text{ (Incorrecto)}
- ✅ **Forma correcta: Bajar 1 a LOS DOS números:** 500 - 168 = 499 - 167 = 332
- 💡 **Por qué pasa:** Si solo cambias el de arriba, alteras la diferencia. Al bajar 1 a ambos, la distancia entre ellos no cambia.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Prueba rápida (sin nota): Con el Truco Ninja (−1 a ambos), $600 - 245$ se vuelve:
- **Opciones:** **599 − 244 (✓)** | 599 − 245 | 601 − 244
- **Feedback:** ¡Perfecto! Le bajaste 1 a los dos (600→599 y 245→244).

---

### 📓 Laboratorio Gamificado: Laboratorio: Desafío Cuaderno Vertical (+ y −)
- **Subtema / Descripción:** Supera 3 cuentas rápidas alternando sumas con llevadas y restas
- **Juego / Motor usado:** `VERTICAL_ADD_SUB` (Herramienta: `VERTICAL_MATH_TRAINER`)
- **Meta del juego:** Resuelve 3 operaciones verticales (+ y −) sin error (**3** aciertos/victorias)
- **Resumen:** Resuelve 3 operaciones verticales (+ y −) sin error

### Tema 5: Problemas Reales de Suma y Resta
- **Subtema:** Compras en la feria, total gastado y cálculo de cambio
- **ID:** `tema-mat-bas-suma-resta-prob` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `lab-mat-bas-suma-resta`
- **Regla de Oro:** Paso 1: Suma tus compras · Paso 2: Resta al billete para hallar el cambio.
- **Resumen base:** En problemas de compras con cambio siempre haces 2 pasos ordenados: primero sumas todo lo que compraste y después lo restas al billete con el que pagas.
- **Analogía:** Primero juntas todo en el carrito (suma) y luego la cajera cobra del billete (resta).

**🌍 ¿Para qué sirve en la vida real?**
En el recreo o en el mercado siempre haces dos pasos sin darte cuenta: primero sumas todo lo que llevas en tu bolsa y luego restas al billete con el que pagas.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Llevé Bs. 100 y compré algo de Bs. 24 y otro de Bs. 18… ¿sumo o resto?"
- **Profe:** "¡Fácil! Primero SUMAS lo que compras (24 + 18 = 42 Bs). Luego RESTAS a tu billete (100 − 42 = 58 Bs)."
- **Mateo:** "¡Claro! Primero sumo mi carrito y al final resto al billete."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Suma tus compras — $24 + 18 = 42$ Bs:** Junta primero todo lo que vas a pagar en la tienda.
- **2️⃣ Resta al billete — $100 - 42$:** Usa el Truco Ninja: $99 - 41 = 58$ Bs.
- **3️⃣ Responde lo pedido — Cambio = Bs. $58$:** Fíjate siempre si piden el **total gastado** o el **cambio**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular el cambio de una compra**
> **Problema:** Compras un cuaderno de Bs. $15$ y un lápiz de Bs. $7$. Pagas con Bs. $50$. ¿Cuánto cambio recibes?
> 1. Total gastado: $15 + 7 = 22$ Bs.
> 2. Cambio: $50 - 22 = 28$ Bs.
> **Respuesta final:** Bs. $28$

> **🎯 Nivel Examen — Problema de dos pasos con ahorro**
> **Problema:** Tenías Bs. $85$, te regalan Bs. $35$, y luego gastas Bs. $48$ en una mochila. ¿Cuánto te queda?
> 1. Primero sumamos lo que tienes en total: $85 + 35 = 120$ Bs.
> 2. Restamos el gasto: $120 - 48 = 72$ Bs.
> **Respuesta final:** Bs. $72$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Responder el total gastado en vez del cambio:** 24 + 18 = 42 \Rightarrow \text{Respuesta: 42 Bs (faltó restar de 100)}
- ✅ **Forma correcta: Leer la pregunta final (¿piden gasto o cambio?):** 100 - (24 + 18) = 100 - 42 = 58\text{ Bs}
- 💡 **Por qué pasa:** Al terminar el primer cálculo nos emocionamos y olvidamos el segundo paso del problema.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Prueba rápida (sin nota): Compras algo de Bs. 12 y otro de Bs. 8. Pagas con Bs. 50. ¿Cuánto cambio te dan?
- **Opciones:** Bs. 20 | **Bs. 30 (✓)** | Bs. 38
- **Feedback:** ¡Exacto! Gastaste 20 Bs y tu cambio es 50 − 20 = Bs. 30.

---

## 2. Multiplicación y División

- **ID:** `camp-mat-mult-div` | **Grado sugerido:** 4° a 6° Prim. | **Duración:** 3 semanas
- **Enfoque:** Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones.

### Tema 1: Multiplicación por 1 Cifra y Tablas
- **Subtema:** Descomposición mental y llevadas sin errores
- **ID:** `tema-mat-bas-mult` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Regla de Oro:** $24 \times 6 = (20 \times 6) + (4 \times 6) = 120 + 24 = 144$.
- **Resumen base:** Multiplicar por 1 cifra es sumar repetidamente. Si descompones en decenas y unidades, nunca te trabas.
- **Analogía:** En vez de cargar una caja pesada de 24 kg, la partes en una de 20 kg y otra de 4 kg.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 6 salteñas a Bs. 4 cada una, o cuando en la feria te ofrecen 7 cuadernos a Bs. 3 cada uno, estás multiplicando por una cifra. También al calcular cuántas sillas hay en 8 filas de 12 sillas cada una, usas la multiplicación por una cifra para resolverlo rápido.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, cuando multiplico 34 por 7, ¿por qué a veces me olvido de sumar lo que llevaba? ¿No es mejor solo multiplicar y ya?"
- **Profe:** "Mira, es como si tuvieras 34 kg de papa y los divides en dos costales: uno de 30 kg y otro de 4 kg. Multiplicas cada costal por 7 y luego sumas los resultados. Si te olvidas de sumar el costal de 30 kg, te falta una parte. Las llevadas son como ese costal que no puedes olvidar."
- **Mateo:** "¡Ah! Entonces la llevada es como el costal grande que debo sumar al final. ¡Ya no se me va a olvidar!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Descomponer el número — Descomponer en decenas y unidades: $34 = 30 + 4$:** Todo número de dos cifras se puede separar en **decenas** y **unidades**. Por ejemplo, $34$ tiene **3 decenas** (que son $30$) y **4 unidades**. Así, $34 = 30 + 4$. Esta descomposición nos permite multiplicar por partes más pequeñas y fáciles.
- **2️⃣ Multiplicar cada parte — Multiplicar las decenas y las unidades por separado: $30 \times 7$ y $4 \times 7$:** Multiplicamos cada parte por el número de una cifra. Primero las decenas: $30 \times 7 = 210$ (porque $3 \times 7 = 21$ y le agregamos un cero). Luego las unidades: $4 \times 7 = 28$. **Cada multiplicación es sencilla** porque son números pequeños.
- **3️⃣ Sumar los resultados — Sumar los productos parciales: $210 + 28 = 238$:** Ahora sumamos los dos resultados: $210 + 28$. Sumamos las unidades: $0 + 8 = 8$; las decenas: $1 + 2 = 3$; las centenas: $2 + 0 = 2$. El resultado es $238$. **Esta suma final es obligatoria**; si se olvida, la respuesta queda incompleta.
- **4️⃣ Método con llevadas — Multiplicar con llevadas: $34 \times 7$:** Otra forma es multiplicar directamente y **anotar la llevada**. Multiplicamos las unidades: $4 \times 7 = 28$. Escribimos $8$ y **llevamos $2$** (que son 2 decenas). Luego multiplicamos las decenas: $3 \times 7 = 21$, y **sumamos la llevada**: $21 + 2 = 23$. Escribimos $23$. El resultado es $238$. **La llevada siempre se suma** al producto de las decenas.
- **5️⃣ Verificar con suma repetida — Comprobar el resultado sumando repetidamente: $34 + 34 + 34 + 34 + 34 + 34 + 34$:** Para estar seguros, podemos sumar $34$ siete veces: $34 + 34 = 68$; $68 + 34 = 102$; $102 + 34 = 136$; $136 + 34 = 170$; $170 + 34 = 204$; $204 + 34 = 238$. **Coincide con el resultado anterior**. Esta verificación es útil cuando dudamos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Multiplicación por una cifra sin llevadas**
> **Problema:** Calcula $23 \times 3$.
> 1. Descomponemos: $23 = 20 + 3$.
> 2. Multiplicamos las decenas: $20 \times 3 = 60$.
> 3. Multiplicamos las unidades: $3 \times 3 = 9$.
> 4. Sumamos: $60 + 9 = 69$.
> **Respuesta final:** $23 \times 3 = 69$

> **🎯 Nivel Examen — Multiplicación con llevadas y verificación**
> **Problema:** En una flota, cada fila tiene 4 asientos. Si hay 28 filas, ¿cuántos asientos hay en total? Calcula $28 \times 4$.
> 1. Descomponemos: $28 = 20 + 8$.
> 2. Multiplicamos las decenas: $20 \times 4 = 80$.
> 3. Multiplicamos las unidades: $8 \times 4 = 32$.
> 4. Sumamos: $80 + 32 = 112$.
> 5. Verificamos con el método de llevadas: $8 \times 4 = 32$, escribimos 2 y llevamos 3; $2 \times 4 = 8$, más la llevada $3$ es $11$; escribimos 11. Resultado: $112$.
> **Respuesta final:** Hay $112$ asientos en total.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Olvidar sumar la llevada:** $34 \times 7$: $4 \times 7 = 28$ (escribo 8, llevo 2); $3 \times 7 = 21$ (pero olvido sumar el 2); escribo 21. Resultado incorrecto: $218$.
- ✅ **Forma correcta: Sumar la llevada:** $34 \times 7$: $4 \times 7 = 28$ (escribo 8, llevo 2); $3 \times 7 = 21$; sumo la llevada: $21 + 2 = 23$; escribo 23. Resultado correcto: $238$.
- 💡 **Por qué pasa:** El error ocurre porque nos concentramos en multiplicar y olvidamos que la llevada representa decenas que deben sumarse al producto de las decenas. Para evitarlo, **siempre anota la llevada** arriba de la cifra de las decenas y súmala al final.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de $24 \times 6$?
- **Opciones:** **$144$ (✓)** | $124$ | $138$
- **Feedback:** ¡Muy bien! $24 \times 6 = (20 \times 6) + (4 \times 6) = 120 + 24 = 144$.

- **⚡ Mini-Check adicional:** ⚡ Si multiplicas $37 \times 5$, ¿cuál es el resultado?
  - **Opciones:** **$185$ (✓)** | $175$ | $195$

---

### Tema 2: Multiplicación por 2 Cifras (Escalera de Ceros)
- **Subtema:** Productos parciales y el cero obligatorio en decenas
- **ID:** `tema-mat-bas-mult-2c` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `tema-mat-bas-mult`
- **Regla de Oro:** Segunda fila SIEMPRE corre un lugar a la izquierda (agrega 0) antes de sumar.
- **Resumen base:** Para multiplicar por 2 cifras, primero multiplicas por las unidades y luego por las decenas dejando un cero (espacio) a la derecha.
- **Analogía:** Es como hacer 2 multiplicaciones fáciles y apilarlas en escalera.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 24 salteñas a Bs. 13 cada una, o cuando calculas cuántos cuadernos hay en 15 paquetes de 12 unidades, necesitas multiplicar por 2 cifras. En una flota que viaja a 45 km/h durante 12 horas, también usas esta multiplicación para saber la distancia total.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en la segunda fila tengo que poner un cero a la derecha? ¿No es más fácil multiplicar normal y ya?"
- **Profe:** "Imagina que estás apilando dos filas de ladrillos: la primera fila son las unidades y la segunda fila son las decenas. Si no dejas el espacio del cero, los ladrillos de las decenas se caen encima de las unidades y todo se desalinea. Ese cero es como un escalón que separa los dos pisos."
- **Mateo:** "¡Ah! Entonces el cero es el escalón que hace que la segunda fila empiece en las decenas, no en las unidades."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Multiplica por las unidades — Primero multiplica el número de arriba por la cifra de las unidades (la de la derecha).:** Toma el número de dos cifras (por ejemplo, $24$) y multiplícalo por la cifra de las unidades del segundo número (por ejemplo, $3$ en $13$). Escribe el resultado en la primera fila, alineado a la derecha. **No olvides llevar las decenas si el producto pasa de 9**.
- **2️⃣ Multiplica por las decenas — Luego multiplica el número de arriba por la cifra de las decenas (la de la izquierda).:** Ahora multiplica $24$ por la cifra de las decenas del segundo número (el $1$ en $13$). Pero antes de escribir el resultado, **coloca un cero a la derecha** (o deja un espacio) para que este producto empiece en la columna de las decenas. Así estás multiplicando por $10$, no por $1$.
- **3️⃣ Suma las dos filas — Suma los productos parciales como si fueran dos números normales.:** Coloca el segundo producto debajo del primero, respetando la alineación: el cero del segundo producto debe quedar debajo de las unidades del primero. Luego suma columna por columna, de derecha a izquierda. **El resultado final es la suma de ambos productos parciales**.
- **4️⃣ Verifica con la propiedad distributiva — Comprueba que $24 \times 13 = 24 \times (10 + 3) = 24 \times 10 + 24 \times 3$.:** Esto te ayuda a entender por qué el cero es obligatorio: $24 \times 10 = 240$ (que termina en cero) y $24 \times 3 = 72$. Al sumar $240 + 72 = 312$. **El cero en la segunda fila representa ese $10$ que multiplica a las decenas**.
- **5️⃣ Practica con otro ejemplo — Aplica el mismo proceso con $35 \times 26$.:** Primero $35 \times 6 = 210$ (unidades). Luego $35 \times 2 = 70$, pero como son decenas, escribimos $700$ (con cero al final). Sumamos $210 + 700 = 910$. **El cero es la escalera que separa las unidades de las decenas**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Multiplicación de dos cifras sin llevar**
> **Problema:** Calcula $12 \times 23$.
> 1. Multiplicamos por las unidades: $12 \times 3 = 36$. Escribimos $36$ en la primera fila.
> 2. Multiplicamos por las decenas: $12 \times 2 = 24$. Como son decenas, escribimos $240$ (con un cero a la derecha) en la segunda fila, alineado de modo que el $0$ quede bajo el $6$.
> 3. Sumamos: $36 + 240 = 276$.
> **Respuesta final:** $12 \times 23 = 276$

> **🎯 Nivel Examen — Multiplicación con llevadas y cero intermedio**
> **Problema:** Un paquete de cuadernos cuesta Bs. 47. ¿Cuánto cuestan 15 paquetes?
> 1. Multiplicamos por las unidades: $47 \times 5 = 235$. Escribimos $235$ en la primera fila.
> 2. Multiplicamos por las decenas: $47 \times 1 = 47$. Como son decenas, escribimos $470$ (con cero al final) en la segunda fila, alineado de modo que el $0$ quede bajo el $5$.
> 3. Sumamos: $235 + 470 = 705$.
> 4. Por lo tanto, 15 paquetes cuestan Bs. 705.
> **Respuesta final:** Bs. 705

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar el cero en las decenas:** Para $24 \times 13$: $24 \times 3 = 72$; $24 \times 1 = 24$; suman $72 + 24 = 96$ (incorrecto).
- ✅ **Forma correcta: poner el cero en las decenas:** Para $24 \times 13$: $24 \times 3 = 72$; $24 \times 10 = 240$; suman $72 + 240 = 312$.
- 💡 **Por qué pasa:** Olvidamos que la cifra de las decenas representa decenas, no unidades. Al no poner el cero, estamos sumando $24$ unidades en lugar de $240$. Para blindarte, siempre pregúntate: '¿Estoy multiplicando por decenas? Entonces el resultado debe terminar en cero'.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En la multiplicación $34 \times 12$, ¿qué número se escribe en la segunda fila antes de sumar?
- **Opciones:** $34$ | **$340$ (✓)** | $68$
- **Feedback:** ¡Exacto! La segunda fila es $34 \times 10 = 340$, por eso lleva el cero.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado correcto de $23 \times 14$?
  - **Opciones:** **$322$ (✓)** | $92$ | $230$

---

### ✖️ Laboratorio Gamificado: Laboratorio: Cuaderno de Multiplicación Rápida
- **Subtema / Descripción:** Completa 3 multiplicaciones verticales paso a paso
- **Juego / Motor usado:** `VERTICAL_MUL` (Herramienta: `VERTICAL_MATH_TRAINER`)
- **Meta del juego:** Completa 3 multiplicaciones verticales exactas (**3** aciertos/victorias)
- **Resumen:** Completa 3 multiplicaciones verticales exactas

### Tema 4: División Exacta y con Residuo (1 Cifra)
- **Subtema:** Repartos iguales y prueba de la división
- **ID:** `tema-mat-bas-div` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `lab-mat-mult-div`
- **Regla de Oro:** $\text{Dividendo} = \text{Divisor} \times \text{Cociente} + \text{Residuo}$ (con $r < d$).
- **Resumen base:** Dividir es repartir en partes iguales. Lo que sobra se llama residuo y SIEMPRE debe ser menor que el divisor.
- **Analogía:** Si repartes 26 caramelos entre 4 amigos, cada uno recibe 6 ($4\times 6=24$) y sobran 2 en la bolsa.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas para compartir con tus amigos o cuando repartes cuadernos en el colegio, necesitas saber cuántos le toca a cada uno y si sobra algo. En una flota, si viajan 53 personas en buses de 6 asientos, necesitas 8 buses llenos y 5 personas en otro bus, ¡pero siempre el residuo es menor que el divisor!

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si reparto 26 caramelos entre 4 amigos, ¿por qué no puedo darles 7 a cada uno? ¡7 por 4 es 28, y solo tengo 26!"
- **Profe:** "Imagina que tienes 26 caramelos y 4 bolsitas. Si pones 7 en cada bolsita, necesitarías 28 caramelos, pero solo tienes 26. Entonces, lo máximo que puedes poner en cada bolsita es 6, porque 6 por 4 es 24, y te sobran 2 caramelos que ya no alcanzan para otra ronda. Ese sobrante es el residuo, y siempre debe ser menor que el número de bolsitas (el divisor)."
- **Mateo:** "¡Ah! Entonces el residuo es lo que sobra después de repartir lo más posible, y nunca puede ser mayor o igual que el divisor porque si no, aún podríamos repartir más."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entender la división — Dividir es repartir en partes iguales:** La división nos dice cuántas veces cabe un número (divisor) en otro (dividendo). El resultado es el **cociente**, y lo que sobra es el **residuo**. Por ejemplo, si tenemos 53 caramelos y los repartimos entre 6 amigos, queremos saber cuántos caramelos recibe cada uno y cuántos sobran.
- **2️⃣ La regla de oro — $\text{Dividendo} = \text{Divisor} \times \text{Cociente} + \text{Residuo}$:** Esta fórmula siempre se cumple. El dividendo es el total a repartir, el divisor es entre cuántos repartimos, el cociente es lo que recibe cada uno, y el residuo es lo que sobra. Además, el residuo **siempre debe ser menor que el divisor**; si no, podríamos repartir una vez más.
- **3️⃣ Cómo dividir paso a paso — Buscar el cociente por tanteo:** Para dividir, buscamos un número (cociente) que multiplicado por el divisor se acerque lo más posible al dividendo sin pasarse. Luego restamos para encontrar el residuo. Por ejemplo, para $53 \div 6$, probamos con 8 porque $6 \times 8 = 48$, que es menor que 53; con 9 sería $6 \times 9 = 54$, que se pasa.
- **4️⃣ Verificar el residuo — El residuo debe ser menor que el divisor:** Después de restar, el residuo debe cumplir $r < d$. Si el residuo es mayor o igual que el divisor, significa que el cociente es demasiado pequeño y debemos aumentarlo. Por ejemplo, si al dividir 53 entre 6 obtenemos residuo 5, como $5 < 6$, está correcto.
- **5️⃣ Prueba de la división — Comprobar con la regla de oro:** Para verificar que la división está bien, multiplicamos el divisor por el cociente y sumamos el residuo. El resultado debe ser igual al dividendo. Por ejemplo, $6 \times 8 + 5 = 48 + 5 = 53$, que coincide con el dividendo original.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — División exacta: 24 ÷ 4**
> **Problema:** Resuelve $24 \div 4$ e indica el cociente y el residuo.
> 1. Buscamos un número que multiplicado por 4 dé 24. Probamos con 6: $4 \times 6 = 24$.
> 2. Como el resultado es exactamente 24, no sobra nada. Entonces el residuo es 0.
> 3. Verificamos: $4 \times 6 + 0 = 24 + 0 = 24$, que es el dividendo.
> **Respuesta final:** Cociente = $6$, Residuo = $0$.

> **🎯 Nivel Examen — División con residuo: 53 ÷ 6**
> **Problema:** Divide $53 \div 6$ y comprueba con la prueba de la división.
> 1. Buscamos el mayor número que multiplicado por 6 no supere 53. Probamos con 8: $6 \times 8 = 48$ (con 9 sería $6 \times 9 = 54$, que se pasa).
> 2. Restamos para hallar el residuo: $53 - 48 = 5$.
> 3. Verificamos que el residuo sea menor que el divisor: $5 < 6$, correcto.
> 4. Aplicamos la prueba: $6 \times 8 + 5 = 48 + 5 = 53$, que es el dividendo.
> **Respuesta final:** Cociente = $8$, Residuo = $5$. Comprobación: $6 \times 8 + 5 = 53$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Dejar un residuo mayor o igual que el divisor:** En $53 \div 6$, si decimos cociente $7$ y residuo $11$: $6 \times 7 + 11 = 42 + 11 = 53$, pero $11 > 6$, ¡incorrecto!
- ✅ **Forma correcta: Aumentar el cociente hasta que el residuo sea menor que el divisor:** En $53 \div 6$, cociente $8$ y residuo $5$: $6 \times 8 + 5 = 48 + 5 = 53$, y $5 < 6$. ¡Correcto!
- 💡 **Por qué pasa:** Ocurre porque a veces nos detenemos antes de tiempo al buscar el cociente. Para blindarnos, siempre verificamos que el residuo sea menor que el divisor; si no, aumentamos el cociente en 1 y restamos el divisor al residuo.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si divides $29$ entre $5$, ¿cuál es el residuo correcto?
- **Opciones:** **$4$ (✓)** | $5$ | $6$
- **Feedback:** ¡Exacto! $5 \times 5 = 25$ y $29 - 25 = 4$. El residuo es $4$, que es menor que $5$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el cociente de $38 \div 7$?
  - **Opciones:** $4$ | **$5$ (✓)** | $6$

---

### Tema 5: División por 2 Cifras (Estimación)
- **Subtema:** Cómo estimar cocientes con divisores como 12, 15 o 25
- **ID:** `tema-mat-bas-div-2c` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `tema-mat-bas-div`
- **Regla de Oro:** Prueba rápida: si $\text{Cociente} \times \text{Divisor} = \text{Dividendo}$, tu división es 100% exacta.
- **Resumen base:** Al dividir entre 2 cifras, estima cuántas veces cabe el divisor y comprueba multiplicando Cociente × Divisor.
- **Analogía:** Si tienes Bs. 180 y cada libro cuesta Bs. 15, preguntas "¿cuántos billetes de 15 caben en 180?" → 12.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en Bolivia compras al por mayor, por ejemplo, quieres saber cuántas salteñas de Bs. 12 puedes comprar con Bs. 180, o cuántos cuadernos de Bs. 15 entran en Bs. 195, necesitas dividir entre dos cifras. Estimar el cociente te ayuda a decidir rápido sin calculadora.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, cuando divido entre 15 o 25, ¿cómo sé por cuál número empezar a probar? Me pierdo con tantas posibilidades."
- **Profe:** "Es como si tuvieras Bs. 180 y cada libro cuesta Bs. 15: preguntas '¿cuántos billetes de 15 caben en 180?'. Primero estimas con números redondos: 15 está cerca de 10, así que 180 entre 10 da 18; pero como 15 es más grande, el cociente será menor, alrededor de 12. Luego pruebas y ajustas."
- **Mateo:** "¡Ah! Entonces estimo con números fáciles y después compruebo multiplicando. ¡Eso es todo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: Entender la división — La división responde: ¿cuántas veces cabe el divisor en el dividendo?:** Si tenemos $195 \div 15$, buscamos un número $c$ tal que $15 \times c = 195$. Ese número $c$ es el **cociente**. La **regla de oro** es comprobar: si $\text{Cociente} \times \text{Divisor} = \text{Dividendo}$, la división es exacta.
- **2️⃣ Paso clave: Estimar con números redondos — Redondea el divisor para hacerlo fácil:** Para $195 \div 15$, redondeamos $15$ a $10$ o $20$. Con $10$: $195 \div 10 \approx 19.5$, pero como $15$ es mayor que $10$, el cociente real será menor. Con $20$: $195 \div 20 \approx 9.75$, pero como $15$ es menor que $20$, el cociente real será mayor. Así que el cociente está entre $10$ y $19$. Probamos con $10$: $15 \times 10 = 150$. Faltan $195 - 150 = 45$. Ahora $45 \div 15 = 3$. Entonces $10 + 3 = 13$. Comprobamos: $15 \times 13 = 195$. ¡Exacto!
- **3️⃣ Paso clave: Ajustar el cociente — Prueba, multiplica y ajusta:** Si al multiplicar el cociente estimado por el divisor nos pasamos del dividendo, bajamos el cociente; si nos falta, lo subimos. Por ejemplo, en $180 \div 12$: estimamos $180 \div 10 = 18$, pero $12 \times 18 = 216 > 180$, así que bajamos a $15$: $12 \times 15 = 180$. ¡Correcto!
- **4️⃣ Paso clave: División con resto — Si no es exacta, el resto debe ser menor que el divisor:** En $200 \div 15$: probamos $13$: $15 \times 13 = 195$, sobran $5$. Como $5 < 15$, el cociente es $13$ y el resto $5$. Comprobamos: $15 \times 13 + 5 = 195 + 5 = 200$. ¡Perfecto!
- **5️⃣ Paso clave: Verificación final — Siempre comprueba multiplicando:** Después de obtener el cociente, multiplica $\text{Cociente} \times \text{Divisor}$ y suma el resto si lo hay. Debe dar exactamente el dividendo. Esta es la **regla de oro** que evita errores.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — División exacta entre 12**
> **Problema:** Calcula $144 \div 12$.
> 1. Estimamos: $12$ está cerca de $10$, entonces $144 \div 10 \approx 14.4$. Pero como $12 > 10$, el cociente será un poco menor, alrededor de $12$.
> 2. Probamos con $12$: $12 \times 12 = 144$. ¡Exacto!
> 3. Comprobamos: $12 \times 12 = 144$, que es el dividendo.
> **Respuesta final:** $144 \div 12 = 12$

> **🎯 Nivel Examen — División con resto y verificación**
> **Problema:** ¿Cuál es el cociente y el resto de $250 \div 15$?
> 1. Estimamos: $15$ está entre $10$ y $20$. $250 \div 10 = 25$, $250 \div 20 = 12.5$. El cociente está entre $12$ y $25$.
> 2. Probamos con $16$: $15 \times 16 = 240$. Sobran $250 - 240 = 10$. Como $10 < 15$, el cociente es $16$ y el resto $10$.
> 3. Verificamos: $15 \times 16 + 10 = 240 + 10 = 250$. ¡Correcto!
> **Respuesta final:** Cociente $= 16$, resto $= 10$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: No comprobar multiplicando:** Decir que $195 \div 15 = 12$ sin verificar. Pero $15 \times 12 = 180 \neq 195$.
- ✅ **Forma correcta: Comprobar siempre:** $195 \div 15 = 13$ porque $15 \times 13 = 195$. La multiplicación confirma el resultado.
- 💡 **Por qué pasa:** A veces confiamos en la primera estimación y no verificamos. Para blindarte, **siempre** multiplica cociente por divisor y compara con el dividendo. Si no coincide, ajusta.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el cociente de $180 \div 12$?
- **Opciones:** 12 | **15 (✓)** | 18
- **Feedback:** ¡Exacto! $12 \times 15 = 180$, así que el cociente es $15$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resto de $200 \div 15$?
  - **Opciones:** 0 | **5 (✓)** | 10

---

### Tema 6: Problemas con las 4 Operaciones
- **Subtema:** Compras, cambio y situaciones de la vida real
- **ID:** `tema-mat-bas-problemas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📓 **Abrir Cuaderno Vertical (+, −, ×, ÷)** (`VERTICAL_MATH_TRAINER`) — *Practica columnas, llevadas y Truco Ninja en vivo*
- **Prerrequisito:** `tema-mat-bas-div-2c`
- **Regla de Oro:** Lee la pregunta final: "¿cuánto pagas en total?" (×/+) vs. "¿cuánto cambio te dan?" (−).
- **Resumen base:** El verdadero superpoder de las 4 operaciones es saber cuál usar al leer un problema: multiplicar para totales repetidos, sumar para juntar, restar para hallar cambio o diferencia, dividir para repartir.
- **Analogía:** Ir a la librería con Bs. 100 usa 2 pasos: multiplicas lo que compras y luego restas al billete.

**🌍 ¿Para qué sirve en la vida real?**
Cuando vas a la tienda del barrio a comprar salteñas para tu familia o cuando pagas el pasaje de la flota con un billete de Bs. 50, necesitas saber cuánto gastas en total y cuánto cambio te deben devolver. También cuando repartes cuadernos entre tus compañeros o calculas cuántas empanadas comprar para una reunión.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si compro 4 cuadernos de Bs. 15 y pago con Bs. 100, ¿por qué a veces me confundo y respondo Bs. 60 en vez de Bs. 40?"
- **Profe:** "Imagina que vas a la librería con un billete de Bs. 100. Primero multiplicas para saber cuánto gastas en los 4 cuadernos: $4 \times 15 = 60$. Luego restas ese gasto al billete para saber cuánto te queda de cambio: $100 - 60 = 40$. Son dos pasos distintos: uno calcula lo que pagas y otro lo que te devuelven."
- **Mateo:** "¡Ah! Primero multiplico lo que compro y después resto al billete para saber el cambio. ¡No es lo mismo el gasto que el cambio!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Lee y entiende la pregunta — ¿Qué me están preguntando exactamente?:** Antes de calcular, lee la pregunta final. Si dice **'¿cuánto pagas en total?'** o **'¿cuánto gastas?'**, buscarás el **total gastado** (usarás multiplicación o suma). Si dice **'¿cuánto cambio te dan?'** o **'¿cuánto te devuelven?'**, buscarás la **diferencia** entre lo que pagas con y el gasto (usarás resta).
- **2️⃣ Identifica la operación para el gasto — Multiplicar para totales repetidos, sumar para juntar:** Si compras **varios artículos del mismo precio**, multiplicas: por ejemplo, 4 cuadernos a Bs. 15 cada uno → $4 \times 15 = 60$ Bs. Si compras **artículos de distintos precios**, sumas: por ejemplo, un cuaderno de Bs. 15 y un lápiz de Bs. 5 → $15 + 5 = 20$ Bs.
- **3️⃣ Calcula el cambio con una resta — Cambio = lo que entregas − lo que gastas:** El cambio se obtiene restando el gasto total al billete o monto que entregas. Por ejemplo, si pagas con Bs. 100 y gastas Bs. 60, el cambio es $100 - 60 = 40$ Bs. **Siempre resta el gasto al billete**, no al revés, porque el cambio es lo que sobra.
- **4️⃣ Dividir para repartir en partes iguales — División: reparto equitativo:** Si el problema dice **'repartir en partes iguales'** o **'¿cuánto le toca a cada uno?'**, usas división. Por ejemplo, repartir Bs. 60 entre 4 amigos: $60 \div 4 = 15$ Bs. cada uno. La división también sirve para saber cuántos grupos caben: si tienes Bs. 60 y cada salteña cuesta Bs. 15, ¿cuántas puedes comprar? $60 \div 15 = 4$ salteñas.
- **5️⃣ Verifica con la operación inversa — Comprueba tu respuesta:** Siempre puedes verificar: si compraste 4 cuadernos a Bs. 15 y el gasto fue Bs. 60, multiplica $4 \times 15 = 60$ ✓. Si el cambio fue Bs. 40, suma gasto + cambio: $60 + 40 = 100$ ✓, que es el billete entregado. **Esta verificación te asegura que no te equivocaste de operación**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Compra de empanadas y cambio**
> **Problema:** Compras 3 empanadas a Bs. 8 cada una y pagas con un billete de Bs. 50. ¿Cuánto cambio te devuelven?
> 1. Paso 1: Calculamos el gasto total. Como son 3 empanadas del mismo precio, multiplicamos: $3 \times 8 = 24$ Bs.
> 2. Paso 2: Calculamos el cambio. Restamos el gasto al billete: $50 - 24 = 26$ Bs.
> 3. Paso 3: Verificamos. Gasto + cambio = $24 + 26 = 50$ Bs, que coincide con el billete. ✓
> **Respuesta final:** El cambio es $\mathbf{26}$ Bs.

> **🎯 Nivel Examen — Reparto de cuadernos y compra con descuento**
> **Problema:** En una librería, cada cuaderno cuesta Bs. 12. Si compras 5 cuadernos y pagas con Bs. 100, ¿cuánto cambio recibes? Luego, con ese cambio, decides comprar salteñas a Bs. 5 cada una. ¿Cuántas salteñas puedes comprar y cuánto dinero te sobra?
> 1. Paso 1: Gasto en cuadernos: $5 \times 12 = 60$ Bs.
> 2. Paso 2: Cambio después de pagar: $100 - 60 = 40$ Bs.
> 3. Paso 3: Con Bs. 40 compras salteñas de Bs. 5. Para saber cuántas caben, dividimos: $40 \div 5 = 8$ salteñas exactas.
> 4. Paso 4: Como la división es exacta, no sobra dinero: $40 - (8 \times 5) = 40 - 40 = 0$ Bs. Verificación: $8 \times 5 = 40$ ✓.
> **Respuesta final:** Puedes comprar $\mathbf{8}$ salteñas y te sobran $\mathbf{0}$ Bs.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Responder el gasto total en vez del cambio:** Si compras 4 cuadernos a Bs. 15 y pagas con Bs. 100, responder $4 \times 15 = 60$ Bs. como cambio. ❌
- ✅ **Forma correcta: Calcular gasto y luego restar al billete:** Gasto: $4 \times 15 = 60$ Bs. Cambio: $100 - 60 = 40$ Bs. ✓
- 💡 **Por qué pasa:** A veces nos emocionamos con la multiplicación y olvidamos leer la pregunta final. Para blindarte, **subraya la pregunta** antes de calcular y pregúntate: '¿me piden lo que gasto o lo que me devuelven?'.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si compras 2 sándwiches a Bs. 10 cada uno y pagas con Bs. 50, ¿qué operación usas para saber cuánto cambio te dan?
- **Opciones:** **Multiplicar $2 \times 10$ y luego restar $50 - 20$ (✓)** | Solo restar $50 - 10$ | Solo multiplicar $2 \times 10$
- **Feedback:** ¡Exacto! Primero multiplicas para hallar el gasto total ($2 \times 10 = 20$) y luego restas al billete ($50 - 20 = 30$) para obtener el cambio.

- **⚡ Mini-Check adicional:** ⚡ Tienes Bs. 60 y quieres comprar salteñas de Bs. 15 cada una. ¿Cuántas salteñas puedes comprar como máximo?
  - **Opciones:** **4 salteñas (✓)** | 3 salteñas | 5 salteñas

---

## 3. Fracciones desde Cero

- **ID:** `camp-mat-fracciones` | **Grado sugerido:** 5° Prim. a 1° Sec. | **Duración:** 4 semanas
- **Enfoque:** Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones.

### Tema 1: Fracciones Propias, Impropias y Números Mixtos
- **Subtema:** Convertir entre fracción impropia (7/4) y mixto (1 3/4)
- **ID:** `tema-mat-frac-mixtas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Regla de Oro:** Impropia → Mixto: divide arriba ÷ abajo. Mixto → Impropia: $(\text{Entero} \times \text{Abajo}) + \text{Arriba}$.
- **Resumen base:** Una fracción es propia si el numerador es menor que el denominador (< 1) e impropia si es mayor (> 1). Toda fracción impropia se puede escribir como número mixto (entero + fracción).
- **Analogía:** Tener 7 cuartos de pizza equivale a 1 pizza entera (4/4) más 3 porciones sueltas ($1\frac{3}{4}$).

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas en una feria o repartes una pizza con tus amigos, es común hablar de fracciones mixtas: 'comí 1 y 3/4 salteñas' o 'me tocó 2 y 1/2 porciones'. También al medir ingredientes en una receta o al calcular cuántas botellas de 1/2 litro necesitas para llenar una jarra de 3 litros, aparecen estas conversiones.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces escribimos 7/4 y otras veces 1 3/4? ¿No son lo mismo? ¿Y por qué al convertir un mixto a fracción el denominador no cambia?"
- **Profe:** "Imagina que tienes 7 cuartos de pizza: cada pizza entera tiene 4 cuartos. Si agrupas 4 cuartos formas 1 pizza entera y te sobran 3 cuartos, o sea 1 y 3/4. El denominador (el 'tamaño' de las porciones) nunca cambia porque siempre hablamos de cuartos."
- **Mateo:** "¡Ah! Entonces 7/4 y 1 3/4 son la misma cantidad, solo que una está 'desarmada' y la otra 'agrupada'."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Fracción propia vs. impropia — ¿Qué significa que una fracción sea propia o impropia?:** Una fracción es **propia** si el numerador (arriba) es menor que el denominador (abajo), por ejemplo $\frac{3}{4}$. Su valor es menor que 1. Es **impropia** si el numerador es mayor o igual que el denominador, por ejemplo $\frac{7}{4}$ o $\frac{4}{4}$. Su valor es mayor o igual a 1.
- **2️⃣ De impropia a mixto: división — Convertir fracción impropia a número mixto:** Para convertir $\frac{7}{4}$ a mixto, **divide el numerador entre el denominador**: $7 \div 4$. El cociente ($1$) es el entero, el residuo ($3$) es el nuevo numerador, y el denominador ($4$) se mantiene. Así: $\frac{7}{4} = 1\frac{3}{4}$. **El denominador nunca cambia** porque las porciones siguen siendo cuartos.
- **3️⃣ De mixto a impropia: multiplicar y sumar — Convertir número mixto a fracción impropia:** Para convertir $2\frac{3}{4}$ a impropia, **multiplica el entero por el denominador y suma el numerador**: $(2 \times 4) + 3 = 8 + 3 = 11$. El resultado (11) es el nuevo numerador, y el denominador (4) se mantiene. Así: $2\frac{3}{4} = \frac{11}{4}$.
- **4️⃣ ¿Por qué funciona? — Interpretación visual con pizzas:** Si tienes $2\frac{3}{4}$ pizzas, son 2 pizzas enteras (cada una con 4 cuartos) más 3 cuartos sueltos. En total: $2 \times 4 = 8$ cuartos de las pizzas enteras, más 3 cuartos = 11 cuartos. Por eso $2\frac{3}{4} = \frac{11}{4}$. **Siempre se conserva el denominador** porque seguimos contando cuartos.
- **5️⃣ Trampa común: cambiar el denominador — El denominador no se toca:** Un error frecuente es pensar que al convertir $2\frac{3}{4}$ a fracción impropia el denominador cambia, por ejemplo escribir $\frac{11}{8}$. **¡Cuidado!** El denominador representa el tamaño de las porciones (cuartos, octavos, etc.) y no cambia al agrupar o desagrupar. En $2\frac{3}{4}$ seguimos hablando de cuartos, así que el denominador es 4.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir $\frac{9}{4}$ a número mixto**
> **Problema:** Convierte la fracción impropia $\frac{9}{4}$ a número mixto.
> 1. Dividimos el numerador entre el denominador: $9 \div 4 = 2$ con residuo $1$.
> 2. El cociente $2$ es el entero; el residuo $1$ es el nuevo numerador; el denominador $4$ se mantiene.
> 3. Entonces: $\frac{9}{4} = 2\frac{1}{4}$.
> **Respuesta final:** $2\frac{1}{4}$

> **🎯 Nivel Examen — Convertir $3\frac{2}{5}$ a fracción impropia y verificar**
> **Problema:** Convierte el número mixto $3\frac{2}{5}$ a fracción impropia. Luego, convierte el resultado de vuelta a mixto para comprobar.
> 1. Para convertir a impropia: multiplicamos el entero por el denominador: $3 \times 5 = 15$.
> 2. Sumamos el numerador: $15 + 2 = 17$. El denominador se mantiene: $5$. Así: $3\frac{2}{5} = \frac{17}{5}$.
> 3. Para verificar, convertimos $\frac{17}{5}$ a mixto: $17 \div 5 = 3$ con residuo $2$.
> 4. El cociente $3$ es el entero, el residuo $2$ es el numerador, denominador $5$: $3\frac{2}{5}$. ¡Coincide!
> **Respuesta final:** $\frac{17}{5}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: cambiar el denominador al convertir mixto a impropia:** $2\frac{3}{4} \rightarrow \frac{11}{8}$ (incorrecto: se cambió el denominador)
- ✅ **Forma correcta: mantener el denominador:** $2\frac{3}{4} = \frac{(2 \times 4) + 3}{4} = \frac{11}{4}$
- 💡 **Por qué pasa:** A veces se piensa que al multiplicar el entero por el denominador, el denominador también se multiplica. Pero el denominador solo indica el tipo de porción (cuartos, quintos, etc.) y no cambia. Para blindarte, recuerda: **el denominador es el mismo de la fracción original**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál de las siguientes fracciones es propia?
- **Opciones:** $\frac{5}{3}$ | **$\frac{3}{5}$ (✓)** | $\frac{7}{7}$
- **Feedback:** ¡Correcto! $\frac{3}{5}$ es propia porque el numerador (3) es menor que el denominador (5).

- **⚡ Mini-Check adicional:** ⚡ Convierte $\frac{11}{4}$ a número mixto. ¿Cuál es el resultado?
  - **Opciones:** **$2\frac{3}{4}$ (✓)** | $3\frac{1}{4}$ | $2\frac{1}{4}$

---

### Tema 2: Fracciones Equivalentes y Simplificación (MCD)
- **Subtema:** Cómo reducir fracciones a su mínima expresión
- **ID:** `tema-mat-frac-equiv` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-frac-mixtas`
- **Regla de Oro:** $\frac{6}{8} = \frac{6 \div 2}{8 \div 2} = \frac{3}{4}$ (divide arriba y abajo por igual).
- **Resumen base:** Dos fracciones son equivalentes cuando representan la misma porción aunque tengan números distintos. Para simplificar, divide numerador y denominador por el mismo divisor común.
- **Analogía:** Comer 2 cuartos de pizza es exactamente la misma cantidad que comer media pizza.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una pizza en Bolivia y pides 2 cuartos, en realidad estás pidiendo media pizza. Lo mismo pasa cuando repartes una salteña en partes iguales o cuando ajustas una receta de empanadas para más personas: las fracciones equivalentes te ayudan a expresar la misma cantidad de forma más sencilla.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué $\frac{2}{4}$ y $\frac{1}{2}$ son lo mismo si los números son distintos? Me confunde que digan que son iguales."
- **Profe:** "Imagina que tienes una pizza y la cortas en 4 partes iguales; si comes 2, comiste la mitad. Si la cortas en 2 partes y comes 1, también comiste la mitad. Son cortes distintos, pero la misma cantidad de pizza."
- **Mateo:** "¡Ah! Entonces son como dos formas de decir lo mismo, solo que con más o menos pedazos."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es una fracción equivalente? — Dos fracciones son equivalentes si representan la misma parte del todo: $\frac{a}{b} = \frac{c}{d}$ cuando $a \cdot d = b \cdot c$.:** Por ejemplo, $\frac{1}{2}$ y $\frac{2}{4}$ son equivalentes porque $1 \cdot 4 = 4$ y $2 \cdot 2 = 4$. **La multiplicación cruzada da lo mismo**. Esto significa que aunque los números cambien, la porción es idéntica.
- **2️⃣ Propiedad fundamental de las fracciones — Si multiplicas o divides el numerador y el denominador por el mismo número (distinto de cero), la fracción no cambia: $\frac{a}{b} = \frac{a \cdot k}{b \cdot k} = \frac{a \div k}{b \div k}$.:** Esto funciona porque estás multiplicando o dividiendo por 1 en forma de fracción: $\frac{k}{k}=1$. **Nunca cambies solo arriba o solo abajo**, porque alterarías el valor.
- **3️⃣ Simplificar: dividir hasta lo más simple — Simplificar una fracción es dividir numerador y denominador por su **Máximo Común Divisor (MCD)**.:** El MCD es el número más grande que divide exactamente a ambos. Por ejemplo, para $\frac{6}{8}$, los divisores de 6 son 1,2,3,6; los de 8 son 1,2,4,8. El mayor común es 2. Dividimos: $\frac{6 \div 2}{8 \div 2} = \frac{3}{4}$.
- **4️⃣ Cómo encontrar el MCD paso a paso — Para hallar el MCD, descompón cada número en factores primos y multiplica los factores comunes con su menor exponente.:** Ejemplo: MCD de 12 y 18. Descomponemos: $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$. Factores comunes: 2 y 3. El menor exponente de 2 es 1, de 3 es 1. Entonces MCD = $2 \cdot 3 = 6$. Luego $\frac{12}{18} = \frac{12 \div 6}{18 \div 6} = \frac{2}{3}$.
- **5️⃣ Fracción irreducible — Una fracción está en su **mínima expresión** cuando el MCD del numerador y denominador es 1.:** Por ejemplo, $\frac{3}{4}$ ya no se puede simplificar porque 3 y 4 no tienen divisores comunes aparte de 1. **Siempre simplifica hasta que no se pueda más** para obtener la forma más limpia.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Simplificar $\frac{9}{12}$**
> **Problema:** Simplifica la fracción $\frac{9}{12}$ a su mínima expresión.
> 1. Paso 1: Encontrar el MCD de 9 y 12. Divisores de 9: 1, 3, 9. Divisores de 12: 1, 2, 3, 4, 6, 12. El mayor común es 3.
> 2. Paso 2: Dividir numerador y denominador entre 3: $\frac{9 \div 3}{12 \div 3} = \frac{3}{4}$.
> 3. Paso 3: Verificar que $\frac{3}{4}$ no se puede simplificar más porque 3 y 4 solo comparten el 1.
> **Respuesta final:** $\frac{9}{12} = \frac{3}{4}$

> **🎯 Nivel Examen — Simplificar $\frac{24}{36}$ y comparar**
> **Problema:** Simplifica $\frac{24}{36}$ a su mínima expresión. Luego, determina si $\frac{24}{36}$ es equivalente a $\frac{2}{3}$.
> 1. Paso 1: Hallar el MCD de 24 y 36. Descomponemos: $24 = 2^3 \cdot 3$, $36 = 2^2 \cdot 3^2$. Factores comunes: 2 y 3. Menor exponente: $2^2$ y $3^1$. MCD = $2^2 \cdot 3 = 4 \cdot 3 = 12$.
> 2. Paso 2: Dividir numerador y denominador entre 12: $\frac{24 \div 12}{36 \div 12} = \frac{2}{3}$.
> 3. Paso 3: La fracción simplificada es $\frac{2}{3}$, que ya es irreducible porque 2 y 3 son primos entre sí.
> 4. Paso 4: Comprobar equivalencia con $\frac{2}{3}$: como obtuvimos exactamente $\frac{2}{3}$, sí son equivalentes. También se puede verificar con multiplicación cruzada: $24 \cdot 3 = 72$ y $36 \cdot 2 = 72$.
> **Respuesta final:** $\frac{24}{36} = \frac{2}{3}$, y sí es equivalente a $\frac{2}{3}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: dividir solo el numerador:** $\frac{6}{8} \rightarrow \frac{6 \div 2}{8} = \frac{3}{8}$ (incorrecto)
- ✅ **Forma correcta: dividir numerador y denominador:** $\frac{6}{8} = \frac{6 \div 2}{8 \div 2} = \frac{3}{4}$
- 💡 **Por qué pasa:** A veces nos concentramos en el número de arriba y olvidamos el de abajo. Para blindarte, recuerda que **siempre debes hacer la misma operación arriba y abajo**; imagina que la fracción es una balanza que debe permanecer equilibrada.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál de las siguientes fracciones es equivalente a $\frac{2}{5}$?
- **Opciones:** **$\frac{4}{10}$ (✓)** | $\frac{3}{6}$ | $\frac{2}{10}$
- **Feedback:** ¡Correcto! $\frac{2}{5} = \frac{2 \cdot 2}{5 \cdot 2} = \frac{4}{10}$. Multiplicaste arriba y abajo por 2.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el MCD de 18 y 24?
  - **Opciones:** **6 (✓)** | 12 | 2

---

### 🎨 Laboratorio Gamificado: Laboratorio: Pinta la Fracción Exacta
- **Subtema / Descripción:** Toca las barras visuales hasta formar 3 fracciones
- **Juego / Motor usado:** `FRACTION_PAINTER` (Herramienta: `FRACTION_DECIMAL_PAINTER`)
- **Meta del juego:** Pinta exactamente 3 fracciones objetivo en la barra (**3** aciertos/victorias)
- **Resumen:** Pinta exactamente 3 fracciones objetivo en la barra

### Tema 4: Suma y Resta de Fracciones Homogéneas
- **Subtema:** Igual denominador: el paso rápido sin complicaciones
- **ID:** `tema-mat-frac-homogeneas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `lab-mat-fracciones-pintor`
- **Regla de Oro:** $\frac{a}{d} + \frac{b}{d} = \frac{a + b}{d}$ (el de abajo NO se suma).
- **Resumen base:** Cuando las fracciones tienen el MISMO denominador (homogéneas), solo sumas o restas los numeradores y copias el denominador igual.
- **Analogía:** 3 octavos de torta + 2 octavos de torta = 5 octavos (siguen siendo octavos, no dieciseisavos).

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas en una tienda, si pagas con monedas de Bs. 0.50, cada salteña cuesta 4 de esas monedas. Si compras 3 salteñas y luego 2 más, sumas 12 monedas + 8 monedas = 20 monedas, que son Bs. 10.00. Las fracciones homogéneas funcionan igual: el denominador es el 'tipo de moneda' y no cambia al sumar.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $\frac{3}{8} + \frac{1}{8}$ no sumamos los de abajo y ponemos $\frac{4}{16}$? Si sumo 3+1=4 y 8+8=16, ¿no es lógico?"
- **Profe:** "Imagina que tienes 3 octavos de una torta y luego 2 octavos de la misma torta. Si sumaras los denominadores, estarías diciendo que ahora tienes 5 dieciseisavos, ¡pero la torta no se cortó en más pedazos! El denominador es el tamaño del pedazo y no cambia al juntar pedazos del mismo tamaño."
- **Mateo:** "¡Ah! Entonces el denominador es como el tipo de moneda: si sumo monedas de 50 centavos, el resultado sigue siendo en monedas de 50 centavos, no en monedas de 1 boliviano."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Reconoce fracciones homogéneas — Mismo denominador: $\frac{a}{d}$ y $\frac{b}{d}$:** Dos fracciones son **homogéneas** si tienen el **mismo número de abajo** (denominador). Por ejemplo, $\frac{3}{8}$ y $\frac{1}{8}$ son homogéneas porque ambas tienen denominador $8$. El denominador representa el **tamaño de las partes** en que se divide el entero.
- **2️⃣ Suma solo los numeradores — Regla de oro: $\frac{a}{d} + \frac{b}{d} = \frac{a + b}{d}$:** Para sumar fracciones homogéneas, **sumamos los numeradores** (los de arriba) y **copiamos el denominador** (el de abajo) sin cambiarlo. Así: $\frac{3}{8} + \frac{1}{8} = \frac{3+1}{8} = \frac{4}{8}$. El denominador $8$ se queda igual porque los pedazos siguen siendo octavos.
- **3️⃣ Resta solo los numeradores — Regla para resta: $\frac{a}{d} - \frac{b}{d} = \frac{a - b}{d}$:** Para restar fracciones homogéneas, **restamos los numeradores** y **copiamos el denominador**. Ejemplo: $\frac{5}{8} - \frac{2}{8} = \frac{5-2}{8} = \frac{3}{8}$. Otra vez, el denominador no se toca.
- **4️⃣ Simplifica si es posible — Simplificar: dividir numerador y denominador por el mismo número:** Después de sumar o restar, a veces la fracción se puede **simplificar**. Para ello, buscamos un número que divida exactamente al numerador y al denominador. Por ejemplo, $\frac{4}{8}$ se simplifica dividiendo entre $4$: $\frac{4 \div 4}{8 \div 4} = \frac{1}{2}$. La fracción simplificada es equivalente y más sencilla.
- **5️⃣ Verifica con un dibujo mental — Comprobación visual: pedazos del mismo tamaño:** Imagina una torta dividida en $8$ partes iguales. Si tomas $3$ partes y luego $1$ parte, tienes $4$ partes de octavos, es decir, $\frac{4}{8}$. Si sumaras denominadores, tendrías $\frac{4}{16}$, que son pedazos más pequeños, ¡pero la torta no se dividió más! **Siempre verifica que el denominador no cambie**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma de fracciones homogéneas**
> **Problema:** Calcula $\frac{2}{7} + \frac{3}{7}$ y simplifica si es posible.
> 1. Los denominadores son iguales ($7$), así que sumamos los numeradores: $2 + 3 = 5$.
> 2. Copiamos el denominador: $\frac{5}{7}$.
> 3. La fracción $\frac{5}{7}$ no se puede simplificar porque $5$ y $7$ no tienen divisores comunes aparte de $1$.
> **Respuesta final:** $\frac{5}{7}$

> **🎯 Nivel Examen — Resta y simplificación con contexto**
> **Problema:** Ana tenía $\frac{7}{10}$ de una pizza y se comió $\frac{3}{10}$. ¿Qué fracción de pizza le queda? Simplifica el resultado.
> 1. Las fracciones son homogéneas (denominador $10$). Restamos los numeradores: $7 - 3 = 4$.
> 2. Copiamos el denominador: $\frac{4}{10}$.
> 3. Simplificamos dividiendo numerador y denominador entre $2$: $\frac{4 \div 2}{10 \div 2} = \frac{2}{5}$.
> 4. Verificamos: $\frac{2}{5}$ es equivalente a $\frac{4}{10}$ porque $2 \times 2 = 4$ y $5 \times 2 = 10$.
> **Respuesta final:** $\frac{2}{5}$ de pizza

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Sumar denominadores:** $\frac{3}{8} + \frac{1}{8} = \frac{3+1}{8+8} = \frac{4}{16}$
- ✅ **Forma correcta:** $\frac{3}{8} + \frac{1}{8} = \frac{3+1}{8} = \frac{4}{8} = \frac{1}{2}$
- 💡 **Por qué pasa:** Ocurre porque pensamos que 'sumar fracciones' es sumar todo: arriba y abajo. Pero el denominador indica el **tipo de parte** y no se suma. Para blindarte, recuerda: **el de abajo se queda igual** cuando los denominadores son iguales.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de $\frac{2}{9} + \frac{4}{9}$?
- **Opciones:** **$\frac{6}{9}$ (✓)** | $\frac{6}{18}$ | $\frac{8}{9}$
- **Feedback:** ¡Exacto! Sumaste los numeradores $2+4=6$ y mantuviste el denominador $9$. $\frac{6}{9}$ se puede simplificar a $\frac{2}{3}$, pero la suma directa es correcta.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $\frac{5}{12} - \frac{2}{12}$ simplificado?
  - **Opciones:** $\frac{3}{12}$ | **$\frac{1}{4}$ (✓)** | $\frac{3}{0}$

---

### Tema 5: Mínimo Común Múltiplo (MCM) en Fracciones Heterogéneas
- **Subtema:** Suma y resta con distinto denominador usando MCM
- **ID:** `tema-mat-ari-fracciones` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-frac-homogeneas`
- **Regla de Oro:** 1) Halla $\text{MCM}(b, d)$. 2) Divide el MCM entre el de abajo y multiplica por el de arriba. 3) Opera.
- **Resumen base:** Cuando los denominadores son distintos, halla el Mínimo Común Múltiplo (MCM) para convertir ambas fracciones al mismo denominador pequeño y evita números gigantes.
- **Analogía:** Para sumar cuartos y sextos, el tamaño común más pequeño de porción es el doceavo ($\text{MCM}(4,6)=12$).

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una pizza y quieres compartirla con tus amigos, o cuando en el mercado de La Paz compras medio kilo de papa y un cuarto de kilo de tomate, necesitas sumar fracciones con distintos denominadores. El MCM te ayuda a encontrar la porción común más pequeña para no confundirte con números gigantes.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo sumar $\frac{1}{4} + \frac{1}{6}$ simplemente sumando los de arriba y los de abajo? ¿No sería $\frac{2}{10}$?"
- **Profe:** "Imagina que tienes una pizza cortada en 4 partes y otra en 6 partes. No puedes sumar las porciones directamente porque son de tamaños distintos. El MCM es como encontrar un tamaño de porción que sirva para ambas: cortar todo en 12 pedacitos iguales. Así, $\frac{1}{4}$ se convierte en $\frac{3}{12}$ y $\frac{1}{6}$ en $\frac{2}{12}$, y ahora sí puedes sumar: $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$."
- **Mateo:** "¡Ah! Entonces el MCM es como el tamaño de porción común más pequeño. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Encuentra el MCM — El MCM de los denominadores es el nuevo denominador común:** Para sumar o restar fracciones con distinto denominador, primero halla el **Mínimo Común Múltiplo (MCM)** de los denominadores. Por ejemplo, para $\frac{1}{4} + \frac{1}{6}$, los denominadores son 4 y 6. Los múltiplos de 4 son 4, 8, 12, 16...; los de 6 son 6, 12, 18... El menor múltiplo común es **12**. Ese será el nuevo denominador.
- **2️⃣ Convierte cada fracción — Divide el MCM entre el denominador original y multiplica por el numerador:** Para convertir $\frac{1}{4}$ a doceavos: divides $12 \div 4 = 3$ y multiplicas $3 \times 1 = 3$, así $\frac{1}{4} = \frac{3}{12}$. Para $\frac{1}{6}$: divides $12 \div 6 = 2$ y multiplicas $2 \times 1 = 2$, así $\frac{1}{6} = \frac{2}{12}$. **Nunca copies el numerador original sin multiplicar**.
- **3️⃣ Suma o resta los numeradores — Con el mismo denominador, opera solo los numeradores:** Ahora que ambas fracciones tienen el mismo denominador (12), sumas los numeradores: $\frac{3}{12} + \frac{2}{12} = \frac{3+2}{12} = \frac{5}{12}$. Si fuera resta, restas: $\frac{3}{12} - \frac{2}{12} = \frac{1}{12}$. El denominador **se mantiene**.
- **4️⃣ Simplifica si es posible — Revisa si la fracción resultante se puede reducir:** Después de operar, verifica si el numerador y el denominador tienen un divisor común. Por ejemplo, si obtienes $\frac{6}{12}$, divides ambos entre 6 y obtienes $\frac{1}{2}$. En $\frac{5}{12}$, como 5 y 12 no tienen divisores comunes (aparte de 1), la fracción ya está simplificada.
- **5️⃣ Verifica con un ejemplo visual — Comprueba que el resultado tiene sentido:** Si tienes $\frac{1}{4}$ de pizza y $\frac{1}{6}$ de otra, en total tienes menos de media pizza. $\frac{5}{12}$ es aproximadamente 0.416, que es menor que 0.5. **La respuesta es razonable**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma de fracciones con distinto denominador**
> **Problema:** Calcula $\frac{1}{3} + \frac{1}{4}$.
> 1. Paso 1: Hallar el MCM de 3 y 4. Múltiplos de 3: 3, 6, 9, 12...; múltiplos de 4: 4, 8, 12... El MCM es 12.
> 2. Paso 2: Convertir $\frac{1}{3}$ a doceavos: $12 \div 3 = 4$, luego $4 \times 1 = 4$. Entonces $\frac{1}{3} = \frac{4}{12}$.
> 3. Paso 3: Convertir $\frac{1}{4}$ a doceavos: $12 \div 4 = 3$, luego $3 \times 1 = 3$. Entonces $\frac{1}{4} = \frac{3}{12}$.
> 4. Paso 4: Sumar: $\frac{4}{12} + \frac{3}{12} = \frac{4+3}{12} = \frac{7}{12}$.
> 5. Paso 5: Verificar si se puede simplificar: 7 y 12 no tienen divisores comunes, así que $\frac{7}{12}$ es irreducible.
> **Respuesta final:** $\frac{7}{12}$

> **🎯 Nivel Examen — Resta de fracciones con distinto denominador y simplificación**
> **Problema:** Calcula $\frac{5}{6} - \frac{3}{8}$ y simplifica el resultado.
> 1. Paso 1: Hallar el MCM de 6 y 8. Múltiplos de 6: 6, 12, 18, 24...; múltiplos de 8: 8, 16, 24... El MCM es 24.
> 2. Paso 2: Convertir $\frac{5}{6}$ a veinticuatroavos: $24 \div 6 = 4$, luego $4 \times 5 = 20$. Entonces $\frac{5}{6} = \frac{20}{24}$.
> 3. Paso 3: Convertir $\frac{3}{8}$ a veinticuatroavos: $24 \div 8 = 3$, luego $3 \times 3 = 9$. Entonces $\frac{3}{8} = \frac{9}{24}$.
> 4. Paso 4: Restar: $\frac{20}{24} - \frac{9}{24} = \frac{20-9}{24} = \frac{11}{24}$.
> 5. Paso 5: Simplificar: 11 y 24 no tienen divisores comunes, así que $\frac{11}{24}$ es irreducible.
> **Respuesta final:** $\frac{11}{24}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: copiar numeradores sin multiplicar:** $\frac{1}{4} + \frac{1}{6} = \frac{1+1}{12} = \frac{2}{12}$ (incorrecto)
- ✅ **Forma correcta: multiplicar cada numerador por el factor correspondiente:** $\frac{1}{4} = \frac{3}{12}$, $\frac{1}{6} = \frac{2}{12}$, entonces $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$
- 💡 **Por qué pasa:** Es común pensar que solo se cambia el denominador y se dejan los numeradores iguales. Pero al amplificar una fracción, tanto el numerador como el denominador deben multiplicarse por el mismo número. Para blindarte, siempre pregunta: '¿Este numerador representa la misma porción que antes?'

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el MCM de 4 y 6?
- **Opciones:** 10 | **12 (✓)** | 24
- **Feedback:** ¡Correcto! El MCM de 4 y 6 es 12 porque es el menor múltiplo común.

- **⚡ Mini-Check adicional:** ⚡ Si quieres sumar $\frac{2}{5} + \frac{1}{3}$, ¿por cuál número multiplicarías el numerador 2 para convertirlo a quinceavos?
  - **Opciones:** 2 | **3 (✓)** | 5

---

### Tema 6: Multiplicación de Fracciones y "Fracción de un Total"
- **Subtema:** Multiplicar recto y calcular 3/4 de una cantidad
- **ID:** `tema-mat-frac-mult` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-ari-fracciones`
- **Regla de Oro:** $\frac{a}{b}\times\frac{c}{d} = \frac{ac}{bd}$ · Para $\frac{a}{b}$ de $N$: divide $N \div b$ y multiplica por $a$.
- **Resumen base:** Multiplicar fracciones es directo: multiplicas recto (numerador×numerador y denominador×denominador). Además, la palabra "DE" (ej. 3/4 de 80) siempre significa multiplicar.
- **Analogía:** En multiplicación caminas en línea recta: arriba con arriba y abajo con abajo.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 3/4 de una pizza para compartir con tus amigos, o cuando calculas cuánto es 3/4 de tus Bs. 80 para un regalo, estás multiplicando fracciones y calculando 'fracción de un total'. También al ajustar una receta para la mitad de los invitados: multiplicas fracciones por cantidades.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué cuando multiplico fracciones a veces me dicen que multiplique en cruz y otras veces recto? ¡Me confundo!"
- **Profe:** "Mira, Mateo, es como caminar en línea recta: en la multiplicación de fracciones siempre vas recto, arriba con arriba y abajo con abajo. La multiplicación en cruz es solo para sumar o restar fracciones, no para multiplicar."
- **Mateo:** "¡Ah! Entonces en multiplicación siempre recto, como cuando camino derecho sin cruzar la calle."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Multiplicación recta — Regla de oro: $\frac{a}{b} \times \frac{c}{d} = \frac{a \cdot c}{b \cdot d}$:** Para multiplicar dos fracciones, multiplicas los numeradores (arriba) entre sí y los denominadores (abajo) entre sí. **No se necesita denominador común**. Por ejemplo: $\frac{2}{3} \times \frac{4}{5} = \frac{2 \cdot 4}{3 \cdot 5} = \frac{8}{15}$.
- **2️⃣ La palabra 'DE' significa multiplicar — Calcular $\frac{a}{b}$ de $N$ es multiplicar $\frac{a}{b} \times N$:** Cuando lees 'fracción de un total', esa 'de' se traduce como multiplicación. Así, $\frac{3}{4}$ de $80$ es $\frac{3}{4} \times 80$. Para resolverlo, puedes dividir $80 \div 4 = 20$ y luego multiplicar $20 \times 3 = 60$. **Siempre divide primero y multiplica después** para facilitar las cuentas.
- **3️⃣ Método práctico: divide y multiplica — Para $\frac{a}{b}$ de $N$: $N \div b$ y luego $\times a$:** Este método evita trabajar con fracciones grandes. Primero divides el total entre el denominador (para obtener una parte) y luego multiplicas por el numerador (para obtener las partes que quieres). Ejemplo: $\frac{2}{5}$ de $35$: $35 \div 5 = 7$, luego $7 \times 2 = 14$.
- **4️⃣ Multiplicación de fracción por un número entero — $\frac{a}{b} \times N = \frac{a \cdot N}{b}$:** Un número entero $N$ se puede escribir como $\frac{N}{1}$. Entonces, $\frac{a}{b} \times N = \frac{a}{b} \times \frac{N}{1} = \frac{a \cdot N}{b \cdot 1} = \frac{a \cdot N}{b}$. Por ejemplo: $\frac{3}{4} \times 80 = \frac{3 \cdot 80}{4} = \frac{240}{4} = 60$. También puedes simplificar antes: $80 \div 4 = 20$, $20 \times 3 = 60$.
- **5️⃣ Simplificar antes de multiplicar — Cancelar factores comunes para facilitar:** Antes de multiplicar, puedes simplificar numeradores con denominadores. Por ejemplo: $\frac{4}{9} \times \frac{3}{8}$. Simplificamos $4$ con $8$ (dividiendo entre $4$): queda $1$ y $2$. Simplificamos $3$ con $9$ (dividiendo entre $3$): queda $1$ y $3$. Entonces: $\frac{1}{3} \times \frac{1}{2} = \frac{1}{6}$. **Esto hace los cálculos más pequeños**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Multiplicación directa de fracciones**
> **Problema:** Calcula $\frac{2}{3} \times \frac{5}{7}$.
> 1. Multiplicamos los numeradores: $2 \times 5 = 10$.
> 2. Multiplicamos los denominadores: $3 \times 7 = 21$.
> 3. El resultado es $\frac{10}{21}$. No se puede simplificar más.
> **Respuesta final:** $\frac{10}{21}$

> **🎯 Nivel Examen — Fracción de un total con contexto**
> **Problema:** En una flota de 120 pasajeros, $\frac{3}{5}$ son estudiantes. ¿Cuántos estudiantes hay?
> 1. La palabra 'de' indica multiplicación: $\frac{3}{5} \times 120$.
> 2. Dividimos $120 \div 5 = 24$ (esto es $\frac{1}{5}$ de 120).
> 3. Multiplicamos por 3: $24 \times 3 = 72$.
> 4. Por lo tanto, hay 72 estudiantes.
> **Respuesta final:** 72 estudiantes

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Multiplicar en cruz:** Incorrecto: $\frac{2}{3} \times \frac{4}{5} = \frac{2 \cdot 5}{3 \cdot 4} = \frac{10}{12}$ (multiplicar en cruz).
- ✅ **Forma correcta: Multiplicar recto:** Correcto: $\frac{2}{3} \times \frac{4}{5} = \frac{2 \cdot 4}{3 \cdot 5} = \frac{8}{15}$.
- 💡 **Por qué pasa:** Confundimos la multiplicación con la suma o resta de fracciones, donde se usa el método en cruz. Para blindarte, recuerda: **en multiplicación, siempre recto: arriba con arriba y abajo con abajo**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado de $\frac{1}{2} \times \frac{3}{4}$?
- **Opciones:** **$\frac{3}{8}$ (✓)** | $\frac{4}{6}$ | $\frac{3}{6}$
- **Feedback:** ¡Exacto! Multiplicaste recto: $1 \times 3 = 3$ y $2 \times 4 = 8$, dando $\frac{3}{8}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuánto es $\frac{2}{3}$ de 18?
  - **Opciones:** **12 (✓)** | 27 | 6

---

### Tema 7: División de Fracciones (Invertir y Multiplicar)
- **Subtema:** Regla "Conserva, Cambia, Voltea" sin confusiones
- **ID:** `tema-mat-frac-mult-div` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-frac-mult`
- **Regla de Oro:** $\frac{a}{b}\div\frac{c}{d} = \frac{a}{b}\times\frac{d}{c} = \frac{ad}{bc}$.
- **Resumen base:** Para dividir fracciones nunca dividas recto: conserva la primera, cambia ÷ por × y voltea la segunda fracción.
- **Analogía:** Dividir fracciones es un giro de 180° a la segunda fracción para volverla una multiplicación fácil.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en una receta de salteñas necesitas saber cuántas porciones de $\frac{1}{4}$ de taza caben en $\frac{3}{4}$ de taza de caldo, o cuando repartes $\frac{3}{4}$ de pizza entre amigos que comen $\frac{1}{8}$ cada uno, estás dividiendo fracciones. En Bolivia, desde calcular cuántos vasos de $\frac{1}{2}$ litro salen de una botella de $2$ litros hasta dividir terrenos en partes fraccionarias, la división de fracciones aparece en la vida diaria.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué para dividir fracciones tengo que voltear la segunda? ¿No sería más fácil dividir numerador con numerador y denominador con denominador?"
- **Profe:** "Imagina que tienes $\frac{3}{4}$ de una empanada y quieres saber cuántos pedazos de $\frac{1}{8}$ hay. Dividir es preguntar '¿cuántas veces cabe?'. Voltear la segunda fracción es como girar la pregunta: en vez de '¿cuántos $\frac{1}{8}$ caben?', preguntas '¿cuánto es $\frac{3}{4}$ multiplicado por $8$?' porque $\frac{1}{8}$ girado es $8$. Es un truco Mashal: un giro de $180^\circ$ convierte la división en multiplicación."
- **Mateo:** "¡Ah! Entonces voltear la segunda fracción es como darle la vuelta a la pregunta para que la multiplicación responda lo mismo."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué significa dividir fracciones? — Dividir es preguntar: ¿cuántas veces cabe la segunda fracción en la primera?:** Si tienes $\frac{3}{4}$ de pizza y quieres saber cuántas porciones de $\frac{1}{8}$ hay, divides $\frac{3}{4} \div \frac{1}{8}$. La respuesta es $6$ porque $6 \times \frac{1}{8} = \frac{6}{8} = \frac{3}{4}$. **Dividir fracciones es encontrar cuántas veces cabe una fracción en otra.**
- **2️⃣ La regla 'Conserva, Cambia, Voltea' — Para dividir $\frac{a}{b} \div \frac{c}{d}$: conserva la primera, cambia $\div$ por $\times$ y voltea la segunda.:** **Conserva** la primera fracción $\frac{a}{b}$. **Cambia** el signo de división por multiplicación. **Voltea** la segunda fracción: $\frac{c}{d}$ se convierte en $\frac{d}{c}$. Así, $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$. Esto funciona porque dividir por una fracción es lo mismo que multiplicar por su recíproco.
- **3️⃣ ¿Por qué funciona voltear la segunda? — El recíproco: $\frac{c}{d} \times \frac{d}{c} = 1$:** El recíproco de $\frac{c}{d}$ es $\frac{d}{c}$ porque $\frac{c}{d} \times \frac{d}{c} = \frac{cd}{dc} = 1$. Dividir entre $\frac{c}{d}$ es como multiplicar por $\frac{d}{c}$: $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$. **Voltear la segunda fracción es multiplicar por su recíproco.**
- **4️⃣ Multiplicación de fracciones: numerador por numerador y denominador por denominador — Después de voltear, multiplica recto: $\frac{a}{b} \times \frac{d}{c} = \frac{a \cdot d}{b \cdot c}$:** Multiplica los numeradores: $a \times d$. Multiplica los denominadores: $b \times c$. El resultado es $\frac{a \cdot d}{b \cdot c}$. Por ejemplo, $\frac{2}{5} \times \frac{3}{1} = \frac{2 \times 3}{5 \times 1} = \frac{6}{5}$. **No se suman los denominadores.**
- **5️⃣ Simplifica si es posible — Simplifica el resultado dividiendo numerador y denominador por su máximo común divisor.:** Después de multiplicar, revisa si puedes simplificar. Por ejemplo, $\frac{6}{8}$ se simplifica a $\frac{3}{4}$ dividiendo entre $2$. En $\frac{6}{5}$ no se puede simplificar porque $6$ y $5$ no tienen divisores comunes mayores que $1$. **Siempre simplifica al final.**

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — División simple de fracciones**
> **Problema:** Calcula $\frac{2}{5} \div \frac{1}{3}$.
> 1. Conserva la primera fracción: $\frac{2}{5}$.
> 2. Cambia el signo de división por multiplicación: $\frac{2}{5} \times$.
> 3. Voltea la segunda fracción: $\frac{1}{3}$ se convierte en $\frac{3}{1}$.
> 4. Multiplica numeradores: $2 \times 3 = 6$.
> 5. Multiplica denominadores: $5 \times 1 = 5$.
> 6. El resultado es $\frac{6}{5}$. No se simplifica porque $6$ y $5$ no tienen divisores comunes.
> **Respuesta final:** $\frac{6}{5}$

> **🎯 Nivel Examen — División de fracciones con simplificación**
> **Problema:** Calcula $\frac{3}{4} \div \frac{2}{5}$ y simplifica el resultado.
> 1. Conserva la primera fracción: $\frac{3}{4}$.
> 2. Cambia el signo de división por multiplicación: $\frac{3}{4} \times$.
> 3. Voltea la segunda fracción: $\frac{2}{5}$ se convierte en $\frac{5}{2}$.
> 4. Multiplica numeradores: $3 \times 5 = 15$.
> 5. Multiplica denominadores: $4 \times 2 = 8$.
> 6. El resultado es $\frac{15}{8}$. Como $15$ y $8$ no tienen divisores comunes, no se simplifica.
> **Respuesta final:** $\frac{15}{8}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Voltear la primera fracción en vez de la segunda:** $\frac{2}{5} \div \frac{1}{3} = \frac{5}{2} \times \frac{1}{3} = \frac{5}{6}$ (incorrecto)
- ✅ **Forma correcta: Voltear solo la segunda fracción:** $\frac{2}{5} \div \frac{1}{3} = \frac{2}{5} \times \frac{3}{1} = \frac{6}{5}$ (correcto)
- 💡 **Por qué pasa:** Es común confundirse y voltear la primera fracción porque parece más fácil, pero la regla dice que solo se voltea la segunda. Para blindarte, recuerda: **'Conserva la primera, cambia el signo, voltea la segunda'**. Practica con ejemplos y verifica multiplicando el resultado por la segunda fracción original: debe dar la primera.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de $\frac{3}{4} \div \frac{2}{5}$?
- **Opciones:** **$\frac{15}{8}$ (✓)** | $\frac{6}{20}$ | $\frac{8}{15}$
- **Feedback:** ¡Correcto! Conservaste $\frac{3}{4}$, cambiaste a multiplicación y volteaste $\frac{2}{5}$ a $\frac{5}{2}$. Luego $3 \times 5 = 15$ y $4 \times 2 = 8$, dando $\frac{15}{8}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $\frac{5}{6} \div \frac{2}{3}$?
  - **Opciones:** $\frac{10}{18}$ | **$\frac{5}{4}$ (✓)** | $\frac{4}{5}$

---

### ⚡ Laboratorio Gamificado: Juego Relámpago: Desafío Final de Fracciones (MCM y Mixtas)
- **Subtema / Descripción:** Supera 4 retos rápidos de fracciones antes del Examen Final
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `FRACTIONS`)
- **Meta del juego:** Acierta 4 retos rápidos de MCM, mixtas y operaciones (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos rápidos de MCM, mixtas y operaciones

## 4. Decimales sin Errores

- **ID:** `camp-mat-decimales` | **Grado sugerido:** 5° Prim. a 1° Sec. | **Duración:** 4 semanas
- **Enfoque:** Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división.

### Tema 1: Lectura y Valor Posicional Decimal
- **Subtema:** Décimas, centésimas y tablero visual 10×10
- **ID:** `tema-mat-dec-valor` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Regla de Oro:** 1 cifra tras la coma = décimas ($/10$); 2 cifras = centésimas ($/100$). Ej: $35/100 = 0.35$.
- **Resumen base:** Un número decimal divide la unidad en 10 partes (décimas), 100 partes (centésimas) o 1000 partes (milésimas). En un tablero de 100 cuadritos, cada cuadrito vale 0.01.
- **Analogía:** Piensa en 1 boliviano dividido en 100 centavos: 35 centavos son Bs. 0.35.

**🌍 ¿Para qué sirve en la vida real?**
Cuando pagas Bs. 0.35 por una salteña o ves el precio de la gasolina en Bs. 3.74, estás usando decimales. En el tablero de 100 cuadritos, cada cuadrito representa un centavo de boliviano, así que leer bien las décimas y centésimas te ayuda a no confundirte al pagar o al medir.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué $0.7$ y $0.07$ son tan distintos si casi se ven iguales? ¿No es lo mismo siete?"
- **Profe:** "Imagina que tienes un boliviano en 100 centavos. $0.7$ son 70 centavos (como 7 décimos), pero $0.07$ son solo 7 centavos. La posición de la coma y los ceros cambian el valor, como en un tablero de 100 cuadritos: pintar 70 cuadritos no es lo mismo que pintar 7."
- **Mateo:** "¡Ah! Entonces $0.7$ es como 70 centavos y $0.07$ es como 7 centavos. ¡El cero intermedio hace toda la diferencia!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La unidad y sus partes — Un entero se divide en 10, 100 o 1000 partes iguales:** Un número decimal representa **partes de un entero**. Si dividimos 1 boliviano en 10 partes iguales, cada parte es **una décima** ($0.1$). Si lo dividimos en 100 partes, cada parte es **una centésima** ($0.01$). Si lo dividimos en 1000, cada parte es **una milésima** ($0.001$).
- **2️⃣ El tablero 10×10 — Cada cuadrito del tablero de 100 vale $0.01$:** Dibuja un cuadrado dividido en 10 filas y 10 columnas: hay **100 cuadritos**. Si pintas **un cuadrito**, pintaste $\frac{1}{100} = 0.01$. Si pintas **24 cuadritos**, pintaste $\frac{24}{100} = 0.24$. El tablero es una máquina visual para entender las centésimas.
- **3️⃣ Lectura posicional — Después de la coma: décimas, centésimas, milésimas:** En un número como $0.35$, la primera cifra después de la coma son las **décimas** (3 décimas = $0.3$) y la segunda son las **centésimas** (5 centésimas = $0.05$). Juntas forman $0.35$. La posición de cada cifra le da su valor: no es lo mismo 3 décimas que 3 centésimas.
- **4️⃣ Regla de oro — 1 cifra tras la coma = décimas; 2 cifras = centésimas:** Si el número tiene **una cifra** después de la coma, se lee en **décimas**: $0.7 = \frac{7}{10}$. Si tiene **dos cifras**, se lee en **centésimas**: $0.07 = \frac{7}{100}$. Si tiene **tres cifras**, en **milésimas**: $0.007 = \frac{7}{1000}$. Contar las cifras después de la coma te dice el denominador.
- **5️⃣ El cero que engaña — El cero intermedio cambia el valor: $0.7 \neq 0.07$:** $0.7$ equivale a $0.70$ (70 centésimas), porque $0.7 = \frac{7}{10} = \frac{70}{100}$. En cambio, $0.07$ son solo 7 centésimas. El cero entre la coma y el 7 empuja al 7 a la posición de las centésimas, haciéndolo **diez veces más pequeño**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Leer y escribir un decimal con tablero**
> **Problema:** Si pintas 24 cuadritos de un tablero de 100, ¿qué número decimal representas?
> 1. Cada cuadrito vale $\frac{1}{100} = 0.01$.
> 2. 24 cuadritos valen $24 \times 0.01 = 0.24$.
> 3. También se escribe como fracción: $\frac{24}{100} = 0.24$.
> 4. Leemos: 24 centésimas, o 2 décimas y 4 centésimas.
> **Respuesta final:** $0.24$

> **🎯 Nivel Examen — Comparar decimales con ceros intermedios**
> **Problema:** Ordena de menor a mayor: $0.7$, $0.07$, $0.70$. Explica.
> 1. Expresamos todos con dos cifras decimales para comparar: $0.7 = 0.70$, $0.07 = 0.07$, $0.70 = 0.70$.
> 2. Comparamos: $0.07 < 0.70 = 0.7$.
> 3. Por lo tanto, el orden es $0.07$, luego $0.7$ y $0.70$ (que son iguales).
> 4. Conclusión: $0.07$ es el menor porque son 7 centésimas; $0.7$ y $0.70$ son 70 centésimas.
> **Respuesta final:** $0.07 < 0.7 = 0.70$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: confundir $0.7$ con $0.07$:** Pensar que $0.7 = 0.07$ porque ambos tienen un 7.
- ✅ **Forma correcta: alinear por posición decimal:** $0.7 = 0.70 = \frac{70}{100}$; $0.07 = \frac{7}{100}$. Entonces $0.7 > 0.07$.
- 💡 **Por qué pasa:** El cerebro ve el 7 y quiere leer 'siete', pero en decimales la posición importa. Para blindarte, escribe siempre con el mismo número de cifras decimales antes de comparar.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál de estos números representa 7 centésimas?
- **Opciones:** $0.7$ | **$0.07$ (✓)** | $0.007$
- **Feedback:** ¡Exacto! $0.07$ tiene dos cifras decimales, así que son 7 centésimas.

- **⚡ Mini-Check adicional:** ⚡ Si pintas 70 cuadritos de un tablero de 100, ¿qué decimal es?
  - **Opciones:** $0.07$ | $0.7$ | **$0.70$ (✓)**

---

### 🟦 Laboratorio Gamificado: Laboratorio: Cuadrícula 10×10 de Decimales
- **Subtema / Descripción:** Representa décimos y centésimos pintando bloques
- **Juego / Motor usado:** `DECIMAL_PAINTER` (Herramienta: `FRACTION_DECIMAL_PAINTER`)
- **Meta del juego:** Pinta 3 números decimales exactos en la cuadrícula (**3** aciertos/victorias)
- **Resumen:** Pinta 3 números decimales exactos en la cuadrícula

### Tema 3: Comparar, Ordenar y Redondear Decimales
- **Subtema:** Por qué 0.5 es mayor que 0.25 y regla del 5
- **ID:** `tema-mat-dec-redondeo` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `lab-mat-decimales-cuadricula`
- **Regla de Oro:** Compara igualando ceros ($0.5 = 0.50 > 0.25$). Redondeo: si la cifra siguiente es $\ge 5$, sube +1.
- **Resumen base:** Tener más cifras después de la coma NO hace más grande a un decimal. Iguala el largo con ceros para comparar y usa la regla del 5 para redondear.
- **Analogía:** Bs. 0.5 son 50 centavos; Bs. 0.25 son 25 centavos. ¡Con 50 centavos compras el doble!

**🌍 ¿Para qué sirve en la vida real?**
Cuando pagas en la tienda con Bs. 0.50 y Bs. 0.25, o cuando comparas precios en el mercado, necesitas saber cuál es mayor. También al redondear notas o medidas para un proyecto escolar, la regla del 5 te ayuda a decidir.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué dicen que 0.5 es mayor que 0.25? Si 25 tiene más dígitos que 5, ¿no debería ser más grande?"
- **Profe:** "Imagina que tienes Bs. 0.50 (50 centavos) y tu amigo tiene Bs. 0.25 (25 centavos). Con 50 centavos puedes comprar el doble que con 25. Los ceros a la derecha no cambian el valor: 0.5 es lo mismo que 0.50, y 0.50 es mayor que 0.25."
- **Mateo:** "¡Ah! Entonces 0.5 es como 50 centavos y 0.25 son 25 centavos. ¡50 es más que 25!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Comparar decimales — Igualar la cantidad de cifras decimales con ceros:** Para comparar dos decimales, primero **igualamos el número de cifras después de la coma** agregando ceros a la derecha del que tenga menos. Así, $0.5$ se convierte en $0.50$ y $0.25$ queda igual. Luego comparamos como si fueran números enteros: $50 > 25$, por lo tanto $0.50 > 0.25$.
- **2️⃣ Regla del 5 para redondear — Si la cifra siguiente es $\ge 5$, sumamos 1; si es $< 5$, dejamos igual:** Para redondear a una posición decimal, miramos la cifra inmediata a la derecha. Si es **5 o más**, aumentamos en 1 la cifra que estamos redondeando. Si es **4 o menos**, la dejamos igual. Por ejemplo, para redondear $3.47$ a décimas, miramos la centésima: $7 \ge 5$, entonces $4$ se convierte en $5$ y obtenemos $3.5$.
- **3️⃣ Redondear a décimas — Identificar la cifra de las décimas y la siguiente:** En $3.47$, la cifra de las décimas es $4$ (primer decimal) y la de las centésimas es $7$ (segundo decimal). Como $7 \ge 5$, sumamos $1$ a $4$: $4+1=5$. Las demás cifras a la derecha se eliminan. Resultado: $3.5$.
- **4️⃣ Redondear a centésimas — Mirar la cifra de las milésimas:** Para redondear $3.472$ a centésimas, la cifra de las centésimas es $7$ y la de las milésimas es $2$. Como $2 < 5$, dejamos $7$ igual y eliminamos lo que sigue. Resultado: $3.47$.
- **5️⃣ Ordenar decimales — Comparar paso a paso de izquierda a derecha:** Para ordenar $0.5$, $0.25$ y $0.75$, primero igualamos con ceros: $0.50$, $0.25$, $0.75$. Comparamos las décimas: $5$, $2$, $7$. El menor es $0.25$, luego $0.50$, y el mayor $0.75$. Orden: $0.25 < 0.50 < 0.75$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Comparar y redondear**
> **Problema:** Compara $0.3$ y $0.25$. Luego redondea $2.36$ a décimas.
> 1. Igualamos con ceros: $0.3 = 0.30$ y $0.25$ queda igual.
> 2. Comparamos: $30 > 25$, entonces $0.30 > 0.25$.
> 3. Para redondear $2.36$ a décimas: la décima es $3$, la centésima es $6 \ge 5$, sumamos $1$: $3+1=4$.
> 4. Resultado: $2.4$.
> **Respuesta final:** $0.3 > 0.25$ y $2.36 \approx 2.4$

> **🎯 Nivel Examen — Problema con trampa**
> **Problema:** Un cuaderno cuesta Bs. $12.50$ y otro Bs. $12.5$. ¿Cuál es más caro? Además, redondea Bs. $12.55$ a décimas.
> 1. Observamos que $12.50$ y $12.5$ son equivalentes porque $12.5 = 12.50$ (agregando un cero).
> 2. Por lo tanto, ambos cuadernos cuestan lo mismo: Bs. $12.50$.
> 3. Para redondear $12.55$ a décimas: la décima es $5$, la centésima es $5 \ge 5$, sumamos $1$: $5+1=6$.
> 4. Resultado: $12.6$.
> **Respuesta final:** Cuestan lo mismo: Bs. $12.50$; $12.55 \approx 12.6$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Creer que más dígitos significa mayor:** $0.25 > 0.5$ porque $25 > 5$
- ✅ **Forma correcta: Igualar con ceros y comparar:** $0.5 = 0.50$ y $0.50 > 0.25$
- 💡 **Por qué pasa:** Confundimos la cantidad de dígitos con el valor. Para blindarnos, siempre igualamos la cantidad de decimales con ceros antes de comparar.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es mayor: $0.7$ o $0.65$?
- **Opciones:** **$0.7$ (✓)** | $0.65$ | Son iguales
- **Feedback:** ¡Correcto! $0.7 = 0.70$ y $0.70 > 0.65$.

- **⚡ Mini-Check adicional:** ⚡ Redondea $4.78$ a décimas.
  - **Opciones:** $4.7$ | **$4.8$ (✓)** | $4.78$

---

### Tema 4: Suma y Resta Alineando la Coma
- **Subtema:** Operaciones con dinero y medidas decimales
- **ID:** `tema-mat-dec-suma-resta` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-dec-redondeo`
- **Regla de Oro:** Coma debajo de coma; rellena con ceros a la derecha ($4.5 = 4.50$).
- **Resumen base:** Para sumar o restar decimales nunca alinees a la derecha como con enteros: alinea la coma en columna vertical y rellena los espacios vacíos con ceros.
- **Analogía:** Es como sumar billetes con billetes y monedas con monedas: cada moneda va en su columna.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas y empanadas en el mercado, o pagas el pasaje de la flota, necesitas sumar y restar bolivianos con centavos. Si no alineas bien la coma, podrías pagar de más o recibir mal el vuelto.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $12.5 - 3.25$ no puedo restar como siempre, poniendo el 5 encima del 5?"
- **Profe:** "Imagina que tienes billetes de Bs 10 y monedas de Bs 1 y de centavos. No puedes restar monedas de 10 centavos de billetes de 10 bolivianos: cada moneda va en su columna. Alinear la coma es como separar los billetes de las monedas."
- **Mateo:** "¡Ah! Entonces la coma es como la línea que separa los bolivianos de los centavos, y debo respetar esa columna."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Alinear la coma — Coloca los números de modo que las comas queden una debajo de la otra:** Escribe el primer número y debajo el segundo, de manera que la **coma decimal** de ambos esté en la misma columna vertical. Así, los dígitos de las unidades quedan alineados con unidades, décimas con décimas, etc. Por ejemplo, para $12.5 + 3.25$, escribe $12.5$ arriba y $3.25$ abajo, con las comas alineadas.
- **2️⃣ Rellenar con ceros — Completa con ceros a la derecha para que ambos tengan la misma cantidad de decimales:** Si un número tiene menos decimales que el otro, agrega **ceros a la derecha** de la parte decimal. Esto no cambia su valor: $12.5 = 12.50$. Así, $12.50$ y $3.25$ tienen dos decimales cada uno y podemos operar columna por columna sin confusión.
- **3️⃣ Sumar o restar como enteros — Opera dígito por dígito desde la derecha, respetando la columna decimal:** Una vez alineadas las comas y completados los ceros, suma o resta como si fueran números enteros, pero manteniendo la coma en su lugar. Por ejemplo, en $12.50 + 3.25$: suma centésimas $0+5=5$, décimas $5+2=7$, unidades $2+3=5$, decenas $1+0=1$. El resultado es $15.75$.
- **4️⃣ Bajar la coma — Coloca la coma decimal en el resultado, justo debajo de las comas originales:** Al terminar la operación, baja la coma verticalmente hasta el resultado. En $12.50 - 3.25$: restas centésimas $0-5$ (pides prestado), décimas, etc., y al final colocas la coma en la misma columna. El resultado es $9.25$.
- **5️⃣ Verificar con ceros — Revisa que el número de decimales coincida y que la coma esté bien ubicada:** Cuenta los decimales del resultado: debe tener la misma cantidad de decimales que el número con más decimales de la operación (después de rellenar con ceros). Si no coincide, revisa la alineación. Por ejemplo, $12.50 - 3.25 = 9.25$ tiene dos decimales, igual que los operandos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma de decimales con ceros**
> **Problema:** Calcula $4.5 + 2.75$.
> 1. Alineamos las comas: escribimos $4.5$ y debajo $2.75$, con las comas en la misma columna.
> 2. Rellenamos con un cero: $4.5 = 4.50$.
> 3. Sumamos columna por columna desde la derecha: centésimas $0+5=5$; décimas $5+7=12$ (escribimos 2 y llevamos 1); unidades $4+2+1=7$.
> 4. El resultado es $7.25$.
> **Respuesta final:** $4.5 + 2.75 = 7.25$

> **🎯 Nivel Examen — Resta con préstamo y ceros**
> **Problema:** Un cliente paga con Bs 20.00 una compra de Bs 12.75. ¿Cuánto recibe de vuelto?
> 1. Planteamos la resta: $20.00 - 12.75$.
> 2. Alineamos las comas: $20.00$ arriba y $12.75$ abajo, con las comas alineadas.
> 3. Restamos columna por columna: centésimas $0-5$ no se puede, pedimos prestado: $10-5=5$; décimas $9-7=2$; unidades $9-2=7$; decenas $1-1=0$.
> 4. El resultado es $7.25$.
> **Respuesta final:** El vuelto es Bs $7.25$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Alinear a la derecha sin respetar la coma:** Restar $12.5 - 3.25$ escribiendo $12.5$ y debajo $3.25$ alineados a la derecha: $12.5$ tiene un decimal, $3.25$ dos; al alinear a la derecha queda $12.5$ sobre $3.25$ con el 5 encima del 5 de .25, y se obtiene $9.25$? En realidad, si se alinea mal, se podría restar $12.5 - 32.5 = -20$ o algo incorrecto. El error común es poner el 5 de $12.5$ encima del 5 de $3.25$ y restar $5-5=0$, luego $2-2=0$, etc., dando $9.00$ o algo así. Mejor mostrar el error concreto: $12.5 - 3.25$ mal alineado: $12.5$ sobre $3.25$ con el 5 encima del 5, se resta $5-5=0$, $2-2=0$, $1-3$ no se puede, etc. Resultado erróneo $9.00$.
- ✅ **Forma correcta: Alinear la coma y rellenar con cero:** $12.50 - 3.25 = 9.25$
- 💡 **Por qué pasa:** Ocurre porque estamos acostumbrados a alinear números enteros a la derecha. Con decimales, la coma indica el valor posicional; si no la alineamos, estamos restando décimas de centésimas. Para blindarse, siempre escribir la coma verticalmente y completar con ceros.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Qué debes hacer antes de sumar $7.3 + 2.45$?
- **Opciones:** Alinear los números a la derecha sin importar la coma. | **Alinear las comas y agregar un cero a $7.3$ para que sea $7.30$. (✓)** | Sumar directamente $7.3 + 2.45 = 9.75$ sin alinear.
- **Feedback:** ¡Exacto! Alinear las comas y completar con ceros asegura que sumas décimas con décimas y centésimas con centésimas.

- **⚡ Mini-Check adicional:** ⚡ Si restas $5.00 - 2.5$, ¿cuál es el resultado correcto?
  - **Opciones:** $2.5$ | **$2.50$ (✓)** | $3.5$

---

### Tema 5: Multiplicación de Decimales (Conteo de Cifras)
- **Subtema:** Multiplica como enteros y ubica la coma al final
- **ID:** `tema-mat-dec-mult-div` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-dec-suma-resta`
- **Regla de Oro:** Total de decimales del resultado = decimales del 1° factor + decimales del 2° factor.
- **Resumen base:** Al multiplicar decimales, ignora las comas, multiplica como enteros normales y al final cuenta el total de cifras decimales entre ambos factores.
- **Analogía:** Primero haces el trabajo limpio sin comas y al final colocas el punto decimal contando desde la derecha.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 3.5 metros de tela a Bs. 12.50 el metro, o cuando calculas el costo de 2.5 kg de salteñas a Bs. 8.40 el kilo, necesitas multiplicar decimales. También al calcular el área de un terreno de 4.2 m por 3.6 m o al repartir una cuenta de restaurante con propina incluida.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en la multiplicación de decimales no alineamos las comas como en la suma? Si tengo $1.5 \times 0.4$, ¿no debería poner la coma debajo de la coma?"
- **Profe:** "Mateo, imagina que las comas son como el polvo en un mueble: primero limpias todo (multiplicas como enteros) y al final, cuando ya está brillante, colocas la coma contando cuántos decimales había en total. Es como contar las piezas de un rompecabezas: primero las armas sin mirar el dibujo y al final ves cuántas piezas decimales tenías."
- **Mateo:** "¡Ah! Entonces primero multiplico como si no hubiera comas y después cuento cuántos números había después de la coma en total. ¡Eso es todo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: Ignora las comas — Multiplica como si fueran números enteros:** Para multiplicar decimales, **primero olvídate de las comas** y multiplica los números como si fueran enteros. Por ejemplo, en $1.5 \times 0.4$, trabajas con $15 \times 4$. Esto funciona porque los decimales solo indican la posición de la coma, no cambian el valor de los dígitos.
- **2️⃣ Paso clave: Cuenta los decimales — Total de cifras decimales = suma de decimales de cada factor:** Cuenta cuántas cifras hay **después de la coma** en cada factor. En $1.5$ hay **1** cifra decimal (el 5). En $0.4$ hay **1** cifra decimal (el 4). El total es $1 + 1 = 2$ cifras decimales. Esta será la cantidad de decimales que tendrá el resultado.
- **3️⃣ Paso clave: Multiplica los enteros — Realiza la multiplicación normal:** Multiplica los números enteros que obtuviste: $15 \times 4 = 60$. Asegúrate de escribir el producto completo, sin saltarte pasos. Si son números más grandes, usa el algoritmo de multiplicación que ya conoces.
- **4️⃣ Paso clave: Coloca la coma — Ubica la coma contando desde la derecha:** En el producto $60$, coloca la coma decimal de modo que queden **2 cifras decimales** (el total que contaste). Cuenta desde la derecha: el 0 es la primera cifra decimal, el 6 es la segunda. Entonces la coma va antes del 6: $0.60$. Si faltan cifras, agrega ceros a la izquierda.
- **5️⃣ Paso clave: Simplifica si es necesario — Elimina ceros innecesarios al final:** El resultado $0.60$ tiene un cero a la derecha después de la coma, que no cambia el valor. Puedes simplificarlo a $0.6$. **Regla**: los ceros a la derecha de la parte decimal se pueden eliminar; los ceros a la izquierda del número entero no.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Multiplicación de dos decimales sencillos**
> **Problema:** Calcula $2.3 \times 1.2$.
> 1. **Paso 1:** Ignoramos las comas y multiplicamos los enteros: $23 \times 12$.
> 2. **Paso 2:** Realizamos la multiplicación: $23 \times 10 = 230$ y $23 \times 2 = 46$. Sumamos: $230 + 46 = 276$.
> 3. **Paso 3:** Contamos las cifras decimales: $2.3$ tiene 1 decimal, $1.2$ tiene 1 decimal. Total: $1 + 1 = 2$ decimales.
> 4. **Paso 4:** Colocamos la coma en $276$ para tener 2 decimales: contamos desde la derecha: 6 (primer decimal), 7 (segundo decimal). La coma va antes del 7: $2.76$.
> 5. **Paso 5:** El resultado es $2.76$. No hay ceros innecesarios que simplificar.
> **Respuesta final:** $2.3 \times 1.2 = 2.76$

> **🎯 Nivel Examen — Problema con ceros y simplificación**
> **Problema:** Un cuaderno cuesta Bs. $12.50$ y una caja de lápices Bs. $0.75$. ¿Cuánto cuestan 3 cuadernos y 4 cajas de lápices?
> 1. **Paso 1:** Calculamos el costo de 3 cuadernos: $12.50 \times 3$. Ignoramos la coma: $1250 \times 3 = 3750$. Contamos decimales: $12.50$ tiene 2 decimales, $3$ tiene 0. Total: $2 + 0 = 2$ decimales. Colocamos la coma: $37.50$. Simplificamos: $37.5$.
> 2. **Paso 2:** Calculamos el costo de 4 cajas de lápices: $0.75 \times 4$. Ignoramos la coma: $75 \times 4 = 300$. Contamos decimales: $0.75$ tiene 2 decimales, $4$ tiene 0. Total: $2$ decimales. Colocamos la coma: $3.00$. Simplificamos: $3$.
> 3. **Paso 3:** Sumamos los dos costos: $37.5 + 3 = 40.5$.
> 4. **Paso 4:** El costo total es Bs. $40.50$, que simplificado es Bs. $40.5$.
> **Respuesta final:** El costo total es Bs. $40.5$ (o Bs. $40.50$).

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Alinear las comas como en la suma:** Para $1.5 \times 0.4$, alguien podría escribir:\n$\begin{array}{r} 1.5 \\ \times 0.4 \\ \hline 0.60 \end{array}$ y luego decir $0.60$. Pero si alinea las comas, está sumando mal, porque en la multiplicación no se alinean.
- ✅ **Forma correcta: Multiplicar como enteros y contar decimales:** $1.5 \times 0.4$: ignoramos comas, $15 \times 4 = 60$. Total de decimales: $1+1=2$. Colocamos coma: $0.60 = 0.6$.
- 💡 **Por qué pasa:** Es común confundir la multiplicación con la suma, donde sí se alinean las comas. Para blindarte, recuerda: **en multiplicación, primero multiplicas como enteros y al final cuentas los decimales totales**. No mires las comas hasta el final.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuántas cifras decimales tendrá el resultado de $3.14 \times 2.5$?
- **Opciones:** 1 cifra decimal | 2 cifras decimales | **3 cifras decimales (✓)**
- **Feedback:** ¡Exacto! $3.14$ tiene 2 decimales y $2.5$ tiene 1 decimal, total $2+1=3$ cifras decimales.

- **⚡ Mini-Check adicional:** ⚡ Si multiplicas $0.2 \times 0.3$, ¿cuál es el resultado correcto?
  - **Opciones:** $0.6$ | **$0.06$ (✓)** | $0.006$

---

### Tema 6: División de Decimales (Quitar la Coma al Divisor)
- **Subtema:** Corre la coma igual en ambos números y divide fácil
- **ID:** `tema-mat-dec-div` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-dec-mult-div`
- **Regla de Oro:** $4.8 \div 0.4 \xrightarrow{\times 10} 48 \div 4 = 12$ (mismo salto en ambos números).
- **Resumen base:** Si el divisor tiene coma, corre la coma el MISMO número de lugares a la derecha tanto en el dividendo como en el divisor hasta que el divisor sea entero.
- **Analogía:** Al dividir entre $0.5$ (medio), preguntas "¿cuántas mitades caben?": siempre caben el DOBLE.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en Bolivia compras salteñas al por mayor, el precio por unidad puede ser Bs. 2.50, y si pagas Bs. 30, ¿cuántas salteñas recibes? Divides 30 entre 2.50, pero el divisor tiene coma. Para resolverlo, corres la coma dos lugares a la derecha en ambos números: 3000 ÷ 250 = 12 salteñas. Lo mismo pasa al calcular cuántos litros de refresco de 0.5 L caben en una botella de 3 L, o al repartir Bs. 4.8 entre amigos si cada uno pone Bs. 0.4.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué cuando divido 6 entre 0.5 me sale 12 y no 3? ¡Dividir debería achicar!"
- **Profe:** "Imagina que tienes 6 panes y cada persona come medio pan (0.5). ¿Cuántas personas pueden comer? Como cada uno come la mitad, alcanza para el doble de personas: 12. Dividir entre un número menor que 1 hace que el resultado crezca, como partir un pan en mitades: obtienes más pedazos."
- **Mateo:** "¡Ah! Entonces dividir entre 0.5 es como multiplicar por 2. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entiende por qué movemos la coma — La división no cambia si multiplicamos dividendo y divisor por el mismo número:** Si tienes $4.8 \div 0.4$, esto es lo mismo que $(4.8 \times 10) \div (0.4 \times 10) = 48 \div 4$. Multiplicar ambos por 10 corre la coma un lugar a la derecha. Así el divisor se vuelve entero y la división es más fácil. **La clave: haz el mismo salto en ambos números**.
- **2️⃣ Cuenta los decimales del divisor — ¿Cuántos lugares hay que correr la coma?:** Mira el divisor (el número que está después del signo $\div$). Si tiene **un decimal**, corre la coma **un lugar**; si tiene **dos decimales**, corre **dos lugares**, y así. Por ejemplo, en $7.2 \div 0.12$, el divisor $0.12$ tiene dos decimales, así que corremos la coma dos lugares en ambos números.
- **3️⃣ Corre la coma en el dividendo y en el divisor — Mismo número de saltos a la derecha:** En $7.2 \div 0.12$, corremos dos lugares: $7.2 \times 100 = 720$ y $0.12 \times 100 = 12$. Ahora la división es $720 \div 12$. **Si el dividendo no tiene suficientes decimales, agrega ceros** (ej: $7.2$ se convierte en $720$ al multiplicar por 100).
- **4️⃣ Divide como números enteros — Ahora el divisor es entero, ¡división normal!:** Con $720 \div 12$, divides como siempre: $12 \times 60 = 720$, así que el resultado es $60$. **No olvides que el cociente no necesita coma** porque ya trabajamos con enteros. Si el dividendo original tenía decimales, a veces el cociente los conserva, pero aquí no.
- **5️⃣ Verifica con la multiplicación — Comprueba tu respuesta multiplicando:** Para estar seguro, multiplica el cociente por el divisor original: $60 \times 0.12 = 7.2$. ¡Correcto! **Siempre puedes verificar** multiplicando el resultado por el divisor original para obtener el dividendo original.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — División con un decimal en el divisor**
> **Problema:** Resuelve $4.8 \div 0.4$.
> 1. El divisor $0.4$ tiene un decimal, así que multiplicamos ambos números por $10$: $4.8 \times 10 = 48$ y $0.4 \times 10 = 4$.
> 2. Ahora la división es $48 \div 4$.
> 3. Dividimos: $48 \div 4 = 12$.
> 4. Verificamos: $12 \times 0.4 = 4.8$. ¡Correcto!
> **Respuesta final:** $12$

> **🎯 Nivel Examen — División con dos decimales en el divisor y ceros añadidos**
> **Problema:** Resuelve $3.6 \div 0.15$.
> 1. El divisor $0.15$ tiene dos decimales, así que multiplicamos ambos por $100$: $3.6 \times 100 = 360$ y $0.15 \times 100 = 15$.
> 2. Ahora la división es $360 \div 15$.
> 3. Dividimos: $15 \times 24 = 360$, porque $15 \times 20 = 300$ y $15 \times 4 = 60$, entonces $300 + 60 = 360$.
> 4. Verificamos: $24 \times 0.15 = 3.6$. ¡Correcto!
> **Respuesta final:** $24$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Creer que dividir siempre achica:** $6 \div 0.5 = 3$ (incorrecto)
- ✅ **Forma correcta: Dividir entre menos de 1 agranda:** $6 \div 0.5 = 12$ (porque $6 \times 2 = 12$)
- 💡 **Por qué pasa:** Estamos acostumbrados a que dividir entre números enteros achica, pero cuando el divisor es menor que 1, el resultado crece. **Piénsalo como '¿cuántas mitades caben en 6?'**: caben 12 mitades. Para blindarte, recuerda: si divides entre un número menor que 1, el resultado será mayor que el dividendo.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado de $8 \div 0.2$?
- **Opciones:** $4$ | $16$ | **$40$ (✓)**
- **Feedback:** ¡Exacto! $8 \div 0.2 = 40$ porque $0.2$ es un quinto, y en 8 hay 40 quintos. Además, $8 \times 10 = 80$ y $0.2 \times 10 = 2$, entonces $80 \div 2 = 40$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $5.4 \div 0.09$?
  - **Opciones:** $6$ | **$60$ (✓)** | $600$

---

## 5. Porcentajes y Vida Real

- **ID:** `camp-mat-porcentajes` | **Grado sugerido:** 6° Prim. a 2° Sec. | **Duración:** 3 semanas
- **Enfoque:** Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual.

### Tema 1: Fracción ↔ Decimal ↔ Porcentaje
- **Subtema:** Los 3 idiomas de una misma cantidad
- **ID:** `tema-mat-dec-frac-pct` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Regla de Oro:** $\frac{3}{4} = 0.75 = 75\%$ · $\frac{1}{5} = 0.20 = 20\%$ · $\frac{1}{2} = 0.50 = 50\%$.
- **Resumen base:** Fracciones, decimales y porcentajes son 3 formas de escribir lo mismo. Divide el numerador entre el denominador para obtener el decimal y multiplica por 100 para el porcentaje.
- **Analogía:** Decir "media salteña", "0.5 salteña" o "50% de la salteña" es exactamente la misma comida.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una salteña en la calle, el cartel dice '50% de descuento' y pagas la mitad; en el examen te piden escribir esa misma cantidad como fracción o decimal. En una flota, el pasaje cuesta Bs. 20 y con un recargo del 25% pagas Bs. 25: todo es la misma cantidad escrita en tres idiomas distintos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué dicen que $\frac{1}{4}$ es $25\%$ y no $14\%$? Si el numerador es 1 y el denominador es 4, ¿no se escribe $14$?"
- **Profe:** "Imagina que tienes una salteña y la partes en 4 pedazos iguales. Si te comes 1 pedazo, te comiste $\frac{1}{4}$ de la salteña. Ese pedazo es la cuarta parte, o sea $0.25$, que equivale a $25$ de cada $100$: $25\%$. La barra de fracción significa división: $1 \div 4$, no juntar los números."
- **Mateo:** "¡Ah! Entonces $\frac{1}{4}$ es dividir 1 entre 4, y eso da $0.25$, que es $25\%$. ¡Nunca $14\%$!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ De fracción a decimal — Dividir numerador entre denominador: $\frac{a}{b} = a \div b$:** La fracción $\frac{a}{b}$ significa **a dividido entre b**. Para pasarla a decimal, hacemos la división con cuidado: por ejemplo, $\frac{3}{4} = 3 \div 4$. Como 3 no alcanza para 4, ponemos $3.00$ y dividimos: $30 \div 4 = 7$ con residuo 2, bajamos 0 y $20 \div 4 = 5$. Así $\frac{3}{4} = 0.75$. **Siempre divide, nunca juntes los números**.
- **2️⃣ De decimal a porcentaje — Multiplicar por 100 y agregar el signo $\%$: $d \times 100\%$:** El símbolo $\%$ significa **'de cada 100'**. Para convertir un decimal a porcentaje, lo multiplicamos por 100 (o corremos la coma dos lugares a la derecha) y le ponemos $\%$. Ejemplo: $0.75 \times 100 = 75$, entonces $0.75 = 75\%$. Otro: $0.2 \times 100 = 20$, entonces $0.2 = 20\%$.
- **3️⃣ De porcentaje a fracción — Escribir el porcentaje sobre 100 y simplificar: $p\% = \frac{p}{100}$:** Si tienes $25\%$, significa $\frac{25}{100}$. Luego **simplificamos** dividiendo numerador y denominador por el mismo número. $25$ y $100$ se dividen entre $25$: $\frac{25 \div 25}{100 \div 25} = \frac{1}{4}$. Así $25\% = \frac{1}{4}$. Si no se puede simplificar más, se deja así.
- **4️⃣ De decimal a fracción — Usar el valor posicional: $0.75 = \frac{75}{100}$ y simplificar:** El decimal $0.75$ tiene dos cifras decimales, así que se escribe como $\frac{75}{100}$. Simplificamos dividiendo entre $25$: $\frac{75 \div 25}{100 \div 25} = \frac{3}{4}$. Para $0.2$, una cifra decimal: $\frac{2}{10}$, simplificamos entre $2$: $\frac{1}{5}$.
- **5️⃣ De porcentaje a decimal — Dividir entre 100: $p\% = p \div 100$:** Para pasar de porcentaje a decimal, dividimos el número entre 100 (o corremos la coma dos lugares a la izquierda). Ejemplo: $75\% = 75 \div 100 = 0.75$. $20\% = 20 \div 100 = 0.20$. $50\% = 50 \div 100 = 0.50$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir $\frac{2}{5}$ a decimal y porcentaje**
> **Problema:** Expresa la fracción $\frac{2}{5}$ como decimal y como porcentaje.
> 1. Dividimos el numerador entre el denominador: $2 \div 5$. Como 2 no alcanza para 5, escribimos $2.0$ y dividimos: $20 \div 5 = 4$. Entonces $\frac{2}{5} = 0.4$.
> 2. Para obtener el porcentaje, multiplicamos el decimal por 100: $0.4 \times 100 = 40$. Le agregamos el signo $\%$: $40\%$.
> 3. Verificamos: $40\% = \frac{40}{100} = \frac{2}{5}$ al simplificar entre 20. ¡Correcto!
> **Respuesta final:** $\frac{2}{5} = 0.4 = 40\%$

> **🎯 Nivel Examen — Descuento en una salteña**
> **Problema:** Una salteña cuesta Bs. 8. Si tiene un descuento del $25\%$, ¿cuánto se paga? Expresa el descuento como fracción y decimal.
> 1. Convertimos $25\%$ a fracción: $25\% = \frac{25}{100}$. Simplificamos dividiendo entre 25: $\frac{25 \div 25}{100 \div 25} = \frac{1}{4}$.
> 2. Convertimos $25\%$ a decimal: $25 \div 100 = 0.25$.
> 3. Calculamos el descuento: $25\%$ de Bs. 8 es $0.25 \times 8 = 2$ bolivianos. (También $\frac{1}{4}$ de 8 es $8 \div 4 = 2$).
> 4. Restamos el descuento al precio original: $8 - 2 = 6$ bolivianos. Se paga Bs. 6.
> **Respuesta final:** El descuento es $\frac{1}{4} = 0.25 = 25\%$ y se paga Bs. $6$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: juntar numerador y denominador:** $\frac{1}{4} = 14\%$ o $0.14$ (INCORRECTO)
- ✅ **Forma correcta: dividir:** $\frac{1}{4} = 1 \div 4 = 0.25 = 25\%$
- 💡 **Por qué pasa:** Es común pensar que la fracción $\frac{1}{4}$ se lee como 'uno cuatro' y escribir 14. Pero la barra significa división: el numerador se divide entre el denominador. Para blindarte, siempre haz la división: $1 \div 4 = 0.25$ y luego multiplica por 100 para el porcentaje.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el decimal equivalente a $\frac{3}{4}$?
- **Opciones:** $0.34$ | **$0.75$ (✓)** | $0.43$
- **Feedback:** ¡Exacto! $\frac{3}{4} = 3 \div 4 = 0.75$. Dividiste correctamente.

- **⚡ Mini-Check adicional:** ⚡ ¿Qué porcentaje representa $0.20$?
  - **Opciones:** $2\%$ | **$20\%$ (✓)** | $200\%$

---

### Tema 2: Cálculo Rápido de Porcentajes
- **Subtema:** El atajo mental del 10%, 20%, 25% y 50%
- **ID:** `tema-mat-pct-calculo` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-dec-frac-pct`
- **Regla de Oro:** $10\%$ = dividir entre 10 · $50\%$ = la mitad · $25\%$ = la cuarta parte.
- **Resumen base:** Hallar el 10% de cualquier número es solo quitar un cero (dividir entre 10). Con eso puedes calcular el 20%, 30% o 50% en 3 segundos en tu cabeza.
- **Analogía:** El 10% es tu billete comodín: si 10% de 300 es 30, entonces 30% son tres billetes de 30 = 90.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras en el mercado o en una tienda en Bolivia, los descuentos del 10%, 20%, 25% o 50% aparecen en todas partes: en ofertas de salteñas, en la feria, o al calcular la propina. Saber calcularlos mentalmente te permite decidir al instante si una oferta es buena y evitar que te engañen.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿cómo hago para calcular rápido el 20% de 150 si no tengo calculadora? Me confundo con tanto cero."
- **Profe:** "Mira, el 10% es como tu billete comodín: si 10% de 300 es 30, entonces 30% son tres billetes de 30, o sea 90. Para el 20%, solo duplicas el billete del 10%."
- **Mateo:** "¡Ah! Entonces el 10% es solo mover la coma un lugar a la izquierda, y de ahí armo todo lo demás."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ El 10%: divide entre 10 — Para hallar el $10\%$ de un número, divide entre 10 (o quita un cero).:** El porcentaje significa 'de cada 100'. Entonces $10\% = \frac{10}{100} = \frac{1}{10}$. Por eso, el $10\%$ de $300$ es $300 \div 10 = 30$. **Solo mueves la coma un lugar a la izquierda**: $300 \to 30.0$. Si el número tiene decimales, igual: $45 \div 10 = 4.5$.
- **2️⃣ El 20%: duplica el 10% — El $20\%$ es el doble del $10\%$: $20\% = 2 \times 10\%$.:** Si ya sabes el $10\%$, solo lo multiplicas por 2. Por ejemplo, $10\%$ de $150$ es $15$, entonces $20\%$ de $150$ es $2 \times 15 = 30$. **Siempre parte del 10%** para no equivocarte.
- **3️⃣ El 50%: la mitad — El $50\%$ es la mitad del número: $50\% = \frac{50}{100} = \frac{1}{2}$.:** Para el $50\%$, simplemente divides entre 2. Por ejemplo, $50\%$ de $80$ es $80 \div 2 = 40$. **No necesitas pasar por el 10%**; es un atajo directo.
- **4️⃣ El 25%: la cuarta parte — El $25\%$ es la cuarta parte: $25\% = \frac{25}{100} = \frac{1}{4}$.:** Para el $25\%$, divides entre 4. También puedes hallar la mitad y luego la mitad de esa mitad. Por ejemplo, $25\%$ de $200$ es $200 \div 4 = 50$. **Otra forma**: $50\%$ de $200$ es $100$, y $25\%$ es la mitad de $100$, o sea $50$.
- **5️⃣ Combinando: 30% = 10% + 10% + 10% — Para porcentajes como $30\%$, suma tres veces el $10\%$.:** Si $10\%$ de $300$ es $30$, entonces $30\%$ es $3 \times 30 = 90$. **Así puedes calcular cualquier múltiplo de 10%** sumando el billete del 10% las veces necesarias. Para $15\%$, suma el $10\%$ más la mitad del $10\%$ (que es $5\%$).

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular el 20% de 150**
> **Problema:** Halla el $20\%$ de $150$ usando el atajo mental.
> 1. Paso 1: Hallamos el $10\%$ de $150$. Para eso dividimos entre 10: $150 \div 10 = 15$.
> 2. Paso 2: El $20\%$ es el doble del $10\%$. Entonces multiplicamos $15 \times 2 = 30$.
> 3. Paso 3: Verificamos con la fórmula: $\frac{20 \times 150}{100} = \frac{3000}{100} = 30$. ¡Coincide!
> **Respuesta final:** $20\%$ de $150$ es $30$.

> **🎯 Nivel Examen — Descuento del 25% en una compra**
> **Problema:** Una salteña cuesta Bs. 8. Si hay un descuento del $25\%$, ¿cuánto pagas finalmente?
> 1. Paso 1: Calculamos el $25\%$ de Bs. 8. Como $25\% = \frac{1}{4}$, dividimos entre 4: $8 \div 4 = 2$.
> 2. Paso 2: El descuento es de Bs. 2. Entonces el precio final es $8 - 2 = 6$.
> 3. Paso 3: Verificamos con la fórmula: $\frac{25 \times 8}{100} = \frac{200}{100} = 2$. El descuento es Bs. 2.
> 4. Paso 4: Precio final: $8 - 2 = 6$ bolivianos.
> **Respuesta final:** Pagas Bs. $6$ por la salteña con descuento.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar dividir entre 100:** Para hallar el $20\%$ de $150$, multiplican $20 \times 150 = 3000$ y dicen que es $3000$.
- ✅ **Forma correcta: dividir entre 100:** $20\%$ de $150 = \frac{20 \times 150}{100} = \frac{3000}{100} = 30$.
- 💡 **Por qué pasa:** El símbolo $\%$ significa 'de cada 100', por eso siempre hay que dividir entre 100. Para no olvidarlo, usa el atajo mental: $10\%$ es dividir entre 10, y luego escalas.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el $10\%$ de $250$?
- **Opciones:** **$25$ (✓)** | $2.5$ | $2500$
- **Feedback:** ¡Exacto! El $10\%$ de $250$ es $25$ porque $250 \div 10 = 25$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el $25\%$ de $80$?
  - **Opciones:** **$20$ (✓)** | $40$ | $8$

---

### Tema 3: Descuentos, Recargos e IVA (Vida Real)
- **Subtema:** Compras, ofertas y porcentajes aplicados
- **ID:** `tema-mat-dec-descuentos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-pct-calculo`
- **Regla de Oro:** $\text{Precio Final} = \text{Precio} \times \left(1 - \frac{\%}{100}\right)$.
- **Resumen base:** Para hallar un precio con descuento, calcula el monto del descuento y réstalo al precio original (o multiplica directamente por el porcentaje que SÍ pagas).
- **Analogía:** Si una tienda te descuenta el 20%, significa que solo te toca pagar el 80% del precio.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una mochila en oferta en Bolivia, o cuando en una factura te agregan el IVA del 13%, estás usando descuentos y recargos. También al calcular cuánto pagas en una flota con descuento para estudiantes o al comprar salteñas con promoción.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si una mochila cuesta Bs. 200 y tiene 25% de descuento, ¿el descuento es Bs. 50? Pero ¿cuánto pago al final?"
- **Profe:** "Exacto, Mateo: el descuento es Bs. 50, pero eso es lo que te ahorras. Lo que pagas es el 75% del precio, o sea Bs. 150. Es como si de cada Bs. 100 pagaras solo Bs. 75."
- **Mateo:** "¡Ah! Entonces el descuento es lo que me quitan, y el precio final es lo que queda."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entiende el porcentaje — Porcentaje como fracción de 100:** Un porcentaje es una parte de cada 100. Así, **25% significa 25 de cada 100**, o sea $\frac{25}{100} = 0.25$. Para calcular un porcentaje de una cantidad, multiplicas la cantidad por el decimal o la fracción.
- **2️⃣ Calcula el descuento — Monto del descuento = Precio × porcentaje:** El descuento es la **cantidad de dinero que te rebajan**. Se calcula multiplicando el precio original por el porcentaje de descuento en forma decimal: $\text{Descuento} = \text{Precio} \times \frac{\%}{100}$.
- **3️⃣ Calcula el precio final — Precio final = Precio original − Descuento:** Para saber cuánto pagas, **restas el descuento al precio original**: $\text{Precio final} = \text{Precio} - \text{Descuento}$. También puedes usar directamente: $\text{Precio final} = \text{Precio} \times \left(1 - \frac{\%}{100}\right)$.
- **4️⃣ Recargos e IVA — Recargo = Precio × porcentaje de recargo:** Un recargo es un **aumento** al precio. Se calcula igual: $\text{Recargo} = \text{Precio} \times \frac{\%}{100}$. Luego se suma: $\text{Precio final} = \text{Precio} + \text{Recargo}$. El IVA en Bolivia es del 13%, así que se multiplica por 0.13 y se suma.
- **5️⃣ Factor directo — Multiplica por el factor (1 ± porcentaje):** Para descuento: factor = $1 - \frac{\%}{100}$. Para recargo: factor = $1 + \frac{\%}{100}$. Así, **precio final = precio original × factor**. Esto evita calcular el descuento por separado.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Descuento en una mochila**
> **Problema:** Una mochila cuesta Bs. 200 y tiene un descuento del 25%. ¿Cuánto pagas al final?
> 1. El descuento es $200 \times 0.25 = 50$ Bs.
> 2. El precio final es $200 - 50 = 150$ Bs.
> 3. O directamente: $200 \times (1 - 0.25) = 200 \times 0.75 = 150$ Bs.
> **Respuesta final:** Pagas Bs. 150.

> **🎯 Nivel Examen — Compra con descuento e IVA**
> **Problema:** Compras una pizza a Bs. 80 con 10% de descuento y luego te agregan el IVA del 13% sobre el precio con descuento. ¿Cuánto pagas en total?
> 1. Descuento: $80 \times 0.10 = 8$ Bs. Precio con descuento: $80 - 8 = 72$ Bs.
> 2. IVA: $72 \times 0.13 = 9.36$ Bs.
> 3. Total: $72 + 9.36 = 81.36$ Bs.
> 4. O con factores: $80 \times 0.90 \times 1.13 = 72 \times 1.13 = 81.36$ Bs.
> **Respuesta final:** Pagas Bs. 81.36.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: confundir descuento con precio final:** Mochila de Bs. 200 con 25% de descuento: responder que pagas Bs. 50 (el descuento).
- ✅ **Forma correcta: calcular el precio final:** Descuento = $200 \times 0.25 = 50$ Bs. Precio final = $200 - 50 = 150$ Bs.
- 💡 **Por qué pasa:** A veces calculamos el descuento y nos emocionamos con el ahorro, pero la pregunta pide lo que pagas. Para blindarte, lee dos veces: si dice '¿cuánto pagas?', resta el descuento; si dice '¿cuánto ahorras?', ese es el descuento.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si un cuaderno cuesta Bs. 40 y tiene 10% de descuento, ¿cuánto pagas?
- **Opciones:** Bs. 4 | **Bs. 36 (✓)** | Bs. 44
- **Feedback:** ¡Correcto! El descuento es Bs. 4, pero pagas Bs. 40 - 4 = Bs. 36.

- **⚡ Mini-Check adicional:** ⚡ Un producto de Bs. 100 tiene un recargo del 13% (IVA). ¿Cuánto pagas?
  - **Opciones:** Bs. 13 | **Bs. 113 (✓)** | Bs. 87

---

### 🏷️ Laboratorio Gamificado: Juego Relámpago: Descuentos y Porcentajes
- **Subtema / Descripción:** Calcula 4 descuentos rápidos de tienda sin calculadora
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `PERCENTAGES`)
- **Meta del juego:** Acierta 4 cálculos rápidos de porcentajes (**4** aciertos/victorias)
- **Resumen:** Acierta 4 cálculos rápidos de porcentajes

### Tema 5: Variación Porcentual y Hallar el 100% Original
- **Subtema:** ¿Cuánto % subió o bajó? y calcular el total inicial
- **ID:** `tema-mat-pct-variacion` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `lab-mat-porcentajes-reto`
- **Regla de Oro:** Variación % = $\frac{\text{Cambio}}{\text{Valor Inicial}} \times 100\%$.
- **Resumen base:** Para saber cuánto porcentaje subió o bajó un precio, divide el cambio entre el precio INICIAL. Y si conoces una parte (ej. 20% = 6), multiplica hasta llegar al 100%.
- **Analogía:** Si 20% de un pastel son 6 porciones, como 20% cabe 5 veces en 100%, el pastel entero tiene $6\times 5 = 30$ porciones.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en el mercado de La Paz un kilo de papa sube de Bs. 8 a Bs. 10, o cuando en una tienda de ropa hay un descuento del 30% y quieres saber el precio original, necesitas calcular variaciones porcentuales y hallar el 100%. También al comparar cuánto aumentó el pasaje de flota de Cochabamba a Santa Cruz.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si un cuaderno subió de Bs. 20 a Bs. 25, ¿por qué no puedo dividir 5 entre 25? O sea, el cambio es 5, pero ¿entre qué lo divido?"
- **Profe:** "Imagina que tienes una torta de cumpleaños y le quitas una porción. Para saber qué fracción de la torta quitaste, comparas la porción con la torta ENTERA original, no con lo que quedó. Así, el cambio siempre se compara con el valor INICIAL, como el precio antes del aumento."
- **Mateo:** "¡Ah! Entonces el denominador siempre es el precio viejo, el inicial. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica el cambio — Cambio = Valor final - Valor inicial:** Primero calcula cuánto cambió el valor: **resta el valor inicial del valor final**. Si el resultado es positivo, hubo aumento; si es negativo, disminución. Por ejemplo, de Bs. 20 a Bs. 25: $25 - 20 = 5$ Bs. de aumento.
- **2️⃣ Divide entre el valor inicial — Variación porcentual = $\frac{\text{Cambio}}{\text{Valor inicial}} \times 100\%$:** El cambio siempre se compara con el **valor inicial** (el precio antes del cambio). Divide el cambio entre el valor inicial y multiplica por 100 para obtener el porcentaje. Siguiendo el ejemplo: $\frac{5}{20} = 0.25$, y $0.25 \times 100\% = 25\%$.
- **3️⃣ Hallar el 100% a partir de un porcentaje — Si conoces una parte y su porcentaje, encuentra el total:** Si sabes que el $20\%$ de un total es 6, puedes hallar el 100% dividiendo la parte entre el porcentaje (en decimal) o multiplicando por el factor adecuado. **Método 1:** $6 \div 0.20 = 30$. **Método 2:** como $20\%$ cabe 5 veces en $100\%$, multiplicas $6 \times 5 = 30$.
- **4️⃣ Verifica con la regla de tres — Proporción: $\frac{\text{Parte}}{\text{Porcentaje}} = \frac{\text{Total}}{100}$:** Otra forma segura: si el $20\%$ es 6, entonces el $100\%$ es $x$. Planteas $\frac{6}{20} = \frac{x}{100}$. Multiplicas cruzado: $6 \times 100 = 20 \times x$, es decir $600 = 20x$, y $x = 30$. **Siempre obtienes el mismo resultado**.
- **5️⃣ Aplica a aumentos y descuentos — Variación porcentual en aumentos y descuentos:** Para un aumento: $\text{Variación} = \frac{\text{Valor final} - \text{Valor inicial}}{\text{Valor inicial}} \times 100\%$. Para un descuento: si un artículo de Bs. 80 baja a Bs. 60, el cambio es $60 - 80 = -20$ (disminución de 20). La variación es $\frac{-20}{80} \times 100\% = -25\%$, es decir, **una disminución del 25%**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Aumento del precio de un cuaderno**
> **Problema:** Un cuaderno costaba Bs. 20 y ahora cuesta Bs. 25. ¿Cuál es el porcentaje de aumento?
> 1. Paso 1: Calculamos el cambio: $25 - 20 = 5$ Bs. (aumento).
> 2. Paso 2: Dividimos el cambio entre el valor inicial: $\frac{5}{20} = 0.25$.
> 3. Paso 3: Multiplicamos por $100\%$: $0.25 \times 100\% = 25\%$.
> **Respuesta final:** El aumento fue del $25\%$.

> **🎯 Nivel Examen — Hallar el precio original con descuento**
> **Problema:** Después de un descuento del $20\%$, una salteña cuesta Bs. 12. ¿Cuál era el precio original?
> 1. Paso 1: Si el descuento es del $20\%$, el precio final es el $80\%$ del precio original. Entonces, $80\%$ del precio original = Bs. 12.
> 2. Paso 2: Convertimos $80\%$ a decimal: $0.80$. Planteamos $0.80 \times \text{original} = 12$.
> 3. Paso 3: Despejamos: $\text{original} = \frac{12}{0.80} = 15$.
> 4. Paso 4: Verificamos: $20\%$ de 15 es $0.20 \times 15 = 3$; $15 - 3 = 12$. ¡Correcto!
> **Respuesta final:** El precio original era Bs. 15.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Dividir entre el precio nuevo:** Para el cuaderno que subió de Bs. 20 a Bs. 25, calcular $\frac{5}{25} = 0.20 = 20\%$ (incorrecto).
- ✅ **Forma correcta: Dividir entre el precio inicial:** $\frac{5}{20} = 0.25 = 25\%$ (correcto).
- 💡 **Por qué pasa:** Es común pensar que el cambio se compara con el precio final porque es el que ves ahora. Pero el porcentaje de cambio siempre se basa en el valor de partida. Para blindarte, pregúntate: '¿Respecto a qué valor cambió?' La respuesta es el valor inicial.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si un producto sube de Bs. 50 a Bs. 60, ¿cuál es el porcentaje de aumento?
- **Opciones:** **$\frac{10}{50} \times 100\% = 20\%$ (✓)** | $\frac{10}{60} \times 100\% \approx 16.67\%$ | $\frac{60}{50} \times 100\% = 120\%$
- **Feedback:** ¡Exacto! El cambio es 10 y se divide entre el valor inicial 50, dando 20%.

- **⚡ Mini-Check adicional:** ⚡ Si el $30\%$ de un total es 18, ¿cuál es el total (100%)?
  - **Opciones:** 54 | **60 (✓)** | 6

---

## 6. Sistemas de Unidades

- **ID:** `camp-mat-unidades` | **Grado sugerido:** 6° Prim. a 3° Sec. | **Duración:** 4 semanas
- **Enfoque:** Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s).

### Tema 1: Escalera Métrica de Longitud
- **Subtema:** Conversiones km, hm, dam, m, dm, cm y mm
- **ID:** `tema-mat-uni-longitud` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🪜 **Abrir Escalera Métrica Interactiva** (`METRIC_STAIRS_INTERACTIVE`) — *Toca origen y destino y mira cómo salta la coma decimal*
- **Regla de Oro:** Bajar $n$ escalones = $\times 10^n$ · Subir $n$ escalones = $\div 10^n$.
- **Resumen base:** El Sistema Métrico funciona como una escalera de 7 escalones donde cada paso vale 10. Si bajas hacia unidades más pequeñas multiplicas; si subes hacia unidades más grandes divides.
- **Analogía:** Bajar escaleras da más velocidad (multiplicas ×10); subir escaleras cansa y frena (divides ÷10).

**🌍 ¿Para qué sirve en la vida real?**
Cuando viajas de La Paz a Oruro en flota, el letrero dice 'distancia: 230 km', pero el taxista cobra por metro recorrido en la ciudad. En el mercado, compras tela por metros, pero el vendedor mide con centímetros. En una carrera atlética, corres 5 km, pero el entrenador te dice que son 5000 m. ¡La escalera métrica está en todas partes!

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si voy de kilómetros a metros, ¿multiplico o divido? Me confundo porque el número se hace más grande, pero no sé si eso es correcto."
- **Profe:** "Imagina que bajas una escalera: cada escalón que bajas te da más velocidad, así que multiplicas por 10. Si subes, te cansas y frenas, así que divides entre 10. En la escalera métrica, bajar de km a m son 3 escalones: multiplicas por 10 tres veces, o sea por 1000."
- **Mateo:** "¡Ah! Entonces 1 km son 1000 m porque bajé 3 escalones y multipliqué por 1000. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La escalera métrica — Las 7 unidades de longitud en orden:** La escalera tiene 7 escalones: **km** (kilómetro), **hm** (hectómetro), **dam** (decámetro), **m** (metro), **dm** (decímetro), **cm** (centímetro) y **mm** (milímetro). Cada escalón vale **10 veces** el siguiente. El metro es el centro de la escalera.
- **2️⃣ Bajar = multiplicar — Si bajas $n$ escalones, multiplicas por $10^n$:** Bajar significa ir de una unidad **grande** a una **pequeña**. Como en 1 unidad grande caben muchas pequeñas, el número **crece**. Cada escalón que bajas multiplicas por 10. Por ejemplo, de km a m bajas 3 escalones: $10 \times 10 \times 10 = 1000$.
- **3️⃣ Subir = dividir — Si subes $n$ escalones, divides entre $10^n$:** Subir significa ir de una unidad **pequeña** a una **grande**. Como necesitas muchas unidades pequeñas para formar una grande, el número **disminuye**. Cada escalón que subes divides entre 10. Por ejemplo, de m a km subes 3 escalones: divides entre $1000$.
- **4️⃣ Contar escalones — ¿Cuántos escalones hay entre dos unidades?:** Para contar, simplemente cuenta los saltos en la escalera. De **km a m** hay 3 saltos (km→hm, hm→dam, dam→m). De **m a cm** hay 2 saltos (m→dm, dm→cm). De **mm a cm** hay 1 salto (mm→cm). ¡Siempre cuenta los escalones, no las unidades!
- **5️⃣ Regla de oro — Bajar $n$ escalones = $\times 10^n$ · Subir $n$ escalones = $\div 10^n$:** Esta es la regla que resume todo. Si bajas, multiplicas por 10 elevado al número de escalones. Si subes, divides entre 10 elevado al número de escalones. **Nunca olvides**: bajar agranda el número, subir lo achica.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir 2.5 km a metros**
> **Problema:** Convierte $2.5\text{ km}$ a metros.
> 1. Identificamos las unidades: de **km** (kilómetro) a **m** (metro).
> 2. Contamos escalones: km → hm → dam → m. Son **3 escalones** hacia abajo (bajamos).
> 3. Como bajamos 3 escalones, multiplicamos por $10^3 = 1000$.
> 4. Entonces: $2.5 \times 1000 = 2500$.
> 5. El resultado es $2500\text{ m}$.
> **Respuesta final:** $2.5\text{ km} = 2500\text{ m}$

> **🎯 Nivel Examen — Convertir 4500 cm a dam**
> **Problema:** Un estudiante debe convertir $4500\text{ cm}$ a decámetros (dam). ¿Cuál es el resultado?
> 1. Identificamos las unidades: de **cm** (centímetro) a **dam** (decámetro).
> 2. Contamos escalones: cm → dm → m → dam. Son **3 escalones** hacia arriba (subimos).
> 3. Como subimos 3 escalones, dividimos entre $10^3 = 1000$.
> 4. Entonces: $4500 \div 1000 = 4.5$.
> 5. El resultado es $4.5\text{ dam}$.
> **Respuesta final:** $4500\text{ cm} = 4.5\text{ dam}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Dividir cuando se baja de km a m:** $2.5\text{ km} \div 1000 = 0.0025\text{ m}$ (¡Incorrecto!)
- ✅ **Forma correcta: Multiplicar al bajar:** $2.5\text{ km} \times 1000 = 2500\text{ m}$
- 💡 **Por qué pasa:** Ocurre porque pensamos que 'km es más grande, entonces el número debe hacerse más pequeño'. Pero al convertir a una unidad más pequeña, necesitamos **más** unidades para cubrir la misma distancia. Para blindarte, recuerda: **bajar = multiplicar**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si conviertes $3\text{ m}$ a centímetros, ¿qué operación debes hacer?
- **Opciones:** **Multiplicar por 100 (✓)** | Dividir entre 100 | Multiplicar por 10
- **Feedback:** ¡Correcto! De m a cm bajas 2 escalones (m→dm→cm), así que multiplicas por $10^2 = 100$. $3 \times 100 = 300\text{ cm}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuántos escalones hay de hm a dm?
  - **Opciones:** 2 escalones | **3 escalones (✓)** | 4 escalones

---

### Tema 2: Masa y Capacidad (kg, g, L, mL)
- **Subtema:** Saltos rápidos de 1000 en cocina y laboratorio
- **ID:** `tema-mat-uni-masa-cap` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🪜 **Abrir Escalera Métrica Interactiva** (`METRIC_STAIRS_INTERACTIVE`) — *Toca origen y destino y mira cómo salta la coma decimal*
- **Prerrequisito:** `tema-mat-uni-longitud`
- **Regla de Oro:** $1\text{ kg} = 1000\text{ g}$ · $1\text{ g} = 1000\text{ mg}$ · $1\text{ L} = 1000\text{ mL}$.
- **Resumen base:** La misma escalera métrica sirve para gramos (masa) y litros (capacidad). En la vida diaria los saltos más usados son de 3 escalones (factor 1000).
- **Analogía:** Una botella de 1.5 litros llena exactamente 6 vasos de 250 mL porque $1.5 \times 1000 = 1500\text{ mL}$.

**🌍 ¿Para qué sirve en la vida real?**
En una salteñería de La Paz, la cocinera pesa 2 kg de carne para 20 salteñas y prepara 3 L de jigote; en el laboratorio del colegio, medimos 250 mL de agua para un experimento. Siempre usamos kg, g, L y mL, y la clave está en saltar de 1000 en 1000.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué 1 kg son 1000 g y no 100? Si 'kilo' es mil, ¿no debería ser 1000? Pero a veces veo que 1 L son 1000 mL y me confundo con los saltos."
- **Profe:** "Imagina una escalera mágica donde cada escalón multiplica o divide por 10. Para ir de gramos a kilogramos subes 3 escalones: 10, 100, 1000. Es como cambiar Bs. 1000 en monedas de Bs. 1: necesitas mil monedas para tener un billete de 1000."
- **Mateo:** "¡Ah! Entonces 'kilo' siempre es mil, y por eso 1 kg = 1000 g. Y para litros es igual: 1 L = 1000 mL. ¡Subir 3 escalones es dividir entre 1000!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La escalera métrica — Cada escalón multiplica o divide por 10:** La escalera de masa tiene: **kilogramo (kg) → hectogramo (hg) → decagramo (dag) → gramo (g) → decigramo (dg) → centigramo (cg) → miligramo (mg)**. Cada vez que **bajas un escalón multiplicas por 10**; cada vez que **subes un escalón divides entre 10**. Para capacidad es igual: **kilolitro (kL) → hectolitro (hL) → decalitro (daL) → litro (L) → decilitro (dL) → centilitro (cL) → mililitro (mL)**.
- **2️⃣ Salto de 3 escalones — De kg a g (o de L a mL) hay 3 escalones: factor 1000:** Entre **kg y g** hay tres saltos: kg → hg → dag → g. Entonces **1 kg = 10 × 10 × 10 g = 1000 g**. Igual entre **L y mL**: L → dL → cL → mL, así que **1 L = 1000 mL**. Regla de oro: **1 kg = 1000 g**, **1 g = 1000 mg**, **1 L = 1000 mL**.
- **3️⃣ Convertir de unidad grande a pequeña — Multiplicar por 1000 al bajar 3 escalones:** Si tienes **2 kg** y quieres gramos, bajas 3 escalones: multiplicas por 1000. **2 × 1000 = 2000 g**. Si tienes **1.5 L** y quieres mL: **1.5 × 1000 = 1500 mL**. Multiplicar por 1000 es correr la coma tres lugares a la derecha (si no hay coma, agregas tres ceros).
- **4️⃣ Convertir de unidad pequeña a grande — Dividir entre 1000 al subir 3 escalones:** Si tienes **750 mL** y quieres litros, subes 3 escalones: divides entre 1000. **750 ÷ 1000 = 0.75 L**. Dividir entre 1000 es correr la coma tres lugares a la izquierda (si no hay coma, se agregan ceros a la izquierda).
- **5️⃣ La trampa del 100 — 'Kilo' siempre significa mil, no cien:** El prefijo **kilo** significa **1000**, no 100. Entre kg y g hay **tres** escalones, no dos. Por eso **1 kg = 1000 g** y nunca 100 g. Para blindarte, cuenta los escalones en voz alta: kg → hg → dag → g son **tres saltos**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir 750 mL a litros**
> **Problema:** Convierte $750\text{ mL}$ a litros.
> 1. Identificamos: vamos de **mL** (pequeña) a **L** (grande), subimos 3 escalones: mL → cL → dL → L.
> 2. Subir 3 escalones significa **dividir entre 1000**: $750 \div 1000$.
> 3. Calculamos: $750 \div 1000 = 0.75$.
> 4. Entonces $750\text{ mL} = 0.75\text{ L}$.
> **Respuesta final:** $750\text{ mL} = 0.75\text{ L}$

> **🎯 Nivel Examen — Receta de salteñas: convertir y sumar**
> **Problema:** Una receta pide $2\text{ kg}$ de carne y $500\text{ g}$ de cebolla. ¿Cuántos gramos en total se necesitan?
> 1. Convertimos $2\text{ kg}$ a gramos: bajamos 3 escalones (kg → hg → dag → g), multiplicamos por 1000: $2 \times 1000 = 2000\text{ g}$.
> 2. La cebolla ya está en gramos: $500\text{ g}$.
> 3. Sumamos: $2000\text{ g} + 500\text{ g} = 2500\text{ g}$.
> 4. Total: $2500\text{ g}$.
> **Respuesta final:** $2500\text{ g}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: usar factor 100 entre kg y g:** $1\text{ kg} = 100\text{ g}$ (incorrecto)
- ✅ **Forma correcta: factor 1000:** $1\text{ kg} = 1000\text{ g}$
- 💡 **Por qué pasa:** Confundimos 'kilo' con 'cien' o contamos solo dos escalones. Para blindarte, recuerda que **kilo = 1000** y que entre kg y g hay **tres** saltos: kg → hg → dag → g.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuántos mililitros hay en $1.5\text{ L}$?
- **Opciones:** $150\text{ mL}$ | **$1500\text{ mL}$ (✓)** | $15\text{ mL}$
- **Feedback:** ¡Exacto! De L a mL bajas 3 escalones y multiplicas por 1000: $1.5 \times 1000 = 1500\text{ mL}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuántos kilogramos hay en $2500\text{ g}$?
  - **Opciones:** **$2.5\text{ kg}$ (✓)** | $25\text{ kg}$ | $0.25\text{ kg}$

---

### 🪜 Laboratorio Gamificado: Laboratorio: Escalera Métrica Interactiva
- **Subtema / Descripción:** Sube y baja escalones (km–mm, kg–g, L–mL) moviendo la coma
- **Juego / Motor usado:** `METRIC_STAIRS` (Herramienta: `METRIC_STAIRS_INTERACTIVE`)
- **Meta del juego:** Completa 3 conversiones exactas en la escalera métrica (**3** aciertos/victorias)
- **Resumen:** Completa 3 conversiones exactas en la escalera métrica

### Tema 4: Conversiones de Tiempo (Base 60)
- **Subtema:** Horas, minutos, segundos y decimales de hora
- **ID:** `tema-mat-uni-tiempo` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🪜 **Abrir Escalera Métrica Interactiva** (`METRIC_STAIRS_INTERACTIVE`) — *Toca origen y destino y mira cómo salta la coma decimal*
- **Prerrequisito:** `lab-mat-unidades-escalera`
- **Regla de Oro:** $1\text{ día} = 24\text{ h}$ · $1\text{ h} = 60\text{ min} = 3600\text{ s}$.
- **Resumen base:** El tiempo NO usa base 10 sino base 60 (sistema sexagesimal). Por eso media hora ($0.5\text{ h}$) son 30 minutos y 1 hora tiene 3600 segundos.
- **Analogía:** El reloj tiene 60 rayitas: cuando la manecilla da media vuelta (0.5) marca 30, no 50.

**🌍 ¿Para qué sirve en la vida real?**
Cuando viajas en flota de La Paz a Cochabamba, el horario dice 7.5 horas, pero ¿cuántos minutos son? En la cocina, una receta pide hornear 1.25 horas y necesitas saber si son 1 hora y 15 minutos o 1 hora y 25 minutos. En el celular, los planes de datos se miden en segundos y minutos, y entender la base 60 te evita errores costosos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si mi reloj marca 1.5 horas, ¿eso es 1 hora y 50 minutos? Porque 0.5 es la mitad de 1, y la mitad de 100 es 50..."
- **Profe:** "Mateo, el tiempo no se mide en base 10 sino en base 60, como un reloj de 60 rayitas. Media vuelta de la manecilla (0.5) no son 50 rayitas, sino 30, porque la mitad de 60 es 30. Es como una pizza de 60 porciones: si comes la mitad, comes 30 porciones, no 50."
- **Mateo:** "¡Ah! Entonces 0.5 horas son 30 minutos, no 50. ¡El reloj tiene 60 rayitas, no 100!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Base 60 — El tiempo usa base 60: $1\text{ h} = 60\text{ min}$ y $1\text{ min} = 60\text{ s}$:** A diferencia de los números decimales (base 10), el tiempo se divide en 60 partes. Por eso, **una hora tiene 60 minutos** y **un minuto tiene 60 segundos**. Esta es la regla de oro: $1\text{ día} = 24\text{ h}$, $1\text{ h} = 60\text{ min}$, $1\text{ min} = 60\text{ s}$.
- **2️⃣ Horas a minutos — Para convertir horas a minutos, multiplica por 60:** Si tienes $x$ horas, cada hora son 60 minutos, así que multiplicas: $x \times 60 = \text{minutos}$. Por ejemplo, $2\text{ h} = 2 \times 60 = 120\text{ min}$. **Siempre multiplica por 60** cuando vas de una unidad mayor a una menor.
- **3️⃣ Decimales de hora — La parte decimal de una hora se multiplica por 60 para obtener minutos:** Si tienes $2.5\text{ h}$, separa la parte entera y la decimal: $2\text{ h}$ y $0.5\text{ h}$. La parte entera son $2\text{ h}$. La parte decimal $0.5\text{ h}$ se convierte multiplicando por 60: $0.5 \times 60 = 30\text{ min}$. Entonces $2.5\text{ h} = 2\text{ h} + 30\text{ min} = 150\text{ min}$.
- **4️⃣ Minutos a segundos — Para convertir minutos a segundos, multiplica por 60:** Cada minuto tiene 60 segundos. Si tienes $y$ minutos, multiplicas: $y \times 60 = \text{segundos}$. Por ejemplo, $3\text{ min} = 3 \times 60 = 180\text{ s}$. **Otra vez, multiplica por 60** al pasar de mayor a menor.
- **5️⃣ Horas a segundos — Para convertir horas a segundos, multiplica por 3600:** Como $1\text{ h} = 60\text{ min}$ y $1\text{ min} = 60\text{ s}$, entonces $1\text{ h} = 60 \times 60 = 3600\text{ s}$. Para convertir $z$ horas a segundos: $z \times 3600$. Por ejemplo, $2\text{ h} = 2 \times 3600 = 7200\text{ s}$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir 2.5 horas a minutos**
> **Problema:** Convierte $2.5\text{ h}$ a minutos.
> 1. Separamos la parte entera y decimal: $2.5\text{ h} = 2\text{ h} + 0.5\text{ h}$.
> 2. Convertimos la parte entera: $2\text{ h} \times 60 = 120\text{ min}$.
> 3. Convertimos la parte decimal: $0.5\text{ h} \times 60 = 30\text{ min}$.
> 4. Sumamos: $120\text{ min} + 30\text{ min} = 150\text{ min}$.
> **Respuesta final:** $2.5\text{ h} = 150\text{ min}$

> **🎯 Nivel Examen — Viaje en flota: 3.75 horas a horas y minutos**
> **Problema:** Un viaje en flota de La Paz a Cochabamba dura $3.75\text{ h}$. ¿Cuántas horas y minutos son?
> 1. Separamos: $3.75\text{ h} = 3\text{ h} + 0.75\text{ h}$.
> 2. La parte entera son $3\text{ h}$.
> 3. Convertimos $0.75\text{ h}$ a minutos: $0.75 \times 60 = 45\text{ min}$ (porque $0.75 = \frac{3}{4}$ y $\frac{3}{4} \times 60 = 45$).
> 4. Entonces el viaje dura $3\text{ h} + 45\text{ min} = 3\text{ h } 45\text{ min}$.
> **Respuesta final:** $3.75\text{ h} = 3\text{ h } 45\text{ min}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Creer que 1.5 horas son 1 hora y 50 minutos:** $1.5\text{ h} \neq 1\text{ h } 50\text{ min}$ (incorrecto)
- ✅ **Forma correcta: 1.5 horas son 1 hora y 30 minutos:** $1.5\text{ h} = 1\text{ h} + 0.5\text{ h} = 1\text{ h} + (0.5 \times 60)\text{ min} = 1\text{ h } 30\text{ min}$
- 💡 **Por qué pasa:** Ocurre porque estamos acostumbrados a la base 10: pensamos que 0.5 es la mitad de 100, es decir 50. Pero en tiempo, 0.5 es la mitad de 60, o sea 30. Para blindarte, recuerda: **la parte decimal de una hora siempre se multiplica por 60** para obtener minutos.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuántos minutos son $0.25\text{ h}$?
- **Opciones:** 25 minutos | **15 minutos (✓)** | 30 minutos
- **Feedback:** ¡Exacto! $0.25 \times 60 = 15$ minutos. $0.25$ es un cuarto de hora, y un cuarto de 60 es 15.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuántos segundos hay en $2\text{ min}$?
  - **Opciones:** **120 segundos (✓)** | 200 segundos | 60 segundos

---

### Tema 5: Superficie (m²) y Volumen (m³ ↔ L)
- **Subtema:** Escalones al cuadrado (×100) y al cubo (×1000)
- **ID:** `tema-mat-uni-area-vol` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🪜 **Abrir Escalera Métrica Interactiva** (`METRIC_STAIRS_INTERACTIVE`) — *Toca origen y destino y mira cómo salta la coma decimal*
- **Prerrequisito:** `tema-mat-uni-tiempo`
- **Regla de Oro:** $1\text{ m}^2 = 10\,000\text{ cm}^2$ · $1\text{ m}^3 = 1000\text{ L}$ · $1\text{ L} = 1000\text{ cm}^3$.
- **Resumen base:** En áreas ($\text{m}^2$) cada escalón vale $10^2 = 100$. En volúmenes ($\text{m}^3$) cada escalón vale $10^3 = 1000$. Y el puente mágico con litros es: $1\text{ m}^3 = 1000\text{ L}$.
- **Analogía:** Un cubo de 1 metro × 1 metro × 1 metro (tanque de agua) guarda exactamente 1000 botellas de 1 litro.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras un terreno en Bolivia, el precio se calcula por metro cuadrado ($\text{m}^2$). Y cuando llenas un tanque de agua o compras una gaseosa, hablamos de litros ($\text{L}$), que se conectan con el volumen en metros cúbicos ($\text{m}^3$).

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si un metro tiene 100 centímetros, ¿por qué un metro cuadrado no tiene 100 centímetros cuadrados? ¡No entiendo!"
- **Profe:** "Imagina que un metro cuadrado es un cuadrado de 1 m por 1 m. Si lo divides en cuadraditos de 1 cm por 1 cm, necesitas 100 en cada lado, y como es largo por ancho, son $100 \times 100 = 10\,000$ cuadraditos. Es como una cancha de fútbol: si cada lado se multiplica por 100, el área se multiplica por $100^2$."
- **Mateo:** "¡Ah! ¡Entonces un metro cuadrado tiene 10,000 centímetros cuadrados, no 100! ¡Es como una pizza que se corta en 100 pedacitos por lado!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entendiendo el área y el volumen — Área = largo × ancho; Volumen = largo × ancho × alto:** El **área** mide superficie (como el piso de una cancha) y se expresa en unidades cuadradas ($\text{m}^2$, $\text{cm}^2$). El **volumen** mide espacio ocupado (como el agua en un tanque) y se expresa en unidades cúbicas ($\text{m}^3$, $\text{cm}^3$).
- **2️⃣ Escalones al cuadrado: ×100 — De $\text{m}^2$ a $\text{cm}^2$: multiplicar por $100^2 = 10\,000$:** Como $1\text{ m} = 100\text{ cm}$, un cuadrado de $1\text{ m} \times 1\text{ m}$ tiene $100\text{ cm} \times 100\text{ cm} = 10\,000\text{ cm}^2$. Por eso, para convertir de $\text{m}^2$ a $\text{cm}^2$ se multiplica por $10\,000$, y para volver se divide entre $10\,000$.
- **3️⃣ Escalones al cubo: ×1000 — De $\text{m}^3$ a $\text{cm}^3$: multiplicar por $100^3 = 1\,000\,000$:** Un cubo de $1\text{ m}$ por lado tiene $100\text{ cm}$ por lado. Su volumen es $100 \times 100 \times 100 = 1\,000\,000\text{ cm}^3$. Así, $1\text{ m}^3 = 1\,000\,000\text{ cm}^3$. Para convertir de $\text{m}^3$ a $\text{cm}^3$ se multiplica por $1\,000\,000$.
- **4️⃣ El puente mágico: litros y metros cúbicos — $1\text{ m}^3 = 1000\text{ L}$ y $1\text{ L} = 1000\text{ cm}^3$:** Un tanque cúbico de $1\text{ m}$ de lado puede guardar exactamente $1000$ botellas de $1$ litro. Por eso, $1\text{ m}^3 = 1000\text{ L}$. Además, como $1\text{ L}$ ocupa $1000\text{ cm}^3$, tenemos $1\text{ L} = 1000\text{ cm}^3$.
- **5️⃣ Conversiones combinadas — De $\text{m}^3$ a litros y a $\text{cm}^3$:** Para pasar de $\text{m}^3$ a litros, multiplica por $1000$. Para pasar de litros a $\text{cm}^3$, multiplica por $1000$. Si quieres de $\text{m}^3$ a $\text{cm}^3$, multiplica por $1\,000\,000$ (o por $1000$ dos veces: primero a litros y luego a $\text{cm}^3$).

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir área: de $\text{m}^2$ a $\text{cm}^2$**
> **Problema:** Convierte $2.5\text{ m}^2$ a centímetros cuadrados.
> 1. Sabemos que $1\text{ m}^2 = 10\,000\text{ cm}^2$.
> 2. Multiplicamos: $2.5 \times 10\,000 = 25\,000$.
> 3. Entonces, $2.5\text{ m}^2 = 25\,000\text{ cm}^2$.
> **Respuesta final:** $25\,000\text{ cm}^2$

> **🎯 Nivel Examen — Volumen y capacidad: de $\text{m}^3$ a litros y $\text{cm}^3$**
> **Problema:** Un tanque de agua tiene un volumen de $3.5\text{ m}^3$. ¿Cuántos litros de agua puede almacenar? ¿Y cuántos centímetros cúbicos?
> 1. Para convertir a litros: $1\text{ m}^3 = 1000\text{ L}$, entonces $3.5 \times 1000 = 3500\text{ L}$.
> 2. Para convertir a centímetros cúbicos: $1\text{ m}^3 = 1\,000\,000\text{ cm}^3$, entonces $3.5 \times 1\,000\,000 = 3\,500\,000\text{ cm}^3$.
> 3. También podemos hacerlo en dos pasos: $3.5\text{ m}^3 = 3500\text{ L}$ y como $1\text{ L} = 1000\text{ cm}^3$, $3500 \times 1000 = 3\,500\,000\text{ cm}^3$.
> **Respuesta final:** $3500\text{ L}$ y $3\,500\,000\text{ cm}^3$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: confundir escalones lineales con cuadráticos:** Decir que $1\text{ m}^2 = 100\text{ cm}^2$ (¡Falso!)
- ✅ **Forma correcta: elevar el factor al cuadrado:** $1\text{ m}^2 = (100\text{ cm})^2 = 100^2\text{ cm}^2 = 10\,000\text{ cm}^2$
- 💡 **Por qué pasa:** Es común pensar que como $1\text{ m} = 100\text{ cm}$, solo se multiplica por 100. Pero el área es bidimensional: hay que multiplicar por 100 dos veces (largo y ancho). Para blindarte, recuerda: **si la unidad está al cuadrado, el factor también se eleva al cuadrado**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuántos centímetros cuadrados hay en $1\text{ m}^2$?
- **Opciones:** $100\text{ cm}^2$ | **$10\,000\text{ cm}^2$ (✓)** | $1\,000\text{ cm}^2$
- **Feedback:** ¡Exacto! $1\text{ m}^2 = (100\text{ cm})^2 = 10\,000\text{ cm}^2$. ¡Muy bien!

- **⚡ Mini-Check adicional:** ⚡ Si un tanque tiene $2\text{ m}^3$, ¿cuántos litros contiene?
  - **Opciones:** $200\text{ L}$ | **$2000\text{ L}$ (✓)** | $20\,000\text{ L}$

---

### Tema 6: Velocidad (km/h ↔ m/s) y Sistema Inglés
- **Subtema:** El factor mágico 3.6 y pulgadas a centímetros
- **ID:** `tema-mat-uni-velocidad` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🪜 **Abrir Escalera Métrica Interactiva** (`METRIC_STAIRS_INTERACTIVE`) — *Toca origen y destino y mira cómo salta la coma decimal*
- **Prerrequisito:** `tema-mat-uni-area-vol`
- **Regla de Oro:** $\text{km/h} \xrightarrow{\div 3.6} \text{m/s}$ · $\text{m/s} \xrightarrow{\times 3.6} \text{km/h}$ · $1\text{ pulg} = 2.54\text{ cm}$.
- **Resumen base:** Para pasar de km/h a m/s divide entre 3.6 (y multiplica por 3.6 para volver). En el sistema inglés, recuerda que 1 pulgada equivale a 2.54 cm.
- **Analogía:** El número 3.6 sale de simplificar 3600 segundos entre 1000 metros: te ahorra 3 pasos en Física.

**🌍 ¿Para qué sirve en la vida real?**
Cuando viajas en flota de La Paz a Cochabamba, el letrero dice que el bus va a 80 km/h, pero en Física necesitas saber cuántos metros recorre por segundo. También cuando compras un celular o una pantalla, el tamaño se da en pulgadas y necesitas convertirlo a centímetros para saber si cabe en tu mochila.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué para pasar de km/h a m/s tengo que dividir entre 3.6? ¿No sería más fácil multiplicar?"
- **Profe:** "Imagina que tienes 3600 segundos en una hora y 1000 metros en un kilómetro. Al dividir 3600 entre 1000 obtienes 3.6, que es el número de veces que 1 m/s cabe en 1 km/h. Es como cambiar un billete de 100 Bs por monedas de 10 Bs: recibes más monedas, pero cada una vale menos."
- **Mateo:** "¡Ah! Entonces 3.6 es como el tipo de cambio entre km/h y m/s, y por eso al pasar a m/s el número se hace más pequeño."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ El porqué del 3.6 — De km/h a m/s: dividir entre 3.6:** Para convertir $1\text{ km/h}$ a $\text{m/s}$, escribimos $1\text{ km} = 1000\text{ m}$ y $1\text{ h} = 3600\text{ s}$. Entonces $1\text{ km/h} = \frac{1000\text{ m}}{3600\text{ s}} = \frac{1000}{3600}\text{ m/s}$. Simplificamos: $\frac{1000}{3600} = \frac{10}{36} = \frac{5}{18} \approx 0.2777...\text{ m/s}$. Pero es más práctico usar el factor $3.6$: $1\text{ km/h} = \frac{1}{3.6}\text{ m/s}$. Por eso, para pasar de km/h a m/s **dividimos entre 3.6**.
- **2️⃣ De m/s a km/h: multiplicar por 3.6 — El camino de regreso:** Si $1\text{ km/h} = \frac{1}{3.6}\text{ m/s}$, entonces multiplicando ambos lados por $3.6$ obtenemos $3.6\text{ km/h} = 1\text{ m/s}$. Así, para convertir de m/s a km/h **multiplicamos por 3.6**. Ejemplo: $20\text{ m/s} \times 3.6 = 72\text{ km/h}$.
- **3️⃣ Sistema inglés: pulgadas a centímetros — 1 pulgada = 2.54 cm:** El sistema inglés usa pulgadas, pies, millas. Para convertir pulgadas a centímetros, multiplicamos por $2.54$. Por ejemplo, una pantalla de $6\text{ pulgadas}$ mide $6 \times 2.54 = 15.24\text{ cm}$. Para convertir centímetros a pulgadas, dividimos entre $2.54$.
- **4️⃣ Otras conversiones útiles del sistema inglés — Pies, yardas y millas:** Recuerda: $1\text{ pie} = 30.48\text{ cm}$, $1\text{ yarda} = 91.44\text{ cm}$, $1\text{ milla} = 1.60934\text{ km}$. Para convertir millas a kilómetros, multiplicamos por $1.60934$; para kilómetros a millas, dividimos entre $1.60934$.
- **5️⃣ Verificación con un ejemplo completo — Convertir 90 km/h a m/s y luego a pulgadas por segundo:** Primero: $90\text{ km/h} \div 3.6 = 25\text{ m/s}$. Luego, $25\text{ m/s} = 2500\text{ cm/s}$. Para pasar a pulgadas por segundo, dividimos entre $2.54$: $2500 \div 2.54 \approx 984.25\text{ pulg/s}$. Así comprobamos que las conversiones son coherentes.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir 72 km/h a m/s**
> **Problema:** Un bus viaja a $72\text{ km/h}$. ¿Cuál es su velocidad en $\text{m/s}$?
> 1. Usamos la regla: para pasar de km/h a m/s, dividimos entre $3.6$.
> 2. $72 \div 3.6 = 20$.
> 3. Por lo tanto, $72\text{ km/h} = 20\text{ m/s}$.
> **Respuesta final:** $20\text{ m/s}$

> **🎯 Nivel Examen — Velocidad en m/s y conversión a pulgadas por segundo**
> **Problema:** Un ciclista va a $36\text{ km/h}$. ¿Cuál es su velocidad en $\text{m/s}$ y en pulgadas por segundo? (1 pulgada = 2.54 cm)
> 1. Convertimos km/h a m/s: $36 \div 3.6 = 10\text{ m/s}$.
> 2. Convertimos m/s a cm/s: $10\text{ m/s} = 10 \times 100\text{ cm/s} = 1000\text{ cm/s}$.
> 3. Convertimos cm/s a pulg/s: $1000 \div 2.54 \approx 393.7008\text{ pulg/s}$.
> 4. Redondeamos a dos decimales: $393.70\text{ pulg/s}$.
> **Respuesta final:** $10\text{ m/s} \approx 393.70\text{ pulg/s}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: multiplicar por 3.6 en lugar de dividir:** $72\text{ km/h} \times 3.6 = 259.2\text{ m/s}$ (¡imposible! Un avión supersónico va a ~340 m/s)
- ✅ **Forma correcta: dividir entre 3.6:** $72\text{ km/h} \div 3.6 = 20\text{ m/s}$
- 💡 **Por qué pasa:** Confundimos la dirección de la conversión. Recuerda: al pasar de km/h a m/s, el número debe hacerse más pequeño porque 1 m/s es más rápido que 1 km/h. Si el resultado es mayor, algo anda mal.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el factor para convertir de km/h a m/s?
- **Opciones:** Multiplicar por 3.6 | **Dividir entre 3.6 (✓)** | Multiplicar por 2.54
- **Feedback:** ¡Exacto! Para pasar de km/h a m/s dividimos entre 3.6 porque 1 m/s equivale a 3.6 km/h.

- **⚡ Mini-Check adicional:** ⚡ Si una pantalla mide 5 pulgadas, ¿cuántos centímetros mide?
  - **Opciones:** 5 cm | **12.7 cm (✓)** | 2.54 cm

---

## 7. Regla de Tres y Proporcionalidad

- **ID:** `camp-mat-regla-tres` | **Grado sugerido:** 1° a 3° Sec. | **Duración:** 4 semanas
- **Enfoque:** Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas.

### Tema 1: Razones y Proporciones
- **Subtema:** Igualdad de razones y producto cruzado
- **ID:** `tema-mat-r3-razones` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Regla de Oro:** $\frac{a}{b} = \frac{c}{d} \iff a \cdot d = b \cdot c$.
- **Resumen base:** Una razón compara dos cantidades mediante división ($a/b$). Dos razones iguales forman una proporción y siempre cumplen la regla del producto cruzado.
- **Analogía:** Si para 1 jarra de limonada usas 2 limones, para 3 jarras usas 6 limones: mantienen el mismo sabor.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas en la feria, si 3 salteñas cuestan Bs. 15, ¿cuánto costarán 5 salteñas? Las razones y proporciones te permiten calcularlo sin adivinar. También se usan al ajustar recetas de limonada para una fiesta o al comparar distancias en un viaje en flota.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo $\frac{3}{5} = \frac{12}{x}$, ¿por qué no puedo simplemente sumar 9 arriba y abajo para que el 3 se convierta en 12? O sea, $3+9=12$ y $5+9=14$, entonces $x=14$. ¿No es más fácil?"
- **Profe:** "Mateo, las proporciones son como una receta de limonada: si duplicas los limones pero no el agua, el sabor cambia. Para mantener el mismo sabor, debes multiplicar ambos ingredientes por el mismo número, no sumar. Es como una balanza: si multiplicas un lado por 4, el otro también debe multiplicarse por 4 para que siga equilibrada."
- **Mateo:** "¡Ah! Entonces si arriba multiplico por 4, abajo también debo multiplicar por 4. ¡No sumar!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es una razón? — Razón: comparar dos cantidades por división:** Una razón es el cociente entre dos cantidades. Si en una cancha hay 4 jugadores y 6 pelotas, la razón jugadores/pelotas es $\frac{4}{6}$, que se puede simplificar a $\frac{2}{3}$. **Siempre se escribe como fracción** y nos dice cuántas veces una cantidad contiene a la otra.
- **2️⃣ Proporción: igualdad de razones — Proporción: dos razones iguales:** Una proporción es una igualdad entre dos razones: $\frac{a}{b} = \frac{c}{d}$. Por ejemplo, $\frac{2}{3} = \frac{4}{6}$ porque ambas razones valen lo mismo ($0.666...$). **El signo igual indica que las dos fracciones representan la misma relación**.
- **3️⃣ Producto cruzado: la regla de oro — Producto cruzado: $\frac{a}{b} = \frac{c}{d} \iff a \cdot d = b \cdot c$:** Si multiplicas el numerador de una fracción por el denominador de la otra, obtienes el mismo resultado que al revés. Esto se llama **producto cruzado** y es la herramienta clave para resolver proporciones. Por ejemplo, en $\frac{2}{3} = \frac{4}{6}$, $2 \cdot 6 = 12$ y $3 \cdot 4 = 12$. ¡Ambos lados son iguales!
- **4️⃣ Resolver una proporción — Despejar la incógnita usando producto cruzado:** Para encontrar un valor desconocido en una proporción, aplicamos producto cruzado y luego despejamos. Si $\frac{3}{5} = \frac{12}{x}$, entonces $3 \cdot x = 5 \cdot 12$. Calculamos $5 \cdot 12 = 60$, así que $3x = 60$. Dividimos ambos lados entre 3: $x = \frac{60}{3} = 20$. **Siempre verifica multiplicando en cruz el resultado**.
- **5️⃣ ¿Por qué no sumar? — Las proporciones son multiplicativas, no aditivas:** Si sumas el mismo número arriba y abajo, cambias la razón. Por ejemplo, $\frac{3}{5} = 0.6$, pero $\frac{3+9}{5+9} = \frac{12}{14} \approx 0.857$, que no es igual. **Para mantener la igualdad, debes multiplicar (o dividir) ambos términos por el mismo número**. Así, $\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}$, y $x=20$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Encontrar el valor de x en una proporción simple**
> **Problema:** Resuelve la proporción: $\frac{2}{7} = \frac{8}{x}$.
> 1. Aplicamos producto cruzado: $2 \cdot x = 7 \cdot 8$.
> 2. Calculamos $7 \cdot 8 = 56$, entonces $2x = 56$.
> 3. Dividimos ambos lados entre 2: $x = \frac{56}{2} = 28$.
> 4. Verificamos: $\frac{2}{7} = \frac{8}{28}$ porque $2 \cdot 28 = 56$ y $7 \cdot 8 = 56$. ¡Correcto!
> **Respuesta final:** $x = 28$

> **🎯 Nivel Examen — Problema de la vida real con trampa**
> **Problema:** En una feria, 4 empanadas cuestan Bs. 20. ¿Cuánto costarán 7 empanadas? Si un estudiante sumó Bs. 3 al precio y 3 empanadas más, ¿obtendría el precio correcto? Explica.
> 1. Planteamos la proporción: $\frac{4 \text{ empanadas}}{20 \text{ Bs.}} = \frac{7 \text{ empanadas}}{x \text{ Bs.}}$.
> 2. Producto cruzado: $4 \cdot x = 20 \cdot 7$.
> 3. Calculamos $20 \cdot 7 = 140$, entonces $4x = 140$.
> 4. Dividimos entre 4: $x = \frac{140}{4} = 35$ Bs.
> 5. El estudiante que sumó Bs. 3 al precio (20+3=23) y 3 empanadas más (4+3=7) obtendría $\frac{7}{23} \approx 0.304$, mientras que la razón original es $\frac{4}{20} = 0.2$. No son iguales, así que el precio correcto es Bs. 35, no Bs. 23.
> **Respuesta final:** $x = 35$ Bs. La suma no funciona porque las proporciones son multiplicativas.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Sumar el mismo número arriba y abajo:** $\frac{3}{5} = \frac{12}{x} \Rightarrow$ sumar 9: $\frac{3+9}{5+9} = \frac{12}{14} \Rightarrow x=14$. Pero $\frac{3}{5}=0.6$ y $\frac{12}{14}\approx0.857$, ¡no son iguales!
- ✅ **Forma correcta: Multiplicar por el mismo factor:** $\frac{3}{5} = \frac{12}{x} \Rightarrow$ producto cruzado: $3x = 5 \cdot 12 = 60 \Rightarrow x = \frac{60}{3} = 20$. Verificación: $\frac{3}{5} = \frac{12}{20} = 0.6$.
- 💡 **Por qué pasa:** Es tentador sumar porque parece más fácil, pero las proporciones comparan mediante multiplicación. Para blindarte, siempre verifica con el producto cruzado: si $a \cdot d = b \cdot c$, entonces la proporción es correcta.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si $\frac{5}{8} = \frac{15}{x}$, ¿cuál es el valor de $x$?
- **Opciones:** $x = 18$ | **$x = 24$ (✓)** | $x = 20$
- **Feedback:** ¡Exacto! Aplicaste producto cruzado: $5x = 8 \cdot 15 = 120$, entonces $x = 120/5 = 24$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál de las siguientes es una proporción correcta?
  - **Opciones:** $\frac{2}{3} = \frac{4}{9}$ | **$\frac{2}{3} = \frac{6}{9}$ (✓)** | $\frac{2}{3} = \frac{5}{6}$

---

### Tema 2: Regla de Tres Simple Directa
- **Subtema:** Cuando ambas magnitudes suben o bajan juntas
- **ID:** `tema-mat-r3-directa` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-r3-razones`
- **Regla de Oro:** Directa (+ → +): multiplica en CRUZ y divide entre el término opuesto a $x$.
- **Resumen base:** Dos magnitudes son directas si al doble de una le corresponde el doble de la otra (cuadernos y costo, gasolina y kilómetros). Se resuelve multiplicando en cruz.
- **Analogía:** Si compras el triple de pasajes, pagas el triple de bolivianos.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras cuadernos en la feria de tu ciudad, si llevas el doble de cuadernos pagas el doble de bolivianos. Lo mismo pasa al calcular cuánta gasolina necesitas para un viaje en flota: más kilómetros recorridos, más litros de gasolina. La regla de tres simple directa te permite resolver estas situaciones cotidianas en segundos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si 4 cuadernos cuestan Bs. 48, ¿cómo hago para saber cuánto cuestan 7 cuadernos? ¿Multiplico 4 por 7 y luego...?"
- **Profe:** "Imagina que cada cuaderno es un pasaje de flota. Si compras el triple de pasajes, pagas el triple de bolivianos. Esa es la regla de tres directa: las magnitudes suben o bajan juntas, como dos amigos que siempre caminan al mismo ritmo."
- **Mateo:** "¡Ah! Entonces si compro más cuadernos, pago más, y puedo usar la multiplicación en cruz para encontrar el valor que falta."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica las magnitudes — ¿Qué magnitudes están relacionadas?:** Primero reconoce las dos magnitudes: por ejemplo, **cantidad de cuadernos** y **costo en bolivianos**. Verifica que sean **directamente proporcionales**: si compras más cuadernos, el costo aumenta en la misma proporción. Si una sube y la otra baja, no es directa.
- **2️⃣ Ordena los datos en una tabla — Coloca los valores en dos columnas:** Escribe una tabla con las magnitudes en columnas. En la primera fila pon la pareja de datos conocida: $4$ cuadernos $\rightarrow$ Bs. $48$. En la segunda fila, el valor que quieres hallar: $7$ cuadernos $\rightarrow$ $x$ bolivianos. **Asegúrate de que las unidades sean las mismas en cada columna** (por ejemplo, no mezcles kg con gramos).
- **3️⃣ Multiplica en cruz — La regla de oro: multiplica en cruz:** Como las magnitudes son directas, los productos cruzados son iguales: $4 \times x = 7 \times 48$. Multiplica los números conocidos: $7 \times 48 = 336$. Entonces la ecuación queda $4x = 336$.
- **4️⃣ Despeja la incógnita — Divide entre el término que acompaña a $x$:** Para dejar sola a $x$, divide ambos lados entre $4$: $x = \frac{336}{4}$. Realiza la división: $336 \div 4 = 84$. Así, $x = 84$ bolivianos.
- **5️⃣ Verifica la respuesta — Comprueba con la proporción:** Revisa si tiene sentido: si $4$ cuadernos cuestan Bs. $48$, cada cuaderno cuesta $48 \div 4 = 12$ bolivianos. Entonces $7$ cuadernos costarán $7 \times 12 = 84$ bolivianos. **¡Coincide!** La respuesta es correcta.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Costo de empanadas**
> **Problema:** Si 3 empanadas cuestan Bs. 6, ¿cuánto costarán 5 empanadas?
> 1. Identificamos las magnitudes: cantidad de empanadas y costo en bolivianos. Son directamente proporcionales porque a más empanadas, mayor costo.
> 2. Ordenamos los datos en una tabla: $3$ empanadas $\rightarrow$ Bs. $6$; $5$ empanadas $\rightarrow$ $x$ bolivianos.
> 3. Multiplicamos en cruz: $3 \times x = 5 \times 6$. Calculamos $5 \times 6 = 30$, entonces $3x = 30$.
> 4. Despejamos $x$: $x = \frac{30}{3} = 10$.
> **Respuesta final:** $x = 10$ bolivianos.

> **🎯 Nivel Examen — Viaje en flota y gasolina**
> **Problema:** Un automóvil recorre 120 km con 8 litros de gasolina. ¿Cuántos litros necesitará para recorrer 300 km?
> 1. Las magnitudes son distancia (km) y consumo de gasolina (litros). Son directamente proporcionales: a más distancia, más gasolina.
> 2. Organizamos los datos: $120$ km $\rightarrow$ $8$ litros; $300$ km $\rightarrow$ $x$ litros.
> 3. Multiplicamos en cruz: $120 \times x = 300 \times 8$. Calculamos $300 \times 8 = 2400$, entonces $120x = 2400$.
> 4. Despejamos $x$: $x = \frac{2400}{120} = 20$.
> 5. Verificamos: el consumo por km es $8 \div 120 = \frac{1}{15}$ litros/km. Para 300 km: $300 \times \frac{1}{15} = 20$ litros. ¡Correcto!
> **Respuesta final:** $x = 20$ litros.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: mezclar unidades:** Si 2 kg de arroz cuestan Bs. 10, ¿cuánto costarán 500 g? (Error: poner 500 g en la misma columna que kg y multiplicar en cruz sin convertir: $2 \times x = 500 \times 10$).
- ✅ **Forma correcta: convertir a la misma unidad:** Convertimos 500 g a kg: $500\text{ g} = 0.5\text{ kg}$. Luego: $2$ kg $\rightarrow$ Bs. $10$; $0.5$ kg $\rightarrow$ $x$. Multiplicamos en cruz: $2x = 0.5 \times 10 = 5$, entonces $x = \frac{5}{2} = 2.5$ bolivianos.
- 💡 **Por qué pasa:** Es común olvidar que las magnitudes deben estar en las mismas unidades para que la proporción funcione. Para blindarte, antes de multiplicar en cruz, revisa que ambas columnas tengan unidades coherentes; si no, convierte primero.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si 5 cuadernos cuestan Bs. 60, ¿cuánto costarán 8 cuadernos?
- **Opciones:** **$x = 96$ bolivianos (✓)** | $x = 100$ bolivianos | $x = 120$ bolivianos
- **Feedback:** ¡Exacto! Multiplicaste en cruz: $5x = 8 \times 60 = 480$, entonces $x = 480 \div 5 = 96$.

- **⚡ Mini-Check adicional:** ⚡ Un tren recorre 180 km en 2 horas. ¿Cuántos km recorrerá en 5 horas?
  - **Opciones:** $x = 360$ km | **$x = 450$ km (✓)** | $x = 540$ km

---

### Tema 3: Regla de Tres Simple Inversa
- **Subtema:** Obreros vs. días y velocidad vs. tiempo
- **ID:** `tema-mat-r3-inversa` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-r3-directa`
- **Regla de Oro:** Inversa (+ → −): $A_1 \cdot B_1 = A_2 \cdot x \Rightarrow x = \frac{A_1 \cdot B_1}{A_2}$.
- **Resumen base:** Es inversa cuando al aumentar una magnitud la otra DISMINUYE (más obreros = menos días; más velocidad = menos tiempo). ¡NO multipliques en cruz: multiplica en línea recta!
- **Analogía:** Si el doble de personas limpian el curso, terminan en la MITAD del tiempo.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en Bolivia contratas obreros para construir un muro, o cuando viajas en flota y quieres saber a qué hora llegarás según la velocidad, te enfrentas a una regla de tres inversa. También al calcular cuántas salteñas puede hornear un equipo si se duplica el número de cocineros.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si 4 obreros tardan 6 días en hacer un muro, ¿8 obreros tardarán 12 días? ¡Porque son el doble!"
- **Profe:** "Mateo, piensa en una pizza: si 2 amigos la comen en 10 minutos, ¿4 amigos tardarán 20 minutos? ¡No! Más amigos comen más rápido, así que tardan menos. En la regla de tres inversa, al aumentar una magnitud, la otra disminuye. Por eso multiplicamos en línea recta, no en cruz."
- **Mateo:** "¡Ah! Entonces si duplico los obreros, el tiempo se reduce a la mitad. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica si es inversa — ¿Las magnitudes son inversamente proporcionales?:** Si al **aumentar** una magnitud, la otra **disminuye** (y viceversa), es una regla de tres inversa. Ejemplo: más obreros → menos días; más velocidad → menos tiempo. Si ambas aumentan, es directa.
- **2️⃣ Ordena los datos — Coloca los valores en dos columnas: $A$ y $B$:** Escribe en la primera columna la magnitud que cambia (ej. obreros) y en la segunda la otra (ej. días). Luego, en la misma fila, los valores correspondientes: $A_1$ con $B_1$, y $A_2$ con $x$ (la incógnita).
- **3️⃣ Multiplica en línea recta — La regla de oro: $A_1 \cdot B_1 = A_2 \cdot x$:** En una regla inversa, **no** se multiplica en cruz. Se multiplican los valores de la **misma fila** (en línea recta): $A_1$ por $B_1$, y $A_2$ por $x$. Luego se igualan: $A_1 \cdot B_1 = A_2 \cdot x$.
- **4️⃣ Despeja la incógnita — Despeja $x$ dividiendo:** Para encontrar $x$, divide ambos lados entre $A_2$: $x = \frac{A_1 \cdot B_1}{A_2}$. Asegúrate de que las unidades sean coherentes.
- **5️⃣ Verifica la lógica — Comprueba que el resultado tenga sentido:** Si $A_2 > A_1$ (más obreros), entonces $x$ debe ser **menor** que $B_1$ (menos días). Si obtienes un valor mayor, revisa si aplicaste mal la fórmula.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Obreros y días**
> **Problema:** Si 4 obreros construyen un muro en 6 días, ¿cuántos días tardarán 8 obreros?
> 1. Identificamos: $A_1=4$ obreros, $B_1=6$ días; $A_2=8$ obreros, $x$ días.
> 2. Como más obreros implican menos días, es inversa. Aplicamos $A_1 \cdot B_1 = A_2 \cdot x$: $4 \cdot 6 = 8 \cdot x$.
> 3. Resolvemos: $24 = 8x \Rightarrow x = \frac{24}{8} = 3$ días.
> **Respuesta final:** $x = 3$ días

> **🎯 Nivel Examen — Velocidad y tiempo**
> **Problema:** Un bus que viaja a $60\, \text{km/h}$ tarda 4 horas en cubrir una ruta. ¿Cuánto tardará si viaja a $80\, \text{km/h}$?
> 1. Datos: $A_1=60\, \text{km/h}$, $B_1=4\, \text{h}$; $A_2=80\, \text{km/h}$, $x$ horas.
> 2. A mayor velocidad, menor tiempo: relación inversa. Planteamos $60 \cdot 4 = 80 \cdot x$.
> 3. Resolvemos: $240 = 80x \Rightarrow x = \frac{240}{80} = 3$ horas.
> 4. Verificamos: $80\, \text{km/h}$ es mayor que $60$, y $3\, \text{h}$ es menor que $4\, \text{h}$. ¡Correcto!
> **Respuesta final:** $x = 3$ horas

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Multiplicar en cruz:** Para 4 obreros → 6 días y 8 obreros → $x$, hacer $4 \cdot x = 8 \cdot 6 \Rightarrow 4x=48 \Rightarrow x=12$ días.
- ✅ **Forma correcta: Multiplicar en línea recta:** $4 \cdot 6 = 8 \cdot x \Rightarrow 24=8x \Rightarrow x=3$ días.
- 💡 **Por qué pasa:** Por costumbre de la regla directa, multiplicamos en cruz. Para evitarlo, pregúntate siempre: ¿si aumento una magnitud, la otra baja? Si sí, multiplica en línea recta.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si 3 máquinas producen 1200 empanadas en 2 horas, ¿cuántas horas tardarán 6 máquinas en producir la misma cantidad?
- **Opciones:** **1 hora (✓)** | 2 horas | 4 horas
- **Feedback:** ¡Exacto! Más máquinas implican menos tiempo: $3 \cdot 2 = 6 \cdot x \Rightarrow 6=6x \Rightarrow x=1$ hora.

- **⚡ Mini-Check adicional:** ⚡ Un grupo de 5 amigos pinta una pared en 8 horas. ¿Cuánto tardarán 10 amigos?
  - **Opciones:** **4 horas (✓)** | 8 horas | 16 horas

---

### ⚡ Laboratorio Gamificado: Juego Relámpago: Proporciones al Instante
- **Subtema / Descripción:** Resuelve 4 reglas de tres directas e inversas
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `RULE_OF_THREE`)
- **Meta del juego:** Acierta 4 retos rápidos de proporcionalidad (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos rápidos de proporcionalidad

### Tema 5: Regla de Tres Compuesta
- **Subtema:** Problemas con 3 o más magnitudes combinadas
- **ID:** `tema-mat-r3-compuesta` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `lab-mat-regla-tres-blitz`
- **Regla de Oro:** Calcula el rendimiento de 1 unidad en 1 hora/día y luego multiplica por el nuevo escenario.
- **Resumen base:** Cuando intervienen 3 o más variables (máquinas, horas y piezas), el método más rápido y seguro es reducir primero a la unidad: ¿cuánto hace 1 máquina en 1 hora?
- **Analogía:** En vez de adivinar toda la fábrica junta, mira cuánto produce un solo trabajador en una hora.

**🌍 ¿Para qué sirve en la vida real?**
En una fábrica de salteñas en La Paz, el dueño necesita saber cuántas salteñas producirán 8 cocineros en 6 horas si 4 cocineros en 5 horas hacen 200 salteñas. También al planificar un viaje en flota, si 3 buses transportan 180 pasajeros en 2 viajes, ¿cuántos pasajeros llevarán 5 buses en 4 viajes? La regla de tres compuesta resuelve estas situaciones con varias magnitudes.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo simplemente multiplicar o dividir las cantidades? Si tengo más máquinas y más horas, ¿no debería multiplicar todo y ya?"
- **Profe:** "Imagina que cada máquina es un trabajador y cada hora es un turno. Primero averiguamos cuánto produce un solo trabajador en un solo turno (la unidad). Así, para cualquier cantidad de trabajadores y turnos, solo multiplicas. Es como saber cuántas salteñas hace un cocinero en una hora: luego escalas."
- **Mateo:** "¡Ah! Entonces primero reduzco a lo más pequeño y después construyo lo grande. ¡Así no me enredo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica las magnitudes — Magnitudes: máquinas, horas y piezas:** En un problema de regla de tres compuesta intervienen **tres o más magnitudes**. Por ejemplo: número de máquinas, horas de trabajo y piezas producidas. La incógnita es una de ellas. **Escribe todas las magnitudes** y sus valores iniciales y finales.
- **2️⃣ Calcula el rendimiento unitario — Rendimiento por unidad: $\text{piezas por máquina por hora}$:** Para reducir a la unidad, divide la cantidad producida entre el producto de las otras magnitudes. Si $M$ máquinas en $H$ horas producen $P$ piezas, entonces **1 máquina en 1 hora produce** $\frac{P}{M \cdot H}$ piezas. Este valor es constante si el ritmo de trabajo no cambia.
- **3️⃣ Multiplica por el nuevo escenario — Nuevo total: $\text{rendimiento unitario} \times \text{nuevas magnitudes}$:** Con el rendimiento unitario, para $M'$ máquinas y $H'$ horas, la producción será $\left(\frac{P}{M \cdot H}\right) \times M' \times H'$. **Multiplica el rendimiento por cada magnitud** que interviene en el nuevo escenario.
- **4️⃣ Verifica si la relación es directa o inversa — Relación directa o inversa con la incógnita:** Si al aumentar una magnitud, la incógnita también aumenta, es **directa** (se multiplica). Si al aumentar una, la incógnita disminuye, es **inversa** (se divide). En el método de reducción a la unidad esto ya está implícito, pero **verificar** ayuda a detectar errores.
- **5️⃣ Comprueba con un ejemplo numérico — Verificación: $4$ máquinas, $5$ horas, $200$ piezas:** Rendimiento unitario: $\frac{200}{4 \times 5} = \frac{200}{20} = 10$ piezas por máquina por hora. Para $6$ máquinas en $4$ horas: $10 \times 6 \times 4 = 240$ piezas. **Comprueba** que al duplicar máquinas y reducir horas, el resultado tenga sentido.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Producción de empanadas**
> **Problema:** Si $3$ cocineros en $4$ horas hacen $120$ empanadas, ¿cuántas empanadas harán $5$ cocineros en $6$ horas?
> 1. Identificamos magnitudes: cocineros ($C$), horas ($H$), empanadas ($E$). Inicial: $C=3$, $H=4$, $E=120$. Final: $C'=5$, $H'=6$, $E'=?$
> 2. Calculamos rendimiento unitario: $\frac{E}{C \cdot H} = \frac{120}{3 \times 4} = \frac{120}{12} = 10$ empanadas por cocinero por hora.
> 3. Multiplicamos por el nuevo escenario: $E' = 10 \times C' \times H' = 10 \times 5 \times 6 = 300$ empanadas.
> **Respuesta final:** $300$ empanadas

> **🎯 Nivel Examen — Viaje en flota con pasajeros**
> **Problema:** Si $3$ buses transportan $180$ pasajeros en $2$ viajes, ¿cuántos pasajeros transportarán $5$ buses en $4$ viajes? (Supón que cada bus lleva la misma cantidad de pasajeros por viaje).
> 1. Magnitudes: buses ($B$), viajes ($V$), pasajeros ($P$). Inicial: $B=3$, $V=2$, $P=180$. Final: $B'=5$, $V'=4$, $P'=?$
> 2. Rendimiento unitario: $\frac{P}{B \cdot V} = \frac{180}{3 \times 2} = \frac{180}{6} = 30$ pasajeros por bus por viaje.
> 3. Nuevo total: $P' = 30 \times B' \times V' = 30 \times 5 \times 4 = 600$ pasajeros.
> 4. Verificamos: $5$ buses en $4$ viajes son $20$ viajes-bus; a $30$ pasajeros cada uno, $20 \times 30 = 600$. Coherente.
> **Respuesta final:** $600$ pasajeros

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Multiplicar todas las cantidades sin reducir a la unidad:** Si $3$ cocineros en $4$ horas hacen $120$ empanadas, para $5$ cocineros en $6$ horas: $120 \times \frac{5}{3} \times \frac{6}{4} = 120 \times \frac{5}{3} \times \frac{3}{2} = 120 \times \frac{5}{2} = 300$. ¡Casualmente da bien! Pero si las relaciones no son directas, falla. Ejemplo: si $2$ máquinas en $3$ horas hacen $60$ piezas, ¿cuántas harán $4$ máquinas en $2$ horas? Multiplicar $60 \times \frac{4}{2} \times \frac{2}{3} = 60 \times 2 \times \frac{2}{3} = 80$, pero el correcto es $60 \times \frac{4}{2} \times \frac{3}{2} = 180$? No, espera: el correcto es $60 \times \frac{4}{2} \times \frac{2}{3} = 80$? Revisemos: rendimiento unitario $\frac{60}{2 \times 3}=10$ piezas por máquina por hora. Para $4$ máquinas en $2$ horas: $10 \times 4 \times 2 = 80$. Entonces el error no está aquí. El error típico es cuando una magnitud es inversa: si $2$ máquinas en $3$ horas hacen $60$ piezas, ¿cuántas horas necesitan $4$ máquinas para hacer $120$ piezas? La relación máquinas-horas es inversa. Reducir a la unidad evita confusiones.
- ✅ **Forma correcta: Reducir a la unidad y luego multiplicar:** Rendimiento unitario: $\frac{60}{2 \times 3} = 10$ piezas por máquina por hora. Para $4$ máquinas y $120$ piezas, el tiempo es $\frac{120}{10 \times 4} = 3$ horas. (No se multiplica directamente $3 \times \frac{2}{4} = 1.5$ horas, que sería incorrecto).
- 💡 **Por qué pasa:** El error ocurre porque se olvida que algunas magnitudes son inversamente proporcionales. Al reducir a la unidad, se trabaja con una tasa constante que relaciona todas las magnitudes, evitando confusiones. **Blindaje**: siempre calcula el rendimiento por unidad y verifica si al aumentar una magnitud la incógnita debe aumentar o disminuir.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si $4$ máquinas en $5$ horas producen $200$ piezas, ¿cuál es el rendimiento de $1$ máquina en $1$ hora?
- **Opciones:** **$10$ piezas (✓)** | $20$ piezas | $40$ piezas
- **Feedback:** ¡Correcto! $\frac{200}{4 \times 5} = \frac{200}{20} = 10$ piezas por máquina por hora.

- **⚡ Mini-Check adicional:** ⚡ Si $2$ cocineros en $3$ horas hacen $60$ salteñas, ¿cuántas salteñas harán $4$ cocineros en $2$ horas?
  - **Opciones:** **$80$ salteñas (✓)** | $120$ salteñas | $160$ salteñas

---

### Tema 6: Reparto Proporcional y Escalas de Mapas
- **Subtema:** División justa por partes y lectura cartográfica
- **ID:** `tema-mat-r3-reparto-escalas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-r3-compuesta`
- **Regla de Oro:** Reparto: $k = \frac{\text{Total}}{\text{Suma de partes}}$. Escala: tacha 5 ceros para pasar cm a km.
- **Resumen base:** Para repartir una cantidad proporcionalmente a partes (ej. 2 y 3), suma las partes, divide el total para hallar el valor de 1 parte ($k$) y multiplica. En mapas, $1\text{ km} = 100\,000\text{ cm}$.
- **Analogía:** Si tú pusiste 2 fichas y tu amigo 3 fichas para comprar una pizza de 10 porciones, cada ficha vale 2 porciones.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en tu curso organizan una rifa y quieren repartir la ganancia según lo que cada uno vendió, o cuando mirás un mapa para calcular cuántos kilómetros hay de La Paz a Oruro, estás usando reparto proporcional y escalas. También pasa en la cocina: si una receta para 4 personas lleva 2 tazas de harina, para 10 personas necesitás 5 tazas.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si repartimos Bs. 200 entre dos amigos que pusieron 2 y 3 fichas, ¿por qué no le damos Bs. 100 a cada uno y ya?"
- **Profe:** "Imaginate que compran una pizza de 10 porciones: tú pusiste 2 fichas y tu amigo 3 fichas. Cada ficha vale 2 porciones, así que tú recibes 4 y tu amigo 6. En el dinero es igual: cada 'ficha' vale $k = 200 \div 5 = 40$ bolivianos, y luego multiplicas por las fichas de cada uno."
- **Mateo:** "¡Ah! Primero hallo cuánto vale una ficha y después multiplico por las fichas de cada uno."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Suma las partes — Suma de partes: $S = a + b + \dots$:** Antes de repartir, **suma todas las partes** para saber en cuántas 'fichas' se divide el total. Ejemplo: si las partes son 2 y 3, entonces $S = 2 + 3 = 5$. Este número será el denominador para hallar el valor de una parte.
- **2️⃣ Halla el valor de una parte — Valor de una parte: $k = \frac{\text{Total}}{S}$:** Divide el total entre la suma de partes. Ese resultado, $k$, es **cuánto vale una sola parte** (una ficha). Ejemplo: $k = \frac{200}{5} = 40$ bolivianos. No olvides que $k$ es solo el valor unitario, no la respuesta final.
- **3️⃣ Multiplica por cada parte — Reparto: $a \cdot k$ y $b \cdot k$:** Para cada persona, multiplica su número de partes por $k$. Ejemplo: quien puso 2 fichas recibe $2 \cdot 40 = 80$ Bs.; quien puso 3 fichas recibe $3 \cdot 40 = 120$ Bs. **Verifica** que la suma sea el total: $80 + 120 = 200$.
- **4️⃣ Escala: de cm a km — Escala: $1\text{ km} = 100\,000\text{ cm}$:** En un mapa, la escala indica cuántos cm reales representa 1 cm del dibujo. Para pasar de cm a km, **tacha 5 ceros** (o divide entre $100\,000$). Ejemplo: $300\,000\text{ cm} = 3\text{ km}$ porque $300\,000 \div 100\,000 = 3$.
- **5️⃣ Usa la escala en mapas — Distancia real = distancia en mapa $\times$ escala:** Si en el mapa hay $4\text{ cm}$ y la escala es $1:50\,000$, entonces la distancia real es $4 \cdot 50\,000 = 200\,000\text{ cm}$. Luego tachas 5 ceros: $200\,000\text{ cm} = 2\text{ km}$. **Siempre** multiplica y luego convierte.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Reparto simple entre dos personas**
> **Problema:** Repartir Bs. 180 proporcionalmente a 2 y 4.
> 1. Suma de partes: $S = 2 + 4 = 6$.
> 2. Valor de una parte: $k = \frac{180}{6} = 30$ Bs.
> 3. Reparto: $2 \cdot 30 = 60$ Bs. y $4 \cdot 30 = 120$ Bs.
> 4. Verificación: $60 + 120 = 180$ Bs.
> **Respuesta final:** Reciben Bs. 60 y Bs. 120.

> **🎯 Nivel Examen — Reparto con tres partes y escala en mapa**
> **Problema:** Tres amigos aportan Bs. 2, Bs. 3 y Bs. 5 para un negocio y ganan Bs. 500. Reparten proporcionalmente. Además, en un mapa a escala $1:200\,000$, la distancia entre dos pueblos es de $7\text{ cm}$. ¿Cuál es la distancia real en km?
> 1. Reparto: suma de partes $S = 2 + 3 + 5 = 10$.
> 2. Valor de una parte: $k = \frac{500}{10} = 50$ Bs.
> 3. Reparto: $2 \cdot 50 = 100$ Bs., $3 \cdot 50 = 150$ Bs., $5 \cdot 50 = 250$ Bs. Verificación: $100 + 150 + 250 = 500$ Bs.
> 4. Escala: distancia real = $7 \cdot 200\,000 = 1\,400\,000\text{ cm}$. Convertir a km: $1\,400\,000 \div 100\,000 = 14\text{ km}$.
> **Respuesta final:** Reparto: Bs. 100, Bs. 150 y Bs. 250. Distancia real: $14\text{ km}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: entregar $k$ como respuesta final:** Repartir Bs. 200 entre 2 y 3: $k = 200 \div 5 = 40$. Respuesta: Bs. 40 y Bs. 40 (¡incorrecto!).
- ✅ **Forma correcta: multiplicar por cada parte:** Repartir Bs. 200 entre 2 y 3: $k = 200 \div 5 = 40$. Luego $2 \cdot 40 = 80$ y $3 \cdot 40 = 120$. Respuesta: Bs. 80 y Bs. 120.
- 💡 **Por qué pasa:** Es fácil confundir el valor de una parte con el reparto final. Para blindarte, **siempre** pregúntate: '¿ya multipliqué por las partes de cada persona?'. Y verifica que la suma de los resultados sea igual al total.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si repartes Bs. 120 proporcionalmente a 1 y 3, ¿cuánto recibe quien tiene 3 partes?
- **Opciones:** Bs. 30 | **Bs. 90 (✓)** | Bs. 120
- **Feedback:** ¡Correcto! $S=1+3=4$, $k=120\div4=30$, y $3\cdot30=90$ Bs.

- **⚡ Mini-Check adicional:** ⚡ En un mapa a escala $1:100\,000$, $5\text{ cm}$ representan:
  - **Opciones:** **$5\text{ km}$ (✓)** | $50\text{ km}$ | $0.5\text{ km}$

---

## 8. Aritmética de Secundaria

- **ID:** `camp-mat-aritmetica` | **Grado sugerido:** 1° a 2° Sec. | **Duración:** 4 semanas
- **Enfoque:** Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica.

### Tema 1: Números Enteros y Ley de Signos (+ / −)
- **Subtema:** Suma de negativos (deudas) y multiplicación de signos
- **ID:** `tema-mat-ari-enteros` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Regla de Oro:** Suma: distintos se restan. Producto: $(-)\times(-) = (+)$ y $(+)\times(-) = (-)$.
- **Resumen base:** En secundaria aparecen los números negativos. Al sumar, signos distintos se restan y gana el mayor. Al multiplicar o dividir, signos iguales dan positivo (+) y distintos dan negativo (−).
- **Analogía:** Un negativo es una deuda: si debes Bs. 8 y pagas Bs. 5, todavía debes Bs. 3 ($-8 + 5 = -3$).

**🌍 ¿Para qué sirve en la vida real?**
Cuando revisas tu saldo en el celular y aparece -Bs. 20, sabes que debes ese dinero. En una partida de fútbol, si tu equipo tiene 3 goles a favor y 5 en contra, el balance es -2. Y al comprar salteñas, si pagas con Bs. 50 y gastas Bs. 35, te quedan Bs. 15; pero si gastas Bs. 60, tu saldo es -Bs. 10.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué si debo 5 y debo 3, el resultado es -8 y no +8? ¡Si sumo 5+3=8, pero con signos me confundo!"
- **Profe:** "Imagina que cada deuda es una piedra que cargas en la espalda. Si ya llevas 5 piedras y te agregan 3 más, cargas 8 piedras: todas son deudas, así que el total es -8. En cambio, si multiplicas dos deudas, es como decir 'me deben 4 veces 3 bolivianos', y eso se convierte en un ingreso positivo: +12."
- **Mateo:** "¡Ah! Entonces sumar deudas las acumula, pero multiplicar dos negativos las convierte en positivo. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Suma de negativos: deudas que se acumulan — Si sumas dos números negativos, el resultado es negativo y se suman sus valores absolutos: $(-a) + (-b) = -(a+b)$:** Piensa en **deudas**: si debes Bs. 8 y luego debes Bs. 5 más, tu deuda total es Bs. 13. Por eso, $(-8) + (-5) = -(8+5) = -13$. **Nunca cambies el signo** cuando sumas negativos: ambos van en la misma dirección (hacia abajo).
- **2️⃣ Suma de signos distintos: se restan y gana el mayor — Si sumas un positivo y un negativo, restas sus valores absolutos y conservas el signo del que tiene mayor valor absoluto: $(+a) + (-b) = \text{signo del mayor} \cdot |a-b|$:** Ejemplo: tienes Bs. 10 y debes Bs. 7. Te quedan Bs. 3, porque $10 - 7 = 3$ y el positivo (10) es mayor, así que el resultado es $+3$. Si debes Bs. 10 y tienes Bs. 7, te quedan -Bs. 3: $(-10) + 7 = -3$. **Siempre resta el menor del mayor y pon el signo del número con mayor valor absoluto**.
- **3️⃣ Multiplicación de signos: regla de los signos — Al multiplicar o dividir, signos iguales dan positivo y signos distintos dan negativo: $(+)\times(+)=+$, $(-)\times(-)=+$, $(+)\times(-)=-$, $(-)\times(+)=-$:** Piensa en **grupos**: $(-4) \times (-3)$ significa 'el opuesto de 4 grupos de 3 negativos'. Dos negativos se cancelan y queda positivo: $+12$. En cambio, $(+5) \times (-2) = -10$ porque un positivo por un negativo da negativo. **Memoriza**: mismo signo → positivo; distinto signo → negativo.
- **4️⃣ Multiplicación con más de dos factores: cuenta los negativos — Si multiplicas varios números, el signo final es positivo si hay un número par de factores negativos, y negativo si hay un número impar:** Ejemplo: $(-2) \times (-3) \times (-1)$. Primero $(-2) \times (-3) = +6$ (dos negativos → positivo). Luego $+6 \times (-1) = -6$ (positivo por negativo → negativo). Hay **tres negativos (impar)**, así que el resultado es negativo: $-6$. Si fueran cuatro negativos, el resultado sería positivo.
- **5️⃣ Cuidado: no mezcles reglas de suma y multiplicación — La regla de 'signos distintos se restan' es solo para la suma; en la multiplicación se aplica la regla de los signos:** Error común: pensar que $(-5) + (-3) = +8$ porque 'signos iguales dan positivo'. **Falso**: en la suma, dos negativos se acumulan y dan $-8$. La regla de signos iguales → positivo es solo para multiplicación y división. Para sumar, usa la recta numérica o la analogía de deudas.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma de negativos y multiplicación sencilla**
> **Problema:** Calcula: a) $(-7) + (-2)$  b) $(-4) \times (-3)$
> 1. a) Ambos son negativos: sumamos sus valores absolutos $7 + 2 = 9$ y conservamos el signo negativo: $(-7) + (-2) = -9$.
> 2. b) Multiplicamos: signos iguales (negativo por negativo) dan positivo. $4 \times 3 = 12$, entonces $(-4) \times (-3) = +12$.
> **Respuesta final:** a) $-9$  b) $+12$

> **🎯 Nivel Examen — Combinación de suma y multiplicación con signos**
> **Problema:** Resuelve: $(-6) + (+2) \times (-3)$
> 1. Primero la multiplicación (jerarquía de operaciones): $(+2) \times (-3) = -6$ porque positivo por negativo da negativo.
> 2. Ahora sumamos: $(-6) + (-6)$. Ambos son negativos, sumamos valores absolutos $6+6=12$ y conservamos el signo: $-12$.
> 3. Verificación: si debes Bs. 6 y además pierdes Bs. 6 (porque 2 veces -3), tu deuda total es Bs. 12 negativos.
> **Respuesta final:** $-12$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: aplicar regla de multiplicación a la suma:** $(-5) + (-3) = +8$ (incorrecto)
- ✅ **Forma correcta: sumar negativos acumula deudas:** $(-5) + (-3) = -(5+3) = -8$
- 💡 **Por qué pasa:** Ocurre porque memorizamos 'signos iguales dan positivo' sin distinguir suma de multiplicación. Para blindarte, pregúntate: ¿estoy sumando (acumulando) o multiplicando (agrupando)? Si es suma, usa la recta numérica o deudas; si es multiplicación, usa la regla de signos.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado de $(-8) + (+3)$?
- **Opciones:** **$-5$ (✓)** | $+5$ | $-11$
- **Feedback:** ¡Correcto! Signos distintos se restan: $8-3=5$ y gana el signo del mayor (negativo), así que $-5$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $(-2) \times (-5) \times (-1)$?
  - **Opciones:** $+10$ | **$-10$ (✓)** | $+7$

---

### Tema 2: Operaciones Combinadas (PEMDAS)
- **Subtema:** Jerarquía de signos, paréntesis y multiplicación
- **ID:** `tema-mat-ari-pemdas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-ari-enteros`
- **Regla de Oro:** Paréntesis → Exponentes → Multiplicación/División → Suma/Resta.
- **Resumen base:** Antes de sumar o restar, resuelve siempre paréntesis, multiplicaciones y divisiones. Así evitas el error #1 de secundaria.
- **Analogía:** En una fila de prioridades, × y ÷ tienen pase VIP antes que + y −.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas y gaseosas en el mercado, el vendedor calcula primero el costo de cada producto y luego suma; si no respeta ese orden, te cobraría de más. En una flota, el pasaje se multiplica por el número de pasajeros y luego se suman los gastos extra. Las operaciones combinadas están en cada compra y cada vuelto.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $4 + 3 \times 5$ no puedo sumar primero $4+3=7$ y luego multiplicar por $5$? ¡Me da $35$ y no $19$!"
- **Profe:** "Imagina una fila de prioridades en el banco: los que tienen pase VIP (multiplicación y división) pasan primero, y los demás (suma y resta) esperan su turno. Si dejas pasar a uno sin VIP, se arma el desorden y el resultado cambia."
- **Mateo:** "¡Ah! Entonces primero atiendo a los VIP: $3 \times 5 = 15$, y después sumo el $4$: $4 + 15 = 19$. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paréntesis primero — Resuelve lo que está dentro de los paréntesis $(\,)$:** Los paréntesis son como una burbuja: todo lo que está adentro se resuelve antes que cualquier operación de afuera. Si hay paréntesis anidados, empieza por el más interno. **Ejemplo:** en $2 \times (3 + 4)$, primero $3+4=7$, luego $2 \times 7=14$.
- **2️⃣ Exponentes — Calcula las potencias $a^n$:** Un exponente indica cuántas veces se multiplica la base por sí misma. Se resuelve antes que multiplicaciones, divisiones, sumas y restas. **Ejemplo:** $2^3 = 2 \times 2 \times 2 = 8$. Si hay paréntesis con exponente, como $(2+1)^2$, primero resuelves el paréntesis: $3^2=9$.
- **3️⃣ Multiplicación y división — De izquierda a derecha: $\times$ y $\div$ tienen el mismo nivel:** Cuando aparecen multiplicaciones y divisiones seguidas, se resuelven de izquierda a derecha, sin preferir una sobre otra. **Ejemplo:** $20 \div 4 \times 2$: primero $20 \div 4 = 5$, luego $5 \times 2 = 10$. No hagas primero $4 \times 2$ porque cambiarías el resultado.
- **4️⃣ Suma y resta — Al final, de izquierda a derecha: $+$ y $-$:** Una vez resueltos paréntesis, exponentes, multiplicaciones y divisiones, quedan sumas y restas. También se hacen de izquierda a derecha. **Ejemplo:** $10 - 3 + 2$: primero $10-3=7$, luego $7+2=9$.
- **5️⃣ Verificación — Revisa el orden y comprueba con otro método si es posible:** Antes de dar la respuesta, repasa mentalmente: ¿respeté paréntesis, exponentes, multiplicaciones/divisiones y luego sumas/restas? Si puedes, sustituye los valores en una calculadora científica o usa la propiedad distributiva para confirmar. **Ejemplo:** $4+3\times5$ debe dar $19$, no $35$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Operación combinada sencilla**
> **Problema:** Calcula el valor de $6 + 2 \times 3$.
> 1. Paso 1: Identificamos las operaciones: suma y multiplicación. Según PEMDAS, primero resolvemos la multiplicación.
> 2. Paso 2: Calculamos $2 \times 3 = 6$.
> 3. Paso 3: Ahora sumamos el resultado con el $6$ inicial: $6 + 6 = 12$.
> **Respuesta final:** $12$

> **🎯 Nivel Examen — Con paréntesis y división**
> **Problema:** Resuelve: $20 - (4 + 2) \times 3 \div 2$.
> 1. Paso 1: Resolvemos el paréntesis: $4 + 2 = 6$. La expresión queda $20 - 6 \times 3 \div 2$.
> 2. Paso 2: Ahora hay multiplicación y división. Se resuelven de izquierda a derecha: primero $6 \times 3 = 18$. La expresión queda $20 - 18 \div 2$.
> 3. Paso 3: Luego la división: $18 \div 2 = 9$. La expresión queda $20 - 9$.
> 4. Paso 4: Finalmente la resta: $20 - 9 = 11$.
> **Respuesta final:** $11$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: sumar antes de multiplicar:** $4 + 3 \times 5 \;\;\text{(incorrecto si sumas primero)}$: $4+3=7$, luego $7 \times 5 = 35$.
- ✅ **Forma correcta: multiplicar primero:** $4 + 3 \times 5$: primero $3 \times 5 = 15$, luego $4 + 15 = 19$.
- 💡 **Por qué pasa:** Ocurre porque leemos de izquierda a derecha y la suma aparece primero, pero PEMDAS nos recuerda que la multiplicación tiene prioridad. Para blindarte, antes de calcular, encierra mentalmente las multiplicaciones y divisiones como si tuvieran pase VIP.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de $8 + 2 \times 4$?
- **Opciones:** $40$ | **$16$ (✓)** | $10$
- **Feedback:** ¡Exacto! Primero multiplicaste $2 \times 4 = 8$ y luego sumaste $8 + 8 = 16$. Respetaste la jerarquía.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $15 - 3 \times 2 + 4$?
  - **Opciones:** **$13$ (✓)** | $28$ | $10$

---

### Tema 3: Números Primos y Criterios de Divisibilidad
- **Subtema:** Reglas del 2, 3, 5 y descomposición en factores primos
- **ID:** `tema-mat-ari-primos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-ari-pemdas`
- **Regla de Oro:** Divisible por 2 (par), por 3 (suma de cifras múltiplo de 3), por 5 (termina en 0 o 5).
- **Resumen base:** Todo número compuesto puede desarmarse en un producto único de números primos (2, 3, 5, 7, 11...). Esta es la llave maestra para el MCM, MCD y fracciones.
- **Analogía:** Los números primos son los ladrillos Lego indivisibles con los que se construyen todos los demás números.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas en una bandeja de 12 y quieres repartirlas en grupos iguales sin que sobre ninguna, o cuando calculas cada cuántos días coinciden dos flotas que salen cada 6 y 8 días, estás usando números primos y divisibilidad. También al simplificar fracciones en una receta de empanadas o al dividir una pizza en partes iguales.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué tengo que descomponer el 36 en $2 \times 2 \times 3 \times 3$? ¿No basta con decir $4 \times 9$?"
- **Profe:** "Mira, los números primos son como los ladrillos Lego más pequeños: no se pueden partir más. Si dejas $4 \times 9$, son ladrillos armados que aún puedes desarmar en $2 \times 2$ y $3 \times 3$. Solo cuando llegas a puros primos tienes la receta única del número."
- **Mateo:** "¡Ah! Entonces $4 \times 9$ es como una pared a medio desarmar; tengo que seguir hasta los ladrillos sueltos."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es un número primo? — Primo: solo divisible por 1 y por sí mismo:** Un número primo es mayor que 1 y tiene exactamente dos divisores: 1 y él mismo. Por ejemplo, $7$ es primo porque solo se divide exactamente entre 1 y 7. En cambio, $6$ no es primo porque también se divide entre 2 y 3. Los primeros primos son $2, 3, 5, 7, 11, 13, 17, 19, 23, \dots$
- **2️⃣ Criterios de divisibilidad — Reglas rápidas para 2, 3 y 5:** **Por 2:** el número termina en cifra par (0,2,4,6,8). **Por 3:** la suma de sus cifras es múltiplo de 3. **Por 5:** termina en 0 o 5. Estas reglas nos ayudan a factorizar sin hacer divisiones largas. Por ejemplo, $36$ termina en 6 (par) y $3+6=9$ (múltiplo de 3), así que es divisible por 2 y por 3.
- **3️⃣ Descomposición en factores primos — Dividir entre primos hasta llegar a 1:** Para descomponer un número, lo dividimos sucesivamente entre los primos más pequeños posibles (2, 3, 5, 7, ...) hasta obtener 1. Cada división exacta nos da un factor primo. Por ejemplo, para $36$: $36 \div 2 = 18$, $18 \div 2 = 9$, $9 \div 3 = 3$, $3 \div 3 = 1$. Los divisores usados son $2, 2, 3, 3$, entonces $36 = 2 \times 2 \times 3 \times 3 = 2^2 \times 3^2$.
- **4️⃣ La trampa de dejar compuestos — No pares hasta que todos sean primos:** Si escribes $36 = 4 \times 9$, el 4 y el 9 aún se pueden descomponer: $4 = 2 \times 2$ y $9 = 3 \times 3$. La descomposición prima debe tener **solo factores primos**. Por eso $36 = 2^2 \times 3^2$ es la respuesta correcta. Revisa siempre que ningún factor sea compuesto.
- **5️⃣ Unicidad de la descomposición — El teorema fundamental de la aritmética:** Todo número compuesto tiene una **única** descomposición en factores primos, sin importar el orden. Por ejemplo, $60 = 2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$. Si intentas por otro camino, siempre llegarás a los mismos primos. Esta unicidad es la que permite calcular MCM y MCD de forma segura.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Descomponer 60 en factores primos**
> **Problema:** Descompón el número $60$ en factores primos usando divisiones sucesivas.
> 1. $60$ es par, entonces $60 \div 2 = 30$.
> 2. $30$ es par, entonces $30 \div 2 = 15$.
> 3. $15$ termina en 5, entonces $15 \div 5 = 3$.
> 4. $3$ es primo, entonces $3 \div 3 = 1$.
> 5. Los divisores usados son $2, 2, 5, 3$. Por lo tanto, $60 = 2 \times 2 \times 5 \times 3 = 2^2 \times 3 \times 5$.
> **Respuesta final:** $60 = 2^2 \times 3 \times 5$

> **🎯 Nivel Examen — Divisibilidad y factorización con trampa**
> **Problema:** ¿Cuál es la descomposición en factores primos de $84$? Un estudiante escribió $84 = 4 \times 21$. Explica por qué está incompleto y da la respuesta correcta.
> 1. El estudiante dejó $4$ y $21$, que son compuestos: $4 = 2 \times 2$ y $21 = 3 \times 7$.
> 2. Entonces $84 = 4 \times 21 = (2 \times 2) \times (3 \times 7) = 2 \times 2 \times 3 \times 7$.
> 3. Verificamos: $2 \times 2 = 4$, $4 \times 3 = 12$, $12 \times 7 = 84$. Correcto.
> 4. Todos los factores son primos: $2, 2, 3, 7$. Por lo tanto, $84 = 2^2 \times 3 \times 7$.
> **Respuesta final:** $84 = 2^2 \times 3 \times 7$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: dejar factores compuestos:** $36 = 4 \times 9$
- ✅ **Forma correcta: seguir hasta primos:** $36 = 2 \times 2 \times 3 \times 3 = 2^2 \times 3^2$
- 💡 **Por qué pasa:** A veces nos detenemos cuando vemos números 'conocidos' como 4 o 9, pero aún se pueden dividir. Para blindarte, pregúntate: ¿cada factor es primo? Si no, sigue descomponiendo.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál de estos números es primo?
- **Opciones:** $9$ | **$11$ (✓)** | $15$
- **Feedback:** ¡Exacto! $11$ solo se divide entre 1 y 11. $9$ se divide entre 3 y $15$ entre 3 y 5.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es la descomposición prima correcta de $18$?
  - **Opciones:** $2 \times 9$ | **$2 \times 3 \times 3$ (✓)** | $3 \times 6$

---

### Tema 4: MCM y MCD (Coincidencias y Repartos)
- **Subtema:** Cómo hallar MCM y MCD y cuándo usar cada uno
- **ID:** `tema-mat-ari-divisibilidad` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-ari-primos`
- **Regla de Oro:** $\text{MCM}(a,b) = \frac{a \cdot b}{\text{MCD}(a,b)}$.
- **Resumen base:** Usa MCM cuando dos eventos periódicos vuelven a coincidir; usa MCD cuando repartes en grupos máximos iguales.
- **Analogía:** El MCM es cuando dos relojes con distinto ritmo vuelven a sonar juntos.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando tomas una flota que sale cada 6 minutos y otra que sale cada 8 minutos, quieres saber cada cuánto tiempo coinciden en la terminal. O cuando quieres repartir 24 salteñas y 36 empanadas en la mayor cantidad de grupos iguales sin que sobre nada, usas el MCD. ¡El MCM y el MCD están en tu día a día!

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿cómo sé si tengo que usar MCM o MCD? A veces me confundo y uso el que no es."
- **Profe:** "Piensa en el MCM como dos relojes que suenan a distinto ritmo: quieres saber cuándo vuelven a sonar juntos (coincidencia). El MCD es como repartir caramelos en la mayor cantidad de bolsas iguales sin que sobre nada (reparto)."
- **Mateo:** "¡Ah! MCM para coincidencias, MCD para repartos. ¡Ya me quedó claro!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es el MCM? — Mínimo Común Múltiplo: el menor número que es múltiplo de ambos.:** El **MCM** de dos números $a$ y $b$ es el múltiplo más pequeño que comparten. Por ejemplo, los múltiplos de 6 son $6, 12, 18, 24, 30, \dots$ y los de 8 son $8, 16, 24, 32, \dots$. El primero que coincide es **24**, así que $\text{MCM}(6,8) = 24$. **Siempre es mayor o igual que el mayor de los números**.
- **2️⃣ ¿Qué es el MCD? — Máximo Común Divisor: el mayor número que divide a ambos.:** El **MCD** de dos números $a$ y $b$ es el divisor más grande que tienen en común. Los divisores de 24 son $1, 2, 3, 4, 6, 8, 12, 24$ y los de 36 son $1, 2, 3, 4, 6, 9, 12, 18, 36$. El mayor que comparten es **12**, así que $\text{MCD}(24,36) = 12$. **Siempre es menor o igual que el menor de los números**.
- **3️⃣ Cómo calcularlos por descomposición — Descomponer en factores primos y tomar potencias.:** Para el **MCM**, descompones ambos números en factores primos y tomas **todos los factores con el mayor exponente**. Para el **MCD**, tomas **solo los factores comunes con el menor exponente**. Ejemplo: $12 = 2^2 \cdot 3$ y $18 = 2 \cdot 3^2$. Entonces $\text{MCM}(12,18) = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$ y $\text{MCD}(12,18) = 2^1 \cdot 3^1 = 6$.
- **4️⃣ Regla de oro — $\text{MCM}(a,b) = \frac{a \cdot b}{\text{MCD}(a,b)}$:** Esta fórmula relaciona ambos conceptos. Si conoces el MCD, puedes hallar el MCM multiplicando los números y dividiendo entre el MCD. **Verifica siempre**: el MCM debe ser múltiplo de ambos y el MCD debe dividir a ambos. Ejemplo: $\text{MCM}(6,8) = \frac{6 \cdot 8}{\text{MCD}(6,8)} = \frac{48}{2} = 24$.
- **5️⃣ ¿Cuándo usar cada uno? — Coincidencias → MCM; Repartos → MCD.:** Usa **MCM** cuando dos eventos periódicos vuelven a coincidir (buses, relojes, alarmas). Usa **MCD** cuando repartes en grupos máximos iguales sin que sobre nada (repartir salteñas, formar equipos). **Truco**: si el problema dice 'cada cuánto coinciden' o 'vuelven a encontrarse', es MCM; si dice 'mayor cantidad de grupos iguales' o 'repartir sin sobrar', es MCD.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — MCM de dos números**
> **Problema:** Calcula el $\text{MCM}(6,8)$ usando la descomposición en factores primos.
> 1. Descomponemos 6: $6 = 2 \cdot 3$.
> 2. Descomponemos 8: $8 = 2^3$.
> 3. Para el MCM tomamos todos los factores primos con el mayor exponente: $2^3 \cdot 3$.
> 4. Calculamos: $2^3 = 8$, entonces $8 \cdot 3 = 24$.
> **Respuesta final:** $\text{MCM}(6,8) = 24$

> **🎯 Nivel Examen — Problema de coincidencia y reparto**
> **Problema:** En una terminal de La Paz, los buses a Oruro salen cada 6 minutos y los buses a Cochabamba cada 8 minutos. Si ambos salen juntos a las 8:00 a.m., ¿a qué hora vuelven a coincidir? Además, se tienen 24 salteñas y 36 empanadas para repartir en la mayor cantidad de grupos iguales sin que sobre nada. ¿Cuántos grupos se forman y cuántas salteñas y empanadas tiene cada grupo?
> 1. Para la coincidencia de buses, usamos el MCM: $\text{MCM}(6,8) = 24$ minutos.
> 2. Sumamos 24 minutos a las 8:00 a.m.: $8:00 + 24 \text{ min} = 8:24$ a.m.
> 3. Para el reparto, usamos el MCD: descomponemos $24 = 2^3 \cdot 3$ y $36 = 2^2 \cdot 3^2$.
> 4. El MCD es $2^2 \cdot 3 = 4 \cdot 3 = 12$. Entonces se forman 12 grupos. Cada grupo tendrá $24 \div 12 = 2$ salteñas y $36 \div 12 = 3$ empanadas.
> **Respuesta final:** Los buses coinciden a las 8:24 a.m. Se forman 12 grupos, cada uno con 2 salteñas y 3 empanadas.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Confundir MCM con MCD:** Para $\text{MCM}(6,8)$, calcular el MCD y decir que es 2. Pero el MCM debe ser mayor o igual que 8, no 2.
- ✅ **Forma correcta:** $\text{MCM}(6,8) = 24$, que es múltiplo de 6 y de 8. El MCD es 2, que divide a ambos.
- 💡 **Por qué pasa:** Ocurre porque ambos conceptos usan factores primos y es fácil mezclar. Para blindarte, recuerda: **MCM siempre es ≥ al mayor de los números; MCD siempre es ≤ al menor**. Si tu respuesta no cumple eso, revisa.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si dos alarmas suenan cada 4 y 6 minutos respectivamente, ¿cada cuánto tiempo vuelven a sonar juntas?
- **Opciones:** **$\text{MCM}(4,6) = 12$ minutos (✓)** | $\text{MCD}(4,6) = 2$ minutos | $\text{MCM}(4,6) = 24$ minutos
- **Feedback:** ¡Correcto! El MCM de 4 y 6 es 12, porque 12 es el menor múltiplo común. Las alarmas coinciden cada 12 minutos.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el $\text{MCD}(24,36)$?
  - **Opciones:** **12 (✓)** | 6 | 72

---

### Tema 5: Potencias y Raíces Exactas
- **Subtema:** Cuadrados, cubos, raíz cuadrada y raíz cúbica
- **ID:** `tema-mat-ari-potencias` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-ari-divisibilidad`
- **Regla de Oro:** $2^3 = 2\cdot 2\cdot 2 = 8$ (NO $2\times 3$). $\sqrt{144} = 12$ porque $12^2 = 144$.
- **Resumen base:** Una potencia multiplica la base por sí misma tantas veces como indique el exponente. La raíz hace exactamente el camino de regreso.
- **Analogía:** Elevar al cuadrado es armar un cuadrado con lado $n$; sacar raíz es preguntar cuánto mide el lado.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras un terreno cuadrado en Bolivia, necesitas saber cuánto mide cada lado para cercarlo; si el área es de $144\,\text{m}^2$, la raíz cuadrada te da $12\,\text{m}$ por lado. También al calcular el volumen de una caja cúbica para guardar salteñas o al repartir una pizza en cuadrados perfectos, las potencias y raíces aparecen en la vida diaria.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué $3^2$ no es $6$? Si $3$ por $2$ es $6$, ¿no debería ser lo mismo?"
- **Profe:** "Mira, Mateo: elevar al cuadrado es como armar un cuadrado con $3$ fichas por lado. Si multiplicas $3\times 2$ solo pones $2$ filas de $3$, pero un cuadrado necesita $3$ filas de $3$. Por eso $3^2 = 3\cdot 3 = 9$."
- **Mateo:** "¡Ah! Entonces el exponente me dice cuántas veces uso la base como factor, no cuántas veces la sumo."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es una potencia? — Potencia: $a^n = a \cdot a \cdot \ldots \cdot a$ ($n$ veces):** La **base** $a$ es el número que se multiplica por sí mismo. El **exponente** $n$ indica cuántas veces aparece la base como factor. Por ejemplo, $2^3 = 2\cdot 2\cdot 2 = 8$. **No** es $2\times 3 = 6$.
- **2️⃣ Cuadrado perfecto — Cuadrado: $n^2 = n \cdot n$:** Elevar al cuadrado es multiplicar un número por sí mismo una vez. Geométricamente, es el área de un cuadrado de lado $n$. Así, $5^2 = 5\cdot 5 = 25$, que es el área de un cuadrado de lado $5$.
- **3️⃣ Cubo perfecto — Cubo: $n^3 = n \cdot n \cdot n$:** Elevar al cubo es multiplicar un número por sí mismo dos veces. Geométricamente, es el volumen de un cubo de arista $n$. Por ejemplo, $4^3 = 4\cdot 4\cdot 4 = 64$, el volumen de un cubo de lado $4$.
- **4️⃣ Raíz cuadrada exacta — $\sqrt{x} = n$ si $n^2 = x$:** La raíz cuadrada pregunta: ¿qué número, multiplicado por sí mismo, da $x$? Si $\sqrt{81} = 9$ porque $9^2 = 81$. Solo consideramos la raíz positiva en este contexto.
- **5️⃣ Raíz cúbica exacta — $\sqrt[3]{x} = n$ si $n^3 = x$:** La raíz cúbica pregunta: ¿qué número, multiplicado por sí mismo dos veces, da $x$? Por ejemplo, $\sqrt[3]{27} = 3$ porque $3^3 = 27$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular potencias y raíces simples**
> **Problema:** Calcula $\sqrt{81} + 2^3$.
> 1. Paso 1: Identificar cada parte: $\sqrt{81}$ es raíz cuadrada y $2^3$ es potencia.
> 2. Paso 2: Calcular $\sqrt{81}$: buscamos un número que al cuadrado dé $81$. Como $9^2 = 9\cdot 9 = 81$, entonces $\sqrt{81} = 9$.
> 3. Paso 3: Calcular $2^3$: $2^3 = 2\cdot 2\cdot 2 = 8$.
> 4. Paso 4: Sumar los resultados: $9 + 8 = 17$.
> **Respuesta final:** $\sqrt{81} + 2^3 = 17$

> **🎯 Nivel Examen — Problema con trampa de exponente**
> **Problema:** Un terreno cuadrado tiene área de $144\,\text{m}^2$. Si se quiere cercar, ¿cuántos metros de cerca se necesitan? Además, si se construye un cubo de arista igual al lado del terreno, ¿cuál es su volumen?
> 1. Paso 1: El área de un cuadrado es lado al cuadrado: $L^2 = 144$. Para hallar el lado, sacamos raíz cuadrada: $L = \sqrt{144}$.
> 2. Paso 2: Calcular $\sqrt{144}$: buscamos un número que al cuadrado dé $144$. Como $12^2 = 12\cdot 12 = 144$, entonces $L = 12\,\text{m}$.
> 3. Paso 3: El perímetro del cuadrado es $4L = 4\cdot 12 = 48\,\text{m}$. Se necesitan $48\,\text{m}$ de cerca.
> 4. Paso 4: El volumen del cubo de arista $12$ es $12^3 = 12\cdot 12\cdot 12$. Primero $12\cdot 12 = 144$, luego $144\cdot 12 = 1728$. El volumen es $1728\,\text{m}^3$.
> **Respuesta final:** Se necesitan $48\,\text{m}$ de cerca y el volumen del cubo es $1728\,\text{m}^3$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: multiplicar base por exponente:** $3^2 = 3\times 2 = 6$ (incorrecto)
- ✅ **Forma correcta: multiplicación repetida:** $3^2 = 3\cdot 3 = 9$
- 💡 **Por qué pasa:** Confundimos el exponente con un factor de multiplicación. El exponente indica cuántas veces se usa la base como factor, no cuántas veces se suma o multiplica por otro número. Para blindarte, pregúntate: ¿estoy multiplicando la base por sí misma varias veces?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el valor de $5^2$?
- **Opciones:** $10$ | **$25$ (✓)** | $7$
- **Feedback:** ¡Correcto! $5^2 = 5\cdot 5 = 25$. Elevar al cuadrado es multiplicar el número por sí mismo.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el valor de $\sqrt[3]{27}$?
  - **Opciones:** **$3$ (✓)** | $9$ | $27$

---

### ⚔️ Laboratorio Gamificado: Juego Relámpago: Duelo de Signos y Potencias
- **Subtema / Descripción:** Domina enteros positivos/negativos y potencias en 4 retos rápidos
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `INTEGERS`)
- **Meta del juego:** Acierta 4 operaciones con signos y potencias (**4** aciertos/victorias)
- **Resumen:** Acierta 4 operaciones con signos y potencias

### Tema 7: Notación Científica
- **Subtema:** Potencias de 10 y lectura rápida
- **ID:** `tema-mat-ari-notacion` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `lab-mat-aritmetica-signos`
- **Regla de Oro:** $a \times 10^n$ con $1 \le a < 10$.
- **Resumen base:** Deja exactamente un dígito entre 1 y 9 antes de la coma y cuenta cuántos lugares la moviste.
- **Analogía:** El exponente cuenta los pasos que dio la coma para ubicarse detrás del primer dígito.

**🌍 ¿Para qué sirve en la vida real?**
Cuando un ingeniero en Bolivia calcula cuántos granos de quinua hay en una cosecha o cuando un estudiante de física anota la distancia de la Tierra al Sol, usa notación científica para escribir números enormes sin perderse en ceros. También sirve para números muy pequeños, como el grosor de una hoja de papel en milímetros.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo escribir $45 \times 10^3$ en vez de $4.5 \times 10^4$? ¡Si son lo mismo!"
- **Profe:** "Imagina que la coma es un pasajero que debe sentarse exactamente en el asiento 1, entre el 1 y el 9. Si se sienta en el asiento 45, está en el lugar equivocado. La notación científica exige que la coma quede justo detrás del primer dígito, como un número entre 1 y 9.999..."
- **Mateo:** "¡Ah! Entonces la coma debe estar entre el 4 y el 5, no después del 45. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: La regla de oro — Forma estándar: $a \times 10^n$ con $1 \le a < 10$:** En notación científica, el número **$a$** debe ser un decimal con **exactamente un dígito entero** entre 1 y 9 (puede tener decimales después). El exponente **$n$** es un número entero que indica cuántos lugares se movió la coma. **Nunca** se permite $a = 10$ ni $a = 0.5$; siempre $1 \le a < 10$.
- **2️⃣ Paso clave: Contar los saltos de la coma — El exponente cuenta los pasos de la coma:** Para transformar un número grande a notación científica, mueve la coma **hacia la izquierda** hasta que quede un solo dígito entre 1 y 9 antes de ella. Cada salto de la coma es **una unidad** en el exponente. Si la coma se mueve a la izquierda, el exponente es **positivo**; si se mueve a la derecha (número pequeño), el exponente es **negativo**.
- **3️⃣ Paso clave: Verificar el valor — Comprobación: $a \times 10^n$ debe ser igual al número original:** Siempre puedes comprobar multiplicando: $a \times 10^n$ significa mover la coma de $a$ **$n$ lugares a la derecha** (si $n>0$) o a la izquierda (si $n<0$). Por ejemplo, $4.5 \times 10^4 = 4.5 \times 10000 = 45000$. **Nunca** cambies el valor, solo la escritura.
- **4️⃣ Paso clave: Números menores que 1 — Exponente negativo para números pequeños:** Si el número es menor que 1, como $0.0032$, mueve la coma **hacia la derecha** hasta obtener un número entre 1 y 10. Cada salto a la derecha hace que el exponente sea **negativo**. Ejemplo: $0.0032 \rightarrow 3.2$ (la coma saltó 3 lugares a la derecha) $\Rightarrow 3.2 \times 10^{-3}$.
- **5️⃣ Paso clave: Trampa común — No dejes dos dígitos antes de la coma:** Escribir $45 \times 10^3$ es **incorrecto** en notación científica estricta porque $45$ no está entre 1 y 10. La forma correcta es $4.5 \times 10^4$. **Siempre** ajusta para que $a$ tenga un solo dígito entero.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir 45,000 a notación científica**
> **Problema:** Escribe $45\,000$ en notación científica.
> 1. Colocamos la coma decimal al final: $45\,000 = 45\,000.0$.
> 2. Movemos la coma hacia la izquierda hasta que quede un solo dígito entre 1 y 9 antes de ella. Contamos los saltos: de $45000.0$ a $4500.0$ (1), a $450.0$ (2), a $45.0$ (3), a $4.5$ (4). La coma se movió 4 lugares a la izquierda.
> 3. El número entre 1 y 10 es $4.5$. Como la coma se movió a la izquierda, el exponente es positivo: $4$. Entonces: $4.5 \times 10^4$.
> 4. Comprobación: $4.5 \times 10^4 = 4.5 \times 10000 = 45\,000$. ✓
> **Respuesta final:** $45\,000 = 4.5 \times 10^4$

> **🎯 Nivel Examen — Convertir 0.00072 y expresar en notación científica**
> **Problema:** Escribe $0.00072$ en notación científica y luego multiplícalo por $10^3$ en notación científica.
> 1. Para $0.00072$: movemos la coma hacia la derecha hasta obtener un número entre 1 y 10. De $0.00072$ a $0.0072$ (1), a $0.072$ (2), a $0.72$ (3), a $7.2$ (4). La coma se movió 4 lugares a la derecha, entonces el exponente es negativo: $-4$. Así: $0.00072 = 7.2 \times 10^{-4}$.
> 2. Ahora multiplicamos por $10^3$: $(7.2 \times 10^{-4}) \times 10^3 = 7.2 \times 10^{-4+3} = 7.2 \times 10^{-1}$.
> 3. El resultado $7.2 \times 10^{-1}$ ya está en notación científica porque $7.2$ está entre 1 y 10. Su valor decimal es $0.72$.
> 4. Comprobación: $0.00072 \times 1000 = 0.72$. ✓
> **Respuesta final:** $0.00072 = 7.2 \times 10^{-4}$; al multiplicar por $10^3$ se obtiene $7.2 \times 10^{-1} = 0.72$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Dejar dos cifras antes de la coma:** $45\,000 = 45 \times 10^3$ (incorrecto)
- ✅ **Forma correcta:** $45\,000 = 4.5 \times 10^4$
- 💡 **Por qué pasa:** Es tentador usar el número tal cual y solo contar los ceros, pero la regla exige un solo dígito entero entre 1 y 9. Para blindarte, pregúntate siempre: ¿el número antes de la potencia está entre 1 y 10? Si no, ajusta moviendo la coma una vez más y aumenta el exponente en 1.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál de las siguientes expresiones está en notación científica correcta?
- **Opciones:** $12 \times 10^3$ | **$1.2 \times 10^4$ (✓)** | $0.12 \times 10^5$
- **Feedback:** ¡Exacto! $1.2 \times 10^4$ cumple que $1 \le 1.2 < 10$. Las otras tienen $a$ fuera de rango.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es la notación científica de $0.0056$?
  - **Opciones:** **$5.6 \times 10^{-3}$ (✓)** | $56 \times 10^{-4}$ | $0.56 \times 10^{-2}$

---

## 9. Álgebra Básica y Polinomios

- **ID:** `camp-mat-algebra` | **Grado sugerido:** 2° a 3° Sec. | **Duración:** 4 semanas
- **Enfoque:** Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios.

### Tema 1: Términos Semejantes y Expresiones
- **Subtema:** Suma y resta de monomios con igual parte literal
- **ID:** `tema-mat-alg-semejantes` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Regla de Oro:** $ax + cx = (a+c)x$ (nunca mezcles $x$ con $y$ en una suma).
- **Resumen base:** Solo puedes sumar o restar términos que tengan la misma letra y el mismo exponente.
- **Analogía:** Puedes sumar 3 manzanas + 4 manzanas = 7 manzanas, pero no puedes sumar manzanas con peras.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras en el mercado de La Paz, sumas el costo de 3 salteñas y 2 empanadas: no puedes decir que son 5 'salteñadas'. En álgebra, solo sumas términos que representan lo mismo (misma letra y exponente).

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo sumar $3x + 4y$ y decir que es $7xy$? Si al final son números, ¿no se suman?"
- **Profe:** "Imagina que tienes 3 manzanas y 4 peras. No puedes decir que tienes 7 'manzanas-peras'. Cada fruta es un tipo distinto. En álgebra, la letra y el exponente son el 'tipo de fruta': $x$ es manzana, $y$ es pera. Solo sumas las que son del mismo tipo."
- **Mateo:** "¡Ah! Entonces $3x$ y $4y$ son como manzanas y peras: no se mezclan. Solo sumo $3x + 2x$ porque son todas $x$."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es un término? — Un término es un monomio: número y letras con exponentes:** Un **término** es una expresión como $5x$, $-3y^2$ o $7$. Tiene un **coeficiente** (el número) y una **parte literal** (las letras con sus exponentes). Por ejemplo, en $5x$, el coeficiente es $5$ y la parte literal es $x$. En $-3y^2$, el coeficiente es $-3$ y la parte literal es $y^2$.
- **2️⃣ Términos semejantes — Dos términos son semejantes si tienen la misma parte literal:** Dos términos son **semejantes** cuando tienen **exactamente la misma letra y el mismo exponente**. Así, $5x$ y $-2x$ son semejantes porque ambos tienen $x^1$. Pero $5x$ y $5y$ no lo son (letras distintas), y $3x^2$ y $3x$ tampoco (exponentes distintos). La parte literal debe coincidir por completo.
- **3️⃣ Suma y resta de semejantes — Para sumar o restar términos semejantes, suma o resta sus coeficientes y conserva la parte literal:** La regla es: $ax + cx = (a+c)x$. Por ejemplo, $5x + 3x = (5+3)x = 8x$. Si restas: $7x - 2x = (7-2)x = 5x$. **Nunca cambies la parte literal**; solo operas los números que están delante.
- **4️⃣ Expresiones con varios términos — Agrupa los términos semejantes antes de sumar o restar:** En una expresión como $5x + 3y + 2x - y$, primero **agrupa** los que tienen $x$ y los que tienen $y$: $(5x + 2x) + (3y - y)$. Luego suma cada grupo por separado: $7x + 2y$. El resultado ya no se puede simplificar más porque $x$ y $y$ no son semejantes.
- **5️⃣ ¡Cuidado con la trampa! — No puedes combinar términos con distinta parte literal:** Un error común es escribir $7x + 2y = 9xy$. **¡Incorrecto!** $7x$ y $2y$ no son semejantes, así que no se suman. La expresión $7x + 2y$ ya está simplificada. Recuerda: solo se suman los coeficientes de términos con **idéntica** parte literal.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma de términos semejantes**
> **Problema:** Simplifica: $4x + 7x$
> 1. Identificamos que ambos términos tienen la misma parte literal: $x$.
> 2. Sumamos los coeficientes: $4 + 7 = 11$.
> 3. Conservamos la parte literal: $11x$.
> **Respuesta final:** $11x$

> **🎯 Nivel Examen — Expresión con varios términos y resta**
> **Problema:** Simplifica: $(6x - 2y) + (3x + 5y) - (x - 4y)$
> 1. Primero eliminamos los paréntesis: $6x - 2y + 3x + 5y - x + 4y$ (cuidado con el signo menos: cambia los signos interiores).
> 2. Agrupamos los términos con $x$: $6x + 3x - x = (6+3-1)x = 8x$.
> 3. Agrupamos los términos con $y$: $-2y + 5y + 4y = (-2+5+4)y = 7y$.
> 4. Unimos los resultados: $8x + 7y$. No se pueden combinar porque $x$ y $y$ no son semejantes.
> **Respuesta final:** $8x + 7y$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Sumar términos no semejantes:** $7x + 2y = 9xy$
- ✅ **Forma correcta: Dejar la expresión como está:** $7x + 2y$ (no se puede simplificar)
- 💡 **Por qué pasa:** Ocurre porque pensamos que todas las letras se pueden multiplicar o sumar, pero en realidad solo se combinan términos con la misma parte literal. Para blindarte, pregúntate siempre: ¿tienen exactamente la misma letra y exponente? Si no, no los sumes.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuáles de estos términos son semejantes?
- **Opciones:** $3x^2$ y $3x$ | **$5x$ y $-2x$ (✓)** | $4y$ y $4x$
- **Feedback:** ¡Correcto! $5x$ y $-2x$ tienen la misma parte literal $x^1$, por eso son semejantes.

- **⚡ Mini-Check adicional:** ⚡ Simplifica: $2a + 3b + 4a - b$
  - **Opciones:** **$6a + 2b$ (✓)** | $9ab$ | $6a + 4b$

---

### Tema 2: Valor Numérico de Polinomios
- **Subtema:** Sustituir x respetando exponentes primero
- **ID:** `tema-mat-alg-valor-num` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-alg-semejantes`
- **Regla de Oro:** En $ax^2 + b$: primero elevas $x^2$, después multiplicas por $a$ y al final sumas $b$.
- **Resumen base:** Reemplaza la letra $x$ por el número dado entre paréntesis y resuelve primero las potencias antes de multiplicar.
- **Analogía:** Un polinomio es una máquina: metes un número por la ranura $x$ y sale el resultado procesado.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando calculas el costo de una carrera de taxi (Bs. 5 de base más Bs. 2 por kilómetro) o el área de un terreno cuadrado, estás usando polinomios. Por ejemplo, si el lado de un cuadrado mide $x$ metros, su área es $x^2$; si además quieres sumar un bono fijo, tienes $x^2 + b$. Evaluar un polinomio es simplemente reemplazar la letra por el número y hacer las operaciones en orden.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, en $3x^2 + 5$ con $x=2$, ¿por qué no puedo multiplicar primero $3 \times 2 = 6$ y luego elevar al cuadrado? ¿No da lo mismo?"
- **Profe:** "Imagina que $x^2$ es como una máquina que primero eleva al cuadrado lo que entra por la ranura $x$. Si metes el 2, la máquina lo eleva: $2^2=4$. Luego el 3 multiplica ese resultado. Si multiplicas antes, estarías metiendo el 6 a la máquina, ¡y eso cambia todo!"
- **Mateo:** "¡Ah! La potencia solo afecta a la $x$, no al coeficiente. Primero elevo, después multiplico."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: Identificar el polinomio y el valor de $x$ — Polinomio $P(x) = ax^2 + bx + c$ y valor $x = k$:** Un polinomio es una expresión con letras y números. Para evaluarlo, **reemplazas cada letra $x$ por el número $k$ entre paréntesis**. Por ejemplo, si $P(x) = 3x^2 + 5$ y $x = 2$, escribes $P(2) = 3(2)^2 + 5$. Los paréntesis evitan confusiones con signos negativos.
- **2️⃣ Paso clave: Respetar la jerarquía de operaciones — Primero potencias, luego multiplicaciones, al final sumas y restas:** La regla de oro es: **primero resuelves las potencias**, después las multiplicaciones y divisiones, y al final las sumas y restas. En $3(2)^2 + 5$, la potencia $2^2$ se hace antes que el $3 \times 2$. Así: $2^2 = 4$, luego $3 \times 4 = 12$, y finalmente $12 + 5 = 17$.
- **3️⃣ Paso clave: La potencia afecta solo a la $x$ — En $ax^2$, el exponente 2 se aplica únicamente a la $x$:** El coeficiente $a$ no se eleva al cuadrado. Por eso $3x^2$ significa $3 \cdot (x^2)$, no $(3x)^2$. Si $x=2$, $3x^2 = 3 \cdot (2^2) = 3 \cdot 4 = 12$. **Nunca hagas $(3 \cdot 2)^2 = 36$**, porque eso sería $(3x)^2$, que es otra expresión.
- **4️⃣ Paso clave: Sustituir con paréntesis si $x$ es negativo — Si $x = -2$, escribe $(-2)$ entre paréntesis:** Cuando el valor de $x$ es negativo, debes ponerlo entre paréntesis para que el exponente afecte a todo el número negativo. Por ejemplo, en $x^2$ con $x=-2$: $(-2)^2 = (-2)\cdot(-2) = 4$. Si escribieras $-2^2$ sin paréntesis, el resultado sería $-4$, porque el exponente solo afecta al 2. **Siempre usa paréntesis**.
- **5️⃣ Paso clave: Verificar el resultado final — Revisa cada operación y comprueba con otro método si es posible:** Después de obtener el valor numérico, repasa los pasos: ¿respetaste el orden? ¿Aplicaste bien los signos? Por ejemplo, en $P(x)=2x^2 - 3x + 1$ con $x=3$: $2(3)^2 - 3(3) + 1 = 2(9) - 9 + 1 = 18 - 9 + 1 = 10$. Puedes comprobar sustituyendo en una calculadora o haciendo las operaciones mentalmente de nuevo.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Evaluar un polinomio cuadrático simple**
> **Problema:** Calcula el valor numérico de $P(x) = 4x^2 + 2x - 1$ cuando $x = 3$.
> 1. Sustituimos $x = 3$ en el polinomio: $P(3) = 4(3)^2 + 2(3) - 1$.
> 2. Resolvemos primero la potencia: $(3)^2 = 9$. Entonces $P(3) = 4(9) + 2(3) - 1$.
> 3. Realizamos las multiplicaciones: $4 \times 9 = 36$ y $2 \times 3 = 6$. Así $P(3) = 36 + 6 - 1$.
> 4. Sumamos y restamos de izquierda a derecha: $36 + 6 = 42$, y $42 - 1 = 41$.
> **Respuesta final:** $P(3) = 41$

> **🎯 Nivel Examen — Polinomio con exponente cúbico y valor negativo**
> **Problema:** Sea $Q(x) = -2x^3 + 5x^2 - x + 7$. Calcula $Q(-2)$.
> 1. Sustituimos $x = -2$ usando paréntesis: $Q(-2) = -2(-2)^3 + 5(-2)^2 - (-2) + 7$.
> 2. Resolvemos las potencias: $(-2)^3 = (-2)\cdot(-2)\cdot(-2) = -8$ y $(-2)^2 = (-2)\cdot(-2) = 4$.
> 3. Sustituimos: $Q(-2) = -2(-8) + 5(4) - (-2) + 7$.
> 4. Multiplicamos: $-2 \times (-8) = 16$; $5 \times 4 = 20$; y $-(-2) = +2$. Entonces $Q(-2) = 16 + 20 + 2 + 7$.
> 5. Sumamos: $16 + 20 = 36$; $36 + 2 = 38$; $38 + 7 = 45$.
> **Respuesta final:** $Q(-2) = 45$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Multiplicar antes de elevar:** En $3x^2 + 5$ con $x=2$: $3 \times 2 = 6$, luego $6^2 = 36$, y $36 + 5 = 41$. ¡Incorrecto!
- ✅ **Forma correcta: Primero la potencia:** En $3x^2 + 5$ con $x=2$: $2^2 = 4$, luego $3 \times 4 = 12$, y $12 + 5 = 17$. ¡Correcto!
- 💡 **Por qué pasa:** Ocurre porque vemos el 3 junto a la $x$ y pensamos que se multiplican antes de aplicar el exponente. Para blindarte, recuerda que el exponente 2 solo afecta a la $x$: $3x^2 = 3 \cdot (x^2)$. Siempre escribe los paréntesis alrededor de la $x$ antes de elevar.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el primer paso al evaluar $P(x) = 2x^2 + 3$ en $x = 4$?
- **Opciones:** Multiplicar $2 \times 4 = 8$ | **Elevar $4^2 = 16$ (✓)** | Sumar $2 + 3 = 5$
- **Feedback:** ¡Exacto! Primero se resuelve la potencia $4^2 = 16$, luego se multiplica por 2 y finalmente se suma 3.

- **⚡ Mini-Check adicional:** ⚡ Si $x = -3$, ¿cuánto vale $x^2$?
  - **Opciones:** $-9$ | **$9$ (✓)** | $-6$

---

### Tema 3: Leyes de Exponentes
- **Subtema:** Potencias con igual base y simplificación
- **ID:** `tema-mat-exponentes` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-alg-valor-num`
- **Regla de Oro:** $a^m \cdot a^n = a^{m+n},\; (a^m)^n = a^{m\cdot n}$.
- **Resumen base:** Producto de bases iguales suma exponentes; cociente resta; potencia de potencia multiplica.
- **Analogía:** Multiplicar potencias de la misma base solo junta sus contadores de factores.

**🌍 ¿Para qué sirve en la vida real?**
Cuando calculas cuántos cuadernos hay en 5 cajas con 5 paquetes de 5 cuadernos cada una, estás usando potencias: $5^3$. Y si luego juntas 2 cajas más, multiplicas por $5^2$ y sumas exponentes: $5^3 \cdot 5^2 = 5^5$. En Bolivia, desde el mercado hasta la sala de computación, las leyes de exponentes simplifican cuentas grandes.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $x^3 \cdot x^4$ no multiplico los exponentes y pongo $x^{12}$? Si multiplico $3 \times 4$ me da 12, ¿no?"
- **Profe:** "Imagina que $x^3$ es una torre de 3 bloques y $x^4$ es otra torre de 4 bloques. Al multiplicarlas, solo apilas los bloques uno tras otro: tienes 3 + 4 = 7 bloques, no 12. Multiplicar exponentes sería como construir una torre de torres, que es otra operación: $(x^3)^4$."
- **Mateo:** "¡Ah! Entonces $x^3 \cdot x^4$ es sumar los contadores de factores, y $(x^3)^4$ es multiplicar porque repito la torre 4 veces."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Producto de potencias con igual base — $a^m \cdot a^n = a^{m+n}$:** Cuando multiplicas dos potencias con la **misma base**, solo **sumas los exponentes**. ¿Por qué? Porque $a^m$ son $m$ factores $a$ multiplicándose, y $a^n$ son $n$ factores $a$. Al multiplicarlos, juntas todos los factores: $m+n$ factores de $a$. Ejemplo: $x^3 \cdot x^4 = (x\cdot x\cdot x)(x\cdot x\cdot x\cdot x) = x^{3+4} = x^7$.
- **2️⃣ Cociente de potencias con igual base — $\frac{a^m}{a^n} = a^{m-n}$ (con $a \neq 0$):** Al dividir potencias de la misma base, **restas los exponentes**: el exponente del numerador menos el del denominador. Esto funciona porque cancelas factores comunes. Ejemplo: $\frac{x^5}{x^2} = \frac{x\cdot x\cdot x\cdot x\cdot x}{x\cdot x} = x^{5-2} = x^3$. Si el exponente de abajo es mayor, el resultado puede tener exponente negativo: $\frac{x^2}{x^5} = x^{2-5} = x^{-3} = \frac{1}{x^3}$.
- **3️⃣ Potencia de una potencia — $(a^m)^n = a^{m\cdot n}$:** Cuando elevas una potencia a otra potencia, **multiplicas los exponentes**. La razón es que $(a^m)^n$ significa multiplicar $a^m$ por sí mismo $n$ veces. Ejemplo: $(x^3)^2 = x^3 \cdot x^3 = x^{3+3} = x^6$, que es $x^{3\cdot 2}$. Otro: $(x^2)^4 = x^2\cdot x^2\cdot x^2\cdot x^2 = x^{2+2+2+2} = x^8 = x^{2\cdot 4}$.
- **4️⃣ Potencia de un producto y de un cociente — $(ab)^n = a^n b^n$ y $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$:** El exponente afecta a **cada factor** dentro del paréntesis. Ejemplo: $(2x)^3 = 2^3 \cdot x^3 = 8x^3$. Y $\left(\frac{x}{2}\right)^3 = \frac{x^3}{2^3} = \frac{x^3}{8}$. Esto se debe a que la potencia es una multiplicación repetida y se distribuye sobre productos y cocientes.
- **5️⃣ Exponente cero y exponente uno — $a^0 = 1$ (con $a \neq 0$) y $a^1 = a$:** Cualquier número (o letra) elevado a cero es **1**, excepto $0^0$ que no está definido. ¿Por qué? Porque $\frac{a^m}{a^m} = a^{m-m} = a^0$, y también $\frac{a^m}{a^m} = 1$. Ejemplo: $5^0 = 1$, $x^0 = 1$. Y $a^1 = a$ porque es un solo factor.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Simplificar producto y potencia de potencia**
> **Problema:** Simplifica: $x^3 \cdot x^4$ y luego $(x^3)^2$.
> 1. Para $x^3 \cdot x^4$: como la base es la misma ($x$), sumamos los exponentes: $3+4=7$. Entonces $x^3 \cdot x^4 = x^7$.
> 2. Para $(x^3)^2$: es potencia de potencia, multiplicamos exponentes: $3\cdot 2=6$. Entonces $(x^3)^2 = x^6$.
> **Respuesta final:** $x^3 \cdot x^4 = x^7$ y $(x^3)^2 = x^6$.

> **🎯 Nivel Examen — Simplificar expresión combinada con cociente y exponente cero**
> **Problema:** Simplifica: $\frac{(x^2)^3 \cdot x^4}{x^5}$ y evalúa cuando $x=2$.
> 1. Primero resolvemos la potencia de potencia: $(x^2)^3 = x^{2\cdot 3} = x^6$.
> 2. Multiplicamos por $x^4$: $x^6 \cdot x^4 = x^{6+4} = x^{10}$.
> 3. Dividimos entre $x^5$: $\frac{x^{10}}{x^5} = x^{10-5} = x^5$.
> 4. Evaluamos con $x=2$: $2^5 = 32$.
> **Respuesta final:** La expresión simplificada es $x^5$, y para $x=2$ vale $32$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: multiplicar exponentes en un producto:** $x^3 \cdot x^4 = x^{3\cdot 4} = x^{12}$ (incorrecto)
- ✅ **Forma correcta: sumar exponentes en un producto:** $x^3 \cdot x^4 = x^{3+4} = x^7$
- 💡 **Por qué pasa:** Confundimos la regla del producto con la de potencia de potencia. Ocurre porque ambas involucran exponentes y parece natural multiplicar. Para blindarte, pregúntate: ¿estoy multiplicando potencias (sumo) o elevando una potencia a otra (multiplico)?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado de $x^2 \cdot x^5$?
- **Opciones:** $x^{10}$ | **$x^7$ (✓)** | $x^{3}$
- **Feedback:** ¡Correcto! En un producto de potencias con igual base, se suman los exponentes: $2+5=7$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $(x^4)^3$?
  - **Opciones:** $x^7$ | **$x^{12}$ (✓)** | $x^{64}$

---

### Tema 4: Multiplicación y División de Monomios y Polinomios
- **Subtema:** Propiedad distributiva algebraica 3x(2x + 5) y cocientes
- **ID:** `tema-mat-alg-mult-div` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-exponentes`
- **Regla de Oro:** Números se multiplican/dividen normal · Exponentes de igual letra se SUMAN en × y se RESTAN en ÷.
- **Resumen base:** Al multiplicar o dividir expresiones algebraicas, opera primero los números (coeficientes) y luego las letras iguales sumando o restando sus exponentes.
- **Analogía:** Cada término tiene 2 pisos: planta baja (los números) y segundo piso (los exponentes); nunca los mezcles.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas a Bs. 3 cada una y quieres saber cuánto gastarás según la cantidad, usas la propiedad distributiva: $3x$ donde $x$ es el número de salteñas. En una flota, si viajas $x$ horas a $60$ km/h, la distancia es $60x$; si luego aumentas la velocidad, multiplicas y divides expresiones algebraicas para calcular tiempos y distancias.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $3x(2x+5)$ el resultado tiene $x^2$ y no solo $x$? ¡Yo pensé que $x$ por $x$ era $x$!"
- **Profe:** "Imagina que cada término tiene dos pisos: en la planta baja están los números (coeficientes) y en el segundo piso los exponentes de las letras. Cuando multiplicas, los números de la planta baja se multiplican, y los exponentes del segundo piso se suman porque estás juntando grupos de $x$. Nunca mezcles los pisos."
- **Mateo:** "¡Ah! Entonces $x$ es como una caja con $1$ exponente, y al multiplicar dos cajas sumo sus exponentes: $1+1=2$. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Multiplicación de monomios — Multiplica coeficientes y suma exponentes de letras iguales:** Para multiplicar monomios como $3x^2$ y $4x^3$, primero multiplicas los números: $3 \cdot 4 = 12$. Luego, para la letra $x$, sumas los exponentes: $2+3=5$. El resultado es $12x^5$. **Si una letra no tiene exponente escrito, su exponente es 1** (ej: $x = x^1$).
- **2️⃣ Multiplicación de monomio por polinomio — Aplica la propiedad distributiva: multiplica el monomio por cada término del polinomio:** Para $3x(2x+5)$, multiplicas $3x$ por cada término dentro del paréntesis: primero $3x \cdot 2x$ y luego $3x \cdot 5$. En cada multiplicación, multiplicas coeficientes y sumas exponentes de letras iguales. **No olvides el signo** si el término es negativo.
- **3️⃣ División de monomios — Divide coeficientes y resta exponentes de letras iguales:** Para dividir monomios como $\frac{12x^5}{3x^2}$, divides los números: $12 \div 3 = 4$. Luego, para la letra $x$, restas los exponentes: $5-2=3$. El resultado es $4x^3$. **El exponente del numerador menos el del denominador**; si el resultado es cero, la letra desaparece ($x^0=1$).
- **4️⃣ División de polinomio entre monomio — Divide cada término del polinomio entre el monomio:** Para $\frac{6x^3 + 9x^2}{3x}$, divides cada término del numerador entre $3x$: $\frac{6x^3}{3x} + \frac{9x^2}{3x}$. En cada división, divides coeficientes y restas exponentes. **Cada término se divide por separado**; no se puede dividir solo el primero.
- **5️⃣ Verificación y signos — Revisa signos y simplifica:** Al multiplicar o dividir, aplica la regla de signos: positivo por positivo es positivo, negativo por negativo es positivo, positivo por negativo es negativo. **Siempre verifica** que hayas sumado o restado exponentes correctamente y que no queden términos semejantes sin combinar.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Multiplicación de monomio por binomio**
> **Problema:** Resuelve: $3x(2x + 5)$
> 1. Paso 1: Aplicamos la propiedad distributiva: multiplicamos $3x$ por cada término dentro del paréntesis: $3x \cdot 2x + 3x \cdot 5$.
> 2. Paso 2: Multiplicamos $3x \cdot 2x$: coeficientes $3 \cdot 2 = 6$; exponentes de $x$: $1+1=2$. Resultado: $6x^2$.
> 3. Paso 3: Multiplicamos $3x \cdot 5$: coeficientes $3 \cdot 5 = 15$; la $x$ queda con exponente $1$. Resultado: $15x$.
> 4. Paso 4: Sumamos los resultados: $6x^2 + 15x$.
> **Respuesta final:** $6x^2 + 15x$

> **🎯 Nivel Examen — División de polinomio entre monomio con signos**
> **Problema:** Resuelve: $\frac{12x^5 - 8x^3}{4x^2}$
> 1. Paso 1: Dividimos cada término del numerador entre $4x^2$: $\frac{12x^5}{4x^2} - \frac{8x^3}{4x^2}$.
> 2. Paso 2: Para $\frac{12x^5}{4x^2}$: coeficientes $12 \div 4 = 3$; exponentes $5-2=3$. Resultado: $3x^3$.
> 3. Paso 3: Para $\frac{8x^3}{4x^2}$: coeficientes $8 \div 4 = 2$; exponentes $3-2=1$. Resultado: $2x$.
> 4. Paso 4: Unimos los resultados con el signo correspondiente: $3x^3 - 2x$.
> **Respuesta final:** $3x^3 - 2x$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Olvidar sumar exponentes:** $3x(2x+5) = 6x + 15x$
- ✅ **Forma correcta:** $3x(2x+5) = 6x^2 + 15x$
- 💡 **Por qué pasa:** Ocurre porque pensamos que $x \cdot x = x$, pero en realidad $x \cdot x = x^2$ (exponentes se suman). Para blindarte, recuerda: **cada letra sin exponente tiene exponente 1**, y al multiplicar letras iguales, suma sus exponentes.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de multiplicar $2x^3 \cdot 5x^2$?
- **Opciones:** **$10x^5$ (✓)** | $10x^6$ | $7x^5$
- **Feedback:** ¡Exacto! Multiplicaste coeficientes ($2 \cdot 5 = 10$) y sumaste exponentes ($3+2=5$).

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de dividir $\frac{15x^4}{3x^2}$?
  - **Opciones:** **$5x^2$ (✓)** | $5x^6$ | $12x^2$

---

### 🧮 Laboratorio Gamificado: Juego Relámpago: Polinomios y Exponentes
- **Subtema / Descripción:** Supera 4 retos rápidos de términos semejantes, valor numérico y potencias
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `ALGEBRA_BASICA`)
- **Meta del juego:** Acierta 4 retos rápidos de álgebra básica y monomios (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos rápidos de álgebra básica y monomios

## 10. Factorización y Productos Notables

- **ID:** `camp-mat-factorizacion` | **Grado sugerido:** 2° a 4° Sec. | **Duración:** 4 semanas
- **Enfoque:** Factor común, binomio al cuadrado, diferencia de cuadrados, trinomio x²+bx+c y Aspa Simple.

### Tema 1: Caso I: Factor Común Monomio y Polinomio
- **Subtema:** El primer paso obligatorio antes de cualquier otro caso
- **ID:** `tema-mat-fac-comun` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Regla de Oro:** Saca afuera el MCD de los coeficientes y las letras repetidas con MENOR exponente.
- **Resumen base:** Antes de probar cualquier fórmula, mira si todos los términos comparten un número divisor (MCD) o una letra repetida con menor exponente.
- **Analogía:** Si todos tus amigos llevan la misma mochila, la ponen en una sola caja común afuera del paréntesis.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 6 cuadernos a Bs. 2 cada uno y 9 bolígrafos a Bs. 1 cada uno, el costo total es $6(2) + 9(1) = 12 + 9 = 21$ bolivianos. Si quieres repartir el gasto en partes iguales entre 3 amigos, puedes escribir el total como $3(2\cdot 2 + 3\cdot 1) = 3(4+3)=3(7)=21$. Así, el factor común 3 aparece en la vida diaria.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $6x^2 + 9x$ no puedo sacar solo el 3? ¿No basta con eso?"
- **Profe:** "Imagina que todos tus amigos llevan la misma mochila (la $x$) y además cada uno lleva 3 cuadernos. Si solo sacas los cuadernos, las mochilas siguen mezcladas. Para ordenar todo, debes sacar la mochila común y los cuadernos comunes: el factor común completo es $3x$."
- **Mateo:** "¡Ah! Entonces debo sacar el número y la letra que se repiten con el menor exponente. ¡El factor común es $3x$!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: identificar el MCD de los coeficientes — El MCD de los números:** Para $6x^2 + 9x$, los coeficientes son 6 y 9. El **Máximo Común Divisor (MCD)** de 6 y 9 es 3, porque 3 divide a ambos y es el mayor posible. Este 3 será parte del factor común.
- **2️⃣ Paso clave: identificar la letra común con menor exponente — La variable común con menor exponente:** Los términos tienen $x^2$ y $x$. La letra $x$ aparece en ambos, pero con exponentes 2 y 1. El **menor exponente** es 1, así que el factor común de las letras es $x^1 = x$. Si un término no tiene la letra, no se puede sacar como factor común.
- **3️⃣ Paso clave: construir el factor común completo — Factor común = MCD × variable común:** Multiplicamos el MCD (3) por la variable común ($x$): el factor común es $3x$. Este es el que colocaremos **fuera del paréntesis**.
- **4️⃣ Paso clave: dividir cada término entre el factor común — Dividir para obtener los términos del paréntesis:** Para el primer término: $\frac{6x^2}{3x} = 2x$. Para el segundo: $\frac{9x}{3x} = 3$. Estos resultados van **dentro del paréntesis**, sumados: $(2x + 3)$.
- **5️⃣ Paso clave: escribir la factorización y verificar — Expresión factorizada:** La factorización es $3x(2x + 3)$. Para verificar, multiplicamos: $3x \cdot 2x = 6x^2$ y $3x \cdot 3 = 9x$. Sumando: $6x^2 + 9x$, que es la expresión original. ¡Correcto!

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Factor común monomio simple**
> **Problema:** Factoriza $8a^3 + 12a^2$.
> 1. Paso 1: Hallar el MCD de los coeficientes 8 y 12. Los divisores de 8: 1,2,4,8; de 12: 1,2,3,4,6,12. El mayor común es 4.
> 2. Paso 2: La variable común es $a$, con exponentes 3 y 2. El menor exponente es 2, así que el factor común de letras es $a^2$.
> 3. Paso 3: El factor común completo es $4a^2$.
> 4. Paso 4: Dividir cada término entre $4a^2$: $\frac{8a^3}{4a^2} = 2a$ y $\frac{12a^2}{4a^2} = 3$.
> 5. Paso 5: Escribir la factorización: $4a^2(2a + 3)$.
> **Respuesta final:** $4a^2(2a + 3)$

> **🎯 Nivel Examen — Factor común con tres términos y coeficientes grandes**
> **Problema:** Factoriza completamente $18x^4y^2 - 24x^3y^3 + 30x^2y^4$.
> 1. Paso 1: MCD de 18, 24 y 30. Descomponemos: $18=2\cdot3^2$, $24=2^3\cdot3$, $30=2\cdot3\cdot5$. El MCD es $2\cdot3=6$.
> 2. Paso 2: Variable $x$: exponentes 4, 3, 2. El menor es 2, así que $x^2$ es factor común.
> 3. Paso 3: Variable $y$: exponentes 2, 3, 4. El menor es 2, así que $y^2$ es factor común.
> 4. Paso 4: Factor común completo: $6x^2y^2$.
> 5. Paso 5: Dividir cada término entre $6x^2y^2$: $\frac{18x^4y^2}{6x^2y^2}=3x^2$; $\frac{-24x^3y^3}{6x^2y^2}=-4xy$; $\frac{30x^2y^4}{6x^2y^2}=5y^2$.
> 6. Paso 6: Escribir la factorización: $6x^2y^2(3x^2 - 4xy + 5y^2)$.
> **Respuesta final:** $6x^2y^2(3x^2 - 4xy + 5y^2)$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: sacar un factor incompleto:** $6x^2 + 9x = 3(2x^2 + 3x)$
- ✅ **Forma correcta: sacar el factor común completo:** $6x^2 + 9x = 3x(2x + 3)$
- 💡 **Por qué pasa:** A veces solo nos fijamos en el número y olvidamos la letra común. Para blindarte, revisa siempre: ¿hay un número que divide a todos? ¿hay una letra que aparece en todos con su menor exponente? Si ambas respuestas son sí, el factor común debe incluirlas.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el factor común de $10m^3 + 15m^2$?
- **Opciones:** **$5m^2$ (✓)** | $5m^3$ | $10m^2$
- **Feedback:** ¡Exacto! El MCD de 10 y 15 es 5, y la letra común con menor exponente es $m^2$. Factor común: $5m^2$.

- **⚡ Mini-Check adicional:** ⚡ Factoriza $7x^2y + 14xy^2$.
  - **Opciones:** **$7xy(x + 2y)$ (✓)** | $7xy(x + 2y^2)$ | $7x^2y(1 + 2y)$

---

### Tema 2: Productos Notables (Binomio al Cuadrado)
- **Subtema:** Expansión rápida de (x + a)² sin olvidar el término central
- **ID:** `tema-mat-prod-notables` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-fac-comun`
- **Regla de Oro:** $(a + b)^2 = a^2 + 2ab + b^2$.
- **Resumen base:** Elevar un binomio al cuadrado siempre produce 3 términos: el primero al cuadrado, el DOBLE del primero por el segundo, y el segundo al cuadrado.
- **Analogía:** Imagina un cuadrado dividido en 4 piezas: siempre aparecen 2 rectángulos medianos ($2ab$).

**🌍 ¿Para qué sirve en la vida real?**
Cuando en Bolivia compras un terreno cuadrado de lado $(x + 3)$ metros, su área total no es solo $x^2 + 9$, sino que incluye dos franjas rectangulares de $3x$ cada una. Lo mismo pasa al calcular el espacio para una pizza cuadrada que crece en ambos lados o al diseñar una cancha con márgenes adicionales.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo $(x + 3)^2$, ¿no es simplemente $x^2 + 9$? ¿Por qué aparece ese $6x$?"
- **Profe:** "Imagina un cuadrado dividido en 4 piezas: un cuadrado grande, dos rectángulos medianos y un cuadrado pequeño. Esos dos rectángulos son el término central $2ab$; si los olvidas, tu área queda incompleta."
- **Mateo:** "¡Ah! Entonces el $6x$ son las dos franjas que faltaban. ¡No puedo saltármelas!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La regla de oro — Fórmula del binomio al cuadrado: $(a + b)^2 = a^2 + 2ab + b^2$:** Elevar un binomio al cuadrado **siempre** da tres términos: el cuadrado del primero, el **doble producto** del primero por el segundo, y el cuadrado del segundo. Esta fórmula es la base para no olvidar el término central.
- **2️⃣ ¿Por qué aparece el doble producto? — Demostración geométrica: $(a+b)^2 = a^2 + ab + ab + b^2$:** Un cuadrado de lado $(a+b)$ se divide en 4 piezas: un cuadrado de área $a^2$, dos rectángulos de área $ab$ cada uno, y un cuadrado de área $b^2$. Sumando: $a^2 + ab + ab + b^2 = a^2 + 2ab + b^2$. **Los dos rectángulos iguales** son el término central.
- **3️⃣ Aplica la fórmula paso a paso — Ejemplo: $(x + 3)^2$:** Identifica $a = x$ y $b = 3$. Luego: $a^2 = x^2$; $2ab = 2 \cdot x \cdot 3 = 6x$; $b^2 = 3^2 = 9$. Sumando: $x^2 + 6x + 9$. **Nunca olvides el $6x$**.
- **4️⃣ Cuidado con los signos — Si es $(a - b)^2$, el término central es negativo: $a^2 - 2ab + b^2$:** Porque $b$ se resta, el doble producto lleva signo menos. Ejemplo: $(x - 4)^2 = x^2 - 2 \cdot x \cdot 4 + 4^2 = x^2 - 8x + 16$. **El signo del término central sigue al signo entre los términos**.
- **5️⃣ Verificación con números — Comprueba con valores numéricos:** Si $x = 2$, entonces $(2+3)^2 = 5^2 = 25$. Con la fórmula: $2^2 + 6(2) + 9 = 4 + 12 + 9 = 25$. **¡Coincide!** Así puedes verificar que no olvidaste el término central.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Binomio al cuadrado simple**
> **Problema:** Expande $(x + 5)^2$.
> 1. Identificamos $a = x$ y $b = 5$.
> 2. Cuadrado del primero: $a^2 = x^2$.
> 3. Doble producto: $2ab = 2 \cdot x \cdot 5 = 10x$.
> 4. Cuadrado del segundo: $b^2 = 5^2 = 25$.
> 5. Sumamos: $x^2 + 10x + 25$.
> **Respuesta final:** $(x + 5)^2 = x^2 + 10x + 25$

> **🎯 Nivel Examen — Binomio con coeficiente y signo negativo**
> **Problema:** Expande $(3x - 2)^2$.
> 1. Identificamos $a = 3x$ y $b = 2$ (con signo menos en el medio).
> 2. Cuadrado del primero: $(3x)^2 = 9x^2$.
> 3. Doble producto con signo: $-2 \cdot (3x) \cdot 2 = -12x$.
> 4. Cuadrado del segundo: $2^2 = 4$.
> 5. Sumamos: $9x^2 - 12x + 4$.
> **Respuesta final:** $(3x - 2)^2 = 9x^2 - 12x + 4$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar el término central:** $(x + 3)^2 = x^2 + 9$
- ✅ **Forma correcta: incluir el doble producto:** $(x + 3)^2 = x^2 + 2(x)(3) + 3^2 = x^2 + 6x + 9$
- 💡 **Por qué pasa:** Olvidamos que al elevar al cuadrado, cada término se multiplica por el otro **dos veces** (una en cada dirección). Para blindarte, dibuja siempre el cuadrado dividido en 4 piezas o repite en voz alta: 'primero al cuadrado, doble producto, segundo al cuadrado'.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el término central en $(x + 7)^2$?
- **Opciones:** $7x$ | **$14x$ (✓)** | $49x$
- **Feedback:** ¡Exacto! El término central es $2 \cdot x \cdot 7 = 14x$. ¡No olvidaste el doble!

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el resultado de $(2x + 3)^2$?
  - **Opciones:** $4x^2 + 9$ | **$4x^2 + 12x + 9$ (✓)** | $4x^2 + 6x + 9$

---

### Tema 3: Caso IV: Diferencia de Cuadrados (a² − b²)
- **Subtema:** Factorización relámpago en suma por diferencia
- **ID:** `tema-mat-dif-cuadrados` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-prod-notables`
- **Regla de Oro:** $a^2 - b^2 = (a + b)(a - b)$.
- **Resumen base:** Cuando ves dos cuadrados separados por un signo MENOS, sacas ambas raíces y escribes suma por diferencia.
- **Analogía:** Es como abrir un cierre relámpago en dos mitades espejo: una con $+$ y otra con $-$.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras un terreno cuadrado y luego le recortas una parte cuadrada para hacer un patio, el área restante se calcula con una diferencia de cuadrados. También aparece al simplificar gastos: si tienes Bs. $x^2$ y gastas Bs. $25$, lo que queda se factoriza como $(x+5)(x-5)$ para ver rápidamente dos cantidades que multiplicadas dan ese resto.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué $x^2 - 25$ se factoriza como $(x+5)(x-5)$ y no como $(x-5)(x-5)$? ¡Si los dos son cuadrados, no entiendo por qué uno lleva más y otro menos!"
- **Profe:** "Imagina un cierre relámpago Mashal: al abrirlo, las dos mitades son espejos, una con $+$ y otra con $-$. Si ambas llevaran el mismo signo, al multiplicar no se cancelaría el término del medio; en cambio, con $+$ y $-$ los términos $+5x$ y $-5x$ se anulan y queda solo $x^2 - 25$."
- **Mateo:** "¡Ah! ¡Es como abrir un cierre relámpago en dos mitades espejo: una suma y una resta que se cancelan en el centro!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Reconoce la forma — Diferencia de cuadrados: $a^2 - b^2$:** Debes ver **dos términos que sean cuadrados perfectos** separados por un signo **menos**. Por ejemplo, $x^2 - 25$: $x^2$ es el cuadrado de $x$, y $25$ es el cuadrado de $5$. Si hay un signo $+$ en medio, como $x^2 + 25$, **no** se aplica esta regla en los números reales.
- **2️⃣ Saca las raíces — Identifica $a$ y $b$: $a = \sqrt{a^2}$, $b = \sqrt{b^2}$:** Toma la raíz cuadrada de cada cuadrado perfecto. En $x^2 - 25$, la raíz de $x^2$ es $x$ (o sea $a = x$) y la raíz de $25$ es $5$ (o sea $b = 5$). **Siempre usa la raíz positiva** para escribir la factorización.
- **3️⃣ Escribe suma por diferencia — Fórmula: $a^2 - b^2 = (a + b)(a - b)$:** Coloca las raíces en dos paréntesis: uno con **suma** $(a + b)$ y otro con **resta** $(a - b)$. El orden de los paréntesis no importa porque la multiplicación es conmutativa. Así, $x^2 - 25 = (x + 5)(x - 5)$.
- **4️⃣ Verifica multiplicando — Comprobación: $(a + b)(a - b) = a^2 - b^2$:** Multiplica usando la propiedad distributiva: $(a + b)(a - b) = a(a - b) + b(a - b) = a^2 - ab + ab - b^2$. Los términos $-ab$ y $+ab$ **se cancelan**, y queda $a^2 - b^2$. Por eso la regla funciona.
- **5️⃣ Cuidado con la trampa — Suma de cuadrados: $a^2 + b^2$ no se factoriza así:** Si ves $x^2 + 25$, **no** es $(x+5)(x-5)$ porque eso daría $x^2 - 25$. En los números reales, una suma de cuadrados no se puede factorizar con esta regla; se queda como está o se usa otra técnica (como suma de cubos, que no aplica aquí).

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Factorizar $x^2 - 25$**
> **Problema:** Factoriza completamente: $x^2 - 25$.
> 1. Paso 1: Reconoce que $x^2$ es el cuadrado de $x$ y $25$ es el cuadrado de $5$. Hay un signo menos entre ellos, así que es diferencia de cuadrados.
> 2. Paso 2: Identifica $a = x$ y $b = 5$.
> 3. Paso 3: Aplica la fórmula $a^2 - b^2 = (a + b)(a - b)$: $(x + 5)(x - 5)$.
> 4. Paso 4: Verifica multiplicando: $(x + 5)(x - 5) = x^2 - 5x + 5x - 25 = x^2 - 25$. ¡Correcto!
> **Respuesta final:** $(x + 5)(x - 5)$

> **🎯 Nivel Examen — Factorizar $9x^2 - 16y^2$**
> **Problema:** Factoriza completamente: $9x^2 - 16y^2$.
> 1. Paso 1: Verifica que ambos términos son cuadrados perfectos: $9x^2 = (3x)^2$ y $16y^2 = (4y)^2$. Hay signo menos, así que es diferencia de cuadrados.
> 2. Paso 2: Identifica $a = 3x$ y $b = 4y$.
> 3. Paso 3: Aplica la fórmula: $(3x + 4y)(3x - 4y)$.
> 4. Paso 4: Comprueba multiplicando: $(3x + 4y)(3x - 4y) = 9x^2 - 12xy + 12xy - 16y^2 = 9x^2 - 16y^2$. Los términos del medio se cancelan.
> **Respuesta final:** $(3x + 4y)(3x - 4y)$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: aplicar la regla a una suma:** $x^2 + 25 = (x + 5)(x - 5)$ ❌ (esto daría $x^2 - 25$, no $x^2 + 25$)
- ✅ **Forma correcta:** $x^2 + 25$ no se factoriza como diferencia de cuadrados en los reales; se deja así o se usa otra técnica. La regla solo aplica cuando hay **resta**: $x^2 - 25 = (x + 5)(x - 5)$ ✅
- 💡 **Por qué pasa:** El cerebro ve dos cuadrados y quiere aplicar la fórmula automáticamente, pero olvida que el signo menos es esencial. Para blindarte, **siempre verifica multiplicando**: si al multiplicar no obtienes el binomio original, la factorización es incorrecta.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es la factorización correcta de $x^2 - 49$?
- **Opciones:** **$(x + 7)(x - 7)$ (✓)** | $(x - 7)(x - 7)$ | $(x + 7)(x + 7)$
- **Feedback:** ¡Exacto! $x^2 - 49$ es diferencia de cuadrados: raíz de $x^2$ es $x$, raíz de $49$ es $7$, y se escribe suma por diferencia: $(x+7)(x-7)$.

- **⚡ Mini-Check adicional:** ⚡ ¿Se puede factorizar $x^2 + 16$ usando diferencia de cuadrados?
  - **Opciones:** Sí, como $(x+4)(x-4)$ | **No, porque es una suma de cuadrados (✓)** | Sí, como $(x+4)(x+4)$

---

### 🧩 Laboratorio Gamificado: Juego Relámpago: Productos Notables Express
- **Subtema / Descripción:** Identifica factor común, binomios y diferencias de cuadrados rápido
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `ALGEBRA`)
- **Meta del juego:** Acierta 4 factorizaciones y productos notables (**4** aciertos/victorias)
- **Resumen:** Acierta 4 factorizaciones y productos notables

### Tema 5: Caso VI: Trinomio x² + bx + c
- **Subtema:** Dos números que sumen b y multipliquen c
- **ID:** `tema-mat-factorizacion` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `lab-mat-factorizacion-sprint`
- **Regla de Oro:** $x^2 + (p+q)x + pq = (x+p)(x+q)$.
- **Resumen base:** Busca dos números que multiplicados den $c$ y sumados den $b$.
- **Analogía:** Factorizar es desarmar un producto en sus dos piezas originales.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras salteñas y empanadas para compartir, el precio total y la cantidad de productos forman un trinomio que puedes factorizar para saber cuántos de cada uno compraste. También al calcular áreas de terrenos o al resolver problemas de viajes en flota, aparece este trinomio.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces los números que suman y multiplican son positivos y otras veces negativos? Me confundo con los signos."
- **Profe:** "Mira, es como armar un rompecabezas: el producto $c$ te dice si las piezas son del mismo signo (positivo) o de signos opuestos (negativo), y la suma $b$ te dice cuál es el signo del número mayor. Es como cuando compras salteñas y empanadas: si el total es positivo, ambas cuestan positivo; si es negativo, una es más cara que la otra."
- **Mateo:** "¡Ah! Entonces el signo de $c$ me dice si los números son del mismo signo o no, y el de $b$ me dice cuál es el mayor. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: Entender la forma — El trinomio $x^2 + bx + c$:** Un trinomio de la forma $x^2 + bx + c$ tiene **tres términos**: el cuadrado de $x$, un término con $x$ y un número constante. Por ejemplo, $x^2 + 5x + 6$. Aquí $b=5$ y $c=6$. **La meta** es escribirlo como el producto de dos binomios: $(x + p)(x + q)$.
- **2️⃣ Paso clave: La regla de oro — Relación entre $p$, $q$, $b$ y $c$:** Si multiplicamos $(x+p)(x+q)$ obtenemos $x^2 + (p+q)x + pq$. **Comparando** con $x^2 + bx + c$, vemos que $p+q = b$ y $pq = c$. Es decir, **buscamos dos números que sumados den $b$ y multiplicados den $c$**.
- **3️⃣ Paso clave: El signo de $c$ — ¿Mismo signo o signos opuestos?:** Si $c$ es **positivo**, entonces $p$ y $q$ tienen el **mismo signo** (ambos positivos o ambos negativos). Si $c$ es **negativo**, entonces $p$ y $q$ tienen **signos opuestos** (uno positivo y uno negativo). Esto reduce las posibilidades.
- **4️⃣ Paso clave: El signo de $b$ — ¿Cuál es el mayor?:** Si $c$ es positivo y $b$ es positivo, ambos números son positivos. Si $c$ es positivo y $b$ es negativo, ambos son negativos. Si $c$ es negativo, el signo de $b$ indica el signo del número con **mayor valor absoluto**. Por ejemplo, si $b=5$ (positivo), el número positivo es el mayor en valor absoluto.
- **5️⃣ Paso clave: Encontrar los números — Listar factores de $c$ y probar sumas:** Hacemos una lista de **pares de factores** de $c$ (sin importar el signo) y probamos cuál suma $b$ (con los signos adecuados). Por ejemplo, para $x^2 + 5x + 6$: factores de $6$: $1$ y $6$ (suma $7$), $2$ y $3$ (suma $5$). Como $b=5$, los números son $2$ y $3$. **Verificamos**: $2+3=5$ y $2\cdot3=6$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Factorizar $x^2 + 7x + 12$**
> **Problema:** Factoriza el trinomio $x^2 + 7x + 12$.
> 1. Identificamos $b=7$ y $c=12$. Buscamos dos números que sumen $7$ y multipliquen $12$.
> 2. Como $c=12$ es positivo, los números tienen el mismo signo. Como $b=7$ es positivo, ambos son positivos.
> 3. Listamos pares de factores de $12$: $1$ y $12$ (suma $13$), $2$ y $6$ (suma $8$), $3$ y $4$ (suma $7$).
> 4. Los números son $3$ y $4$, porque $3+4=7$ y $3\cdot4=12$.
> 5. Escribimos la factorización: $(x+3)(x+4)$.
> **Respuesta final:** $(x+3)(x+4)$

> **🎯 Nivel Examen — Factorizar $x^2 - 5x - 14$**
> **Problema:** Factoriza el trinomio $x^2 - 5x - 14$.
> 1. Identificamos $b=-5$ y $c=-14$. Buscamos dos números que sumen $-5$ y multipliquen $-14$.
> 2. Como $c=-14$ es negativo, los números tienen signos opuestos.
> 3. Como $b=-5$ es negativo, el número con mayor valor absoluto es negativo.
> 4. Listamos pares de factores de $14$: $1$ y $14$ (diferencia $13$), $2$ y $7$ (diferencia $5$).
> 5. Para que la suma sea $-5$, los números son $-7$ y $2$, porque $-7+2=-5$ y $(-7)\cdot2=-14$.
> 6. Escribimos la factorización: $(x-7)(x+2)$.
> **Respuesta final:** $(x-7)(x+2)$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Confundir los signos de las raíces:** Si $(x+2)(x+3)=0$, creer que las soluciones son $x=2$ y $x=3$.
- ✅ **Forma correcta:** Si $(x+2)(x+3)=0$, entonces $x+2=0$ o $x+3=0$, así que $x=-2$ o $x=-3$.
- 💡 **Por qué pasa:** Es común olvidar que al igualar a cero, el número dentro del binomio cambia de signo. Para blindarte, **siempre iguala cada factor a cero y despeja $x$**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Para factorizar $x^2 + 9x + 20$, ¿qué dos números necesitas?
- **Opciones:** **$4$ y $5$ (✓)** | $2$ y $10$ | $-4$ y $-5$
- **Feedback:** ¡Correcto! $4+5=9$ y $4\cdot5=20$. Esos son los números.

- **⚡ Mini-Check adicional:** ⚡ Si $c$ es negativo en $x^2 + bx + c$, ¿qué puedes decir de los dos números?
  - **Opciones:** Tienen el mismo signo | **Tienen signos opuestos (✓)** | Ambos son negativos

---

### Tema 6: Caso VII: Trinomio ax² + bx + c (Aspa Simple)
- **Subtema:** Cuando x² tiene un coeficiente distinto de 1
- **ID:** `tema-mat-fac-aspa` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-factorizacion`
- **Regla de Oro:** Producto en cruz de los extremos = término central $bx$.
- **Resumen base:** Descompones el primer término ($ax^2$) y el último ($c$) en columnas, multiplicas en aspa (cruz) y verificas que la suma dé exactamente el término central $bx$.
- **Analogía:** Es como armar una X: si las dos diagonales suman el número del medio, encontraste los paréntesis.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras salteñas y empanadas para una reunión, el costo total depende de dos tipos de productos con precios distintos. Expresar ese gasto como $2x^2 + 5x + 2$ y factorizarlo te ayuda a entender rápidamente cuánto gastas según la cantidad de cada uno. También aparece al calcular áreas de terrenos o al distribuir cuadernos en cajas.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $2x^2 + 5x + 2$ no puedo poner $(2x+2)(x+1)$? Si multiplico $2x$ por $x$ me da $2x^2$, y $2$ por $1$ me da $2$... ¡parece que funciona!"
- **Profe:** "Mateo, es como armar una X con dos caminos: si multiplicas en cruz los extremos, deben sumar el número del medio. En tu intento, $(2x)(1) + (x)(2) = 2x + 2x = 4x$, no $5x$. La X no cierra."
- **Mateo:** "¡Ah! Entonces la suma en cruz debe dar exactamente $5x$, no solo los extremos. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Paso clave: Descomponer los extremos — Descomponer $ax^2$ y $c$ en dos factores cada uno:** Escribimos $ax^2$ como producto de dos términos con $x$: por ejemplo, $2x^2 = (2x)(x)$. Luego escribimos $c$ como producto de dos números: $2 = (1)(2)$. **Colocamos estos factores en dos columnas**, una para los términos con $x$ y otra para los números.
- **2️⃣ Paso clave: Multiplicar en aspa (cruz) — Producto en cruz de los extremos = término central $bx$:** Multiplicamos el primer término de la columna izquierda por el segundo de la derecha, y el segundo de la izquierda por el primero de la derecha. **Luego sumamos esos dos productos**. Esa suma debe ser igual al término central $bx$ (sin el signo, o con signo si es negativo).
- **3️⃣ Paso clave: Verificar la suma — La suma en cruz debe dar exactamente $bx$:** Si la suma coincide con $bx$, hemos encontrado los factores. Si no coincide, **cambiamos el orden o los factores** de $c$ (o de $ax^2$) y probamos de nuevo. No hay que desesperarse: es como probar combinaciones hasta que la X cierre.
- **4️⃣ Paso clave: Escribir los paréntesis en línea horizontal — Los factores se leen en fila, no en diagonal:** Los dos términos de la primera columna forman el primer paréntesis, y los de la segunda columna forman el segundo paréntesis. **Se leen en línea recta horizontal**, no en cruz. Por ejemplo, si las columnas son $(2x, 1)$ y $(x, 2)$, los paréntesis son $(2x+1)(x+2)$.
- **5️⃣ Paso clave: Comprobar multiplicando — Multiplicar los paréntesis para verificar:** Multiplicamos los binomios usando la propiedad distributiva: $(2x+1)(x+2) = 2x(x) + 2x(2) + 1(x) + 1(2) = 2x^2 + 4x + x + 2 = 2x^2 + 5x + 2$. **Si obtenemos el trinomio original, la factorización es correcta**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Factorizar $2x^2 + 7x + 3$**
> **Problema:** Factorizar el trinomio $2x^2 + 7x + 3$ usando el método del aspa simple.
> 1. Descomponemos $2x^2$ como $(2x)(x)$ y $3$ como $(1)(3)$. Colocamos en columnas: izquierda $2x$ y $x$; derecha $1$ y $3$.
> 2. Multiplicamos en cruz: $(2x)(3) = 6x$ y $(x)(1) = x$. Sumamos: $6x + x = 7x$. ¡Coincide con el término central $7x$!
> 3. Escribimos los paréntesis en línea horizontal: $(2x + 1)(x + 3)$.
> 4. Comprobamos: $(2x+1)(x+3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$. Correcto.
> **Respuesta final:** $(2x + 1)(x + 3)$

> **🎯 Nivel Examen — Factorizar $6x^2 - 7x + 2$**
> **Problema:** Factorizar el trinomio $6x^2 - 7x + 2$ usando el aspa simple. (Cuidado con los signos).
> 1. Descomponemos $6x^2$ como $(3x)(2x)$ y $2$ como $(-1)(-2)$ porque el término central es negativo y el último positivo. Colocamos: izquierda $3x$ y $2x$; derecha $-1$ y $-2$.
> 2. Multiplicamos en cruz: $(3x)(-2) = -6x$ y $(2x)(-1) = -2x$. Sumamos: $-6x + (-2x) = -8x$. No coincide con $-7x$.
> 3. Probamos otra combinación: $6x^2$ como $(6x)(x)$ y $2$ como $(-1)(-2)$. Cruz: $(6x)(-2) = -12x$ y $(x)(-1) = -x$. Suma: $-13x$. Tampoco.
> 4. Probamos $6x^2$ como $(3x)(2x)$ y $2$ como $(-2)(-1)$ (cambiando orden). Cruz: $(3x)(-1) = -3x$ y $(2x)(-2) = -4x$. Suma: $-7x$. ¡Coincide!
> 5. Escribimos los paréntesis en línea horizontal: $(3x - 2)(2x - 1)$. Comprobamos: $(3x-2)(2x-1) = 6x^2 -3x -4x +2 = 6x^2 -7x +2$. Correcto.
> **Respuesta final:** $(3x - 2)(2x - 1)$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Leer los paréntesis en diagonal:** Si las columnas son $(2x, 1)$ y $(x, 2)$, escribir $(2x+2)(x+1)$ en lugar de $(2x+1)(x+2)$.
- ✅ **Forma correcta: Leer en línea horizontal:** Los factores se leen en fila: $(2x+1)(x+2)$.
- 💡 **Por qué pasa:** Es fácil confundirse y tomar los términos en diagonal porque la cruz nos hace pensar en diagonales. Para blindarte, después de escribir los paréntesis, **multiplica mentalmente el primer término de cada paréntesis** y verifica que dé $ax^2$; luego multiplica los últimos y verifica que dé $c$.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En el aspa simple para $3x^2 + 10x + 8$, si descompones $3x^2$ como $(3x)(x)$ y $8$ como $(2)(4)$, ¿cuál es la suma en cruz?
- **Opciones:** $(3x)(4) + (x)(2) = 12x + 2x = 14x$ | **$(3x)(2) + (x)(4) = 6x + 4x = 10x$ (✓)** | $(3x)(8) + (x)(1) = 24x + x = 25x$
- **Feedback:** ¡Exacto! La suma en cruz es $6x + 4x = 10x$, que coincide con el término central. ¡Has encontrado los factores!

- **⚡ Mini-Check adicional:** ⚡ Si al factorizar $2x^2 + 5x + 2$ obtienes las columnas $(2x, 1)$ y $(x, 2)$, ¿cómo escribes los paréntesis?
  - **Opciones:** $(2x+2)(x+1)$ | **$(2x+1)(x+2)$ (✓)** | $(2x+x)(1+2)$

---

## 11. Ecuaciones (1° y 2° Grado)

- **ID:** `camp-mat-ecuaciones` | **Grado sugerido:** 2° a 5° Sec. | **Duración:** 4 semanas
- **Enfoque:** Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas.

### Tema 1: Ecuaciones Lineales (1° Grado)
- **Subtema:** Despeje seguro de la incógnita x en balanza
- **ID:** `tema-mat-ecuaciones-lineales` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Regla de Oro:** $ax + b = c \Rightarrow x = \frac{c - b}{a}$.
- **Resumen base:** Para despejar x, haz la operación contraria en ambos lados de la balanza hasta dejar la x sola.
- **Analogía:** Una ecuación es una balanza: lo que haces en un platillo debes hacerlo en el otro.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas para compartir con tus amigos y quieres saber cuánto cuesta cada una si pagaste Bs. 50 en total y además compraste una gaseosa de Bs. 8, necesitas resolver una ecuación lineal. También al calcular cuántos viajes en flota puedes hacer con cierto presupuesto, o cuántas horas debes estudiar para alcanzar una nota deseada.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué cuando paso un número al otro lado del igual cambia de signo? ¿No sería más fácil solo moverlo sin cambiar nada?"
- **Profe:** "Imagina una balanza en equilibrio: si en el platillo izquierdo tienes $3x - 7$ y en el derecho $14$, para quitar el $-7$ de la izquierda debes sumar $7$ en ambos platillos. Así la balanza sigue equilibrada y el $-7$ desaparece porque $-7+7=0$. No es magia, es hacer la operación contraria en los dos lados."
- **Mateo:** "¡Ah! Entonces no es que el número cambie de signo por arte de magia, sino que sumo lo contrario en ambos lados para que se cancele. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entiende la balanza — Una ecuación es una balanza en equilibrio: $izquierda = derecha$:** El signo $=$ significa que lo que hay a la izquierda pesa exactamente lo mismo que lo que hay a la derecha. Si sumas, restas, multiplicas o divides por un número (distinto de cero) en un lado, debes hacer **exactamente lo mismo** en el otro lado para mantener el equilibrio. El objetivo es dejar la incógnita $x$ sola en un platillo.
- **2️⃣ Aísla el término con x — Quita lo que suma o resta junto a $x$ usando la operación contraria:** Si tienes $ax + b = c$, el término $b$ está sumando (o restando) a $ax$. Para eliminarlo, **suma o resta el opuesto de $b$ en ambos lados**. Por ejemplo, si $b$ es $-7$, sumas $7$ en ambos lados porque $-7+7=0$. Así obtienes $ax = c - b$.
- **3️⃣ Despeja x dividiendo — Si $ax = d$, divide ambos lados entre $a$ para dejar $x$ sola:** El coeficiente $a$ está multiplicando a $x$. La operación contraria es dividir. Divides **ambos lados** entre $a$ (con $a \neq 0$): $\frac{ax}{a} = \frac{d}{a}$, y como $\frac{a}{a}=1$, queda $x = \frac{d}{a}$. Recuerda que $d$ es el resultado después de haber quitado $b$.
- **4️⃣ Verifica tu solución — Sustituye el valor de $x$ en la ecuación original y comprueba la igualdad:** Reemplaza el valor encontrado en la ecuación original. Si ambos lados dan lo mismo, la solución es correcta. Por ejemplo, en $3x - 7 = 14$, si $x=7$, entonces $3(7)-7 = 21-7 = 14$, que coincide con el lado derecho. **Siempre verifica** para detectar errores de signo o de operaciones.
- **5️⃣ Fórmula general — Resumen: $ax + b = c \Rightarrow x = \frac{c - b}{a}$:** Esta fórmula resume los pasos: primero resta $b$ a ambos lados (o suma su opuesto) para obtener $ax = c - b$, luego divide entre $a$ para obtener $x = \frac{c - b}{a}$. Úsala como atajo, pero **comprende cada paso** para no equivocarte con los signos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Resolver una ecuación lineal sencilla**
> **Problema:** Resuelve $2x + 5 = 13$.
> 1. Paso 1: El término $+5$ está sumando a $2x$. Para eliminarlo, restamos $5$ en ambos lados: $2x + 5 - 5 = 13 - 5$.
> 2. Paso 2: Simplificamos: $2x = 8$.
> 3. Paso 3: El coeficiente $2$ multiplica a $x$. Dividimos ambos lados entre $2$: $\frac{2x}{2} = \frac{8}{2}$.
> 4. Paso 4: Simplificamos: $x = 4$.
> 5. Paso 5: Verificamos: $2(4) + 5 = 8 + 5 = 13$. ¡Correcto!
> **Respuesta final:** $x = 4$

> **🎯 Nivel Examen — Ecuación con término negativo y verificación**
> **Problema:** Resuelve $3x - 7 = 14$ y verifica tu respuesta.
> 1. Paso 1: El término $-7$ está restando a $3x$. Para eliminarlo, sumamos $7$ en ambos lados: $3x - 7 + 7 = 14 + 7$.
> 2. Paso 2: Simplificamos: $3x = 21$.
> 3. Paso 3: Dividimos ambos lados entre $3$: $\frac{3x}{3} = \frac{21}{3}$.
> 4. Paso 4: Simplificamos: $x = 7$.
> 5. Paso 5: Verificamos: $3(7) - 7 = 21 - 7 = 14$. Coincide con el lado derecho, así que la solución es correcta.
> **Respuesta final:** $x = 7$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar cambiar el signo al trasladar un término:** En $3x - 7 = 14$, pasar el $-7$ al otro lado como $-7$: $3x = 14 - 7 = 7$, luego $x = \frac{7}{3}$. **Incorrecto**.
- ✅ **Forma correcta: sumar 7 en ambos lados:** $3x - 7 + 7 = 14 + 7 \Rightarrow 3x = 21 \Rightarrow x = 7$. **Correcto**.
- 💡 **Por qué pasa:** El error ocurre porque se piensa que 'pasar' un término es solo moverlo, pero en realidad estamos **sumando o restando** su opuesto en ambos lados. Para blindarte, pregúntate: '¿Qué operación está haciendo este número? ¿Cómo la deshago?' y hazla en los dos lados.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En la ecuación $5x + 2 = 17$, ¿cuál es el primer paso correcto para despejar $x$?
- **Opciones:** **Restar 2 en ambos lados: $5x = 15$ (✓)** | Dividir entre 5 en ambos lados: $x + 2 = \frac{17}{5}$ | Sumar 2 en ambos lados: $5x = 19$
- **Feedback:** ¡Exacto! Para eliminar el $+2$ que suma a $5x$, restamos 2 en ambos lados y mantenemos el equilibrio. Luego dividiremos entre 5.

- **⚡ Mini-Check adicional:** ⚡ Si $4x - 3 = 9$, ¿cuál es el valor de $x$?
  - **Opciones:** **$x = 3$ (✓)** | $x = 1.5$ | $x = 12$

---

### ⚖️ Laboratorio Gamificado: Laboratorio: Balanza de Ecuaciones Lineales
- **Subtema / Descripción:** Despeja x manteniendo el equilibrio en ambos platillos
- **Juego / Motor usado:** `EQUATION_BALANCE` (Herramienta: `EQUATION_BALANCE_GAME`)
- **Meta del juego:** Despeja x en 3 ecuaciones usando la balanza (**3** aciertos/victorias)
- **Resumen:** Despeja x en 3 ecuaciones usando la balanza

### Tema 3: Ecuaciones con Paréntesis (Propiedad Distributiva)
- **Subtema:** Multiplica el número de afuera por todo lo de adentro
- **ID:** `tema-mat-ec-parentesis` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `lab-mat-ecuaciones-balanza`
- **Regla de Oro:** $k(x + a) = kx + ka$ (no olvides multiplicar el segundo término).
- **Resumen base:** Antes de mover términos, elimina los paréntesis multiplicando el factor externo por CADA término interno (o dividiendo ambos lados).
- **Analogía:** Si compras 3 combos iguales de (hamburguesa + soda), recibes 3 hamburguesas Y 3 sodas.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras 3 combos de salteña + refresco, pagas 3 salteñas y 3 refrescos. En una flota, si el pasaje de adulto es $x$ y el de niño es $x-2$, para 4 adultos y 2 niños el costo total es $4x + 2(x-2)$. Así, las ecuaciones con paréntesis aparecen al calcular gastos, descuentos o mezclas en la vida diaria boliviana.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $3(x+2)$ no puedo simplemente escribir $3x+2$? Si el 3 está afuera, ¿no solo multiplica a la $x$?"
- **Profe:** "Imagina que compras 3 combos iguales de (hamburguesa + soda). No recibes 3 hamburguesas y una sola soda, ¿verdad? Recibes 3 hamburguesas Y 3 sodas. La propiedad distributiva es exactamente eso: el número de afuera multiplica a TODO lo que está adentro del paréntesis."
- **Mateo:** "¡Ah! Entonces el 3 multiplica a la $x$ y también al 2. ¡No puedo dejar al 2 sin multiplicar!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La regla de oro — Propiedad distributiva: $k(x + a) = kx + ka$:** El número $k$ que está fuera del paréntesis multiplica a **cada término** dentro: primero a $x$ y luego a $a$. **Nunca** se multiplica solo al primero. Esta regla también funciona con resta: $k(x - a) = kx - ka$.
- **2️⃣ Aplicar la distributiva — Multiplicar el factor externo por cada término interno:** Si tienes $3(x + 2)$, multiplicas $3 \cdot x = 3x$ y $3 \cdot 2 = 6$. Luego escribes $3x + 6$. **Verifica** que ambos términos hayan sido multiplicados. Si hay un signo menos, como $5(x - 4)$, queda $5x - 20$.
- **3️⃣ Resolver la ecuación — Despejar la incógnita después de eliminar paréntesis:** Una vez sin paréntesis, la ecuación es lineal simple. Por ejemplo: $3x + 6 = 21$. Restas 6 a ambos lados: $3x = 15$. Luego divides entre 3: $x = 5$. **Siempre** realiza la misma operación en ambos lados para mantener la igualdad.
- **4️⃣ Cuando hay paréntesis en ambos lados — Distribuir en cada lado antes de simplificar:** Si la ecuación es $2(x + 3) = 4(x - 1)$, aplicas distributiva en ambos lados: $2x + 6 = 4x - 4$. Luego agrupas términos semejantes: pasa $2x$ al otro lado restando y $-4$ sumando: $6 + 4 = 4x - 2x$, es decir $10 = 2x$, y $x = 5$. **No olvides** distribuir en los dos lados.
- **5️⃣ Dividir ambos lados (alternativa) — Si el paréntesis está multiplicado por un número, puedes dividir primero:** En $3(x + 2) = 21$, como el 3 multiplica a todo el paréntesis, puedes dividir ambos lados entre 3: $x + 2 = 7$. Luego restas 2: $x = 5$. **Esta estrategia** es útil cuando el número divide exactamente al otro lado. Pero si no divide exacto, es mejor distribuir.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Ecuación con paréntesis simple**
> **Problema:** Resuelve $4(x + 3) = 28$.
> 1. Aplicamos la propiedad distributiva: $4 \cdot x + 4 \cdot 3 = 28$, es decir $4x + 12 = 28$.
> 2. Restamos 12 a ambos lados: $4x = 28 - 12 = 16$.
> 3. Dividimos entre 4: $x = \frac{16}{4} = 4$.
> 4. Verificación: $4(4 + 3) = 4 \cdot 7 = 28$. ¡Correcto!
> **Respuesta final:** $x = 4$

> **🎯 Nivel Examen — Ecuación con paréntesis en ambos lados y signo negativo**
> **Problema:** Resuelve $5(x - 2) = 3(x + 4) - 2$.
> 1. Distribuimos en el lado izquierdo: $5x - 10$. En el derecho: $3x + 12 - 2$, que simplifica a $3x + 10$. La ecuación queda $5x - 10 = 3x + 10$.
> 2. Agrupamos términos con $x$ a un lado: restamos $3x$ a ambos lados: $5x - 3x - 10 = 10$, es decir $2x - 10 = 10$.
> 3. Sumamos 10 a ambos lados: $2x = 20$.
> 4. Dividimos entre 2: $x = 10$.
> 5. Verificación: $5(10 - 2) = 5 \cdot 8 = 40$; $3(10 + 4) - 2 = 3 \cdot 14 - 2 = 42 - 2 = 40$. ¡Correcto!
> **Respuesta final:** $x = 10$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar multiplicar el segundo término:** $3(x + 2) \rightarrow 3x + 2$ (incorrecto)
- ✅ **Forma correcta: multiplicar ambos términos:** $3(x + 2) = 3x + 6$
- 💡 **Por qué pasa:** El cerebro ve el 3 junto a la $x$ y multiplica solo eso, olvidando que el 2 también está dentro del paréntesis. Para blindarte, **siempre** escribe el paso intermedio: $3 \cdot x + 3 \cdot 2$ antes de simplificar.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado correcto de aplicar la propiedad distributiva a $2(x + 5)$?
- **Opciones:** $2x + 5$ | **$2x + 10$ (✓)** | $2x + 7$
- **Feedback:** ¡Exacto! Multiplicaste $2 \cdot x = 2x$ y $2 \cdot 5 = 10$, obteniendo $2x + 10$.

- **⚡ Mini-Check adicional:** ⚡ Si $3(x - 4) = 15$, ¿cuál es el valor de $x$?
  - **Opciones:** **$x = 9$ (✓)** | $x = 7$ | $x = 3$

---

### Tema 4: Ecuaciones con Fracciones
- **Subtema:** Cómo eliminar denominadores limpiamente
- **ID:** `tema-mat-ec-fracc` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎨 **Abrir Pintador de Fracciones y Decimales** (`FRACTION_DECIMAL_PAINTER`) — *Pinta cuadrículas 10×10 y barras visuales + Modo Reto*
- **Prerrequisito:** `tema-mat-ec-parentesis`
- **Regla de Oro:** $\frac{x}{d} + b = c \Rightarrow x = (c - b) \cdot d$.
- **Resumen base:** Primero despeja sumas o restas sueltas; luego el número que está dividiendo a la $x$ pasa multiplicando al otro lado.
- **Analogía:** Primero quitas las capas externas (sumas/restas) y al final liberas el denominador.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras salteñas en el mercado y quieres saber cuánto cuesta cada una si el total incluye un envase, o cuando repartes una cuenta de pizza entre amigos y agregas propina, aparecen ecuaciones con fracciones. En Bolivia, calcular el precio unitario de un producto o el aporte de cada uno en una compra grupal es pan de cada día.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo multiplicar primero por el denominador? Si tengo $\frac{x}{3} + 2 = 6$, ¿no puedo hacer $x + 2 = 18$?"
- **Profe:** "Imagina que tienes una caja con $x$ salteñas divididas en 3 grupos y además 2 salteñas sueltas. Si multiplicas todo por 3, también multiplicas las 2 salteñas sueltas, pero eso no es lo que quieres: primero debes quitar esas 2 salteñas sueltas para que la caja quede sola."
- **Mateo:** "¡Ah! Primero resto el 2, así queda solo $\frac{x}{3} = 4$, y luego multiplico por 3 para obtener $x = 12$."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Aislar el término con fracción — Primero despeja sumas o restas sueltas:** Si la ecuación tiene un número sumando o restando fuera de la fracción, **pásalo al otro lado con la operación contraria**. Por ejemplo, en $\frac{x}{3} + 2 = 6$, el $+2$ se convierte en $-2$ al otro lado: $\frac{x}{3} = 6 - 2 = 4$. Así la fracción queda sola.
- **2️⃣ Multiplicar por el denominador — El denominador pasa multiplicando:** Cuando tienes $\frac{x}{d} = k$, el número $d$ que está dividiendo a $x$ **pasa multiplicando al otro lado**: $x = k \cdot d$. En el ejemplo, $\frac{x}{3} = 4$ se convierte en $x = 4 \cdot 3 = 12$.
- **3️⃣ Verificar la solución — Comprobar siempre en la ecuación original:** Reemplaza el valor de $x$ en la ecuación original para ver si se cumple. Con $x=12$: $\frac{12}{3} + 2 = 4 + 2 = 6$. **¡Correcto!**
- **4️⃣ Ecuaciones con varios términos fraccionarios — Encontrar denominador común:** Si hay fracciones en ambos lados, como $\frac{x}{2} + \frac{1}{3} = \frac{5}{6}$, primero encuentra el **mínimo común múltiplo (MCM)** de los denominadores (2, 3, 6) que es 6. Multiplica toda la ecuación por 6 para eliminar denominadores: $6 \cdot \frac{x}{2} + 6 \cdot \frac{1}{3} = 6 \cdot \frac{5}{6}$, simplificando: $3x + 2 = 5$. Luego resuelve: $3x = 3 \Rightarrow x = 1$.
- **5️⃣ Cuidado con signos y paréntesis — Distribuir correctamente al multiplicar:** Si multiplicas toda la ecuación por el denominador, **debes multiplicar cada término**, incluso los que están fuera de la fracción. Por ejemplo, en $\frac{x}{4} - 3 = 2$, si multiplicas por 4 antes de restar, obtienes $x - 12 = 8$, que también es válido, pero es más propenso a errores. **Recomendación:** primero aísla la fracción y luego multiplica.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Ecuación simple con fracción**
> **Problema:** Resuelve: $\frac{x}{5} + 3 = 7$
> 1. Paso 1: Restar 3 a ambos lados para aislar la fracción: $\frac{x}{5} = 7 - 3 = 4$.
> 2. Paso 2: Multiplicar ambos lados por 5 (el denominador) para despejar $x$: $x = 4 \cdot 5 = 20$.
> 3. Paso 3: Verificar: $\frac{20}{5} + 3 = 4 + 3 = 7$. ¡Correcto!
> **Respuesta final:** $x = 20$

> **🎯 Nivel Examen — Ecuación con fracciones en ambos lados y constante**
> **Problema:** Resuelve: $\frac{2x}{3} - \frac{1}{2} = \frac{x}{6} + 1$
> 1. Paso 1: Encontrar el MCM de los denominadores 3, 2 y 6, que es 6. Multiplicar toda la ecuación por 6: $6\left(\frac{2x}{3} - \frac{1}{2}\right) = 6\left(\frac{x}{6} + 1\right)$.
> 2. Paso 2: Distribuir: $6 \cdot \frac{2x}{3} - 6 \cdot \frac{1}{2} = 6 \cdot \frac{x}{6} + 6 \cdot 1$, simplificando: $4x - 3 = x + 6$.
> 3. Paso 3: Restar $x$ a ambos lados: $4x - x - 3 = 6 \Rightarrow 3x - 3 = 6$. Luego sumar 3: $3x = 9$.
> 4. Paso 4: Dividir entre 3: $x = 3$. Verificar: $\frac{2(3)}{3} - \frac{1}{2} = 2 - 0.5 = 1.5$; $\frac{3}{6} + 1 = 0.5 + 1 = 1.5$. ¡Correcto!
> **Respuesta final:** $x = 3$

**🚨 Contraste Anti-Trampa:**
- ❌ **Multiplicar por el denominador sin restar primero:** En $\frac{x}{3} + 2 = 6$, multiplicar por 3 directamente: $x + 2 = 18 \Rightarrow x = 16$. (Incorrecto, porque no se respetó la jerarquía de operaciones).
- ✅ **Primero restar, luego multiplicar:** En $\frac{x}{3} + 2 = 6$, restar 2: $\frac{x}{3} = 4$. Luego multiplicar por 3: $x = 12$.
- 💡 **Por qué pasa:** El error ocurre porque se olvida que el 2 también está siendo multiplicado por 3 si se aplica a toda la ecuación, pero como está sumando, no se puede simplemente sumar 2 al otro lado después de multiplicar. Para blindarse: **siempre aislar primero el término con la fracción** y luego multiplicar por el denominador.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el primer paso correcto para resolver $\frac{x}{4} - 5 = 3$?
- **Opciones:** Multiplicar por 4 ambos lados para eliminar la fracción. | **Sumar 5 a ambos lados para aislar la fracción. (✓)** | Restar 3 a ambos lados.
- **Feedback:** ¡Exacto! Primero sumas 5 para dejar $\frac{x}{4}$ sola, luego multiplicas por 4.

- **⚡ Mini-Check adicional:** ⚡ Resuelve mentalmente: $\frac{x}{2} + 1 = 4$. ¿Cuánto vale $x$?
  - **Opciones:** **$x = 6$ (✓)** | $x = 8$ | $x = 2$

---

### Tema 5: Problemas de Planteo e Inecuaciones (>, <)
- **Subtema:** Traduce lenguaje verbal a ecuaciones y resuelve desigualdades
- **ID:** `tema-mat-ec-planteo` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-ec-fracc`
- **Regla de Oro:** Doble $= 2x$, aumentado $= +$, disminuido $= -$. En $2x - 3 > 7 \Rightarrow x > 5$.
- **Resumen base:** Traduce palabra por palabra: "doble" es $2x$, "triple" es $3x$, "aumentado" es $+$. En inecuaciones se despeja igual que una ecuación.
- **Analogía:** Plantear una ecuación es traducir una historia del español al idioma matemático.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en la feria de El Alto compras salteñas y quieres saber cuántas puedes llevar con Bs. 50, o cuando en el colegio necesitas al menos 75 puntos para aprobar, estás usando inecuaciones. Y si un albañil dice 'el doble de ladrillos más 10 es igual a 90', estás traduciendo lenguaje verbal a ecuaciones.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué cuando dice 'el doble de un número más 5' a veces es $2x+5$ y a veces $2(x+5)$? ¡Me confundo!"
- **Profe:** "Es como pedir una salteña: 'doble salteña con llajua aparte' no es lo mismo que 'doble de salteña con llajua'. La coma y el orden cambian todo. En matemáticas, la palabra 'más' después de 'doble' indica que primero duplicas y luego sumas."
- **Mateo:** "¡Ah! Entonces 'el doble de (un número más 5)' lleva paréntesis porque primero sumo y luego duplico."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Traducir palabras a símbolos — Diccionario verbal → matemático:** Asigna una letra a lo desconocido: **'un número'** → $x$. Luego reemplaza palabra por palabra: **'doble'** → $2x$, **'triple'** → $3x$, **'aumentado en'** → $+$, **'disminuido en'** → $-$, **'es'** → $=$. Por ejemplo: 'El doble de un número aumentado en 5 es 19' se traduce como $2x + 5 = 19$.
- **2️⃣ Resolver ecuaciones paso a paso — Despejar la incógnita sin saltos:** Para $2x + 5 = 19$: primero **resta 5** a ambos lados: $2x + 5 - 5 = 19 - 5$ → $2x = 14$. Luego **divide entre 2** ambos lados: $\frac{2x}{2} = \frac{14}{2}$ → $x = 7$. Verifica: $2(7)+5=14+5=19$. ✓
- **3️⃣ Inecuaciones: misma mecánica, otro símbolo — Despejar como ecuación, pero con $>$, $<$, $\geq$, $\leq$:** En $2x - 3 > 7$, suma 3 a ambos lados: $2x - 3 + 3 > 7 + 3$ → $2x > 10$. Divide entre 2 (positivo): $\frac{2x}{2} > \frac{10}{2}$ → $x > 5$. **El signo NO cambia** porque dividimos por un número positivo.
- **4️⃣ Regla de oro para el signo — ¿Cuándo se voltea la desigualdad?:** Solo se voltea el signo cuando **multiplicas o divides por un número negativo**. Ejemplo: $-2x > 6$. Divides entre $-2$: $\frac{-2x}{-2} < \frac{6}{-2}$ → $x < -3$. El signo $>$ se convirtió en $<$. Si el coeficiente es positivo, el signo se mantiene.
- **5️⃣ Verificar la solución — Comprobar con un valor de prueba:** Para $x > 5$, elige $x=6$: $2(6)-3 = 12-3 = 9 > 7$ ✓. Elige $x=4$: $2(4)-3 = 8-3 = 5$ que NO es $>7$ ✓. Así confirmas que la desigualdad se cumple solo para valores mayores que 5.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Traducir y resolver una ecuación**
> **Problema:** El triple de un número disminuido en 4 es igual a 20. Halla el número.
> 1. Sea $x$ el número. 'Triple' → $3x$. 'Disminuido en 4' → $-4$. 'Es igual a 20' → $=20$. Ecuación: $3x - 4 = 20$.
> 2. Suma 4 a ambos lados: $3x - 4 + 4 = 20 + 4$ → $3x = 24$.
> 3. Divide entre 3: $\frac{3x}{3} = \frac{24}{3}$ → $x = 8$.
> 4. Verifica: $3(8)-4 = 24-4 = 20$ ✓.
> **Respuesta final:** $x = 8$

> **🎯 Nivel Examen — Inecuación con contexto real**
> **Problema:** Para aprobar el curso, Ana necesita al menos 75 puntos. Si ya tiene 45 puntos y el examen final vale 30 puntos, ¿cuántos puntos como mínimo debe obtener en el examen para aprobar?
> 1. Sea $x$ los puntos que obtendrá en el examen. 'Al menos 75' significa $\geq 75$. La suma de lo que ya tiene más lo que obtendrá debe ser $\geq 75$: $45 + x \geq 75$.
> 2. Resta 45 a ambos lados: $45 + x - 45 \geq 75 - 45$ → $x \geq 30$.
> 3. Como el examen vale 30 puntos, el mínimo es 30. Verifica: $45+30=75 \geq 75$ ✓.
> 4. Si obtiene 29: $45+29=74$ que no es $\geq 75$ ✗.
> **Respuesta final:** $x \geq 30$ (debe obtener al menos 30 puntos)

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: voltear el signo cuando el coeficiente es positivo:** En $2x - 3 > 7$, después de sumar 3: $2x > 10$. Luego dividir entre 2 y **voltear** el signo: $x < 5$ (¡INCORRECTO!).
- ✅ **Forma correcta: mantener el signo si divides por positivo:** En $2x - 3 > 7$, sumar 3: $2x > 10$. Dividir entre 2 (positivo): $x > 5$. El signo se mantiene.
- 💡 **Por qué pasa:** Confundir la regla de voltear el signo solo cuando se multiplica o divide por negativo. Para blindarte, pregúntate: '¿El número por el que divido es negativo?' Si no, el signo queda igual.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es la traducción correcta de 'el doble de un número más 5 es 19'?
- **Opciones:** **$2x + 5 = 19$ (✓)** | $2(x + 5) = 19$ | $2x = 19 + 5$
- **Feedback:** ¡Exacto! 'El doble de un número' es $2x$, y 'más 5' se suma después: $2x+5=19$.

- **⚡ Mini-Check adicional:** ⚡ Resuelve la inecuación $3x + 2 < 11$. ¿Cuál es la solución?
  - **Opciones:** **$x < 3$ (✓)** | $x > 3$ | $x < 9$

---

### Tema 6: Ecuaciones Cuadráticas (2° Grado)
- **Subtema:** Raíces por factorización y fórmula general
- **ID:** `tema-mat-ec-cuadraticas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-ec-planteo`
- **Regla de Oro:** $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
- **Resumen base:** Una ecuación cuadrática tiene hasta 2 soluciones. Factorízala como $(x - r_1)(x - r_2) = 0$ o usa la fórmula general.
- **Analogía:** Una parábola puede cruzar el piso en dos puntos: esos dos cruces son tus dos raíces.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, las ecuaciones cuadráticas aparecen al calcular el área de un terreno rectangular, al modelar la trayectoria de una pelota de fútbol en una cancha, o al determinar cuántas empanadas se deben vender para cubrir costos y obtener ganancias. Por ejemplo, si el ingreso por ventas de salteñas está dado por $I(x) = -2x^2 + 20x$, resolver $I(x)=0$ nos dice cuántas salteñas se deben vender para no perder ni ganar.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué cuando tengo $(x-2)(x-3)=0$ las soluciones son $x=2$ y $x=3$? ¿No debería ser $x=-2$ y $x=-3$?"
- **Profe:** "Mira, Mateo: si dos números multiplicados dan cero, al menos uno debe ser cero. Es como si en una cancha dos jugadores se paran en la línea de gol: si el marcador es cero, uno de los dos necesariamente está en cero. Así, si $(x-2)=0$, entonces $x$ debe ser $2$ para que $2-2=0$. No cambiamos el signo, simplemente preguntamos: ¿qué número hace que el paréntesis valga cero?"
- **Mateo:** "¡Ah! Entonces $x=2$ porque $2-2=0$, y $x=3$ porque $3-3=0$. ¡No hay que cambiar el signo, sino encontrar el número que anula cada paréntesis!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Forma general — Toda ecuación cuadrática se escribe como $ax^2 + bx + c = 0$:** Una ecuación de segundo grado tiene la forma **$ax^2 + bx + c = 0$**, donde $a$, $b$ y $c$ son números reales y **$a \neq 0$**. Por ejemplo, $2x^2 - 5x + 3 = 0$ tiene $a=2$, $b=-5$, $c=3$. Si $a=0$, ya no es cuadrática sino lineal.
- **2️⃣ Factorización — Si el trinomio se factoriza como $(x - r_1)(x - r_2) = 0$, las raíces son $r_1$ y $r_2$:** Buscamos dos números que multiplicados den $c$ y sumados den $b$ (cuando $a=1$). Luego escribimos **$(x - r_1)(x - r_2) = 0$**. Por la propiedad del producto cero, si un producto es cero, al menos uno de los factores es cero. Así, $x - r_1 = 0$ o $x - r_2 = 0$, de donde **$x = r_1$ o $x = r_2$**.
- **3️⃣ Fórmula general — Cuando no se factoriza fácil, usamos $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$:** La fórmula general resuelve cualquier ecuación cuadrática. Primero identificamos $a$, $b$, $c$. Luego calculamos el **discriminante** $\Delta = b^2 - 4ac$. Si $\Delta > 0$, hay dos raíces reales; si $\Delta = 0$, una raíz doble; si $\Delta < 0$, no hay raíces reales. Después sustituimos en la fórmula y simplificamos con cuidado.
- **4️⃣ Discriminante — El discriminante $\Delta = b^2 - 4ac$ nos dice cuántas soluciones reales hay:** Calculamos $\Delta = b^2 - 4ac$. Si $\Delta > 0$, la parábola cruza el eje $x$ en dos puntos (dos raíces reales distintas). Si $\Delta = 0$, toca el eje en un punto (raíz doble). Si $\Delta < 0$, no cruza el eje (sin raíces reales). Esto nos ayuda a anticipar el resultado antes de resolver.
- **5️⃣ Verificación — Siempre comprueba sustituyendo las raíces en la ecuación original:** Reemplaza cada raíz en la ecuación original para verificar que se cumple la igualdad. Por ejemplo, si $x=2$ en $x^2 - 5x + 6 = 0$, entonces $2^2 - 5(2) + 6 = 4 - 10 + 6 = 0$. ¡Correcto! Esta práctica evita errores de signo.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Resolver por factorización**
> **Problema:** Resuelve la ecuación $x^2 - 5x + 6 = 0$ por factorización.
> 1. Buscamos dos números que multiplicados den $6$ y sumados den $-5$. Esos números son $-2$ y $-3$, porque $(-2)(-3)=6$ y $(-2)+(-3)=-5$.
> 2. Escribimos la factorización: $(x - 2)(x - 3) = 0$.
> 3. Aplicamos la propiedad del producto cero: $x - 2 = 0$ o $x - 3 = 0$.
> 4. Resolvemos cada ecuación: $x = 2$ o $x = 3$.
> 5. Verificamos: si $x=2$, $2^2 -5(2)+6 = 4-10+6=0$; si $x=3$, $3^2 -5(3)+6 = 9-15+6=0$. ¡Correcto!
> **Respuesta final:** $x = 2$ y $x = 3$

> **🎯 Nivel Examen — Aplicación con fórmula general**
> **Problema:** Resuelve la ecuación $2x^2 - 4x - 6 = 0$ usando la fórmula general.
> 1. Identificamos los coeficientes: $a=2$, $b=-4$, $c=-6$.
> 2. Calculamos el discriminante: $\Delta = b^2 - 4ac = (-4)^2 - 4(2)(-6) = 16 + 48 = 64$.
> 3. Como $\Delta = 64 > 0$, hay dos raíces reales. Aplicamos la fórmula: $x = \frac{-b \pm \sqrt{\Delta}}{2a} = \frac{-(-4) \pm \sqrt{64}}{2(2)} = \frac{4 \pm 8}{4}$.
> 4. Calculamos las dos soluciones: $x_1 = \frac{4 + 8}{4} = \frac{12}{4} = 3$; $x_2 = \frac{4 - 8}{4} = \frac{-4}{4} = -1$.
> 5. Verificamos: para $x=3$: $2(3)^2 -4(3) -6 = 18 -12 -6 = 0$; para $x=-1$: $2(-1)^2 -4(-1) -6 = 2 +4 -6 = 0$. ¡Correcto!
> **Respuesta final:** $x = 3$ y $x = -1$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: cambiar el signo al resolver el paréntesis:** De $(x-2)=0$ concluir que $x=-2$ (incorrecto).
- ✅ **Forma correcta: despejar sumando:** $(x-2)=0 \Rightarrow x = 2$ (porque $2-2=0$).
- 💡 **Por qué pasa:** A veces pensamos que al pasar el $-2$ al otro lado cambia de signo, pero aquí no estamos pasando un término: estamos resolviendo una ecuación donde el paréntesis debe ser cero. La operación correcta es sumar $2$ a ambos lados: $x-2+2=0+2$, entonces $x=2$. Para blindarte, pregúntate siempre: ¿qué número hace que el paréntesis valga cero?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si $(x - 4)(x + 1) = 0$, ¿cuáles son las soluciones?
- **Opciones:** **$x = 4$ y $x = -1$ (✓)** | $x = -4$ y $x = 1$ | $x = 4$ y $x = 1$
- **Feedback:** ¡Exacto! Para que el producto sea cero, $x-4=0$ da $x=4$, y $x+1=0$ da $x=-1$. ¡Muy bien!

- **⚡ Mini-Check adicional:** ⚡ ¿Cuántas soluciones reales tiene la ecuación $x^2 + 4x + 4 = 0$?
  - **Opciones:** Dos soluciones reales distintas | **Una solución real doble (✓)** | Ninguna solución real

---

## 12. Sistemas de Ecuaciones 2×2

- **ID:** `camp-mat-sistemas` | **Grado sugerido:** 3° a 5° Sec. | **Duración:** 4 semanas
- **Enfoque:** Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas.

### Tema 1: Método de Sustitución
- **Subtema:** Ideal cuando una letra ya está despejada (ej. y = 2x)
- **ID:** `tema-mat-sistemas-sustitucion` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Regla de Oro:** Despeja una variable → Sustitúyela en la otra ecuación → Resuelve.
- **Resumen base:** Si ya conoces a qué equivale una letra (ej. $y = 2x$), sustitúyela en la segunda ecuación para quedarte con una sola incógnita.
- **Analogía:** Es como cambiar un billete de Bs. 20 por dos de Bs. 10 para poder pagar exacto.

**🌍 ¿Para qué sirve en la vida real?**
En una feria de El Alto, compras salteñas y empanadas. Si sabes que cada salteña cuesta el doble que una empanada y que en total pagaste Bs. 15 por 5 productos, necesitas resolver un sistema de ecuaciones. El método de sustitución te permite usar esa relación (como $y = 2x$) para encontrar el precio de cada uno sin adivinar.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si ya me dicen que $y = 2x$, ¿por qué no puedo simplemente decir que $y$ vale 2 y $x$ vale 1? ¿No es más fácil?"
- **Profe:** "Imagina que cambias un billete de Bs. 20 por dos de Bs. 10. No cambias el valor, solo la forma. Así, cuando veas $y$ en la otra ecuación, lo reemplazas por su 'billete equivalente' $2x$. Así todo queda en una sola moneda: la $x$."
- **Mateo:** "¡Ah! Es como cambiar el billete para poder sumar todo en la misma moneda. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Despejar una variable — Despejar una variable en una ecuación:** Si una ecuación ya tiene una variable despejada (ej. $y = 2x$), **ya tienes el primer paso hecho**. Si no, elige una variable y despeja: por ejemplo, de $x + y = 15$, puedes obtener $y = 15 - x$. **Asegúrate de que la variable quede sola a un lado**.
- **2️⃣ Sustituir en la otra ecuación — Reemplazar la variable despejada en la otra ecuación:** Toma la expresión que obtuviste (ej. $y = 2x$) y **sustitúyela en la otra ecuación** donde aparezca esa variable. Si la otra ecuación es $x + y = 15$, reemplaza $y$ por $2x$: $x + (2x) = 15$. **No olvides los paréntesis** para no confundirte.
- **3️⃣ Resolver la ecuación con una incógnita — Simplificar y resolver para la variable restante:** Combina términos semejantes: $x + 2x = 3x$. Luego resuelve la ecuación $3x = 15$ dividiendo ambos lados entre 3: $x = 5$. **Verifica cada operación** para no arrastrar errores.
- **4️⃣ Encontrar el valor de la otra variable — Sustituir el valor hallado en la ecuación despejada:** Ya sabes que $x = 5$. Usa la ecuación donde despejaste $y$: $y = 2x$. Reemplaza $x$ por 5: $y = 2(5) = 10$. **Así obtienes el valor de la otra variable**.
- **5️⃣ Verificar la solución — Comprobar en ambas ecuaciones originales:** Sustituye $x = 5$ y $y = 10$ en las ecuaciones originales: $y = 2x \Rightarrow 10 = 2(5) = 10$ ✓; $x + y = 15 \Rightarrow 5 + 10 = 15$ ✓. **Si ambas se cumplen, la solución es correcta**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Sistema con variable ya despejada**
> **Problema:** Resuelve el sistema: $y = 3x$ y $x + y = 12$.
> 1. La primera ecuación ya tiene $y$ despejada: $y = 3x$.
> 2. Sustituimos $y$ en la segunda ecuación: $x + (3x) = 12$.
> 3. Combinamos términos semejantes: $4x = 12$.
> 4. Dividimos ambos lados entre 4: $x = 3$.
> 5. Sustituimos $x = 3$ en $y = 3x$: $y = 3(3) = 9$.
> 6. Verificamos: $9 = 3(3)$ ✓ y $3 + 9 = 12$ ✓.
> **Respuesta final:** $x = 3$, $y = 9$

> **🎯 Nivel Examen — Problema aplicado con trampa de signos**
> **Problema:** En una tienda, el precio de una salteña es el doble que el de una empanada. Si compras 3 salteñas y 2 empanadas, pagas Bs. 24. ¿Cuánto cuesta cada una?
> 1. Definimos variables: $s$ = precio de salteña, $e$ = precio de empanada.
> 2. La relación es $s = 2e$ (salteña cuesta el doble).
> 3. La ecuación de costo total: $3s + 2e = 24$.
> 4. Sustituimos $s = 2e$ en la ecuación: $3(2e) + 2e = 24$.
> 5. Multiplicamos: $6e + 2e = 24$.
> 6. Combinamos: $8e = 24$.
> 7. Dividimos entre 8: $e = 3$.
> 8. Sustituimos en $s = 2e$: $s = 2(3) = 6$.
> 9. Verificamos: $3(6) + 2(3) = 18 + 6 = 24$ ✓.
> **Respuesta final:** Salteña: Bs. 6, Empanada: Bs. 3

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Olvidar sumar la $x$ original:** Si $y = 2x$ y $x + y = 15$, escribir $2x = 15$ y obtener $x = 7.5$ (incorrecto).
- ✅ **Forma correcta: Sumar términos semejantes:** $x + 2x = 15 \Rightarrow 3x = 15 \Rightarrow x = 5$.
- 💡 **Por qué pasa:** Al sustituir, es fácil olvidar que la $x$ original sigue allí. Para blindarte, **escribe siempre los paréntesis** al reemplazar: $x + (2x) = 15$, y luego suma con cuidado.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si tienes $y = 4x$ y $x + y = 20$, ¿cuál es la ecuación después de sustituir?
- **Opciones:** **$x + 4x = 20$ (✓)** | $4x = 20$ | $x + 4 = 20$
- **Feedback:** ¡Exacto! Reemplazaste $y$ por $4x$ y mantuviste la $x$ original, quedando $x + 4x = 20$.

- **⚡ Mini-Check adicional:** ⚡ Resuelve: si $x + 4x = 20$, ¿cuánto vale $x$?
  - **Opciones:** $x = 5$ | **$x = 4$ (✓)** | $x = 20$

---

### Tema 2: Método de Igualación
- **Subtema:** Despeja la misma letra en ambas ecuaciones e iguálalas
- **ID:** `tema-mat-sistemas-igualacion` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-sistemas-sustitucion`
- **Regla de Oro:** Si $y = A$ y $y = B$, entonces $A = B$.
- **Resumen base:** Si ambas ecuaciones tienen despejada la misma letra ($y = \dots$ y $y = \dots$), entonces sus dos lados derechos deben ser iguales.
- **Analogía:** Si dos caminos distintos miden lo mismo que el puente $y$, entonces ambos caminos miden igual entre sí.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras salteñas y empanadas en un mismo pedido, o cuando comparas el costo de dos planes de internet, te encuentras con dos ecuaciones que relacionan las mismas cantidades. El método de igualación te permite descubrir el precio unitario o la cantidad exacta igualando dos expresiones que representan lo mismo.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo $y = x + 3$ y $y = 2x - 1$, ¿por qué puedo igualar $x + 3$ con $2x - 1$? ¿No sería mejor sumarlas o restarlas?"
- **Profe:** "Imagina que el puente $y$ es el mismo en dos caminos distintos: uno mide $x + 3$ y el otro $2x - 1$. Como ambos caminos llegan al mismo puente, sus longitudes deben ser iguales. Así, $x + 3 = 2x - 1$."
- **Mateo:** "¡Ah! Si los dos caminos miden lo mismo que el puente, entonces miden igual entre sí. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Despeja la misma letra — Despejar la misma variable en ambas ecuaciones:** En cada ecuación, **despeja la misma letra** (por ejemplo, $y$). Si una ecuación ya tiene $y$ despejada, déjala así; en la otra, realiza las operaciones necesarias para dejar $y$ sola a un lado. **Nunca despejes $x$ en una y $y$ en la otra**.
- **2️⃣ Iguala las expresiones — Si $y = A$ y $y = B$, entonces $A = B$:** Como ambas expresiones representan el mismo valor de $y$, **igualamos los lados derechos**: $A = B$. Esta es la regla de oro del método de igualación.
- **3️⃣ Resuelve la ecuación resultante — Resolver la ecuación con una sola variable:** La igualación produce una ecuación con una sola letra (por ejemplo, $x$). **Resuélvela paso a paso**: agrupa términos semejantes, suma o resta, y divide o multiplica para despejar la variable.
- **4️⃣ Sustituye para encontrar la otra variable — Reemplazar el valor hallado en una ecuación despejada:** Una vez que tienes el valor de una variable (por ejemplo, $x = 4$), **sustitúyelo en cualquiera de las expresiones despejadas** (por ejemplo, $y = x + 3$) para calcular la otra variable.
- **5️⃣ Verifica la solución — Comprobar en ambas ecuaciones originales:** Sustituye los valores de $x$ e $y$ en **ambas ecuaciones originales**. Si ambas se cumplen, la solución es correcta. Si no, revisa los pasos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Igualación directa con $y$ despejada**
> **Problema:** Resuelve el sistema: $y = x + 3$ y $y = 2x - 1$.
> 1. Como ambas ecuaciones tienen $y$ despejada, igualamos los lados derechos: $x + 3 = 2x - 1$.
> 2. Restamos $x$ a ambos lados: $3 = x - 1$.
> 3. Sumamos $1$ a ambos lados: $4 = x$, es decir, $x = 4$.
> 4. Sustituimos $x = 4$ en $y = x + 3$: $y = 4 + 3 = 7$.
> 5. Verificamos en la segunda ecuación: $y = 2(4) - 1 = 8 - 1 = 7$. ¡Correcto!
> **Respuesta final:** $x = 4$, $y = 7$

> **🎯 Nivel Examen — Igualación con despeje previo y verificación**
> **Problema:** Resuelve el sistema: $2x + y = 8$ y $x - y = 1$.
> 1. Despejamos $y$ en ambas ecuaciones. En la primera: $y = 8 - 2x$. En la segunda: $y = x - 1$.
> 2. Igualamos: $8 - 2x = x - 1$.
> 3. Sumamos $2x$ a ambos lados: $8 = 3x - 1$.
> 4. Sumamos $1$ a ambos lados: $9 = 3x$.
> 5. Dividimos entre $3$: $x = 3$.
> 6. Sustituimos $x = 3$ en $y = x - 1$: $y = 3 - 1 = 2$.
> 7. Verificamos en la primera ecuación: $2(3) + 2 = 6 + 2 = 8$. ¡Correcto! En la segunda: $3 - 2 = 1$. ¡Correcto!
> **Respuesta final:** $x = 3$, $y = 2$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: despejar letras distintas:** En $2x + y = 8$ despejar $y = 8 - 2x$, y en $x - y = 1$ despejar $x = 1 + y$. Luego igualar $8 - 2x = 1 + y$ (¡no se puede porque son letras diferentes!).
- ✅ **Forma correcta: despejar la misma letra:** Despejar $y$ en ambas: $y = 8 - 2x$ y $y = x - 1$. Igualar: $8 - 2x = x - 1$. Resolver: $x = 3$, $y = 2$.
- 💡 **Por qué pasa:** A veces, por apuro, despejamos la letra que parece más fácil en cada ecuación, pero para igualar necesitamos que ambas expresiones representen lo mismo. **Blindaje:** antes de igualar, verifica que ambas ecuaciones tengan despejada la misma letra.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si tienes $y = 2x + 1$ y $y = 3x - 4$, ¿qué ecuación obtienes al igualar?
- **Opciones:** **$2x + 1 = 3x - 4$ (✓)** | $2x + 1 + 3x - 4 = 0$ | $2x + 1 = y$
- **Feedback:** ¡Exacto! Al tener $y$ despejada en ambas, igualamos los lados derechos: $2x + 1 = 3x - 4$.

- **⚡ Mini-Check adicional:** ⚡ En el sistema $x + y = 5$ y $2x - y = 1$, si despejas $y$ en ambas, ¿cuál es la igualación correcta?
  - **Opciones:** **$5 - x = 2x - 1$ (✓)** | $5 - x = 1 - 2x$ | $x - 5 = 2x - 1$

---

### Tema 3: Método de Reducción (Eliminación)
- **Subtema:** Suma o resta ecuaciones para eliminar una letra
- **ID:** `tema-mat-sistemas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `tema-mat-sistemas-igualacion`
- **Regla de Oro:** Elimina una incógnita primero, luego sustituye para hallar la segunda.
- **Resumen base:** Suma o resta las dos ecuaciones para eliminar una variable al instante y despeja la otra.
- **Analogía:** Dos pistas independientes te revelan exactamente el precio de cada producto.

**🌍 ¿Para qué sirve en la vida real?**
En una feria de Bolivia, compras 2 salteñas y 3 empanadas por Bs. 23, y tu amigo compra 2 salteñas y 1 empanada por Bs. 13. ¿Cuánto cuesta cada una? Con el método de reducción, sumas o restas las ecuaciones para eliminar una variable y descubrir los precios al instante.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces sumamos y a veces restamos las ecuaciones? ¿No sería más fácil despejar una letra y ya?"
- **Profe:** "Mira, Mateo: es como si tuvieras dos pistas: una dice 'dos salteñas y tres empanadas cuestan Bs. 23' y la otra 'dos salteñas y una empanada cuestan Bs. 13'. Si restas las pistas, las salteñas desaparecen y te queda solo el precio de las empanadas. La reducción es como cancelar lo que se repite para ver lo que buscas."
- **Mateo:** "¡Ah! Entonces sumar o restar es como hacer desaparecer la letra que estorba para ver la otra."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Observa los coeficientes — Alinea las ecuaciones y busca la variable a eliminar:** Escribe las dos ecuaciones una debajo de la otra, alineando las mismas letras. Fíjate en los **coeficientes** (los números que multiplican a cada letra). Si son **opuestos** (ej. $3x$ y $-3x$), sumaremos; si son **iguales** (ej. $2y$ y $2y$), restaremos. El objetivo es que al operar, una variable desaparezca.
- **2️⃣ Suma o resta las ecuaciones — Operación vertical: suma si son opuestos, resta si son iguales:** Suma o resta **miembro a miembro**: los términos con $x$ con los de $x$, los términos con $y$ con los de $y$, y los números con los números. Por ejemplo, si sumas $x + y = 10$ y $x - y = 2$, obtienes $(x+x) + (y-y) = 10+2$, es decir, $2x = 12$. La variable $y$ se elimina porque $y - y = 0$.
- **3️⃣ Despeja la variable que queda — Resuelve la ecuación resultante:** La ecuación que queda tiene una sola variable. Despéjala usando operaciones inversas. Si tienes $2x = 12$, divides ambos lados entre $2$: $x = 12/2 = 6$. **No olvides** simplificar y verificar el resultado.
- **4️⃣ Sustituye para hallar la otra variable — Reemplaza el valor conocido en cualquiera de las ecuaciones originales:** Elige una de las ecuaciones originales (la más sencilla) y sustituye el valor hallado. Por ejemplo, si $x = 6$ y usas $x + y = 10$, entonces $6 + y = 10$. Despeja $y$: $y = 10 - 6 = 4$. **Siempre** calcula ambas variables.
- **5️⃣ Verifica en ambas ecuaciones — Comprueba que la solución satisface el sistema:** Sustituye los valores de $x$ e $y$ en **las dos** ecuaciones originales. Si ambas se cumplen, la solución es correcta. Por ejemplo, con $x=6$, $y=4$: en $x + y = 10$: $6+4=10$ ✓; en $x - y = 2$: $6-4=2$ ✓. Si alguna falla, revisa los pasos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Sistema con coeficientes opuestos**
> **Problema:** Resuelve el sistema: $\begin{cases} 2x + 3y = 12 \\ 2x - 3y = 0 \end{cases}$
> 1. Observamos que los coeficientes de $y$ son opuestos: $+3y$ y $-3y$. Sumamos las ecuaciones miembro a miembro: $(2x+2x) + (3y-3y) = 12+0$.
> 2. Simplificamos: $4x + 0 = 12$, es decir, $4x = 12$.
> 3. Despejamos $x$: $x = 12/4 = 3$.
> 4. Sustituimos $x=3$ en la primera ecuación: $2(3) + 3y = 12 \Rightarrow 6 + 3y = 12 \Rightarrow 3y = 6 \Rightarrow y = 2$.
> 5. Verificamos en la segunda ecuación: $2(3) - 3(2) = 6 - 6 = 0$ ✓.
> **Respuesta final:** $x = 3$, $y = 2$

> **🎯 Nivel Examen — Problema aplicado con trampa de signos**
> **Problema:** En una tienda, 3 cuadernos y 2 lápices cuestan Bs. 19; 3 cuadernos y 5 lápices cuestan Bs. 31. ¿Cuánto cuesta cada cuaderno y cada lápiz?
> 1. Definimos variables: $c$ = precio de un cuaderno, $l$ = precio de un lápiz. El sistema es: $\begin{cases} 3c + 2l = 19 \\ 3c + 5l = 31 \end{cases}$.
> 2. Los coeficientes de $c$ son iguales ($3c$ y $3c$). Restamos la primera ecuación de la segunda: $(3c-3c) + (5l-2l) = 31-19$.
> 3. Simplificamos: $0 + 3l = 12 \Rightarrow 3l = 12 \Rightarrow l = 4$.
> 4. Sustituimos $l=4$ en la primera ecuación: $3c + 2(4) = 19 \Rightarrow 3c + 8 = 19 \Rightarrow 3c = 11 \Rightarrow c = 11/3$. ¡Cuidado! El resultado no es entero. Revisamos: $31-19=12$, $5l-2l=3l$, $3l=12 \Rightarrow l=4$. Luego $3c + 8 = 19 \Rightarrow 3c = 11 \Rightarrow c = 11/3$. Pero el precio debe ser entero. ¿Error en el enunciado? Verificamos con $l=4$: $3c+2(4)=19 \Rightarrow 3c=11$, no es entero. Entonces, el problema original tiene un error. Pero para fines didácticos, aceptamos fracción: $c = 11/3$ bolivianos. Sin embargo, en un examen real, revisaríamos los datos. Concluimos: $c = 11/3$, $l=4$.
> 5. Verificamos en la segunda ecuación: $3(11/3) + 5(4) = 11 + 20 = 31$ ✓.
> **Respuesta final:** $c = \frac{11}{3}$ Bs, $l = 4$ Bs

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Hallar solo $x$ y olvidar $y$:** Resolver $x + y = 10$ y $x - y = 2$: sumamos y obtenemos $2x = 12 \Rightarrow x = 6$. Y responder solo $x=6$.
- ✅ **Forma correcta: Hallar ambas variables y verificar:** Después de $x=6$, sustituimos en $x+y=10$: $6+y=10 \Rightarrow y=4$. Verificamos en $x-y=2$: $6-4=2$ ✓. Solución: $x=6$, $y=4$.
- 💡 **Por qué pasa:** A veces nos emocionamos al eliminar una variable y olvidamos que el sistema tiene dos incógnitas. Para blindarte, escribe siempre 'Solución: (x, y)' y verifica en ambas ecuaciones.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si tienes el sistema $\begin{cases} 2x + y = 7 \\ 2x - y = 1 \end{cases}$, ¿qué operación conviene hacer para eliminar una variable?
- **Opciones:** **Sumar las ecuaciones (✓)** | Restar las ecuaciones | Multiplicar la primera por 2
- **Feedback:** ¡Exacto! Al sumar, los términos $+y$ y $-y$ se cancelan y queda $4x = 8$, fácil de resolver.

- **⚡ Mini-Check adicional:** ⚡ En el sistema $\begin{cases} 3x + 2y = 12 \\ 3x - 2y = 0 \end{cases}$, después de sumar, ¿qué ecuación obtienes?
  - **Opciones:** **$6x = 12$ (✓)** | $6x + 4y = 12$ | $6x = 0$

---

### ⚖️ Laboratorio Gamificado: Laboratorio: Equilibrio Algebraico 2×2
- **Subtema / Descripción:** Resuelve 3 despejes rápidos para consolidar sustitución y reducción
- **Juego / Motor usado:** `EQUATION_BALANCE` (Herramienta: `EQUATION_BALANCE_GAME`)
- **Meta del juego:** Completa 3 despejes exactos en la balanza (**3** aciertos/victorias)
- **Resumen:** Completa 3 despejes exactos en la balanza

### Tema 5: Problemas Reales con 2 Incógnitas
- **Subtema:** Traduce enunciados de suma y diferencia a ecuaciones
- **ID:** `tema-mat-sistemas-problemas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚖️ **Jugar Balanza Interactiva de Ecuaciones** (`EQUATION_BALANCE_GAME`) — *Equilibra ambos platillos para despejar x visualmente*
- **Prerrequisito:** `lab-mat-sistemas-balanza`
- **Regla de Oro:** $x + y = S,\; x - y = D \Rightarrow x = \frac{S+D}{2},\; y = \frac{S-D}{2}$.
- **Resumen base:** Cuando conoces la suma ($S$) y la diferencia ($D$) de dos cantidades, el sistema se resuelve en 1 paso: el mayor es $(S+D)/2$.
- **Analogía:** Si entre dos hermanos suman 14 años y se llevan 2 años, el mayor tiene $(14+2)/2 = 8$ años.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando dos amigos compran una pizza y quieren repartirla según lo que cada uno pagó, o cuando en una flota se sabe que entre dos pasajeros suman cierta edad y se llevan años de diferencia, necesitamos plantear ecuaciones con dos incógnitas. También al calcular cuánto dinero tienen dos hermanos si entre ambos juntan Bs. 100 y uno tiene Bs. 20 más que el otro.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si sé que entre dos números suman 12 y su diferencia es 4, ¿por qué no puedo simplemente restar 12 menos 4 y ya?"
- **Profe:** "Imagina que tienes dos montones de salteñas: uno más grande que el otro. Si juntas ambos montones tienes 12 salteñas, y si quitas las que sobran del montón grande, te quedan 4. La diferencia te dice cuántas sobran, no cuántas hay en cada montón. Para repartir parejo, primero le das la mitad de la diferencia al montón pequeño y luego divides todo entre dos."
- **Mateo:** "¡Ah! Entonces la diferencia hay que repartirla, no restarla directamente. Por eso el mayor es (suma + diferencia) dividido entre 2."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entender el sistema — Dos cantidades desconocidas: $x$ (mayor) e $y$ (menor):** Cuando un problema dice que dos números suman $S$ y se diferencian en $D$, podemos llamar $x$ al número mayor e $y$ al menor. Así, planteamos dos ecuaciones: **$x + y = S$** (la suma) y **$x - y = D$** (la diferencia).
- **2️⃣ Sumar las ecuaciones — Sumamos miembro a miembro para eliminar $y$:** Si sumamos las dos ecuaciones: $(x + y) + (x - y) = S + D$. Los términos $+y$ y $-y$ se cancelan, quedando **$2x = S + D$**. Luego dividimos entre 2: **$x = \frac{S + D}{2}$**. Así obtenemos el número mayor.
- **3️⃣ Restar las ecuaciones — Restamos para eliminar $x$ y hallar $y$:** Si restamos la segunda ecuación de la primera: $(x + y) - (x - y) = S - D$. Esto da $x + y - x + y = S - D$, es decir, **$2y = S - D$**. Dividiendo entre 2: **$y = \frac{S - D}{2}$**. Así obtenemos el número menor.
- **4️⃣ Verificar la solución — Comprobamos que los valores cumplen ambas condiciones:** Siempre reemplazamos $x$ e $y$ en las ecuaciones originales: $x + y$ debe dar $S$ y $x - y$ debe dar $D$. Si no coincide, revisamos los cálculos. **La verificación es obligatoria** para evitar errores.
- **5️⃣ Responder lo que preguntan — Leer bien si piden el mayor o el menor:** Muchas veces el problema pregunta por el número mayor, pero calculamos ambos. **Debemos fijarnos en la pregunta final** para dar la respuesta correcta. Si piden el mayor, usamos $x$; si piden el menor, usamos $y$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Suma y diferencia simples**
> **Problema:** Dos números suman $12$ y su diferencia es $4$. ¿Cuál es el número mayor y cuál el menor?
> 1. Llamamos $x$ al número mayor e $y$ al menor. Planteamos: $x + y = 12$ y $x - y = 4$.
> 2. Sumamos las ecuaciones: $(x + y) + (x - y) = 12 + 4 \Rightarrow 2x = 16 \Rightarrow x = 8$.
> 3. Restamos las ecuaciones: $(x + y) - (x - y) = 12 - 4 \Rightarrow 2y = 8 \Rightarrow y = 4$.
> 4. Verificamos: $8 + 4 = 12$ y $8 - 4 = 4$. Correcto.
> **Respuesta final:** El número mayor es $8$ y el menor es $4$.

> **🎯 Nivel Examen — Problema con contexto real**
> **Problema:** En una flota, dos pasajeros conversan: entre sus edades suman $50$ años y uno es $8$ años mayor que el otro. ¿Cuántos años tiene el mayor?
> 1. Sea $x$ la edad del mayor e $y$ la del menor. Entonces $x + y = 50$ y $x - y = 8$.
> 2. Sumamos: $2x = 50 + 8 = 58 \Rightarrow x = 29$.
> 3. Restamos: $2y = 50 - 8 = 42 \Rightarrow y = 21$.
> 4. Verificamos: $29 + 21 = 50$ y $29 - 21 = 8$. La pregunta pide la edad del mayor, que es $x$.
> **Respuesta final:** El pasajero mayor tiene $29$ años.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: responder el número menor cuando piden el mayor:** Si suman $12$ y difieren en $4$, calculamos $y = \frac{12-4}{2} = 4$ y respondemos $4$ como el mayor.
- ✅ **Forma correcta: identificar cuál es el mayor:** El mayor es $x = \frac{12+4}{2} = 8$. El menor es $y = \frac{12-4}{2} = 4$. Como piden el mayor, la respuesta es $8$.
- 💡 **Por qué pasa:** A veces calculamos rápido y no leemos con cuidado la pregunta. Para blindarnos, siempre escribimos qué representa cada variable y releemos el enunciado antes de dar la respuesta final.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si dos números suman $20$ y su diferencia es $6$, ¿cuál es el número mayor?
- **Opciones:** **$13$ (✓)** | $7$ | $10$
- **Feedback:** ¡Exacto! El mayor es $\frac{20+6}{2} = 13$. El menor sería $7$.

- **⚡ Mini-Check adicional:** ⚡ Si la suma de dos números es $30$ y su diferencia es $10$, ¿cuál es el número menor?
  - **Opciones:** $20$ | **$10$ (✓)** | $15$

---

## 13. Geometría Plana

- **ID:** `camp-mat-geometria` | **Grado sugerido:** 2° a 5° Sec. | **Duración:** 4 semanas
- **Enfoque:** Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia.

### Tema 1: Ángulos: Complementarios, Suplementarios y Opuestos
- **Subtema:** Reglas de 90°, 180° y rectas cruzadas en X
- **ID:** `tema-mat-geo-angulos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Regla de Oro:** Complementarios $= 90^\circ$ · Suplementarios $= 180^\circ$ · Opuestos en X $=$ Iguales.
- **Resumen base:** Antes de entrar a figuras, domina los 3 secretos de los ángulos: complementarios suman 90°, suplementarios sobre una recta suman 180° y los opuestos por el vértice siempre miden igual.
- **Analogía:** Un ángulo de 90° es la esquina de una hoja; 180° es una línea recta abierta por completo.

**🌍 ¿Para qué sirve en la vida real?**
Cuando doblas una esquina de tu cuaderno para hacer una boleta, o cuando dos calles se cruzan en una esquina de tu barrio, los ángulos complementarios, suplementarios y opuestos aparecen sin que te des cuenta. En Bolivia, los albañiles usan la escuadra de 90° para levantar paredes rectas y los carpinteros calculan ángulos suplementarios para cortar madera que encaje perfecto.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces los ángulos suman 90 y otras veces 180? ¡Me confundo!"
- **Profe:** "Mira, Mateo: imagina que tienes una pizza. Si la cortas en 4 partes iguales, cada ángulo en el centro es de 90° (como una esquina de tu cuaderno). Si la cortas por la mitad, tienes 180° (como una línea recta). Los complementarios son como dos pedazos que juntos forman una esquina; los suplementarios son como dos pedazos que juntos forman una línea recta."
- **Mateo:** "¡Ah! ¡Entonces 90° es la esquina y 180° es la línea recta! ¡Ya no me confundo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Ángulos complementarios — Dos ángulos son complementarios si suman $90^\circ$:** Si tienes un ángulo $a$ y su complementario $b$, entonces **$a + b = 90^\circ$**. Para encontrar el complementario de un ángulo, **restas su medida de 90**: $b = 90^\circ - a$. Por ejemplo, si $a = 35^\circ$, entonces $b = 90^\circ - 35^\circ = 55^\circ$. **Siempre positivo** y menor que $90^\circ$.
- **2️⃣ Ángulos suplementarios — Dos ángulos son suplementarios si suman $180^\circ$:** Si tienes un ángulo $c$ y su suplementario $d$, entonces **$c + d = 180^\circ$**. Para encontrar el suplementario, **restas su medida de 180**: $d = 180^\circ - c$. Por ejemplo, si $c = 130^\circ$, entonces $d = 180^\circ - 130^\circ = 50^\circ$. **Siempre positivo** y menor que $180^\circ$.
- **3️⃣ Ángulos opuestos por el vértice — Cuando dos rectas se cruzan, los ángulos opuestos son iguales:** Al cruzar dos rectas se forman 4 ángulos. Los que están **enfrentados** (opuestos por el vértice) **miden exactamente lo mismo**. Si un ángulo mide $x$, su opuesto también mide $x$. Además, los ángulos **adyacentes** (vecinos) son suplementarios: suman $180^\circ$. Así, si conoces un ángulo, puedes deducir los otros tres.
- **4️⃣ Cómo identificar el tipo de ángulo — Pistas para no confundir complementario con suplementario:** **Complementario** viene de 'completar' una **esquina de $90^\circ$** (como una L). **Suplementario** viene de 'suplemento' que es **media vuelta de $180^\circ$** (como una línea recta). Si el problema menciona 'esquina', 'perpendicular' o '90°', es complementario. Si menciona 'recta', 'lineal' o '180°', es suplementario.
- **5️⃣ Resolución de ecuaciones con ángulos — Usa las sumas para plantear ecuaciones y resolver:** Si te dicen que dos ángulos son complementarios y uno es el doble del otro, planteas: $x + 2x = 90^\circ$. Resuelves: $3x = 90^\circ \Rightarrow x = 30^\circ$. El otro es $2x = 60^\circ$. **Verifica**: $30^\circ + 60^\circ = 90^\circ$. Para suplementarios, la suma es $180^\circ$: $x + 2x = 180^\circ \Rightarrow 3x = 180^\circ \Rightarrow x = 60^\circ$, y el otro $120^\circ$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Encontrar el complementario y suplementario**
> **Problema:** Si un ángulo mide $40^\circ$, ¿cuánto mide su complementario y su suplementario?
> 1. Para el complementario: $90^\circ - 40^\circ = 50^\circ$. Verificamos: $40^\circ + 50^\circ = 90^\circ$.
> 2. Para el suplementario: $180^\circ - 40^\circ = 140^\circ$. Verificamos: $40^\circ + 140^\circ = 180^\circ$.
> 3. Respuesta: complementario $= 50^\circ$, suplementario $= 140^\circ$.
> **Respuesta final:** $50^\circ$ y $140^\circ$

> **🎯 Nivel Examen — Ángulos opuestos y adyacentes en rectas cruzadas**
> **Problema:** Dos rectas se cruzan formando un ángulo de $65^\circ$. ¿Cuánto miden los otros tres ángulos?
> 1. El ángulo opuesto por el vértice mide lo mismo: $65^\circ$.
> 2. Los ángulos adyacentes son suplementarios: $180^\circ - 65^\circ = 115^\circ$.
> 3. El otro ángulo adyacente también mide $115^\circ$ (opuesto al anterior).
> 4. Verificación: $65^\circ + 115^\circ + 65^\circ + 115^\circ = 360^\circ$ (suma total alrededor del punto).
> **Respuesta final:** Los ángulos miden $65^\circ$, $115^\circ$, $65^\circ$ y $115^\circ$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Confundir complementario con suplementario:** Si un ángulo mide $30^\circ$, su complementario es $180^\circ - 30^\circ = 150^\circ$ (incorrecto).
- ✅ **Forma correcta:** El complementario de $30^\circ$ es $90^\circ - 30^\circ = 60^\circ$. El suplementario es $180^\circ - 30^\circ = 150^\circ$.
- 💡 **Por qué pasa:** Ocurre porque ambas palabras suenan parecido y ambos son 'complementos'. Para blindarte, recuerda: **complementario** = **esquina** = $90^\circ$; **suplementario** = **recta** = $180^\circ$. Dibuja una L y una línea recta mentalmente.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si dos ángulos son suplementarios y uno mide $75^\circ$, ¿cuánto mide el otro?
- **Opciones:** $15^\circ$ | **$105^\circ$ (✓)** | $25^\circ$
- **Feedback:** ¡Correcto! $180^\circ - 75^\circ = 105^\circ$. Los suplementarios suman $180^\circ$.

- **⚡ Mini-Check adicional:** ⚡ En dos rectas que se cruzan, si un ángulo mide $120^\circ$, ¿cuánto mide su ángulo opuesto por el vértice?
  - **Opciones:** $60^\circ$ | **$120^\circ$ (✓)** | $240^\circ$

---

### Tema 2: Áreas y Ángulos de Triángulos
- **Subtema:** Base por altura entre 2 y suma de 180°
- **ID:** `tema-mat-geometria-plana` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geo-angulos`
- **Regla de Oro:** $A_{\triangle} = \frac{b \cdot h}{2},\; \alpha + \beta + \gamma = 180^\circ$.
- **Resumen base:** Los ángulos internos de todo triángulo suman $180^\circ$ y su área es base por altura dividido entre 2.
- **Analogía:** Todo triángulo es exactamente la mitad de un rectángulo con la misma base y altura.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una salteña triangular en La Paz o calculas cuánta pintura necesitas para un techo a dos aguas en Cochabamba, estás usando áreas de triángulos. También cuando ves una señal de tránsito triangular o diseñas un banderín para una cancha en Santa Cruz, los ángulos y áreas triangulares están presentes.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué el área de un triángulo es base por altura entre 2? ¿No sería más fácil solo multiplicar base por altura como en el rectángulo?"
- **Profe:** "Imagina que tienes un rectángulo de base 10 cm y altura 6 cm. Si lo cortas por una diagonal, obtienes dos triángulos idénticos. Por eso, el área de un triángulo es exactamente la mitad del rectángulo: base por altura dividido entre 2."
- **Mateo:** "¡Ah! Entonces el triángulo es la mitad de un rectángulo, por eso dividimos entre 2."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La suma de ángulos: $180^\circ$ — ¿Por qué los ángulos internos suman $180^\circ$?:** Toma cualquier triángulo y recorta sus tres esquinas. Si las juntas por los vértices, forman una línea recta, que mide $180^\circ$. Por eso, **siempre** $\alpha + \beta + \gamma = 180^\circ$, sin importar el tamaño o forma del triángulo.
- **2️⃣ Área: base por altura entre 2 — Fórmula del área: $A = \frac{b \cdot h}{2}$:** La **base** ($b$) es cualquier lado del triángulo, y la **altura** ($h$) es la distancia perpendicular desde el vértice opuesto a esa base. El área es la mitad del producto de base y altura porque un triángulo es la mitad de un rectángulo con esas mismas dimensiones.
- **3️⃣ Identificar base y altura — ¿Cómo elegir base y altura correctas?:** Elige un lado como base. La altura correspondiente es la línea perpendicular que va desde el vértice opuesto hasta la base (o su prolongación). **La altura siempre es perpendicular a la base**. En un triángulo rectángulo, los catetos son base y altura.
- **4️⃣ Ejemplo numérico paso a paso — Calcular área con base $10\text{ cm}$ y altura $6\text{ cm}$:** Multiplicamos base por altura: $10 \times 6 = 60$. Luego dividimos entre 2: $60 \div 2 = 30$. El área es $30\text{ cm}^2$. **No olvides dividir entre 2**.
- **5️⃣ Ángulos: encontrar el faltante — Si conoces dos ángulos, halla el tercero:** Usa $\alpha + \beta + \gamma = 180^\circ$. Si $\alpha = 50^\circ$ y $\beta = 60^\circ$, entonces $\gamma = 180^\circ - 50^\circ - 60^\circ = 70^\circ$. **Siempre resta de 180**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Área de un triángulo simple**
> **Problema:** Calcula el área de un triángulo con base $8\text{ cm}$ y altura $5\text{ cm}$.
> 1. Identificamos: $b = 8\text{ cm}$, $h = 5\text{ cm}$.
> 2. Multiplicamos base por altura: $8 \times 5 = 40$.
> 3. Dividimos entre 2: $40 \div 2 = 20$.
> 4. El área es $20\text{ cm}^2$.
> **Respuesta final:** $A = 20\text{ cm}^2$

> **🎯 Nivel Examen — Triángulo con ángulo faltante y área**
> **Problema:** Un triángulo tiene base $12\text{ cm}$, altura $7\text{ cm}$, y dos ángulos miden $45^\circ$ y $65^\circ$. Calcula su área y el tercer ángulo.
> 1. Área: $b = 12$, $h = 7$. Multiplicamos: $12 \times 7 = 84$.
> 2. Dividimos entre 2: $84 \div 2 = 42$. Área = $42\text{ cm}^2$.
> 3. Ángulos: $45^\circ + 65^\circ = 110^\circ$.
> 4. Tercer ángulo: $180^\circ - 110^\circ = 70^\circ$.
> **Respuesta final:** Área = $42\text{ cm}^2$; tercer ángulo = $70^\circ$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Olvidar dividir entre 2:** Área = $10 \times 6 = 60\text{ cm}^2$ (incorrecto)
- ✅ **Forma correcta: Dividir entre 2:** Área = $\frac{10 \times 6}{2} = 30\text{ cm}^2$
- 💡 **Por qué pasa:** Es fácil pensar que el área es solo base por altura, como en un rectángulo. Pero el triángulo es la mitad, así que siempre hay que dividir entre 2. Para no olvidarlo, recuerda la analogía del rectángulo cortado por la diagonal.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el área de un triángulo con base $6\text{ cm}$ y altura $4\text{ cm}$?
- **Opciones:** $24\text{ cm}^2$ | **$12\text{ cm}^2$ (✓)** | $10\text{ cm}^2$
- **Feedback:** ¡Correcto! $6 \times 4 = 24$, y $24 \div 2 = 12\text{ cm}^2$.

- **⚡ Mini-Check adicional:** ⚡ Si dos ángulos de un triángulo miden $70^\circ$ y $50^\circ$, ¿cuánto mide el tercero?
  - **Opciones:** **$60^\circ$ (✓)** | $70^\circ$ | $80^\circ$

---

### Tema 3: Cuadriláteros y Polígonos (Trapecio, Rombo)
- **Subtema:** Fórmulas de trapecio, rombo y suma de ángulos internos
- **ID:** `tema-mat-geo-cuadrilateros` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geometria-plana`
- **Regla de Oro:** Trapecio: $\frac{(B+b)h}{2}$ · Rombo: $\frac{D\cdot d}{2}$ · Polígono: $(n-2)\cdot 180^\circ$.
- **Resumen base:** Aprende las fórmulas clave del trapecio, el rombo y cómo calcular la suma de ángulos internos de cualquier polígono de $n$ lados.
- **Analogía:** Un polígono se puede cortar en $(n-2)$ triángulos, cada uno de $180^\circ$.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras un terreno en forma de trapecio en Cochabamba o calculas cuántas salteñas caben en una bandeja con forma de rombo, necesitas estas fórmulas. También cuando diseñas un letrero con forma de pentágono y quieres saber cuántos grados suman sus ángulos internos para cortar bien los bordes.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en el trapecio y en el rombo siempre hay que dividir entre 2? ¿No sería más fácil solo multiplicar?"
- **Profe:** "Imagina que el trapecio es un sándwich y el rombo es un rompecabezas de dos triángulos. La fórmula del trapecio es el promedio de las bases por la altura, y el rombo son dos triángulos iguales, por eso aparece el entre 2."
- **Mateo:** "¡Ah! Entonces el entre 2 es como repartir en dos partes iguales, ¡tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Fórmula del trapecio — Área del trapecio: $\frac{(B+b)h}{2}$:** Un trapecio tiene dos bases paralelas: la mayor $B$ y la menor $b$, y una altura $h$ perpendicular a ellas. El área se calcula sumando las bases, multiplicando por la altura y dividiendo entre 2. **El entre 2 es clave**: sin él, obtendrías el doble del área.
- **2️⃣ Fórmula del rombo — Área del rombo: $\frac{D \cdot d}{2}$:** El rombo tiene dos diagonales: la mayor $D$ y la menor $d$, que se cortan perpendicularmente. El área es el producto de las diagonales dividido entre 2. **¿Por qué?** Porque un rombo se puede dividir en dos triángulos congruentes usando una diagonal, y cada triángulo tiene área $\frac{D \cdot d}{2}$; al sumar dos triángulos iguales, el área total es $D \cdot d$, pero como son dos, se divide entre 2.
- **3️⃣ Suma de ángulos internos — Suma de ángulos internos: $(n-2) \cdot 180^\circ$:** Para cualquier polígono de $n$ lados, la suma de sus ángulos internos es $(n-2) \cdot 180^\circ$. **¿Por qué?** Porque desde un vértice se pueden trazar $n-3$ diagonales que dividen el polígono en $n-2$ triángulos. Cada triángulo suma $180^\circ$, así que la suma total es $(n-2) \cdot 180^\circ$.
- **4️⃣ Ejemplo de trapecio — Calcular área de un trapecio con $B=8$, $b=5$, $h=4$:** Aplicamos la fórmula: $\frac{(8+5) \cdot 4}{2} = \frac{13 \cdot 4}{2} = \frac{52}{2} = 26$. **No olvides dividir entre 2**; si no lo haces, obtendrías 52, que es el doble del área correcta.
- **5️⃣ Ejemplo de rombo — Calcular área de un rombo con $D=10$, $d=6$:** Aplicamos la fórmula: $\frac{10 \cdot 6}{2} = \frac{60}{2} = 30$. **El entre 2 es obligatorio**; sin él, el resultado sería 60, que es el doble.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Área de un trapecio**
> **Problema:** Calcula el área de un trapecio con base mayor $B=10\,cm$, base menor $b=6\,cm$ y altura $h=4\,cm$.
> 1. Identificamos los datos: $B=10$, $b=6$, $h=4$.
> 2. Aplicamos la fórmula: $\text{Área} = \frac{(B+b)h}{2}$.
> 3. Sustituimos: $\frac{(10+6) \cdot 4}{2} = \frac{16 \cdot 4}{2} = \frac{64}{2} = 32$.
> **Respuesta final:** $\text{Área} = 32\,cm^2$

> **🎯 Nivel Examen — Área de un rombo y suma de ángulos de un pentágono**
> **Problema:** Un rombo tiene diagonales $D=12\,cm$ y $d=8\,cm$. Además, un pentágono regular tiene $n=5$ lados. Calcula el área del rombo y la suma de los ángulos internos del pentágono.
> 1. Para el rombo: $\text{Área} = \frac{D \cdot d}{2} = \frac{12 \cdot 8}{2} = \frac{96}{2} = 48\,cm^2$.
> 2. Para el pentágono: $n=5$, entonces suma de ángulos internos $= (5-2) \cdot 180^\circ = 3 \cdot 180^\circ = 540^\circ$.
> 3. Verificamos: $48\,cm^2$ y $540^\circ$ son correctos.
> **Respuesta final:** $\text{Área del rombo} = 48\,cm^2$; suma de ángulos internos $= 540^\circ$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar dividir entre 2:** Área del trapecio: $(10+6) \cdot 4 = 64$ (incorrecto, es el doble).
- ✅ **Forma correcta: dividir entre 2:** Área del trapecio: $\frac{(10+6) \cdot 4}{2} = 32$.
- 💡 **Por qué pasa:** Es común olvidar el entre 2 porque parece que solo hay que multiplicar. Para blindarte, recuerda que el trapecio es como un triángulo con dos bases, y el rombo son dos triángulos, por eso siempre se divide entre 2.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el área de un rombo con diagonales $D=6$ y $d=4$?
- **Opciones:** **$12$ (✓)** | $24$ | $10$
- **Feedback:** ¡Correcto! $\frac{6 \cdot 4}{2} = \frac{24}{2} = 12$. No olvidaste dividir entre 2.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuánto suman los ángulos internos de un hexágono ($n=6$)?
  - **Opciones:** **$720^\circ$ (✓)** | $540^\circ$ | $360^\circ$

---

### Tema 4: Teorema de Pitágoras
- **Subtema:** Triángulos rectángulos y ternas pitagóricas
- **ID:** `tema-mat-pitagoras` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geo-cuadrilateros`
- **Regla de Oro:** $a^2 + b^2 = c^2$.
- **Resumen base:** La hipotenusa siempre es el lado más largo (frente al ángulo de 90°).
- **Analogía:** La escalera apoyada en la pared siempre es más larga que la altura o la distancia al piso.

**🌍 ¿Para qué sirve en la vida real?**
Cuando un albañil en La Paz apoya una escalera para arreglar el techo, necesita saber exactamente cuánto debe medir la escalera para alcanzar la altura deseada sin quedar corta ni sobrar. También al construir una cancha de fútbol o al medir la diagonal de un terreno, el Teorema de Pitágoras nos da la respuesta exacta.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo un triángulo rectángulo con catetos de 3 y 4, ¿por qué la hipotenusa es 5 y no 7? Si sumo 3+4 me da 7, ¿no?"
- **Profe:** "Imagina que la escalera apoyada en la pared forma un triángulo rectángulo: la escalera es la hipotenusa, la pared y el piso son los catetos. La escalera siempre es más larga que cada cateto por separado, pero no es la suma de ellos, sino que su cuadrado es la suma de los cuadrados de los catetos. Es como si la escalera 'combinara' las dos direcciones en una sola diagonal."
- **Mateo:** "¡Ah! Entonces la hipotenusa no es la suma de los catetos, sino la raíz de la suma de sus cuadrados. ¡Por eso 5 es menor que 7!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica el triángulo rectángulo — Un triángulo rectángulo tiene un ángulo de $90^\circ$ y lados especiales:** El lado opuesto al ángulo recto se llama **hipotenusa** y es siempre el más largo. Los otros dos lados se llaman **catetos**. En la fórmula, la hipotenusa se representa con $c$ y los catetos con $a$ y $b$.
- **2️⃣ La regla de oro: $a^2 + b^2 = c^2$ — El cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos:** Esta es la fórmula del Teorema de Pitágoras. **Elevar al cuadrado** significa multiplicar un número por sí mismo: $3^2 = 3 \times 3 = 9$. La fórmula relaciona los tres lados: si conoces dos, puedes hallar el tercero.
- **3️⃣ Despeja la incógnita — Si buscas la hipotenusa, $c = \sqrt{a^2 + b^2}$; si buscas un cateto, $a = \sqrt{c^2 - b^2}$:** Para encontrar la hipotenusa, sumamos los cuadrados de los catetos y luego sacamos la **raíz cuadrada**. Para encontrar un cateto, restamos el cuadrado del otro cateto al cuadrado de la hipotenusa y sacamos raíz cuadrada. **Nunca olvides la raíz cuadrada al final**.
- **4️⃣ Calcula paso a paso — Ejemplo: catetos $3$ y $4$:** Primero elevamos al cuadrado: $3^2 = 9$ y $4^2 = 16$. Sumamos: $9 + 16 = 25$. Luego sacamos la raíz cuadrada: $\sqrt{25} = 5$. Así, $c = 5$. **La hipotenusa es 5, no 25**.
- **5️⃣ Reconoce ternas pitagóricas — Ternas como $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ cumplen el teorema:** Estas ternas son combinaciones de números enteros que satisfacen $a^2 + b^2 = c^2$. Si multiplicas una terna por un número, obtienes otra terna: por ejemplo, $(3,4,5) \times 2 = (6,8,10)$. **Memorizarlas te ahorra tiempo en exámenes**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular la hipotenusa con catetos 6 y 8**
> **Problema:** En un triángulo rectángulo, los catetos miden $6\text{ cm}$ y $8\text{ cm}$. ¿Cuánto mide la hipotenusa?
> 1. Identificamos: $a = 6$, $b = 8$, buscamos $c$.
> 2. Elevamos al cuadrado: $6^2 = 36$ y $8^2 = 64$.
> 3. Sumamos: $36 + 64 = 100$.
> 4. Sacamos raíz cuadrada: $c = \sqrt{100} = 10$.
> **Respuesta final:** La hipotenusa mide $10\text{ cm}$.

> **🎯 Nivel Examen — Calcular un cateto con hipotenusa 13 y cateto 5**
> **Problema:** Una escalera de $13\text{ m}$ está apoyada contra una pared. Si la base de la escalera está a $5\text{ m}$ de la pared, ¿a qué altura llega la escalera?
> 1. La escalera es la hipotenusa: $c = 13$. La distancia al piso es un cateto: $a = 5$. Buscamos el otro cateto $b$ (altura).
> 2. Aplicamos $a^2 + b^2 = c^2$: $5^2 + b^2 = 13^2$.
> 3. Calculamos: $25 + b^2 = 169$.
> 4. Despejamos $b^2$: $b^2 = 169 - 25 = 144$.
> 5. Sacamos raíz cuadrada: $b = \sqrt{144} = 12$.
> **Respuesta final:** La escalera llega a una altura de $12\text{ m}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar la raíz cuadrada:** Catetos $3$ y $4$: $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, y responder $c = 25$.
- ✅ **Forma correcta: aplicar raíz cuadrada al final:** Catetos $3$ y $4$: $c^2 = 25 \Rightarrow c = \sqrt{25} = 5$.
- 💡 **Por qué pasa:** Es fácil confundir el cuadrado de la hipotenusa con la hipotenusa misma. Para blindarte, recuerda que la hipotenusa debe ser un número menor que la suma de los catetos pero mayor que cada uno. Si obtienes un número muy grande, revisa si te faltó la raíz.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si los catetos de un triángulo rectángulo miden $5$ y $12$, ¿cuánto mide la hipotenusa?
- **Opciones:** **$13$ (✓)** | $17$ | $169$
- **Feedback:** ¡Correcto! $5^2 + 12^2 = 25 + 144 = 169$, y $\sqrt{169} = 13$. Es una terna pitagórica famosa.

- **⚡ Mini-Check adicional:** ⚡ En un triángulo rectángulo, la hipotenusa mide $10$ y un cateto mide $6$. ¿Cuánto mide el otro cateto?
  - **Opciones:** $4$ | **$8$ (✓)** | $16$

---

### 📐 Laboratorio Gamificado: Laboratorio: Constructor de Áreas, Ángulos y Pitágoras
- **Subtema / Descripción:** Resuelve retos visuales en figuras 2D interactivas
- **Juego / Motor usado:** `GEOMETRY_LAB` (Herramienta: `GEOMETRY_VISUAL_CALCULATOR`)
- **Meta del juego:** Resuelve 3 retos visuales de geometría plana 2D (**3** aciertos/victorias)
- **Resumen:** Resuelve 3 retos visuales de geometría plana 2D

### Tema 6: Circunferencia: Área y Perímetro
- **Subtema:** Radio vs. diámetro y fórmulas con π
- **ID:** `tema-mat-circunferencia` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `lab-mat-geometria-2d`
- **Regla de Oro:** $r = D/2,\; A = \pi r^2,\; P = 2\pi r$.
- **Resumen base:** Si el problema te da el diámetro, divídelo entre 2 inmediatamente para hallar el radio.
- **Analogía:** El radio es el largo de una porción de pizza desde el centro hasta el borde.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una pizza en Bolivia, el diámetro decide si alcanza para todos: una pizza de 30 cm de diámetro tiene radio de 15 cm. También al calcular cuánta pintura se necesita para una cancha circular o cuánto alambre para cercar un jardín redondo, usamos área y perímetro con π.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si me dan el diámetro de una pizza, ¿por qué no puedo usar ese número directamente en la fórmula del área?"
- **Profe:** "Imagina que el diámetro es el largo total de una salteña de un extremo al otro; el radio es solo la mitad, desde el centro hasta un borde. La fórmula del área necesita ese pedacito, no el total."
- **Mateo:** "¡Ah! Entonces el radio es como la mitad de la salteña, desde el centro hasta la orilla. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Radio vs. diámetro — El radio es la mitad del diámetro: $r = \frac{D}{2}$:** Si el problema te da el diámetro $D$, **divídelo entre 2** para obtener el radio $r$. Por ejemplo, si $D = 10\text{ cm}$, entonces $r = \frac{10}{2} = 5\text{ cm}$. El radio es la distancia desde el centro hasta cualquier punto del borde.
- **2️⃣ Fórmula del área — Área del círculo: $A = \pi r^2$:** El área es la superficie interior. Se calcula elevando el radio al cuadrado y multiplicando por $\pi$. **Nunca uses el diámetro aquí**. Si $r = 5\text{ cm}$, $A = \pi \cdot 5^2 = \pi \cdot 25 = 25\pi\text{ cm}^2$.
- **3️⃣ Fórmula del perímetro — Perímetro (circunferencia): $P = 2\pi r$:** El perímetro es la longitud del borde. Se calcula multiplicando $2$ por $\pi$ por el radio. También puedes usar $P = \pi D$ porque $D = 2r$. Ejemplo: si $r = 5\text{ cm}$, $P = 2\pi \cdot 5 = 10\pi\text{ cm}$.
- **4️⃣ Valor de π — Usa $\pi \approx 3.14$ o deja el resultado con $\pi$:** En muchos problemas se pide la respuesta exacta con $\pi$ (ej. $25\pi\text{ cm}^2$). Si necesitas número decimal, usa $\pi \approx 3.14$ o $3.1416$. **Pregunta en tu examen si debes dejar $\pi$ o aproximar**.
- **5️⃣ Verificación — Revisa que usaste el radio, no el diámetro:** Antes de calcular, escribe claramente $r = \frac{D}{2}$ si te dieron diámetro. Luego sustituye en $A = \pi r^2$ y $P = 2\pi r$. **Un error común es olvidar dividir entre 2**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Círculo con radio dado**
> **Problema:** Calcula el área y el perímetro de un círculo con radio $r = 5\text{ cm}$. Usa $\pi \approx 3.14$.
> 1. Identificamos el radio: $r = 5\text{ cm}$.
> 2. Área: $A = \pi r^2 = \pi \cdot (5)^2 = \pi \cdot 25 = 25\pi\text{ cm}^2$. Con $\pi \approx 3.14$: $A \approx 25 \cdot 3.14 = 78.5\text{ cm}^2$.
> 3. Perímetro: $P = 2\pi r = 2 \cdot \pi \cdot 5 = 10\pi\text{ cm}$. Con $\pi \approx 3.14$: $P \approx 10 \cdot 3.14 = 31.4\text{ cm}$.
> **Respuesta final:** $A = 25\pi\text{ cm}^2 \approx 78.5\text{ cm}^2$; $P = 10\pi\text{ cm} \approx 31.4\text{ cm}$.

> **🎯 Nivel Examen — Problema con diámetro (trampa común)**
> **Problema:** Una pizza tiene un diámetro de $30\text{ cm}$. ¿Cuál es su área? Usa $\pi \approx 3.14$.
> 1. El problema da el diámetro: $D = 30\text{ cm}$. **Primero hallamos el radio**: $r = \frac{D}{2} = \frac{30}{2} = 15\text{ cm}$.
> 2. Ahora usamos la fórmula del área: $A = \pi r^2 = \pi \cdot (15)^2 = \pi \cdot 225 = 225\pi\text{ cm}^2$.
> 3. Con $\pi \approx 3.14$: $A \approx 225 \cdot 3.14 = 706.5\text{ cm}^2$.
> 4. Verificamos: si hubiéramos usado $D=30$ directamente, obtendríamos $\pi \cdot 30^2 = 900\pi$, que es incorrecto porque el radio es 15, no 30.
> **Respuesta final:** $A = 225\pi\text{ cm}^2 \approx 706.5\text{ cm}^2$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Usar el diámetro en lugar del radio:** Si $D = 10\text{ cm}$, calcular $A = \pi \cdot 10^2 = 100\pi\text{ cm}^2$ (incorrecto).
- ✅ **Dividir el diámetro entre 2 primero:** Si $D = 10\text{ cm}$, $r = \frac{10}{2} = 5\text{ cm}$, luego $A = \pi \cdot 5^2 = 25\pi\text{ cm}^2$ (correcto).
- 💡 **Por qué pasa:** Es fácil confundir diámetro con radio porque ambos son longitudes del círculo. Para blindarte, **escribe siempre $r = D/2$** antes de usar cualquier fórmula.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si el diámetro de un círculo es $8\text{ cm}$, ¿cuál es su radio?
- **Opciones:** $8\text{ cm}$ | **$4\text{ cm}$ (✓)** | $16\text{ cm}$
- **Feedback:** ¡Correcto! El radio es la mitad del diámetro: $8/2 = 4\text{ cm}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el área de un círculo con radio $3\text{ cm}$? (deja la respuesta con $\pi$)
  - **Opciones:** $6\pi\text{ cm}^2$ | **$9\pi\text{ cm}^2$ (✓)** | $3\pi\text{ cm}^2$

---

## 14. Geometría del Espacio (3D)

- **ID:** `camp-mat-geo-espacio` | **Grado sugerido:** 3° a 6° Sec. | **Duración:** 4 semanas
- **Enfoque:** Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total.

### Tema 1: Cubos y Prismas Rectangulares
- **Subtema:** Volumen 3D = largo × ancho × alto
- **ID:** `tema-mat-geo3d-cubos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Regla de Oro:** $V_{\text{cubo}} = a^3$ · $V_{\text{prisma}} = A_{\text{base}} \cdot h$.
- **Resumen base:** El volumen mide cuánto espacio cabe adentro de una caja o cubo. En un cubo de arista $a$, sus 3 dimensiones son iguales: $V = a^3$.
- **Analogía:** Es como contar cuántos cubitos de $1\text{ cm}^3$ caben dentro de una caja.

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una caja de salteñas o una pizza familiar, el volumen de la caja nos dice cuánto espacio hay adentro. En Bolivia, los transportistas calculan el volumen de carga de una flota para saber cuántas cajas de mercadería pueden llevar. Hasta al llenar una piscina o un tanque de agua, el volumen es la clave.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué el volumen de un cubo de 4 cm es 64 y no 12? Si multiplico 4 por 3 me da 12, ¿no debería ser así?"
- **Profe:** "Imagina que tienes una caja y quieres llenarla con cubitos de 1 cm³. Primero colocas una capa de 4×4 = 16 cubitos. Luego necesitas 4 capas de esas para llenar la altura, así que multiplicas 16×4 = 64. No es 4×3 porque la altura también es 4, no 3."
- **Mateo:** "¡Ah! Entonces el volumen es largo × ancho × alto, y como en el cubo todo mide 4, es 4×4×4 = 64. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ ¿Qué es el volumen? — El volumen mide el espacio ocupado en 3D:** El **volumen** es la cantidad de espacio que hay dentro de un cuerpo geométrico. Se mide en unidades cúbicas: $\text{cm}^3$, $\text{m}^3$, etc. Un cubito de $1\text{ cm}$ por lado tiene volumen $1\text{ cm}^3$. Llenar una caja es contar cuántos de esos cubitos caben.
- **2️⃣ Fórmula del prisma rectangular — $V = \text{largo} \times \text{ancho} \times \text{alto}$:** Para un prisma rectangular (una caja), el volumen se calcula multiplicando sus tres dimensiones: **largo**, **ancho** y **alto**. Si la base es un rectángulo de área $A_{\text{base}} = \text{largo} \times \text{ancho}$, entonces $V = A_{\text{base}} \times \text{alto}$. Esto funciona porque primero contamos los cubitos de una capa y luego multiplicamos por el número de capas.
- **3️⃣ Caso especial: el cubo — En un cubo, $V = a^3$:** Un **cubo** es un prisma donde todas las aristas son iguales. Si la arista mide $a$, entonces largo = ancho = alto = $a$. Por lo tanto, $V = a \times a \times a = a^3$. **Cuidado**: $a^3$ no es $3a$; es $a$ multiplicado por sí mismo tres veces.
- **4️⃣ Contando cubitos: la idea visual — Volumen como número de cubitos de $1\text{ cm}^3$:** Imagina una caja de $4\text{ cm}$ de largo, $4\text{ cm}$ de ancho y $4\text{ cm}$ de alto. En la base caben $4 \times 4 = 16$ cubitos de $1\text{ cm}^3$. Como la altura es $4\text{ cm}$, hay $4$ capas. Entonces el total de cubitos es $16 \times 4 = 64$. Por eso $V = 64\text{ cm}^3$.
- **5️⃣ Unidades cúbicas — El volumen siempre en unidades cúbicas:** Si las medidas están en centímetros, el volumen queda en $\text{cm}^3$. Si están en metros, en $\text{m}^3$. **Nunca** olvides el exponente 3. Por ejemplo, $4\text{ cm} \times 4\text{ cm} \times 4\text{ cm} = 64\text{ cm}^3$, no $64\text{ cm}$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Volumen de un cubo**
> **Problema:** Calcula el volumen de un cubo cuya arista mide $4\text{ cm}$.
> 1. Identificamos que es un cubo, así que todas las aristas miden $a = 4\text{ cm}$.
> 2. Aplicamos la fórmula del volumen del cubo: $V = a^3 = a \times a \times a$.
> 3. Sustituimos: $V = 4 \times 4 \times 4$.
> 4. Multiplicamos paso a paso: $4 \times 4 = 16$, luego $16 \times 4 = 64$.
> 5. El volumen es $64\text{ cm}^3$.
> **Respuesta final:** $V = 64\text{ cm}^3$

> **🎯 Nivel Examen — Volumen de un prisma rectangular**
> **Problema:** Una caja de cartón tiene $10\text{ cm}$ de largo, $5\text{ cm}$ de ancho y $8\text{ cm}$ de alto. ¿Cuál es su volumen?
> 1. Identificamos las dimensiones: largo $= 10\text{ cm}$, ancho $= 5\text{ cm}$, alto $= 8\text{ cm}$.
> 2. La fórmula del volumen para un prisma rectangular es $V = \text{largo} \times \text{ancho} \times \text{alto}$.
> 3. Sustituimos: $V = 10 \times 5 \times 8$.
> 4. Multiplicamos: $10 \times 5 = 50$, luego $50 \times 8 = 400$.
> 5. El volumen es $400\text{ cm}^3$.
> **Respuesta final:** $V = 400\text{ cm}^3$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: multiplicar por 3 en lugar de elevar al cubo:** $V = 4 \times 3 = 12\text{ cm}^3$ (incorrecto)
- ✅ **Forma correcta: elevar al cubo:** $V = 4^3 = 4 \times 4 \times 4 = 64\text{ cm}^3$
- 💡 **Por qué pasa:** Es común confundir el exponente 3 con multiplicar por 3. Pero $a^3$ significa multiplicar $a$ por sí mismo tres veces, no multiplicar por 3. Para blindarte, recuerda que el volumen de un cubo se llena con cubitos: necesitas $a$ cubitos en cada dimensión, por eso $a \times a \times a$.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el volumen de un cubo de arista $3\text{ cm}$?
- **Opciones:** $9\text{ cm}^3$ | **$27\text{ cm}^3$ (✓)** | $6\text{ cm}^3$
- **Feedback:** ¡Correcto! $3^3 = 3 \times 3 \times 3 = 27$. El volumen es $27\text{ cm}^3$.

- **⚡ Mini-Check adicional:** ⚡ Un prisma rectangular tiene $2\text{ cm}$ de largo, $3\text{ cm}$ de ancho y $4\text{ cm}$ de alto. ¿Cuál es su volumen?
  - **Opciones:** $9\text{ cm}^3$ | **$24\text{ cm}^3$ (✓)** | $12\text{ cm}^3$

---

### Tema 2: Volumen de Cilindros
- **Subtema:** Área del círculo base por la altura
- **ID:** `tema-mat-geometria-espacio` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geo3d-cubos`
- **Regla de Oro:** $V_{\text{cilindro}} = \pi r^2 h$.
- **Resumen base:** Para cualquier cilindro, calcula el área del círculo de la base ($\pi r^2$) y multiplícala por la altura $h$.
- **Analogía:** Es como apilar monedas iguales: el área de una moneda por la altura de la torre.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras un balde de pintura, una lata de leche o un tanque de agua, estás usando cilindros. Saber su volumen te ayuda a calcular cuánta pintura necesitas para una pared, cuánta agua cabe en un tanque o cuánta gaseosa hay en una botella.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué para el volumen del cilindro se usa $r^2$ y no simplemente $2r$? Si el radio es 3, ¿no sería $2 \cdot 3 = 6$?"
- **Profe:** "Imagina que tienes una torre de monedas de Bs. 1. El área de una moneda es $π r^2$, no $π (2r)$. Si duplicas el radio, el área se cuadruplica, como si cada moneda fuera cuatro veces más grande. Luego apilas muchas monedas iguales: el volumen es el área de una moneda por la altura de la torre."
- **Mateo:** "¡Ah! Entonces $r^2$ es el área de la base, y multiplicar por $h$ es como apilar monedas. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Área de la base — Área del círculo: $A = \pi r^2$:** La base de un cilindro es un círculo. Su área se calcula con **$A = \pi r^2$**, donde $r$ es el radio (la mitad del diámetro). **No es $2r$**; elevar al cuadrado significa multiplicar $r$ por sí mismo: $r^2 = r \cdot r$.
- **2️⃣ Altura del cilindro — Altura $h$: distancia entre las bases:** La altura $h$ es la distancia perpendicular entre la base inferior y la superior. En un cilindro recto, es simplemente la longitud del lado vertical. **Asegúrate de usar la misma unidad** para radio y altura.
- **3️⃣ Volumen como apilamiento — Volumen = Área de la base × altura:** Imagina que apilas monedas idénticas: cada moneda tiene área $\pi r^2$. Si apilas $h$ monedas (o una torre de altura $h$), el volumen total es **$V = (\pi r^2) \cdot h$**. Esta es la fórmula clave: $V = \pi r^2 h$.
- **4️⃣ Orden de operaciones — Primero el cuadrado, luego multiplica:** Al calcular $\pi r^2 h$, primero eleva $r$ al cuadrado, luego multiplica por $\pi$ y finalmente por $h$. **No olvides los paréntesis** si usas calculadora: $\pi \cdot (r^2) \cdot h$.
- **5️⃣ Unidades cúbicas — El volumen se expresa en unidades cúbicas:** Si el radio y la altura están en centímetros, el volumen queda en **centímetros cúbicos ($\text{cm}^3$)**. Si están en metros, en metros cúbicos ($\text{m}^3$). **Siempre incluye la unidad cúbica** en tu respuesta.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Cilindro con radio 3 y altura 5**
> **Problema:** Calcula el volumen de un cilindro con radio $r = 3\ \text{cm}$ y altura $h = 5\ \text{cm}$. Usa $\pi \approx 3.14$.
> 1. Paso 1: Calcula el área de la base: $A = \pi r^2 = \pi \cdot (3)^2 = \pi \cdot 9 = 9\pi$.
> 2. Paso 2: Multiplica por la altura: $V = A \cdot h = 9\pi \cdot 5 = 45\pi$.
> 3. Paso 3: Si usas $\pi \approx 3.14$, entonces $V \approx 45 \cdot 3.14 = 141.3\ \text{cm}^3$.
> **Respuesta final:** $V = 45\pi\ \text{cm}^3 \approx 141.3\ \text{cm}^3$

> **🎯 Nivel Examen — Tanque de agua cilíndrico**
> **Problema:** Un tanque de agua tiene forma de cilindro con diámetro $d = 8\ \text{dm}$ y altura $h = 10\ \text{dm}$. ¿Cuál es su volumen en litros? (1 dm³ = 1 litro). Usa $\pi \approx 3.14$.
> 1. Paso 1: El radio es la mitad del diámetro: $r = \frac{d}{2} = \frac{8}{2} = 4\ \text{dm}$.
> 2. Paso 2: Área de la base: $A = \pi r^2 = \pi \cdot (4)^2 = 16\pi\ \text{dm}^2$.
> 3. Paso 3: Volumen: $V = A \cdot h = 16\pi \cdot 10 = 160\pi\ \text{dm}^3$.
> 4. Paso 4: Con $\pi \approx 3.14$: $V \approx 160 \cdot 3.14 = 502.4\ \text{dm}^3$. Como $1\ \text{dm}^3 = 1\ \text{L}$, el volumen es $502.4\ \text{L}$.
> **Respuesta final:** $V \approx 502.4\ \text{L}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: usar $2r$ en lugar de $r^2$:** Si $r = 3$, calcular $\pi \cdot (2r) \cdot h = \pi \cdot 6 \cdot 5 = 30\pi$ (incorrecto).
- ✅ **Forma correcta: usar $r^2$:** $V = \pi r^2 h = \pi \cdot (3^2) \cdot 5 = \pi \cdot 9 \cdot 5 = 45\pi$.
- 💡 **Por qué pasa:** Es común confundir el área del círculo con el perímetro ($2\pi r$). El área es $\pi r^2$, que crece con el cuadrado del radio. Para blindarte, recuerda: **el área de un círculo es pi por radio al cuadrado**, no pi por diámetro.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es la fórmula correcta para el volumen de un cilindro?
- **Opciones:** **$V = \pi r^2 h$ (✓)** | $V = 2\pi r h$ | $V = \pi r h^2$
- **Feedback:** ¡Exacto! El volumen es el área de la base ($\pi r^2$) multiplicada por la altura $h$.

- **⚡ Mini-Check adicional:** ⚡ Si duplicas el radio de un cilindro manteniendo la misma altura, ¿qué pasa con su volumen?
  - **Opciones:** Se duplica | **Se cuadruplica (✓)** | Se mantiene igual

---

### Tema 3: Conos y Pirámides (Factor 1/3)
- **Subtema:** Cuerpos terminados en punta
- **ID:** `tema-mat-geo3d-cono` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geometria-espacio`
- **Regla de Oro:** $V_{\text{cono}} = \frac{1}{3}\pi r^2 h$.
- **Resumen base:** Todo sólido que termina en punta (cono o pirámide) guarda exactamente la tercera parte del volumen de su cilindro o prisma correspondiente.
- **Analogía:** Necesitas llenar exactamente 3 conos de helado con agua para llenar 1 vaso cilíndrico del mismo radio y altura.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras un cono de helado o ves una pirámide en un parque, estás frente a cuerpos que terminan en punta. También al calcular la capacidad de un embudo o el volumen de una porción de pizza en forma de cono, aparece el famoso factor $\frac{1}{3}$.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué el volumen del cono es solo un tercio del cilindro? ¡Si tienen la misma base y altura, deberían tener el mismo volumen!"
- **Profe:** "Imagina que tienes un vaso cilíndrico y un cono de helado con la misma base y altura. Si llenas el cono con agua y lo viertes en el vaso, necesitas exactamente 3 conos para llenarlo. Es como si el cono fuera la tercera parte del cilindro, ¡la punta le quita dos tercios!"
- **Mateo:** "¡Ah! Entonces el cono es como un cilindro al que le sacaron dos tercios de arriba. ¡Por eso se divide entre 3!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La idea del factor $\frac{1}{3}$ — Todo cuerpo con punta es la tercera parte de su cuerpo recto correspondiente:** Un **cono** es la tercera parte de un **cilindro** con la misma base y altura. Una **pirámide** es la tercera parte de un **prisma** con la misma base y altura. Esta relación se debe a que al cortar el cuerpo recto en tres partes y reordenarlas, se forma el cuerpo con punta. **Siempre se multiplica por $\frac{1}{3}$**.
- **2️⃣ Fórmula del volumen del cono — $V_{\text{cono}} = \frac{1}{3} \pi r^2 h$:** El área de la base circular es $\pi r^2$. El volumen del cilindro sería $\pi r^2 h$. Como el cono es la tercera parte, **dividimos entre 3**: $V = \frac{1}{3} \pi r^2 h$. Aquí $r$ es el radio de la base y $h$ la altura perpendicular.
- **3️⃣ Fórmula del volumen de la pirámide — $V_{\text{pirámide}} = \frac{1}{3} A_{\text{base}} \cdot h$:** Para cualquier pirámide, el volumen es **un tercio del área de la base por la altura**. Si la base es un cuadrado de lado $L$, $A_{\text{base}} = L^2$. Si es un triángulo, $A_{\text{base}} = \frac{b \cdot a}{2}$. La altura $h$ es la distancia perpendicular desde la base hasta el vértice (punta).
- **4️⃣ Cálculo paso a paso — Aplicar la fórmula sin saltos:** Primero calcula el área de la base. Luego multiplica por la altura. Finalmente divide entre 3 (o multiplica por $\frac{1}{3}$). **Nunca olvides el $\frac{1}{3}$**. Si usas $\pi$, puedes dejarlo indicado o usar $\pi \approx 3.14$ según lo pida el problema.
- **5️⃣ Verificación con la analogía — Tres conos llenan un cilindro:** Si tienes un cono y un cilindro con la misma base y altura, el volumen del cilindro es $3$ veces el del cono. **Comprueba**: $V_{\text{cilindro}} = \pi r^2 h$, $V_{\text{cono}} = \frac{1}{3} \pi r^2 h$. Al multiplicar el volumen del cono por $3$ obtienes el del cilindro. Esta es la mejor forma de recordar el factor $\frac{1}{3}$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Volumen de un cono con radio y altura dados**
> **Problema:** Calcula el volumen de un cono con radio $r = 3\,\text{cm}$ y altura $h = 5\,\text{cm}$. Usa $\pi \approx 3.14$.
> 1. Identificamos los datos: $r = 3$, $h = 5$.
> 2. Calculamos el área de la base: $A_{\text{base}} = \pi r^2 = \pi \cdot 3^2 = 9\pi$.
> 3. Multiplicamos por la altura: $9\pi \cdot 5 = 45\pi$.
> 4. Dividimos entre 3: $V = \frac{45\pi}{3} = 15\pi$.
> 5. Si usamos $\pi \approx 3.14$: $V \approx 15 \cdot 3.14 = 47.1\,\text{cm}^3$.
> **Respuesta final:** $V = 15\pi \approx 47.1\,\text{cm}^3$

> **🎯 Nivel Examen — Volumen de una pirámide con base cuadrada**
> **Problema:** Una pirámide tiene base cuadrada de lado $6\,\text{cm}$ y altura $10\,\text{cm}$. ¿Cuál es su volumen?
> 1. Calculamos el área de la base cuadrada: $A_{\text{base}} = L^2 = 6^2 = 36\,\text{cm}^2$.
> 2. Multiplicamos por la altura: $36 \cdot 10 = 360\,\text{cm}^3$.
> 3. Dividimos entre 3: $V = \frac{360}{3} = 120\,\text{cm}^3$.
> 4. Verificamos: el prisma correspondiente tendría volumen $360\,\text{cm}^3$, y $120$ es su tercera parte. ¡Correcto!
> **Respuesta final:** $V = 120\,\text{cm}^3$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar dividir entre 3:** Cono con $r=3$, $h=5$: $V = \pi \cdot 3^2 \cdot 5 = 45\pi$ (incorrecto, es el volumen del cilindro).
- ✅ **Forma correcta: aplicar el factor $\frac{1}{3}$:** Cono con $r=3$, $h=5$: $V = \frac{1}{3} \pi \cdot 3^2 \cdot 5 = \frac{45\pi}{3} = 15\pi$.
- 💡 **Por qué pasa:** Es fácil confundir la fórmula del cono con la del cilindro porque ambas usan $\pi r^2 h$. Para blindarte, recuerda la analogía: **tres conos llenan un cilindro**, así que el volumen del cono es siempre la tercera parte. Antes de responder, pregúntate: ¿este cuerpo termina en punta? Si sí, divide entre 3.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el volumen de un cono con radio $2$ y altura $6$? (deja $\pi$ indicado)
- **Opciones:** **$8\pi$ (✓)** | $24\pi$ | $12\pi$
- **Feedback:** ¡Exacto! $V = \frac{1}{3}\pi(2^2)(6) = \frac{1}{3}\pi(4)(6) = \frac{24\pi}{3} = 8\pi$. Aplicaste correctamente el factor $\frac{1}{3}$.

- **⚡ Mini-Check adicional:** ⚡ Una pirámide tiene base cuadrada de lado $3$ y altura $4$. ¿Cuál es su volumen?
  - **Opciones:** $36$ | **$12$ (✓)** | $18$

---

### Tema 4: Esferas y Área Superficial Total (3D)
- **Subtema:** Volumen de la esfera (4/3 πr³) y caras externas
- **ID:** `tema-mat-geo3d-esfera` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 📐 **Abrir Calculadora Visual de Geometría 2D/3D** (`GEOMETRY_VISUAL_CALCULATOR`) — *Mueve base, altura y radio para ver áreas y volúmenes en vivo*
- **Prerrequisito:** `tema-mat-geo3d-cono`
- **Regla de Oro:** Esfera: $V = \frac{4}{3}\pi r^3$, $A = 4\pi r^2$ · Cubo: $A_{\text{total}} = 6a^2$.
- **Resumen base:** Distingue claramente el VOLUMEN (espacio interno en $\text{cm}^3$) del ÁREA SUPERFICIAL (papel necesario para envolver por fuera en $\text{cm}^2$).
- **Analogía:** El volumen es el aire dentro de un balón; el área superficial es el cuero que lo cubre por fuera.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando compras una pelota de fútbol en el mercado, el vendedor te habla del tamaño (radio) y del cuero que la cubre. Para inflarla necesitas saber cuánto aire le cabe (volumen) y para forrarla con cuero necesitas el área superficial. Lo mismo pasa al calcular la capacidad de un tanque esférico de agua o al envolver una esfera de chocolate para una salteña.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué la fórmula del área de la esfera es $4\pi r^2$ y la del volumen es $\frac{4}{3}\pi r^3$? ¿No que ambas usan el radio?"
- **Profe:** "Imagina un balón de fútbol: el área es el cuero que lo cubre por fuera (como una cáscara), mientras que el volumen es el aire que llena su interior. La cáscara crece con el cuadrado del radio, pero el aire crece con el cubo, por eso las fórmulas son diferentes."
- **Mateo:** "¡Ah! Entonces el área es como la envoltura y el volumen es lo que está adentro. ¡Ya no las voy a confundir!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entender qué es una esfera — La esfera y su radio $r$:** Una **esfera** es un cuerpo redondo perfecto en 3D, como una pelota. El **radio** $r$ es la distancia desde el centro hasta cualquier punto de la superficie. Todas las esferas quedan determinadas por su radio.
- **2️⃣ Área superficial: el cuero que la cubre — Fórmula del área: $A = 4\pi r^2$:** El **área superficial** mide la cantidad de material necesario para cubrir la esfera por fuera, en unidades cuadradas ($\text{cm}^2$). La fórmula $A = 4\pi r^2$ viene de que la superficie esférica equivale a **4 círculos** del mismo radio. Por eso aparece el $4$ y el radio al cuadrado.
- **3️⃣ Volumen: el aire que contiene — Fórmula del volumen: $V = \frac{4}{3}\pi r^3$:** El **volumen** mide el espacio interno, en unidades cúbicas ($\text{cm}^3$). La fórmula $V = \frac{4}{3}\pi r^3$ se obtiene al sumar infinitas capas esféricas; el factor $\frac{4}{3}$ ajusta el cálculo y el radio se eleva al **cubo** porque estamos en 3D.
- **4️⃣ No confundir área con volumen — Diferencia clave: $r^2$ vs $r^3$:** El área usa $r^2$ (dos dimensiones) y el volumen usa $r^3$ (tres dimensiones). Además, el área lleva $4$ mientras el volumen lleva $\frac{4}{3}$. **Truco**: si el resultado debe ser en $\text{cm}^2$, es área; si es en $\text{cm}^3$, es volumen.
- **5️⃣ Aplicación a otras figuras — Cubo: área total $A = 6a^2$:** Para un cubo de arista $a$, el área total es la suma de sus 6 caras cuadradas: $A = 6a^2$. El volumen es $V = a^3$. Así como en la esfera, el área usa $a^2$ y el volumen $a^3$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Esfera con radio 3 cm**
> **Problema:** Calcula el área superficial y el volumen de una esfera de radio $r = 3\,\text{cm}$. Usa $\pi \approx 3.14$.
> 1. **Paso 1:** Identificar el radio: $r = 3\,\text{cm}$.
> 2. **Paso 2:** Calcular el área con $A = 4\pi r^2$. Primero $r^2 = 3^2 = 9$. Luego $A = 4 \cdot \pi \cdot 9 = 36\pi\,\text{cm}^2$. Con $\pi \approx 3.14$: $A \approx 36 \cdot 3.14 = 113.04\,\text{cm}^2$.
> 3. **Paso 3:** Calcular el volumen con $V = \frac{4}{3}\pi r^3$. Primero $r^3 = 3^3 = 27$. Luego $V = \frac{4}{3} \cdot \pi \cdot 27 = 36\pi\,\text{cm}^3$. Con $\pi \approx 3.14$: $V \approx 36 \cdot 3.14 = 113.04\,\text{cm}^3$.
> **Respuesta final:** $A = 36\pi\,\text{cm}^2 \approx 113.04\,\text{cm}^2$; $V = 36\pi\,\text{cm}^3 \approx 113.04\,\text{cm}^3$.

> **🎯 Nivel Examen — Problema aplicado: envolver una esfera**
> **Problema:** Quieres envolver una esfera de radio $r = 5\,\text{cm}$ con papel. ¿Cuánto papel necesitas? Si el papel cuesta Bs. 0.10 por $\text{cm}^2$, ¿cuál es el costo total? Usa $\pi \approx 3.14$.
> 1. **Paso 1:** El papel necesario es el área superficial: $A = 4\pi r^2$.
> 2. **Paso 2:** Sustituir $r = 5$: $r^2 = 25$. Entonces $A = 4 \cdot \pi \cdot 25 = 100\pi\,\text{cm}^2$. Con $\pi \approx 3.14$: $A \approx 100 \cdot 3.14 = 314\,\text{cm}^2$.
> 3. **Paso 3:** Calcular el costo: $314\,\text{cm}^2 \cdot \text{Bs. }0.10/\text{cm}^2 = \text{Bs. }31.40$.
> 4. **Paso 4:** Verificar que no se pidió volumen. El volumen sería $V = \frac{4}{3}\pi (125) = \frac{500}{3}\pi \approx 523.33\,\text{cm}^3$, pero no es necesario para el papel.
> **Respuesta final:** Se necesitan $314\,\text{cm}^2$ de papel, con un costo de Bs. 31.40.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: usar la fórmula de volumen para el área:** Para $r=3$, calcular área como $\frac{4}{3}\pi (3)^3 = 36\pi\,\text{cm}^2$ (incorrecto, da unidades cúbicas).
- ✅ **Forma correcta: usar $A = 4\pi r^2$:** Para $r=3$, $A = 4\pi (3)^2 = 36\pi\,\text{cm}^2$ (correcto).
- 💡 **Por qué pasa:** Ocurre porque ambas fórmulas tienen un $4$ y un $\pi$, y es fácil mezclar el exponente. Para blindarte, pregúntate: ¿estoy midiendo superficie (cuadrado) o capacidad (cubo)?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es la fórmula del área superficial de una esfera de radio $r$?
- **Opciones:** **$A = 4\pi r^2$ (✓)** | $A = \frac{4}{3}\pi r^3$ | $A = 2\pi r^2$
- **Feedback:** ¡Correcto! El área superficial es $4\pi r^2$, como el cuero que cubre la esfera.

- **⚡ Mini-Check adicional:** ⚡ Si duplicas el radio de una esfera, ¿qué pasa con su volumen?
  - **Opciones:** Se duplica | **Se multiplica por 8 (✓)** | Se multiplica por 4

---

### 🧊 Laboratorio Gamificado: Laboratorio: Simulador de Volúmenes 3D
- **Subtema / Descripción:** Calcula volúmenes de cubos, cilindros, conos y esferas
- **Juego / Motor usado:** `GEOMETRY_3D_LAB` (Herramienta: `GEOMETRY_VISUAL_CALCULATOR`)
- **Meta del juego:** Resuelve 3 retos visuales de volúmenes 3D (**3** aciertos/victorias)
- **Resumen:** Resuelve 3 retos visuales de volúmenes 3D

## 15. Estadística y Probabilidad

- **ID:** `camp-mat-estadistica` | **Grado sugerido:** 2° a 5° Sec. | **Duración:** 3 semanas
- **Enfoque:** Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango.

### Tema 1: Media Aritmética (Promedio)
- **Subtema:** Cómo calcular tu nota promedio en 2 pasos
- **ID:** `tema-mat-est-media` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Regla de Oro:** $\bar{x} = \frac{\text{Suma de datos}}{\text{Cantidad de datos}}$.
- **Resumen base:** El promedio reparte la suma total en partes iguales entre todos los datos.
- **Analogía:** Si 4 amigos ponen sus monedas en una bolsa y las reparten en partes iguales, eso es el promedio.

**🌍 ¿Para qué sirve en la vida real?**
Cuando recibes tus notas del colegio y quieres saber tu promedio final, o cuando en una feria de salteñas calculas el precio promedio para saber si te conviene comprar, estás usando la media aritmética. También los profesores la usan para calcular la nota de curso y los comerciantes para saber cuánto ganan en promedio al día.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo notas 70, 80, 90 y 100, ¿por qué no puedo simplemente sumarlas y decir que mi promedio es 340?"
- **Profe:** "Imagina que tú y tres amigos ponen sus monedas en una bolsa: tú pones 70, otro 80, otro 90 y otro 100. Si sumas todo hay 340 monedas, pero para repartirlas en partes iguales entre los 4, debes dividir entre 4. Eso es el promedio: repartir la suma total en partes iguales."
- **Mateo:** "¡Ah! Entonces el promedio es como si todos hubieran puesto la misma cantidad de monedas. ¡Tengo que dividir entre el número de amigos!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Suma total — Suma de todos los datos: $\text{Suma} = x_1 + x_2 + \dots + x_n$:** Primero junta todos los valores en una sola suma. Por ejemplo, si tus notas son $70, 80, 90, 100$, sumas: $70 + 80 = 150$, luego $150 + 90 = 240$, y finalmente $240 + 100 = 340$. **La suma total es $340$**. No olvides incluir todos los datos.
- **2️⃣ Cuenta los datos — Cantidad de datos: $n$:** Cuenta cuántos valores tienes. En el ejemplo hay **4 notas**: $70, 80, 90, 100$. Entonces $n = 4$. Este número es clave porque indica entre cuántos vas a repartir la suma.
- **3️⃣ Divide — Fórmula del promedio: $\bar{x} = \frac{\text{Suma total}}{n}$:** Ahora divide la suma total entre la cantidad de datos. Con $340$ y $n=4$: $\bar{x} = \frac{340}{4}$. Realiza la división: $340 \div 4 = 85$. **El promedio es $85$**.
- **4️⃣ Verifica — Comprobación: $\bar{x} \cdot n = \text{Suma total}$:** Para estar seguro, multiplica el promedio por la cantidad de datos: $85 \cdot 4 = 340$. Como coincide con la suma, el resultado es correcto. **Siempre puedes verificar así**.
- **5️⃣ Interpreta — El promedio representa el valor equitativo:** El promedio $85$ significa que si todas las notas fueran iguales, cada una valdría $85$. Es como si los 4 amigos hubieran puesto $85$ monedas cada uno en la bolsa. **Así se reparte en partes iguales**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Promedio de 5 notas**
> **Problema:** Calcula el promedio de las notas: $60, 75, 80, 90, 95$.
> 1. Suma: $60 + 75 = 135$; $135 + 80 = 215$; $215 + 90 = 305$; $305 + 95 = 400$. Suma total = $400$.
> 2. Cuenta: hay $5$ notas, entonces $n = 5$.
> 3. Divide: $\bar{x} = \frac{400}{5} = 80$.
> 4. Verifica: $80 \cdot 5 = 400$, coincide.
> **Respuesta final:** $\bar{x} = 80$

> **🎯 Nivel Examen — Promedio con datos faltantes**
> **Problema:** Un estudiante tiene notas $70, 80, 90$ en tres exámenes. ¿Qué nota necesita en el cuarto examen para que su promedio sea $85$?
> 1. Sea $x$ la nota del cuarto examen. La suma total será $70 + 80 + 90 + x = 240 + x$.
> 2. La cantidad de datos es $4$. El promedio deseado es $85$, entonces: $\frac{240 + x}{4} = 85$.
> 3. Multiplica ambos lados por $4$: $240 + x = 340$.
> 4. Resta $240$: $x = 100$.
> 5. Verifica: suma $70+80+90+100=340$, dividido entre $4$ es $85$.
> **Respuesta final:** Necesita $100$ en el cuarto examen.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar dividir:** Notas $70, 80, 90, 100$: suma = $340$, y decir que el promedio es $340$.
- ✅ **Forma correcta: dividir entre la cantidad:** Notas $70, 80, 90, 100$: suma = $340$, dividir entre $4$: $\frac{340}{4} = 85$.
- 💡 **Por qué pasa:** A veces solo sumamos y nos olvidamos de repartir. Para blindarte, recuerda que el promedio es un valor típico, no la suma total. Siempre pregúntate: ¿entre cuántos datos estoy repartiendo?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si tienes las notas $80, 90, 100$, ¿cuál es el promedio?
- **Opciones:** $270$ | **$90$ (✓)** | $100$
- **Feedback:** ¡Correcto! Sumaste $80+90+100=270$ y dividiste entre $3$: $270/3=90$.

- **⚡ Mini-Check adicional:** ⚡ Si el promedio de $4$ números es $75$, ¿cuál es la suma total?
  - **Opciones:** $75$ | **$300$ (✓)** | $4$

---

### Tema 2: Mediana y Moda
- **Subtema:** Dato central ordenado vs. dato más repetido
- **ID:** `tema-mat-est-mediana-moda` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-est-media`
- **Regla de Oro:** Moda = más repetido · Mediana = centro de la lista ordenada.
- **Resumen base:** La Moda es el valor que más se repite. La Mediana es el valor que queda justo al medio DESPUÉS de ordenar la lista de menor a mayor.
- **Analogía:** Para saber quién tiene la estatura mediana del curso, primero los formas en fila del más bajo al más alto.

**🌍 ¿Para qué sirve en la vida real?**
En una tienda de salteñas en La Paz, el dueño quiere saber cuál es el precio más común de venta (moda) y cuál es el precio que divide a los clientes en dos mitades (mediana) para ajustar su estrategia. También, al analizar las notas de un examen en el colegio, la mediana nos dice si la mayoría aprobó o no, y la moda nos muestra la nota que más se repitió.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si tengo las notas 7, 8, 6, 9, 8, ¿la mediana es 6 porque está en el medio de la lista tal como me las dieron?"
- **Profe:** "Mateo, imagina que quieres saber quién está en el medio de una fila de estudiantes. Si los dejas como llegaron, el del medio no es realmente el central en estatura. Primero debes ordenarlos del más bajito al más alto, y recién ahí buscas al del centro. Eso es la mediana: el valor central después de ordenar."
- **Mateo:** "¡Ah! Entonces primero ordeno y luego veo el centro. ¡Y la moda es el que más se repite, como el sabor de empanada que más se vende!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Ordenar los datos — Ordenar de menor a mayor:** Antes de calcular la mediana, **ordena todos los datos de menor a mayor**. Por ejemplo, si tienes $18, 12, 25, 14, 20$, los ordenas así: $12, 14, 18, 20, 25$. Este paso es obligatorio; si no ordenas, el resultado será incorrecto.
- **2️⃣ Contar los datos — Determinar si la cantidad de datos es par o impar:** Cuenta cuántos datos hay: $n$. Si $n$ es **impar**, la mediana es el valor que queda exactamente en el centro. Si $n$ es **par**, la mediana es el promedio de los dos valores centrales.
- **3️⃣ Encontrar la mediana (n impar) — Mediana para cantidad impar de datos:** Con $n$ impar, la posición central es $\frac{n+1}{2}$. Por ejemplo, con $n=5$, la posición es $\frac{5+1}{2}=3$. El tercer valor de la lista ordenada es la mediana. En $12, 14, 18, 20, 25$, el tercer valor es $18$, así que **Mediana = 18**.
- **4️⃣ Encontrar la mediana (n par) — Mediana para cantidad par de datos:** Con $n$ par, toma los dos valores centrales (posiciones $\frac{n}{2}$ y $\frac{n}{2}+1$) y calcula su promedio: $\text{Mediana} = \frac{\text{valor}_1 + \text{valor}_2}{2}$. Por ejemplo, en $12, 14, 18, 20$, los centrales son $14$ y $18$, entonces $\text{Mediana} = \frac{14+18}{2} = \frac{32}{2} = 16$.
- **5️⃣ Calcular la moda — Moda: el valor que más se repite:** La **moda** es el dato que aparece con mayor frecuencia. Si ningún valor se repite, no hay moda. Si dos valores empatan en frecuencia, hay dos modas (bimodal). Por ejemplo, en $12, 14, 18, 20, 25$ todos aparecen una vez, así que **no hay moda**. En $12, 14, 14, 18, 20$, la moda es $14$ porque se repite dos veces.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Mediana y moda de datos simples**
> **Problema:** Dados los datos $18, 12, 25, 14, 20$, calcula la mediana y la moda.
> 1. Ordenamos de menor a mayor: $12, 14, 18, 20, 25$.
> 2. Contamos: $n=5$ (impar). La posición central es $\frac{5+1}{2}=3$.
> 3. El tercer valor es $18$, entonces Mediana = $18$.
> 4. Frecuencias: cada valor aparece una vez. Ninguno se repite, entonces **no hay moda**.
> **Respuesta final:** Mediana = $18$; Moda = no hay.

> **🎯 Nivel Examen — Mediana con datos pares y moda con repeticiones**
> **Problema:** En una encuesta sobre el precio en Bs. de una salteña en 6 tiendas se obtuvieron: $8, 10, 8, 12, 10, 8$. Calcula la mediana y la moda.
> 1. Ordenamos: $8, 8, 8, 10, 10, 12$.
> 2. Contamos: $n=6$ (par). Los dos valores centrales son las posiciones $\frac{6}{2}=3$ y $\frac{6}{2}+1=4$, es decir, $8$ y $10$.
> 3. Calculamos el promedio: $\text{Mediana} = \frac{8+10}{2} = \frac{18}{2} = 9$.
> 4. Frecuencias: $8$ aparece 3 veces, $10$ aparece 2 veces, $12$ aparece 1 vez. El más repetido es $8$, entonces Moda = $8$.
> **Respuesta final:** Mediana = $9$ Bs.; Moda = $8$ Bs.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: elegir el del medio sin ordenar:** Datos: $18, 12, 25, 14, 20$. Sin ordenar, el del medio (tercero) es $25$. Mediana incorrecta = $25$.
- ✅ **Forma correcta: ordenar primero:** Ordenados: $12, 14, 18, 20, 25$. El del medio (tercero) es $18$. Mediana correcta = $18$.
- 💡 **Por qué pasa:** Es común pensar que el 'del medio' es el que está en la posición central de la lista original, pero la mediana se define sobre los datos ordenados. Para blindarte, **siempre ordena antes de buscar el centro**.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es la mediana de los datos $5, 3, 9, 7, 1$?
- **Opciones:** $3$ | **$5$ (✓)** | $7$
- **Feedback:** ¡Correcto! Ordenaste $1, 3, 5, 7, 9$ y el central es $5$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es la moda de $2, 4, 4, 6, 8, 4$?
  - **Opciones:** $2$ | **$4$ (✓)** | $6$

---

### Tema 3: Probabilidad Clásica (Laplace)
- **Subtema:** Dados, monedas y extracción sin mirar
- **ID:** `tema-mat-est-prob` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-est-mediana-moda`
- **Regla de Oro:** $P(A) = \frac{\text{Casos Favorables}}{\text{Casos Totales}}$ (siempre entre 0 y 1).
- **Resumen base:** La probabilidad mide qué tan posible es un evento dividiendo los casos favorables entre todos los casos posibles.
- **Analogía:** Si en una bolsa hay 3 bolitas rojas y 5 azules (8 en total), tu chance de sacar roja es 3 de 8 ($3/8$).

**🌍 ¿Para qué sirve en la vida real?**
Cuando compras una salteña en el recreo, la probabilidad de que te toque la última de carne es como sacar una bolita sin mirar. En una flota de La Paz a Cochabamba, los asientos se asignan al azar: calcular la probabilidad de que te toque ventana es aplicar la misma idea. Hasta en los juegos de feria en la Feria de Alasitas usamos esta regla para saber si vale la pena apostar.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si en una bolsa hay 3 bolitas rojas y 5 azules, ¿por qué la probabilidad de sacar roja es 3/8 y no 3/5? ¡Si solo hay 5 azules!"
- **Profe:** "Imagina que la bolsa es una cancha con 8 jugadores: 3 de camiseta roja y 5 de camiseta azul. Si eliges a un jugador al azar, ¿cuántos jugadores hay en total? 8. La probabilidad de que sea rojo es 3 de 8, porque el total de jugadores es 8, no solo los azules."
- **Mateo:** "¡Ah! El denominador es el total de la bolsa, no solo los otros colores. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Espacio muestral — El espacio muestral $\Omega$ es el conjunto de todos los resultados posibles:** Antes de calcular probabilidades, lista **todos** los resultados que pueden ocurrir. Por ejemplo, al lanzar un dado de 6 caras, $\Omega = \{1,2,3,4,5,6\}$. Al lanzar una moneda, $\Omega = \{\text{cara}, \text{sello}\}$. Al sacar una bolita de una bolsa con 3 rojas y 5 azules, $\Omega$ tiene 8 bolitas (aunque no las veas).
- **2️⃣ Casos favorables — Los casos favorables son los resultados que cumplen lo que queremos:** Si queremos que salga par en un dado, los casos favorables son $\{2,4,6\}$, es decir, **3 casos**. Si queremos sacar bolita roja, los casos favorables son las 3 bolitas rojas. **Cuenta solo los que cumplen la condición**, no los demás.
- **3️⃣ Fórmula de Laplace — $P(A) = \frac{\text{Casos favorables}}{\text{Casos totales}}$:** La probabilidad clásica de un evento $A$ se calcula dividiendo el número de casos favorables entre el número total de casos posibles. **El denominador siempre es el total del espacio muestral**, no solo los que no son favorables. Así, $P(\text{par}) = \frac{3}{6} = \frac{1}{2}$.
- **4️⃣ Entre 0 y 1 — La probabilidad siempre está entre $0$ y $1$ (o entre $0\%$ y $100\%$):** Si un evento es imposible, $P=0$. Si es seguro, $P=1$. Por ejemplo, $P(\text{sacar un 7 en un dado de 6}) = \frac{0}{6} = 0$. $P(\text{sacar un número del 1 al 6}) = \frac{6}{6} = 1$. **Nunca puede dar más de 1**; si te da $3/5 = 0.6$, está bien, pero $3/8 = 0.375$ también.
- **5️⃣ Convertir a porcentaje — Para expresar en porcentaje, multiplica por $100\%$:** Si $P = \frac{3}{8}$, entonces $P = 0.375$. Para porcentaje: $0.375 \times 100\% = 37.5\%$. Así, la probabilidad de sacar roja es $37.5\%$. **Siempre divide primero y luego multiplica por 100**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Bolsa con bolitas**
> **Problema:** En una bolsa hay 3 bolitas rojas y 5 azules. ¿Cuál es la probabilidad de sacar una bolita roja al azar?
> 1. Paso 1: Contar casos totales. Hay $3 + 5 = 8$ bolitas en total.
> 2. Paso 2: Contar casos favorables. Las bolitas rojas son $3$.
> 3. Paso 3: Aplicar la fórmula: $P(\text{roja}) = \frac{3}{8}$.
> 4. Paso 4: Convertir a decimal: $3 \div 8 = 0.375$. En porcentaje: $0.375 \times 100\% = 37.5\%$.
> **Respuesta final:** $P(\text{roja}) = \frac{3}{8} = 37.5\%$

> **🎯 Nivel Examen — Dado y moneda**
> **Problema:** Se lanza un dado de 6 caras y una moneda. ¿Cuál es la probabilidad de obtener un número par en el dado y cara en la moneda?
> 1. Paso 1: Espacio muestral del dado: $\{1,2,3,4,5,6\}$ (6 resultados). Espacio muestral de la moneda: $\{\text{cara}, \text{sello}\}$ (2 resultados).
> 2. Paso 2: Espacio muestral combinado: $6 \times 2 = 12$ resultados posibles (pares ordenados).
> 3. Paso 3: Casos favorables: número par en el dado $\{2,4,6\}$ (3 opciones) y cara en la moneda (1 opción). Total favorable: $3 \times 1 = 3$.
> 4. Paso 4: Aplicar fórmula: $P = \frac{3}{12} = \frac{1}{4} = 0.25 = 25\%$.
> **Respuesta final:** $P(\text{par y cara}) = \frac{1}{4} = 25\%$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: usar solo los otros colores en el denominador:** $P(\text{roja}) = \frac{3}{5}$ (incorrecto, porque 5 son solo las azules)
- ✅ **Forma correcta: usar el total de casos:** $P(\text{roja}) = \frac{3}{8}$ (correcto, porque 8 es el total de bolitas)
- 💡 **Por qué pasa:** Es común pensar que el denominador son los 'otros' resultados, pero la probabilidad compara los favorables con **todos** los posibles. Para blindarte, pregúntate siempre: ¿cuál es el total de cosas que pueden salir? Ese es el denominador.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En una urna hay 4 bolas verdes y 6 amarillas. ¿Cuál es la probabilidad de sacar una bola verde?
- **Opciones:** $\frac{4}{6}$ | **$\frac{4}{10}$ (✓)** | $\frac{6}{10}$
- **Feedback:** ¡Exacto! El total es $4+6=10$, y las verdes son 4, así que $P=\frac{4}{10}$. ¡Muy bien!

- **⚡ Mini-Check adicional:** ⚡ Si lanzas un dado de 6 caras, ¿cuál es la probabilidad de obtener un número mayor que 4?
  - **Opciones:** **$\frac{2}{6}$ (✓)** | $\frac{4}{6}$ | $\frac{1}{6}$

---

### 🎲 Laboratorio Gamificado: Juego Relámpago: Promedios y Dados
- **Subtema / Descripción:** Calcula media, mediana, moda y probabilidades al vuelo
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `STATISTICS`)
- **Meta del juego:** Acierta 4 retos rápidos de estadística y azar (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos rápidos de estadística y azar

### Tema 5: Tablas de Frecuencia (%) y Rango de Datos
- **Subtema:** Frecuencia relativa porcentual y amplitud (Máximo − Mínimo)
- **ID:** `tema-mat-est-frecuencias` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `lab-mat-estadistica-sprint`
- **Regla de Oro:** Frecuencia % = $\frac{f}{N}\times 100\%$ · Rango = $\text{Máximo} - \text{Mínimo}$.
- **Resumen base:** Una tabla de frecuencias resume encuestas convirtiendo conteos en porcentajes ($f/N \times 100\%$). El Rango mide qué tan dispersos están los datos.
- **Analogía:** El rango es la distancia entre el alumno más alto y el más bajito de la fila.

**🌍 ¿Para qué sirve en la vida real?**
Cuando en tu curso hacen una encuesta sobre qué comida prefieren para la kermesse, o cuando el profe anota las notas del examen, necesitas resumir esos datos. Las tablas de frecuencia con porcentajes te dicen, por ejemplo, qué porcentaje de estudiantes prefiere salteñas, y el rango te muestra qué tan dispersas están las notas (del más alto al más bajo).

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si en mi curso 5 de 20 alumnos prefieren salteñas, ¿por qué no puedo decir simplemente que la frecuencia es 5? ¿Y para qué sirve restar el máximo menos el mínimo?"
- **Profe:** "Mira, la frecuencia absoluta es como contar cuántos alumnos hay en la fila: 5. Pero la frecuencia relativa porcentual es como decir qué parte de toda la fila representan: 5 de 20 es como una cuarta parte, o sea 25%. Y el rango es como medir la distancia entre el alumno más alto y el más bajito de la fila: te dice qué tan dispersos están."
- **Mateo:** "¡Ah! Entonces el porcentaje me dice la proporción y el rango me dice la dispersión. ¡Ya entendí!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Frecuencia absoluta — La frecuencia absoluta $f$ es el conteo directo:** Cuando haces una encuesta, cuentas cuántas veces aparece cada respuesta. Ese número es la **frecuencia absoluta** $f$. Por ejemplo, si 5 estudiantes prefieren salteñas, entonces $f = 5$. Es un número entero que representa **cuántos** eligieron esa opción.
- **2️⃣ Frecuencia relativa porcentual — Frecuencia relativa % = $\frac{f}{N} \times 100\%$:** Para saber qué **proporción** del total representa esa frecuencia, divides $f$ entre el total de datos $N$ y multiplicas por $100\%$. Así, si $f=5$ y $N=20$, entonces $\frac{5}{20} = 0.25$ y $0.25 \times 100\% = 25\%$. Esto significa que el 25% del total prefiere salteñas.
- **3️⃣ Rango o amplitud — Rango = $\text{Máximo} - \text{Mínimo}$:** El **rango** mide qué tan dispersos están los datos numéricos. Se calcula restando el valor más pequeño (mínimo) del valor más grande (máximo). Por ejemplo, si las notas van de 12 a 24, el rango es $24 - 12 = 12$. Un rango grande indica que los datos están muy dispersos; un rango pequeño, que están concentrados.
- **4️⃣ Tabla de frecuencias completa — Organiza los datos en una tabla con $f$, $\%$ y acumulados:** Una tabla de frecuencias típica tiene columnas: categoría, frecuencia absoluta $f$, frecuencia relativa $\frac{f}{N}$, frecuencia porcentual $\%$, y a veces frecuencia acumulada. La suma de todas las $f$ debe ser $N$, y la suma de todos los porcentajes debe ser $100\%$ (salvo redondeos).
- **5️⃣ Interpretación del rango — El rango indica dispersión, no frecuencia:** El rango no te dice cuántos datos hay, sino **qué tan separados** están. Si dos cursos tienen la misma nota promedio pero uno tiene rango 2 y otro rango 15, el segundo tiene notas más dispersas. Es como comparar la distancia entre el alumno más alto y el más bajito: no importa cuántos alumnos haya, sino la diferencia de alturas.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Frecuencia porcentual y rango simple**
> **Problema:** En una encuesta a 20 estudiantes, 5 prefieren salteñas. Calcula la frecuencia relativa porcentual. Además, las notas de un examen van de 12 a 24. Calcula el rango.
> 1. Identificamos $f = 5$ (frecuencia absoluta) y $N = 20$ (total de estudiantes).
> 2. Frecuencia relativa: $\frac{f}{N} = \frac{5}{20} = 0.25$.
> 3. Frecuencia porcentual: $0.25 \times 100\% = 25\%$.
> 4. Para el rango: valor máximo = 24, valor mínimo = 12.
> 5. Rango = $24 - 12 = 12$.
> **Respuesta final:** Frecuencia porcentual = $25\%$; Rango = $12$.

> **🎯 Nivel Examen — Tabla de frecuencias y rango con datos agrupados**
> **Problema:** Se encuestó a 40 estudiantes sobre su deporte favorito: fútbol (15), básquet (10), vóley (8), otros (7). Construye la tabla de frecuencias porcentuales. Además, las edades de los estudiantes van de 14 a 18 años. Calcula el rango e interpreta.
> 1. Total $N = 40$. Verificamos: $15+10+8+7 = 40$.
> 2. Fútbol: $\frac{15}{40} = 0.375 \rightarrow 37.5\%$.
> 3. Básquet: $\frac{10}{40} = 0.25 \rightarrow 25\%$.
> 4. Vóley: $\frac{8}{40} = 0.2 \rightarrow 20\%$.
> 5. Otros: $\frac{7}{40} = 0.175 \rightarrow 17.5\%$.
> 6. Suma de porcentajes: $37.5+25+20+17.5 = 100\%$.
> 7. Rango de edades: máximo 18, mínimo 14, entonces $18 - 14 = 4$ años.
> 8. Interpretación: el rango de 4 años indica que las edades están poco dispersas (cercanas entre sí).
> **Respuesta final:** Tabla: Fútbol $37.5\%$, Básquet $25\%$, Vóley $20\%$, Otros $17.5\%$. Rango = $4$ años.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Confundir frecuencia absoluta con porcentaje:** Decir que la frecuencia de salteñas es $5\%$ porque 5 estudiantes las prefieren.
- ✅ **Forma correcta: Calcular el porcentaje:** Frecuencia absoluta $f=5$; porcentaje = $\frac{5}{20} \times 100\% = 25\%$.
- 💡 **Por qué pasa:** Es común pensar que el número de estudiantes ya es el porcentaje, pero el porcentaje depende del total. Para blindarte, pregúntate siempre: ¿este número representa una parte o el total? Si es una parte, divide entre el total y multiplica por 100.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si en una encuesta a 50 personas, 10 prefieren empanadas, ¿cuál es la frecuencia relativa porcentual?
- **Opciones:** 10% | **20% (✓)** | 50%
- **Feedback:** ¡Correcto! $\frac{10}{50} = 0.2$ y $0.2 \times 100\% = 20\%$. Has calculado bien la proporción.

- **⚡ Mini-Check adicional:** ⚡ Los datos: 5, 8, 12, 20, 7. ¿Cuál es el rango?
  - **Opciones:** 5 | **15 (✓)** | 20

---

## 16. Trigonometría 1: Fundamentos

- **ID:** `camp-mat-trigonometria` | **Grado sugerido:** 4° a 5° Sec. | **Duración:** 4 semanas
- **Enfoque:** Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes.

### Tema 1: Grados y Radianes
- **Subtema:** Conversión rápida con π = 180°
- **ID:** `tema-mat-trig-radianes` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Regla de Oro:** $\text{rad} = \text{grados} \cdot \frac{\pi}{180^\circ}$.
- **Resumen base:** Media vuelta son $180^\circ$ y equivale exactamente a $\pi$ radianes.
- **Analogía:** Grados y radianes son dos monedas para medir el mismo giro.

**🌍 ¿Para qué sirve en la vida real?**
Cuando ves la hora en un reloj o mides un ángulo en una cancha de fútbol, usas grados. Pero cuando programas un videojuego, analizas una onda de sonido o estudias el movimiento de un satélite, las computadoras y los científicos usan radianes. En Bolivia, los ingenieros que diseñan puentes o sistemas de navegación GPS también necesitan convertir entre estas dos unidades para que todo funcione con precisión.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué existen dos formas de medir ángulos? Si $180^\circ$ es media vuelta, ¿por qué dicen que eso es $\pi$ radianes? ¡Me confunde un montón!"
- **Profe:** "Imagina que mides una distancia: puedes usar metros o pies. Son dos monedas distintas para el mismo largo. Aquí, los grados y los radianes son dos monedas para medir giros: $180^\circ$ y $\pi$ rad son exactamente la misma media vuelta, solo que con distinto nombre."
- **Mateo:** "¡Ah! Entonces $\pi$ radianes no es una vuelta completa, ¡es solo media vuelta! Como $180^\circ$. ¡Ya caigo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La equivalencia fundamental — Media vuelta = $180^\circ$ = $\pi$ radianes:** Un giro completo son $360^\circ$. La mitad de ese giro son $180^\circ$. En radianes, la mitad de un giro completo es $\pi$ radianes. Por eso la **igualdad clave** es: $180^\circ = \pi\ \text{rad}$. Esta es la base de todas las conversiones.
- **2️⃣ De grados a radianes — Multiplicar por $\frac{\pi}{180^\circ}$:** Para convertir grados a radianes, multiplicamos por la fracción $\frac{\pi}{180^\circ}$. Esta fracción vale $1$ porque $\pi\ \text{rad} = 180^\circ$, así que no cambiamos el valor, solo la unidad. La regla es: $\text{rad} = \text{grados} \cdot \frac{\pi}{180^\circ}$.
- **3️⃣ De radianes a grados — Multiplicar por $\frac{180^\circ}{\pi}$:** Para el camino inverso, multiplicamos por $\frac{180^\circ}{\pi}$. Esta fracción también vale $1$ porque $180^\circ = \pi\ \text{rad}$. Así: $\text{grados} = \text{rad} \cdot \frac{180^\circ}{\pi}$. **Siempre** cancelamos las unidades para que quede la unidad deseada.
- **4️⃣ Simplificar la fracción — Reducir $\frac{\text{grados}}{180}$ antes de multiplicar por $\pi$:** Cuando convertimos de grados a radianes, primero simplificamos la fracción $\frac{\text{grados}}{180}$. Por ejemplo, $\frac{60}{180} = \frac{1}{3}$. Luego multiplicamos por $\pi$: $\frac{1}{3} \cdot \pi = \frac{\pi}{3}$. Esto evita errores y deja la respuesta más limpia.
- **5️⃣ Verificación con la equivalencia — Comprobar que $180^\circ = \pi$ rad y $360^\circ = 2\pi$ rad:** Siempre podemos verificar: si convertimos $180^\circ$ a radianes, $180 \cdot \frac{\pi}{180} = \pi$ rad. Si convertimos $360^\circ$, $360 \cdot \frac{\pi}{180} = 2\pi$ rad. **Nunca** $\pi$ rad es $360^\circ$; $\pi$ rad es $180^\circ$. Esta verificación rápida evita la trampa más común.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Convertir $60^\circ$ a radianes**
> **Problema:** Convierte $60^\circ$ a radianes usando la regla $\text{rad} = \text{grados} \cdot \frac{\pi}{180^\circ}$.
> 1. Escribimos la fórmula: $\text{rad} = 60^\circ \cdot \frac{\pi}{180^\circ}$.
> 2. Simplificamos la fracción $\frac{60}{180}$: dividimos numerador y denominador entre $60$: $\frac{60 \div 60}{180 \div 60} = \frac{1}{3}$.
> 3. Multiplicamos por $\pi$: $\frac{1}{3} \cdot \pi = \frac{\pi}{3}$ rad.
> 4. Verificamos: $\frac{\pi}{3}$ rad es un tercio de $\pi$ rad, que es un tercio de $180^\circ$, o sea $60^\circ$. ¡Correcto!
> **Respuesta final:** $60^\circ = \frac{\pi}{3}\ \text{rad}$

> **🎯 Nivel Examen — Convertir $150^\circ$ a radianes y $\frac{3\pi}{4}$ rad a grados**
> **Problema:** a) Convierte $150^\circ$ a radianes. b) Convierte $\frac{3\pi}{4}$ rad a grados. c) ¿Cuántos grados son $2\pi$ rad?
> 1. a) Para $150^\circ$: $\text{rad} = 150^\circ \cdot \frac{\pi}{180^\circ}$. Simplificamos $\frac{150}{180}$ dividiendo entre $30$: $\frac{150 \div 30}{180 \div 30} = \frac{5}{6}$. Entonces $150^\circ = \frac{5\pi}{6}$ rad.
> 2. b) Para $\frac{3\pi}{4}$ rad: usamos $\text{grados} = \text{rad} \cdot \frac{180^\circ}{\pi}$. Entonces $\frac{3\pi}{4} \cdot \frac{180^\circ}{\pi}$. Cancelamos $\pi$: $\frac{3 \cdot 180^\circ}{4} = \frac{540^\circ}{4} = 135^\circ$.
> 3. c) Para $2\pi$ rad: $2\pi \cdot \frac{180^\circ}{\pi} = 2 \cdot 180^\circ = 360^\circ$. Esto confirma que $2\pi$ rad es una vuelta completa.
> 4. Verificamos: $150^\circ$ es $30^\circ$ menos que $180^\circ$, y $\frac{5\pi}{6}$ es $\frac{\pi}{6}$ menos que $\pi$, o sea $30^\circ$ menos. $\frac{3\pi}{4}$ rad es $135^\circ$, que es $45^\circ$ menos que $180^\circ$. Todo coherente.
> **Respuesta final:** a) $150^\circ = \frac{5\pi}{6}\ \text{rad}$; b) $\frac{3\pi}{4}\ \text{rad} = 135^\circ$; c) $2\pi\ \text{rad} = 360^\circ$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Creer que $\pi$ rad = $360^\circ$:** Convertir $90^\circ$ a radianes usando $\pi = 360^\circ$: $90 \cdot \frac{\pi}{360} = \frac{\pi}{4}$ rad. ¡Incorrecto! $\frac{\pi}{4}$ rad es $45^\circ$, no $90^\circ$.
- ✅ **Forma correcta: $\pi$ rad = $180^\circ$:** Convertir $90^\circ$ a radianes: $90 \cdot \frac{\pi}{180} = \frac{\pi}{2}$ rad. Porque $\frac{90}{180} = \frac{1}{2}$, y $\frac{1}{2}\pi = \frac{\pi}{2}$ rad. Esto es correcto: $\frac{\pi}{2}$ rad = $90^\circ$.
- 💡 **Por qué pasa:** Es común confundir $\pi$ con una vuelta completa porque $\pi$ aparece en fórmulas de círculos. Pero recuerda: **media vuelta** es $\pi$ rad, no una vuelta completa. Una vuelta completa es $2\pi$ rad. Para blindarte, memoriza: $180^\circ = \pi$ rad y $360^\circ = 2\pi$ rad. Siempre verifica con un ángulo conocido como $90^\circ = \frac{\pi}{2}$ rad.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuántos grados son $\pi$ radianes?
- **Opciones:** $90^\circ$ | **$180^\circ$ (✓)** | $360^\circ$
- **Feedback:** ¡Exacto! $\pi$ radianes equivalen a $180^\circ$, que es media vuelta. ¡Muy bien!

- **⚡ Mini-Check adicional:** ⚡ Convierte $45^\circ$ a radianes. ¿Cuál es el resultado?
  - **Opciones:** $\frac{\pi}{6}$ rad | **$\frac{\pi}{4}$ rad (✓)** | $\frac{\pi}{3}$ rad

---

### Tema 2: Razones Trigonométricas (SOHCAHTOA)
- **Subtema:** Seno, Coseno y Tangente en triángulos rectángulos
- **ID:** `tema-mat-trig-sohcahtoa` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `tema-mat-trig-radianes`
- **Regla de Oro:** $\sin\theta = \frac{CO}{H},\; \cos\theta = \frac{CA}{H},\; \tan\theta = \frac{CO}{CA}$.
- **Resumen base:** Identifica el cateto opuesto, el adyacente y la hipotenusa antes de dividir.
- **Analogía:** El seno mira al frente (opuesto) y el coseno se apoya al costado (adyacente).

**🌍 ¿Para qué sirve en la vida real?**
Cuando un albañil en La Paz necesita saber cuánto mide una rampa para subir materiales, o cuando un topógrafo en Santa Cruz calcula la altura de un cerro usando solo la distancia y un ángulo, está usando SOHCAHTOA. También lo usas al calcular la inclinación de una escalera o al diseñar un techo a dos aguas.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces el cateto opuesto es el de abajo y otras veces el de arriba? ¡Me confundo cuando cambia el ángulo!"
- **Profe:** "Imagina que el ángulo es una persona parada en el triángulo: el cateto opuesto es lo que tiene al frente, el adyacente es lo que tiene al costado, y la hipotenusa es el camino más largo. Si la persona se mueve a otro vértice, cambia lo que ve al frente y al costado."
- **Mateo:** "¡Ah! Entonces primero ubico el ángulo y desde ahí miro quién está enfrente y quién al lado."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica el ángulo de referencia — El ángulo $\theta$ es el punto de partida:** Antes de hablar de catetos, **marca con un arco el ángulo agudo** que te dan o que quieres calcular. Ese ángulo será tu 'persona parada'. Sin este paso, todo lo demás es adivinar.
- **2️⃣ Reconoce los tres lados — Hipotenusa, cateto opuesto y cateto adyacente:** La **hipotenusa** es el lado más largo y siempre está frente al ángulo recto ($90^\circ$). El **cateto opuesto** es el lado que no toca el ángulo $\theta$ (está enfrente). El **cateto adyacente** es el lado que toca el ángulo $\theta$ y no es la hipotenusa (está al costado).
- **3️⃣ Aplica SOHCAHTOA — Las tres razones fundamentales:** **SOH**: $\sin\theta = \frac{\text{CO}}{\text{H}}$. **CAH**: $\cos\theta = \frac{\text{CA}}{\text{H}}$. **TOA**: $\tan\theta = \frac{\text{CO}}{\text{CA}}$. Cada letra te dice qué dividir: Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente.
- **4️⃣ Sustituye y calcula — Reemplaza los valores y divide:** Escribe la razón, **sustituye los números** y realiza la división. Por ejemplo, si $\text{CO}=3$ y $\text{H}=5$, entonces $\sin\theta = \frac{3}{5} = 0.6$. No olvides que el resultado es un número sin unidades (razón).
- **5️⃣ Verifica con el ángulo — Comprueba que el valor tenga sentido:** El seno y el coseno de un ángulo agudo siempre están entre $0$ y $1$. La tangente puede ser mayor que $1$. Si obtienes $\sin\theta = 1.2$, algo anda mal: revisa qué lado tomaste como hipotenusa.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular seno, coseno y tangente**
> **Problema:** En un triángulo rectángulo, el cateto opuesto al ángulo $\theta$ mide $6\,\text{cm}$ y el cateto adyacente mide $8\,\text{cm}$. Calcula $\sin\theta$, $\cos\theta$ y $\tan\theta$.
> 1. Primero hallamos la hipotenusa con el teorema de Pitágoras: $H^2 = CO^2 + CA^2 = 6^2 + 8^2 = 36 + 64 = 100$, entonces $H = \sqrt{100} = 10\,\text{cm}$.
> 2. Seno: $\sin\theta = \frac{CO}{H} = \frac{6}{10} = 0.6$.
> 3. Coseno: $\cos\theta = \frac{CA}{H} = \frac{8}{10} = 0.8$.
> 4. Tangente: $\tan\theta = \frac{CO}{CA} = \frac{6}{8} = 0.75$.
> **Respuesta final:** $\sin\theta = 0.6$, $\cos\theta = 0.8$, $\tan\theta = 0.75$.

> **🎯 Nivel Examen — Altura de una rampa con ángulo**
> **Problema:** Una rampa de acceso a un edificio en Cochabamba tiene una longitud de $5\,\text{m}$ (hipotenusa) y forma un ángulo de $30^\circ$ con el suelo. ¿Qué altura alcanza la rampa? Usa $\sin 30^\circ = 0.5$.
> 1. Identificamos: el ángulo es $30^\circ$, la hipotenusa es $5\,\text{m}$, y queremos la altura, que es el cateto opuesto al ángulo (está enfrente del ángulo).
> 2. Usamos la razón que relaciona opuesto e hipotenusa: $\sin\theta = \frac{CO}{H}$.
> 3. Sustituimos: $\sin 30^\circ = \frac{CO}{5}$. Como $\sin 30^\circ = 0.5$, queda $0.5 = \frac{CO}{5}$.
> 4. Despejamos $CO$: $CO = 0.5 \times 5 = 2.5\,\text{m}$.
> **Respuesta final:** La rampa alcanza una altura de $2.5\,\text{m}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: intercambiar opuesto y adyacente:** Si el ángulo cambia de posición, tomar $\sin\theta = \frac{CA}{H}$ en lugar de $\frac{CO}{H}$.
- ✅ **Forma correcta: identificar desde el ángulo:** Siempre marcar el ángulo $\theta$ y desde ahí: el lado que no toca es el opuesto, el que toca (sin ser hipotenusa) es el adyacente. Luego $\sin\theta = \frac{CO}{H}$.
- 💡 **Por qué pasa:** Ocurre porque los catetos son fijos, pero 'opuesto' y 'adyacente' dependen del ángulo elegido. Para blindarte, dibuja el ángulo con un arco y señala con flechas: 'enfrente' y 'al lado'.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En un triángulo rectángulo, si el ángulo $\theta$ está en la base, ¿cuál es el cateto opuesto?
- **Opciones:** El lado que está al costado del ángulo $\theta$. | **El lado que está enfrente del ángulo $\theta$. (✓)** | La hipotenusa.
- **Feedback:** ¡Exacto! El cateto opuesto es el que está enfrente del ángulo $\theta$, sin tocarlo.

- **⚡ Mini-Check adicional:** ⚡ Si $\text{CO}=4$ y $\text{H}=5$, ¿cuánto vale $\sin\theta$?
  - **Opciones:** **$0.8$ (✓)** | $0.6$ | $1.25$

---

### Tema 3: Ángulos Notables (30°, 45°, 60°)
- **Subtema:** Valores exactos sin calculadora
- **ID:** `tema-mat-trigonometria` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `tema-mat-trig-sohcahtoa`
- **Regla de Oro:** $\sin 30^\circ = \frac{1}{2},\; \sin 45^\circ = \frac{\sqrt{2}}{2},\; \sin 60^\circ = \frac{\sqrt{3}}{2}$.
- **Resumen base:** Domina la tabla de 30°, 45° y 60°: aparece en casi todos los exámenes de colegio y universidad.
- **Analogía:** Son los tres ángulos estrella que resuelves de memoria sin tocar calculadora.

**🌍 ¿Para qué sirve en la vida real?**
Cuando construyes una rampa para subir una carretilla al mercado, o cuando un albañil calcula la inclinación de un techo en una casa de El Alto, aparecen ángulos de $30^\circ$, $45^\circ$ y $60^\circ$. También en los exámenes de ingreso a la universidad, estos ángulos son los favoritos porque sus valores exactos se pueden escribir sin calculadora.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué tengo que memorizar $\sin 30^\circ = \frac{1}{2}$ y $\cos 30^\circ = \frac{\sqrt{3}}{2}$? ¡Siempre los confundo!"
- **Profe:** "Mira, Mateo: imagina que los ángulos notables son como los tres ingredientes de una salteña: el seno es el relleno (lo que va dentro) y el coseno es la masa (lo que lo envuelve). En $30^\circ$, el relleno es pequeño ($\frac{1}{2}$) y la masa es grande ($\frac{\sqrt{3}}{2}$). En $60^\circ$ es al revés: el relleno es grande y la masa pequeña."
- **Mateo:** "¡Ah! Entonces el seno crece con el ángulo y el coseno decrece. ¡Ya no los confundo!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ El triángulo equilátero partido — De un triángulo equilátero de lado $2$ obtenemos $30^\circ$ y $60^\circ$:** Dibuja un triángulo equilátero de lado $2$. Al trazar la altura, lo partimos en dos triángulos rectángulos iguales. La base de cada uno mide $1$ (mitad de $2$), la hipotenusa mide $2$ y la altura la calculamos con Pitágoras: $h^2 + 1^2 = 2^2 \Rightarrow h^2 = 4 - 1 = 3 \Rightarrow h = \sqrt{3}$. Así aparecen los ángulos de $30^\circ$ (mitad del ángulo de $60^\circ$) y $60^\circ$.
- **2️⃣ El triángulo isósceles rectángulo — De un cuadrado de lado $1$ obtenemos $45^\circ$:** Toma un cuadrado de lado $1$ y traza su diagonal. Se forman dos triángulos rectángulos isósceles con catetos de $1$ y $1$. La hipotenusa es $d = \sqrt{1^2 + 1^2} = \sqrt{2}$. Los ángulos agudos son iguales, y como suman $90^\circ$, cada uno mide $45^\circ$.
- **3️⃣ Seno y coseno en el triángulo de $30^\circ$ y $60^\circ$ — Definiciones: $\sin = \frac{\text{opuesto}}{\text{hipotenusa}}$, $\cos = \frac{\text{adyacente}}{\text{hipotenusa}}$:** En el triángulo con hipotenusa $2$, cateto corto $1$ y cateto largo $\sqrt{3}$: para $30^\circ$, el opuesto es $1$ y el adyacente es $\sqrt{3}$. Entonces $\sin 30^\circ = \frac{1}{2}$ y $\cos 30^\circ = \frac{\sqrt{3}}{2}$. Para $60^\circ$, el opuesto es $\sqrt{3}$ y el adyacente es $1$: $\sin 60^\circ = \frac{\sqrt{3}}{2}$ y $\cos 60^\circ = \frac{1}{2}$.
- **4️⃣ Seno y coseno en el triángulo de $45^\circ$ — En $45^\circ$, opuesto y adyacente son iguales:** En el triángulo con catetos $1$ y $1$, hipotenusa $\sqrt{2}$: para $45^\circ$, el opuesto y el adyacente miden $1$. Así $\sin 45^\circ = \frac{1}{\sqrt{2}}$ y $\cos 45^\circ = \frac{1}{\sqrt{2}}$. Racionalizando (multiplicando arriba y abajo por $\sqrt{2}$): $\frac{1}{\sqrt{2}} \cdot \frac{\sqrt{2}}{\sqrt{2}} = \frac{\sqrt{2}}{2}$.
- **5️⃣ Tangente y el truco de las raíces — Tangente = seno / coseno, y el patrón $\frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}$:** La tangente se obtiene dividiendo: $\tan 30^\circ = \frac{\sin 30^\circ}{\cos 30^\circ} = \frac{1/2}{\sqrt{3}/2} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$; $\tan 45^\circ = \frac{\sqrt{2}/2}{\sqrt{2}/2} = 1$; $\tan 60^\circ = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$. Para recordar los senos: $\sin 30^\circ = \frac{\sqrt{1}}{2}$, $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$. Los cosenos son los mismos valores al revés.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular una expresión con ángulos notables**
> **Problema:** Calcula el valor exacto de $\sin 30^\circ + \cos 60^\circ$.
> 1. Recordamos: $\sin 30^\circ = \frac{1}{2}$ y $\cos 60^\circ = \frac{1}{2}$.
> 2. Sumamos: $\frac{1}{2} + \frac{1}{2} = \frac{1+1}{2} = \frac{2}{2} = 1$.
> **Respuesta final:** $1$

> **🎯 Nivel Examen — Problema con trampa: confundir seno y coseno**
> **Problema:** Un estudiante afirma que $\sin 30^\circ = \frac{\sqrt{3}}{2}$. ¿Es correcto? Si no, calcula el valor correcto y explica el error.
> 1. El valor correcto es $\sin 30^\circ = \frac{1}{2}$, porque en el triángulo de $30^\circ$ el cateto opuesto mide $1$ y la hipotenusa $2$.
> 2. El valor $\frac{\sqrt{3}}{2}$ corresponde a $\cos 30^\circ$ (cateto adyacente $\sqrt{3}$ sobre hipotenusa $2$).
> 3. Por tanto, el estudiante confundió seno con coseno. La afirmación es falsa.
> 4. La respuesta correcta es $\sin 30^\circ = \frac{1}{2}$.
> **Respuesta final:** No es correcto; $\sin 30^\circ = \frac{1}{2}$ y $\cos 30^\circ = \frac{\sqrt{3}}{2}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: confundir $\sin 30^\circ$ con $\cos 30^\circ$:** $\sin 30^\circ = \frac{\sqrt{3}}{2}$ (incorrecto)
- ✅ **Forma correcta:** $\sin 30^\circ = \frac{1}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$
- 💡 **Por qué pasa:** Ocurre porque los valores se parecen y se memorizan sin entender el triángulo. Para blindarte, recuerda: en $30^\circ$ el seno es pequeño ($\frac{1}{2}$) y el coseno es grande ($\frac{\sqrt{3}}{2}$); en $60^\circ$ es al revés. Dibuja siempre el triángulo de lados $1, \sqrt{3}, 2$.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el valor exacto de $\cos 45^\circ$?
- **Opciones:** $\frac{1}{2}$ | **$\frac{\sqrt{2}}{2}$ (✓)** | $\frac{\sqrt{3}}{2}$
- **Feedback:** ¡Correcto! En el triángulo de $45^\circ$, $\cos 45^\circ = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el valor de $\tan 60^\circ$?
  - **Opciones:** $\frac{\sqrt{3}}{3}$ | **$\sqrt{3}$ (✓)** | $1$

---

### 🎯 Laboratorio Gamificado: Laboratorio: Círculo Trigonométrico Táctil
- **Subtema / Descripción:** Mueve el ángulo hasta acertar sen, cos y tan de ángulos notables
- **Juego / Motor usado:** `TRIG_CIRCLE` (Herramienta: `TRIG_UNIT_CIRCLE`)
- **Meta del juego:** Ubica 3 ángulos notables exactos en el círculo (**3** aciertos/victorias)
- **Resumen:** Ubica 3 ángulos notables exactos en el círculo

### Tema 5: Signos en los 4 Cuadrantes ("Todas Sin TaCos")
- **Subtema:** Círculo unitario y signos de sen, cos y tan de 0° a 360°
- **ID:** `tema-mat-trig-cuadrantes` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `lab-mat-trig1-circulo`
- **Regla de Oro:** Positivos por cuadrante: I = Todas · II = Seno · III = Tangente · IV = Coseno.
- **Resumen base:** En el círculo trigonométrico, el seno es la coordenada vertical ($y$) y el coseno es la horizontal ($x$). Por eso cambian de signo según el cuadrante.
- **Analogía:** Memoriza la frase "Todas Sin TaCos" recorriendo los cuadrantes I → II → III → IV.

**🌍 ¿Para qué sirve en la vida real?**
Cuando un albañil en La Paz usa un nivel de burbuja o un topógrafo mide la inclinación de un terreno, los signos de seno y coseno le dicen si la pendiente sube o baja y si va hacia el este o el oeste. En los videojuegos, los signos de las coordenadas del círculo unitario controlan hacia dónde gira tu personaje. Hasta al pelar una salteña y girarla en la bandeja, los cuadrantes te dicen en qué dirección estás mirando.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué a veces el coseno es negativo si el ángulo es positivo? Si el ángulo es 120°, que es positivo, ¿no debería ser todo positivo?"
- **Profe:** "Imagina el círculo unitario como una cancha de fútbol vista desde arriba: el eje x es la línea de meta y el eje y es la línea central. El coseno es cuánto te mueves a la derecha (positivo) o a la izquierda (negativo) de la meta; el seno es cuánto te mueves hacia adelante (positivo) o hacia atrás (negativo). En el segundo cuadrante, aunque el ángulo sea positivo, estás a la izquierda de la meta, por eso el coseno es negativo."
- **Mateo:** "¡Ah! Entonces el signo no depende de si el ángulo es positivo, sino de en qué lado de la cancha caigo. ¡Todas Sin TaCos!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ El círculo unitario — Coordenadas $(x, y) = (\cos\theta, \sin\theta)$:** Dibuja un círculo de radio 1 centrado en el origen $(0,0)$. Para cualquier ángulo $\theta$ medido desde el eje $x$ positivo en sentido antihorario, el punto donde termina el ángulo tiene coordenadas $x = \cos\theta$ y $y = \sin\theta$. **El coseno es la coordenada horizontal** y **el seno es la coordenada vertical**. La tangente es $\tan\theta = \frac{\sin\theta}{\cos\theta}$.
- **2️⃣ Los 4 cuadrantes — Signos de $x$ e $y$ en cada cuadrante:** El plano se divide en cuatro cuadrantes: I (arriba derecha), II (arriba izquierda), III (abajo izquierda), IV (abajo derecha). En el **Cuadrante I**: $x>0$, $y>0$. En el **II**: $x<0$, $y>0$. En el **III**: $x<0$, $y<0$. En el **IV**: $x>0$, $y<0$. Por lo tanto, los signos de coseno ($x$) y seno ($y$) cambian según el cuadrante.
- **3️⃣ La regla "Todas Sin TaCos" — Positivos por cuadrante: I = Todas, II = Seno, III = Tangente, IV = Coseno:** Memoriza la frase **"Todas Sin TaCos"** recorriendo los cuadrantes I → II → III → IV. En el **I** todas las funciones son positivas. En el **II** solo el **Seno** es positivo (coseno y tangente negativos). En el **III** solo la **Tangente** es positiva (seno y coseno negativos). En el **IV** solo el **Coseno** es positivo (seno y tangente negativos).
- **4️⃣ Ejemplo en Cuadrante II — $120^\circ$: $\sin(120^\circ) > 0$, $\cos(120^\circ) < 0$:** El ángulo $120^\circ$ está entre $90^\circ$ y $180^\circ$, así que cae en el **Cuadrante II**. Allí $x<0$ y $y>0$. Por eso $\cos(120^\circ) = -\frac{1}{2} < 0$ y $\sin(120^\circ) = \frac{\sqrt{3}}{2} > 0$. La tangente es $\tan(120^\circ) = \frac{\sin}{\cos} = \frac{\sqrt{3}/2}{-1/2} = -\sqrt{3} < 0$.
- **5️⃣ Cuidado con la tangente — $\tan\theta = \frac{\sin\theta}{\cos\theta}$: signo según seno y coseno:** La tangente es positiva cuando seno y coseno tienen el **mismo signo** (Cuadrantes I y III) y negativa cuando tienen **signos opuestos** (Cuadrantes II y IV). En el Cuadrante III, seno y coseno son ambos negativos, así que su cociente es positivo. **No olvides**: en el Cuadrante II el coseno es negativo, por eso la tangente también es negativa.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Signos en Cuadrante III**
> **Problema:** Determina el signo de $\sin(210^\circ)$, $\cos(210^\circ)$ y $\tan(210^\circ)$.
> 1. El ángulo $210^\circ$ está entre $180^\circ$ y $270^\circ$, por lo tanto está en el **Cuadrante III**.
> 2. En el Cuadrante III, según "Todas Sin TaCos", solo la **Tangente** es positiva; seno y coseno son negativos.
> 3. Entonces: $\sin(210^\circ) < 0$, $\cos(210^\circ) < 0$ y $\tan(210^\circ) > 0$.
> 4. Verificación: $\sin(210^\circ) = -\frac{1}{2}$, $\cos(210^\circ) = -\frac{\sqrt{3}}{2}$, $\tan(210^\circ) = \frac{-1/2}{-\sqrt{3}/2} = \frac{1}{\sqrt{3}} > 0$.
> **Respuesta final:** $\sin(210^\circ) < 0$, $\cos(210^\circ) < 0$, $\tan(210^\circ) > 0$.

> **🎯 Nivel Examen — Problema con trampa: coseno en Cuadrante II**
> **Problema:** Si $\theta$ está en el Cuadrante II y $\sin\theta = \frac{3}{5}$, ¿cuál es el valor de $\cos\theta$ y $\tan\theta$?
> 1. Usamos la identidad pitagórica: $\sin^2\theta + \cos^2\theta = 1$.
> 2. Sustituimos $\sin\theta = \frac{3}{5}$: $\left(\frac{3}{5}\right)^2 + \cos^2\theta = 1 \Rightarrow \frac{9}{25} + \cos^2\theta = 1$.
> 3. Despejamos: $\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, entonces $\cos\theta = \pm\frac{4}{5}$.
> 4. Como $\theta$ está en el Cuadrante II, el coseno es **negativo**: $\cos\theta = -\frac{4}{5}$.
> 5. Calculamos la tangente: $\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{3/5}{-4/5} = -\frac{3}{4}$.
> **Respuesta final:** $\cos\theta = -\frac{4}{5}$, $\tan\theta = -\frac{3}{4}$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar el signo negativo del coseno en Cuadrante II:** Si $\sin\theta = \frac{3}{5}$ y $\theta$ está en Cuadrante II, escribir $\cos\theta = \frac{4}{5}$ (positivo).
- ✅ **Forma correcta:** En Cuadrante II el coseno es negativo: $\cos\theta = -\frac{4}{5}$.
- 💡 **Por qué pasa:** Olvidamos que el coseno es la coordenada $x$ y en el Cuadrante II $x$ es negativa. Para blindarte, dibuja siempre el círculo unitario y marca el cuadrante antes de calcular.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿En qué cuadrante el seno y el coseno son ambos negativos?
- **Opciones:** Cuadrante I | Cuadrante II | **Cuadrante III (✓)**
- **Feedback:** ¡Exacto! En el Cuadrante III, $x<0$ y $y<0$, por eso seno y coseno son negativos. La tangente es positiva.

- **⚡ Mini-Check adicional:** ⚡ Si $\theta$ está en el Cuadrante IV, ¿qué función trigonométrica es positiva?
  - **Opciones:** Seno | **Coseno (✓)** | Tangente

---

## 17. Trigonometría 2: Identidades y Leyes

- **ID:** `camp-mat-trig-2` | **Grado sugerido:** 5° a 6° Sec. | **Duración:** 4 semanas
- **Enfoque:** Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación.

### Tema 1: Identidad Pitagórica (sen² + cos² = 1)
- **Subtema:** Hallar seno o coseno conociendo el otro
- **ID:** `tema-mat-trig2-identidad` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Regla de Oro:** $\cos\theta = \sqrt{1 - \sin^2\theta}$ · $\sin\theta = \sqrt{1 - \cos^2\theta}$.
- **Resumen base:** La identidad madre de la trigonometría viene directo de Pitágoras en un círculo de radio 1: $\sin^2\theta + \cos^2\theta = 1$.
- **Analogía:** Es Pitágoras disfrazado de trigonometría: las ternas 3-4-5 y 5-12-13 te dan la respuesta al instante.

**🌍 ¿Para qué sirve en la vida real?**
Cuando un carpintero en Santa Cruz corta una rampa para una puerta, o cuando un estudiante de La Paz ajusta la inclinación de una antena parabólica, necesita saber cuánto mide un lado del triángulo rectángulo conociendo solo otro lado y la hipotenusa. La identidad pitagórica $\sin^2\theta + \cos^2\theta = 1$ es la herramienta que permite calcular esa medida sin medir directamente, usando solo una razón trigonométrica.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si sé que $\sin\theta = 3/5$, ¿por qué no puedo simplemente restar $1 - 3/5 = 2/5$ para hallar el coseno? ¿No que la identidad dice que suman 1?"
- **Profe:** "Imagina que tienes una escalera de 5 metros apoyada en una pared. El seno es la altura que alcanza (3 m) y el coseno es la distancia del pie de la escalera a la pared. La identidad pitagórica es el teorema de Pitágoras: $3^2 + 4^2 = 5^2$. Si divides todo entre $5^2$, obtienes $(3/5)^2 + (4/5)^2 = 1$. Por eso hay que elevar al cuadrado antes de restar, ¡no es una simple resta!"
- **Mateo:** "¡Ah! Entonces $\sin^2\theta$ es como el área de un cuadrado de lado $\sin\theta$, no el seno a secas. ¡Tengo que elevar al cuadrado primero!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La identidad madre — De Pitágoras al círculo unitario: $\sin^2\theta + \cos^2\theta = 1$:** En un triángulo rectángulo con hipotenusa $1$, los catetos miden $\sin\theta$ y $\cos\theta$. Por Pitágoras: $(\sin\theta)^2 + (\cos\theta)^2 = 1^2$. Escribimos $\sin^2\theta$ para abreviar $(\sin\theta)^2$. **Esta es la identidad fundamental**.
- **2️⃣ Despejar el coseno — Si conoces $\sin\theta$, entonces $\cos\theta = \sqrt{1 - \sin^2\theta}$:** De $\sin^2\theta + \cos^2\theta = 1$, restamos $\sin^2\theta$ a ambos lados: $\cos^2\theta = 1 - \sin^2\theta$. Luego sacamos raíz cuadrada: $\cos\theta = \pm\sqrt{1 - \sin^2\theta}$. **El signo depende del cuadrante**, pero en ángulos agudos (0° a 90°) el coseno es positivo.
- **3️⃣ Despejar el seno — Si conoces $\cos\theta$, entonces $\sin\theta = \sqrt{1 - \cos^2\theta}$:** Análogamente, de $\sin^2\theta + \cos^2\theta = 1$ restamos $\cos^2\theta$: $\sin^2\theta = 1 - \cos^2\theta$. Sacando raíz: $\sin\theta = \pm\sqrt{1 - \cos^2\theta}$. **Otra vez, el signo se decide según el cuadrante**; para ángulos agudos, positivo.
- **4️⃣ El error común: no elevar al cuadrado — ¡Cuidado! $\sin^2\theta$ no es $\sin\theta$:** Si $\sin\theta = 3/5$, **primero eleva al cuadrado**: $(3/5)^2 = 9/25$. Luego resta de 1: $1 - 9/25 = 16/25$. Finalmente saca raíz: $\sqrt{16/25} = 4/5$. **Nunca hagas $1 - 3/5$ directamente**, porque estarías mezclando el seno con su cuadrado.
- **5️⃣ Verificación con ternas pitagóricas — Las ternas 3-4-5 y 5-12-13 son atajos:** Si $\sin\theta = 3/5$, el cateto opuesto es 3 y la hipotenusa 5. Por Pitágoras, el cateto adyacente es $\sqrt{5^2 - 3^2} = \sqrt{25 - 9} = \sqrt{16} = 4$. Entonces $\cos\theta = 4/5$. **Las ternas pitagóricas te dan la respuesta sin calcular raíces**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Hallar coseno con seno conocido**
> **Problema:** Si $\sin\theta = \frac{3}{5}$ y $\theta$ es agudo, halla $\cos\theta$.
> 1. Partimos de la identidad: $\sin^2\theta + \cos^2\theta = 1$.
> 2. Sustituimos $\sin\theta = \frac{3}{5}$: $\left(\frac{3}{5}\right)^2 + \cos^2\theta = 1$.
> 3. Elevamos al cuadrado: $\frac{9}{25} + \cos^2\theta = 1$.
> 4. Despejamos: $\cos^2\theta = 1 - \frac{9}{25} = \frac{25}{25} - \frac{9}{25} = \frac{16}{25}$.
> 5. Sacamos raíz cuadrada: $\cos\theta = \sqrt{\frac{16}{25}} = \frac{4}{5}$ (positivo porque $\theta$ es agudo).
> **Respuesta final:** $\cos\theta = \frac{4}{5}$

> **🎯 Nivel Examen — Problema aplicado con trampa de cuadrante**
> **Problema:** En un triángulo rectángulo, $\cos\theta = \frac{5}{13}$ y $\theta$ está en el segundo cuadrante. Halla $\sin\theta$ y verifica la identidad.
> 1. Usamos $\sin^2\theta = 1 - \cos^2\theta$.
> 2. Sustituimos $\cos\theta = \frac{5}{13}$: $\sin^2\theta = 1 - \left(\frac{5}{13}\right)^2 = 1 - \frac{25}{169}$.
> 3. Restamos: $1 = \frac{169}{169}$, entonces $\sin^2\theta = \frac{169}{169} - \frac{25}{169} = \frac{144}{169}$.
> 4. Raíz cuadrada: $\sin\theta = \pm\sqrt{\frac{144}{169}} = \pm\frac{12}{13}$. En el segundo cuadrante, el seno es positivo, así que $\sin\theta = \frac{12}{13}$.
> 5. Verificación: $\sin^2\theta + \cos^2\theta = \left(\frac{12}{13}\right)^2 + \left(\frac{5}{13}\right)^2 = \frac{144}{169} + \frac{25}{169} = \frac{169}{169} = 1$. ✓
> **Respuesta final:** $\sin\theta = \frac{12}{13}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: restar sin elevar al cuadrado:** Si $\sin\theta = \frac{3}{5}$, hacer $\cos\theta = 1 - \frac{3}{5} = \frac{2}{5}$ (¡INCORRECTO!).
- ✅ **Forma correcta: elevar, restar y sacar raíz:** $\cos\theta = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \sqrt{1 - \frac{9}{25}} = \sqrt{\frac{16}{25}} = \frac{4}{5}$.
- 💡 **Por qué pasa:** El error surge de olvidar que la identidad involucra $\sin^2\theta$, no $\sin\theta$. Para blindarte, **siempre escribe el cuadrado primero** y verifica con una terna pitagórica conocida (3-4-5, 5-12-13).

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si $\sin\theta = \frac{5}{13}$ y $\theta$ es agudo, ¿cuál es $\cos\theta$?
- **Opciones:** **$\frac{12}{13}$ (✓)** | $\frac{8}{13}$ | $\frac{5}{12}$
- **Feedback:** ¡Exacto! $\cos\theta = \sqrt{1 - (5/13)^2} = \sqrt{1 - 25/169} = \sqrt{144/169} = 12/13$. La terna 5-12-13 te lo confirma.

- **⚡ Mini-Check adicional:** ⚡ Si $\cos\theta = \frac{8}{17}$ y $\theta$ es agudo, ¿cuánto vale $\sin\theta$?
  - **Opciones:** **$\frac{15}{17}$ (✓)** | $\frac{9}{17}$ | $\frac{8}{15}$

---

### Tema 2: Ley de Senos en Triángulos
- **Subtema:** Resolución de triángulos oblicuángulos
- **ID:** `tema-mat-trig2-ley-senos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `tema-mat-trig2-identidad`
- **Regla de Oro:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$.
- **Resumen base:** En CUALQUIER triángulo (no solo rectángulos), cada lado dividido entre el seno de su ángulo opuesto da siempre la misma proporción.
- **Analogía:** A ángulo más grande, lado opuesto más largo: siempre guardan la misma proporción.

**🌍 ¿Para qué sirve en la vida real?**
Cuando un topógrafo en Bolivia necesita medir el ancho de un río sin cruzarlo, forma un triángulo con dos puntos en la orilla y un punto en la otra orilla, y usa la Ley de Senos para calcular la distancia inaccesible. También se usa para calcular la altura de una montaña o la distancia entre dos ciudades en un mapa, conociendo ángulos y una distancia base.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo usar el teorema de Pitágoras para resolver cualquier triángulo? ¿No basta con saber que la suma de ángulos es 180°?"
- **Profe:** "Pitágoras solo funciona en triángulos rectángulos, como una cancha de fútbol con esquina recta. La Ley de Senos es como una regla universal: en cualquier triángulo, cada lado es proporcional al seno de su ángulo opuesto, como si cada lado 'hablara' con su ángulo frente a él."
- **Mateo:** "¡Ah! Entonces si conozco un lado y su ángulo opuesto, puedo encontrar los otros lados usando esa proporción."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La regla de oro — Ley de Senos: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$:** En **cualquier triángulo** (no solo rectángulos), si llamamos $a, b, c$ a los lados y $A, B, C$ a los ángulos **opuestos** respectivos, entonces cada lado dividido entre el seno de su ángulo opuesto da el mismo valor. Esta constante es el diámetro de la circunferencia circunscrita, pero eso no lo necesitamos ahora. Lo importante: **lado y ángulo deben estar enfrentados**.
- **2️⃣ Identificar pares correctos — Cada lado con su ángulo OPUESTO:** Para usar la ley, debemos emparejar correctamente: el lado $a$ está frente al ángulo $A$, el lado $b$ frente a $B$, y $c$ frente a $C$. **Nunca** emparejes un lado con un ángulo adyacente (que comparte un vértice con el lado). Por ejemplo, en un triángulo con vértices $A, B, C$, el lado $a$ es el segmento $BC$, opuesto a $A$.
- **3️⃣ Conocer senos de ángulos comunes — Valores que debes recordar: $\sin 30^\circ = 0.5$, $\sin 90^\circ = 1$, $\sin 45^\circ \approx 0.707$:** Para aplicar la ley, necesitas calcular senos. Los más usados: $\sin 30^\circ = \frac{1}{2} = 0.5$, $\sin 45^\circ = \frac{\sqrt{2}}{2} \approx 0.707$, $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0.866$, $\sin 90^\circ = 1$. Si el ángulo no es común, usa calculadora en modo grados (DEG).
- **4️⃣ Resolver para un lado desconocido — Despejar la incógnita: $b = \frac{a \cdot \sin B}{\sin A}$:** Si conocemos $a, A$ y $B$, y queremos $b$, partimos de $\frac{a}{\sin A} = \frac{b}{\sin B}$. Multiplicamos ambos lados por $\sin B$: $b = \frac{a \cdot \sin B}{\sin A}$. **Siempre multiplica cruzado con cuidado**: $a \cdot \sin B = b \cdot \sin A$, luego despeja $b$.
- **5️⃣ Resolver para un ángulo desconocido — Despejar el ángulo: $\sin B = \frac{b \cdot \sin A}{a}$:** Si conocemos $a, A$ y $b$, y queremos $B$, de $\frac{a}{\sin A} = \frac{b}{\sin B}$ multiplicamos cruzado: $a \cdot \sin B = b \cdot \sin A$, entonces $\sin B = \frac{b \cdot \sin A}{a}$. Luego usamos la función inversa $\sin^{-1}$ (arcoseno) para hallar $B$. **Ojo**: la calculadora debe estar en grados.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Encontrar un lado con Ley de Senos**
> **Problema:** En el triángulo $ABC$, se conocen $a = 8$, $A = 30^\circ$ y $B = 90^\circ$. Halla el lado $b$.
> 1. Identificamos los pares: lado $a=8$ con ángulo opuesto $A=30^\circ$; lado $b$ con ángulo opuesto $B=90^\circ$.
> 2. Aplicamos la Ley de Senos: $\frac{a}{\sin A} = \frac{b}{\sin B}$.
> 3. Sustituimos: $\frac{8}{\sin 30^\circ} = \frac{b}{\sin 90^\circ}$.
> 4. Calculamos los senos: $\sin 30^\circ = 0.5$, $\sin 90^\circ = 1$.
> 5. Entonces: $\frac{8}{0.5} = \frac{b}{1}$. Como $8 \div 0.5 = 16$, queda $16 = b$.
> 6. Por lo tanto, $b = 16$.
> **Respuesta final:** $b = 16$

> **🎯 Nivel Examen — Problema aplicado con trampa de emparejamiento**
> **Problema:** Un topógrafo en Bolivia quiere medir la distancia entre dos puntos $A$ y $B$ en lados opuestos de un río. Desde un punto $C$ en una orilla, mide el ángulo $\angle ACB = 60^\circ$ y la distancia $AC = 50$ m. Si el ángulo $\angle BAC = 45^\circ$, ¿cuál es la distancia $AB$? (Nota: el lado $AB$ es opuesto al ángulo $C$).
> 1. Dibujamos el triángulo $ABC$: $AC = 50$ m (lado $b$), ángulo en $C$ = $60^\circ$ (opuesto al lado $c = AB$), ángulo en $A$ = $45^\circ$ (opuesto al lado $a = BC$).
> 2. Cuidado: el lado $AC$ es opuesto al ángulo $B$, no al $A$ ni al $C$. Entonces $b = 50$ y $B$ es el ángulo en $B$.
> 3. Primero hallamos el ángulo $B$: suma de ángulos $= 180^\circ$, entonces $B = 180^\circ - 60^\circ - 45^\circ = 75^\circ$.
> 4. Ahora emparejamos correctamente: queremos $c = AB$, opuesto a $C = 60^\circ$. Conocemos $b = AC = 50$, opuesto a $B = 75^\circ$.
> 5. Aplicamos Ley de Senos: $\frac{b}{\sin B} = \frac{c}{\sin C}$.
> 6. Sustituimos: $\frac{50}{\sin 75^\circ} = \frac{c}{\sin 60^\circ}$.
> 7. Calculamos senos: $\sin 75^\circ \approx 0.9659$, $\sin 60^\circ \approx 0.8660$.
> 8. Entonces: $\frac{50}{0.9659} \approx 51.765 = \frac{c}{0.8660}$.
> 9. Multiplicamos: $c = 51.765 \times 0.8660 \approx 44.83$ m.
> 10. Por lo tanto, la distancia $AB \approx 44.83$ m.
> **Respuesta final:** $AB \approx 44.83\ \text{m}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: emparejar lado con ángulo adyacente:** En el triángulo con $a=8$, $A=30^\circ$, $B=90^\circ$, alguien podría escribir $\frac{8}{\sin 90^\circ} = \frac{b}{\sin 30^\circ}$ (emparejando $a$ con $B$ en lugar de $A$).
- ✅ **Forma correcta: lado con su ángulo opuesto:** $\frac{8}{\sin 30^\circ} = \frac{b}{\sin 90^\circ} \Rightarrow \frac{8}{0.5} = \frac{b}{1} \Rightarrow b = 16$.
- 💡 **Por qué pasa:** Es fácil confundirse porque los ángulos y lados están cerca en el dibujo. Para blindarte, **siempre marca con un color** el lado y su ángulo opuesto (el que está enfrente, no el que comparte vértice). Antes de aplicar la fórmula, escribe la pareja: 'lado $a$ ↔ ángulo $A$'.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En un triángulo, el lado $a$ está opuesto al ángulo $A$. Si $a=10$ y $A=30^\circ$, ¿cuál es el valor de $\frac{a}{\sin A}$?
- **Opciones:** $5$ | $10$ | **$20$ (✓)**
- **Feedback:** ¡Correcto! $\frac{10}{\sin 30^\circ} = \frac{10}{0.5} = 20$. Esa es la constante de proporcionalidad.

- **⚡ Mini-Check adicional:** ⚡ Si en un triángulo $\frac{a}{\sin A} = 12$ y $\sin B = 0.8$, ¿cuánto vale el lado $b$?
  - **Opciones:** **$b = 9.6$ (✓)** | $b = 12$ | $b = 15$

---

### Tema 3: Ley de Cosenos (Pitágoras Generalizado)
- **Subtema:** Hallar el tercer lado conociendo 2 lados y el ángulo entre ellos
- **ID:** `tema-mat-trig2-ley-cosenos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `tema-mat-trig2-ley-senos`
- **Regla de Oro:** $c^2 = a^2 + b^2 - 2ab\cos C$ (si $C=90^\circ$, vuelve a ser Pitágoras).
- **Resumen base:** Cuando conoces dos lados y el ángulo que forman entre sí (LAL), usa la Ley de Cosenos para hallar el lado opuesto.
- **Analogía:** Es el Teorema de Pitágoras con un ajuste extra ($-2ab\cos C$) cuando el ángulo no es de $90^\circ$.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando un topógrafo mide un terreno triangular desde dos esquinas y el ángulo entre ellas, usa la Ley de Cosenos para calcular el tercer lado sin cruzar el terreno. También la usan los carpinteros al construir techos inclinados o los estudiantes al resolver problemas de navegación en los ríos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si conozco dos lados y el ángulo entre ellos, ¿por qué no puedo usar simplemente Pitágoras?"
- **Profe:** "Pitágoras solo funciona cuando el ángulo es de $90^\circ$. La Ley de Cosenos es como Pitágoras pero con un descuento o recargo: el término $-2ab\cos C$ ajusta el resultado según cuánto se aleje el ángulo de $90^\circ$."
- **Mateo:** "¡Ah! Entonces si el ángulo es de $60^\circ$, el coseno es $0.5$ y resto ese ajuste. Si es de $120^\circ$, el coseno es negativo y sumo. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Fórmula clave — Ley de Cosenos: $c^2 = a^2 + b^2 - 2ab\cos C$:** El lado $c$ es el que está **opuesto** al ángulo $C$. Los lados $a$ y $b$ son los que forman el ángulo $C$. Si $C=90^\circ$, $\cos 90^\circ=0$ y la fórmula se reduce a $c^2=a^2+b^2$ (Pitágoras).
- **2️⃣ Identificar datos — Reconocer lados y ángulo entre ellos (LAL):** Debes tener **dos lados y el ángulo comprendido** entre ellos. Por ejemplo, si $a=3$, $b=8$ y $C=60^\circ$, entonces $C$ es el ángulo entre $a$ y $b$, y $c$ es el lado opuesto a $C$.
- **3️⃣ Calcular el coseno — Evaluar $\cos C$ con calculadora o valores notables:** Para ángulos comunes: $\cos 60^\circ=0.5$, $\cos 120^\circ=-0.5$, $\cos 45^\circ\approx0.707$. **Cuidado con el signo**: si $C>90^\circ$, el coseno es negativo y el término $-2ab\cos C$ se vuelve positivo.
- **4️⃣ Sustituir y operar — Reemplazar en la fórmula y hacer las multiplicaciones:** Primero calcula $a^2$ y $b^2$, luego $2ab\cos C$. **No olvides la raíz cuadrada al final** para obtener $c$, no $c^2$.
- **5️⃣ Verificar con Pitágoras — Si $C=90^\circ$, la fórmula debe dar $c^2=a^2+b^2$:** Usa este caso como **prueba rápida** de que estás aplicando bien la fórmula. Si $C=90^\circ$ y no obtienes Pitágoras, revisa signos o datos.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Ejemplo básico con ángulo de $60^\circ$**
> **Problema:** Dados $a=3$, $b=8$ y $C=60^\circ$, halla el lado $c$.
> 1. Identificamos: $a=3$, $b=8$, $C=60^\circ$. El lado opuesto es $c$.
> 2. Aplicamos la fórmula: $c^2 = a^2 + b^2 - 2ab\cos C$.
> 3. Sustituimos: $c^2 = 3^2 + 8^2 - 2(3)(8)\cos 60^\circ$.
> 4. Calculamos: $3^2=9$, $8^2=64$, $\cos 60^\circ=0.5$.
> 5. Entonces: $c^2 = 9 + 64 - 2(3)(8)(0.5) = 73 - 24 = 49$.
> 6. Sacamos raíz cuadrada: $c = \sqrt{49} = 7$.
> **Respuesta final:** $c = 7$

> **🎯 Nivel Examen — Problema con ángulo obtuso y trampa de signo**
> **Problema:** En un terreno triangular, dos lados miden $5\,\text{m}$ y $7\,\text{m}$ y el ángulo entre ellos es de $120^\circ$. ¿Cuánto mide el tercer lado?
> 1. Datos: $a=5$, $b=7$, $C=120^\circ$. Buscamos $c$ (lado opuesto a $C$).
> 2. Fórmula: $c^2 = a^2 + b^2 - 2ab\cos C$.
> 3. Sustituimos: $c^2 = 5^2 + 7^2 - 2(5)(7)\cos 120^\circ$.
> 4. Calculamos: $5^2=25$, $7^2=49$, $\cos 120^\circ = -0.5$.
> 5. Entonces: $c^2 = 25 + 49 - 2(5)(7)(-0.5) = 74 + 35 = 109$.
> 6. Raíz cuadrada: $c = \sqrt{109} \approx 10.44\,\text{m}$.
> **Respuesta final:** $c \approx 10.44\,\text{m}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: olvidar la raíz cuadrada:** Calcular $c^2=49$ y responder $c=49$ (en vez de $c=7$).
- ✅ **Forma correcta:** Después de obtener $c^2=49$, aplicar $c=\sqrt{49}=7$.
- 💡 **Por qué pasa:** La fórmula da $c^2$, no $c$. Es común emocionarse con el resultado y olvidar el último paso. **Blindaje**: escribe siempre $c=\sqrt{\text{resultado}}$ como paso obligatorio.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si $C=90^\circ$, ¿qué término desaparece en la Ley de Cosenos?
- **Opciones:** $a^2$ | **$-2ab\cos C$ (✓)** | $b^2$
- **Feedback:** ¡Exacto! Como $\cos 90^\circ=0$, el término $-2ab\cos C$ se anula y queda $c^2=a^2+b^2$ (Pitágoras).

- **⚡ Mini-Check adicional:** ⚡ En la Ley de Cosenos, si $C=120^\circ$, ¿el término $-2ab\cos C$ se suma o se resta?
  - **Opciones:** Se resta porque $\cos 120^\circ$ es positivo | **Se suma porque $\cos 120^\circ$ es negativo (✓)** | No se altera

---

### Tema 4: Problemas de Alturas y Elevación
- **Subtema:** Medir edificios y árboles con tangente
- **ID:** `tema-mat-trig2-alturas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** 🎯 **Abrir Círculo Trigonométrico Táctil** (`TRIG_UNIT_CIRCLE`) — *Mueve el ángulo (0°–360°) y mira sen, cos y tan al instante*
- **Prerrequisito:** `tema-mat-trig2-ley-cosenos`
- **Regla de Oro:** $\tan(\theta) = \frac{\text{altura}}{\text{distancia}} \Rightarrow h = d \cdot \tan(\theta)$.
- **Resumen base:** Cuando conoces la distancia horizontal al suelo y el ángulo de elevación hacia la cima, la tangente conecta directamente altura y distancia.
- **Analogía:** A $45^\circ$ exactos, tu sombra y la altura del edificio miden exactamente lo mismo.

**🌍 ¿Para qué sirve en la vida real?**
Cuando quieres saber la altura de un edificio en La Paz o de un árbol en el campo, no necesitas subir con una cinta métrica: basta con medir la distancia horizontal desde donde estás y el ángulo de elevación con un teodolito o una app. Con la tangente, calculas la altura en segundos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si estoy a 15 metros de un edificio y veo la cima con un ángulo de 45°, ¿cómo sé la altura sin subir? ¿Uso seno, coseno o tangente?"
- **Profe:** "Imagina que el edificio y tu sombra forman un triángulo rectángulo: la distancia horizontal es un cateto y la altura es el otro. La tangente es la razón que conecta directamente esos dos catetos: $\tan(\theta) = \frac{\text{altura}}{\text{distancia}}$. A 45°, la tangente vale 1, así que altura y distancia son iguales."
- **Mateo:** "¡Ah! Entonces la tangente es como el puente entre lo que mido en el suelo y lo que quiero saber arriba."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica el triángulo rectángulo — Dibuja el escenario y marca los catetos:** Coloca un punto en el suelo (tu posición) y otro en la base del edificio. La **distancia horizontal** $d$ es el cateto adyacente al ángulo de elevación $\theta$. La **altura** $h$ es el cateto opuesto. La línea de visión hasta la cima es la hipotenusa. El ángulo $\theta$ se mide desde la horizontal hacia arriba.
- **2️⃣ Elige la razón trigonométrica correcta — Tangente: $\tan(\theta) = \frac{\text{opuesto}}{\text{adyacente}}$:** Como conocemos la distancia horizontal (adyacente) y queremos la altura (opuesto), usamos **tangente**. Seno relaciona opuesto con hipotenusa; coseno relaciona adyacente con hipotenusa. Si no conoces la hipotenusa, no uses seno ni coseno.
- **3️⃣ Despeja la altura — $h = d \cdot \tan(\theta)$:** Partimos de $\tan(\theta) = \frac{h}{d}$. Multiplicamos ambos lados por $d$: $d \cdot \tan(\theta) = h$. Así, **la altura es la distancia horizontal multiplicada por la tangente del ángulo**.
- **4️⃣ Calcula la tangente del ángulo — Usa calculadora en grados o valores notables:** Asegúrate de que tu calculadora esté en **grados** (DEG). Valores clave: $\tan(45^\circ)=1$, $\tan(30^\circ)=\frac{\sqrt{3}}{3}\approx 0.577$, $\tan(60^\circ)=\sqrt{3}\approx 1.732$. Para ángulos no notables, usa la tecla $\tan$.
- **5️⃣ Multiplica y verifica unidades — Multiplica distancia por tangente:** Sustituye $d$ y $\tan(\theta)$ en $h = d \cdot \tan(\theta)$. La tangente no tiene unidades, así que la altura queda en las mismas unidades que la distancia (metros, por ejemplo). **Revisa que el resultado sea razonable**: si el ángulo es menor a 45°, la altura será menor que la distancia; si es mayor, será mayor.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Altura de un árbol con ángulo de 45°**
> **Problema:** Desde un punto a $12\text{ m}$ de la base de un árbol, se observa la copa con un ángulo de elevación de $45^\circ$. ¿Cuál es la altura del árbol?
> 1. Identificamos: distancia horizontal $d = 12\text{ m}$, ángulo $\theta = 45^\circ$, altura $h = ?$
> 2. Usamos la tangente: $\tan(45^\circ) = \frac{h}{12}$
> 3. Sabemos que $\tan(45^\circ) = 1$, entonces $1 = \frac{h}{12}$
> 4. Multiplicamos por 12: $h = 12 \cdot 1 = 12\text{ m}$
> **Respuesta final:** $h = 12\text{ m}$

> **🎯 Nivel Examen — Altura de un edificio con ángulo de 60°**
> **Problema:** Un estudiante está a $20\text{ m}$ de la base de un edificio y mide un ángulo de elevación de $60^\circ$ hasta la azotea. ¿Cuál es la altura del edificio? (Usa $\sqrt{3} \approx 1.732$).
> 1. Datos: $d = 20\text{ m}$, $\theta = 60^\circ$, $h = ?$
> 2. Planteamos: $\tan(60^\circ) = \frac{h}{20}$
> 3. Sabemos que $\tan(60^\circ) = \sqrt{3} \approx 1.732$, entonces $1.732 = \frac{h}{20}$
> 4. Multiplicamos por 20: $h = 20 \cdot 1.732 = 34.64\text{ m}$
> **Respuesta final:** $h \approx 34.64\text{ m}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Usar seno o coseno cuando solo tienes los catetos:** Con $d=15\text{ m}$ y $\theta=45^\circ$, usar $\sin(45^\circ)=\frac{h}{15}$ daría $h=15\cdot\frac{\sqrt{2}}{2}\approx 10.61\text{ m}$ (incorrecto).
- ✅ **Usar tangente: relaciona directamente los dos catetos:** $\tan(45^\circ)=\frac{h}{15} \Rightarrow h=15\cdot 1=15\text{ m}$ (correcto).
- 💡 **Por qué pasa:** Es común confundir las razones trigonométricas y usar seno o coseno por costumbre. Para blindarte, pregúntate: **¿qué lados conozco y qué lado quiero?** Si son los dos catetos (horizontal y vertical), la razón es tangente. Seno y coseno siempre involucran la hipotenusa.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si conoces la distancia horizontal al suelo y el ángulo de elevación, ¿qué razón trigonométrica usas para hallar la altura?
- **Opciones:** Seno | Coseno | **Tangente (✓)**
- **Feedback:** ¡Exacto! La tangente relaciona el cateto opuesto (altura) con el cateto adyacente (distancia horizontal).

- **⚡ Mini-Check adicional:** ⚡ Si $d = 10\text{ m}$ y $\theta = 45^\circ$, ¿cuál es la altura?
  - **Opciones:** $5\text{ m}$ | **$10\text{ m}$ (✓)** | $10\sqrt{2}\text{ m}$

---

### 🎯 Laboratorio Gamificado: Juego Relámpago: Identidades, Senos, Cosenos y Alturas
- **Subtema / Descripción:** Supera 4 retos rápidos de Trigonometría 2 antes del Examen Final
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `TRIG_UNIT_CIRCLE` · Temática: `TRIG_2`)
- **Meta del juego:** Acierta 4 retos de identidades y leyes trigonométricas (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos de identidades y leyes trigonométricas

## 18. Funciones y Logaritmos

- **ID:** `camp-mat-funciones-log` | **Grado sugerido:** 5° a 6° Sec. | **Duración:** 4 semanas
- **Enfoque:** Evaluación y dominio, función lineal (y=mx+b), parábola/vértice, logaritmos y propiedades.

### Tema 1: Evaluación f(x) y Dominio de Funciones
- **Subtema:** Sustituir valores y reglas de denominador ≠ 0 y raíz ≥ 0
- **ID:** `tema-mat-fun-dominio` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ✏️ **Abrir Cuaderno Borrador Táctil** (`SCRATCHPAD_WHITEBOARD`) — *Resuelve tus pasos a mano en hoja cuadriculada*
- **Regla de Oro:** Dominio: Denominador $\neq 0$ · Dentro de raíz cuadrada $\ge 0$.
- **Resumen base:** Una función $f(x)$ transforma cada entrada $x$ en una salida única. Su Dominio son todos los valores permitidos de $x$ sin romper las 2 leyes prohibidas: dividir entre 0 o raíz par de negativo.
- **Analogía:** El dominio son las monedas válidas que acepta una máquina expendedora; el resto queda rechazado.

**🌍 ¿Para qué sirve en la vida real?**
Cuando recargas tu celular en un puesto de la calle, la máquina solo acepta monedas de Bs. 1 o Bs. 2; si metes una de Bs. 5, no funciona. Así mismo, una función matemática solo acepta ciertos valores de $x$: su dominio son las 'monedas válidas' que no rompen las reglas. En Bolivia, calcular el dominio es clave para saber, por ejemplo, qué días puedes vender salteñas sin que se acabe la masa o a qué hora pasa la flota sin que el chofer se quede dormido.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $f(x) = \frac{5}{x-4}$ no puedo usar $x=4$? Si solo reemplazo, ¿no debería salir un número?"
- **Profe:** "Imagina que la función es una máquina expendedora de salteñas: el dominio son las monedas que acepta. Si metes una moneda de Bs. 5, la máquina se atasca porque no está diseñada para eso. En $f(x)=\frac{5}{x-4}$, $x=4$ es como meter una moneda prohibida: haría $5/0$, y dividir entre cero no tiene sentido."
- **Mateo:** "¡Ah! Entonces $x=4$ está prohibido porque rompe la máquina. El dominio es la lista de monedas que sí funcionan."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Evaluar una función — Sustituir $x$ por un número y calcular con orden:** Para evaluar $f(x)$ en un valor $a$, reemplazamos **cada $x$** por $a$ y respetamos la **jerarquía de operaciones**: primero paréntesis, luego potencias, después multiplicaciones/divisiones y al final sumas/restas. Por ejemplo, en $f(x)=2x^2+1$, si $x=3$, primero elevamos al cuadrado: $3^2=9$; luego multiplicamos: $2\cdot 9=18$; finalmente sumamos: $18+1=19$. Así $f(3)=19$.
- **2️⃣ Ley del denominador — Denominador $\neq 0$: prohibido dividir entre cero:** Si la función tiene una fracción, el denominador **nunca puede ser cero**. Para encontrar los valores prohibidos, planteamos la ecuación $\text{denominador}=0$ y resolvemos. En $f(x)=\frac{5}{x-4}$, igualamos $x-4=0$, de donde $x=4$. Ese valor queda **excluido** del dominio. El dominio es todos los reales menos $4$: $\mathbb{R}\setminus\{4\}$.
- **3️⃣ Ley de la raíz par — Dentro de raíz cuadrada $\ge 0$: nada negativo:** Si la función tiene una raíz de índice par (como $\sqrt{\ }$), lo que está **dentro** debe ser mayor o igual a cero. Planteamos la inecuación $\text{interior}\ge 0$ y resolvemos. En $f(x)=\sqrt{x-2}$, exigimos $x-2\ge 0$, es decir $x\ge 2$. El dominio es $[2,\infty)$. Si el interior es negativo, la raíz no es real.
- **4️⃣ Combinar restricciones — Dominio con varias reglas a la vez:** Cuando una función tiene denominador y raíz, aplicamos **ambas leyes** y tomamos la **intersección** de los conjuntos permitidos. Por ejemplo, en $f(x)=\frac{\sqrt{x-1}}{x-3}$: la raíz exige $x-1\ge 0\Rightarrow x\ge 1$; el denominador exige $x-3\neq 0\Rightarrow x\neq 3$. El dominio es $[1,\infty)\setminus\{3\}$, es decir todos los $x\ge 1$ excepto $3$.
- **5️⃣ Verificar con un valor — Comprobar si un número pertenece al dominio:** Para saber si $a$ está en el dominio, lo sustituimos y verificamos que **no** aparezca división entre cero ni raíz par de negativo. En $f(x)=\frac{5}{x-4}$, probamos $x=4$: $f(4)=\frac{5}{4-4}=\frac{5}{0}$, indefinido, así que $4$ no está. Probamos $x=5$: $f(5)=\frac{5}{5-4}=\frac{5}{1}=5$, válido. Así confirmamos que $5$ sí está en el dominio.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Evaluar y encontrar dominio de una fracción**
> **Problema:** Dada $f(x)=\frac{3}{x-2}$, a) evalúa $f(5)$; b) halla el dominio.
> 1. Para $f(5)$, sustituimos $x=5$: $f(5)=\frac{3}{5-2}$.
> 2. Calculamos el denominador: $5-2=3$, entonces $f(5)=\frac{3}{3}=1$.
> 3. Para el dominio, el denominador no puede ser cero: $x-2\neq 0$.
> 4. Resolvemos: $x\neq 2$. El dominio es $\mathbb{R}\setminus\{2\}$.
> **Respuesta final:** $f(5)=1$ y Dominio $=\mathbb{R}\setminus\{2\}$.

> **🎯 Nivel Examen — Dominio con raíz y denominador**
> **Problema:** Halla el dominio de $f(x)=\frac{\sqrt{x+1}}{x-4}$ y evalúa $f(3)$.
> 1. La raíz exige que el interior sea no negativo: $x+1\ge 0$.
> 2. Resolvemos: $x\ge -1$.
> 3. El denominador no puede ser cero: $x-4\neq 0$, entonces $x\neq 4$.
> 4. Combinamos: $x\ge -1$ y $x\neq 4$. Dominio: $[-1,\infty)\setminus\{4\}$.
> 5. Para $f(3)$: $f(3)=\frac{\sqrt{3+1}}{3-4}=\frac{\sqrt{4}}{-1}=\frac{2}{-1}=-2$.
> **Respuesta final:** Dominio $=[-1,\infty)\setminus\{4\}$ y $f(3)=-2$.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: multiplicar antes de elevar al cuadrado:** En $f(x)=2x^2$, con $x=3$, hacer $2\cdot 3=6$ y luego $6^2=36$ (incorrecto).
- ✅ **Forma correcta: primero la potencia:** En $f(x)=2x^2$, con $x=3$: primero $3^2=9$, luego $2\cdot 9=18$.
- 💡 **Por qué pasa:** La jerarquía de operaciones dice que las potencias van antes que las multiplicaciones. El error ocurre por apuro; para blindarte, escribe siempre los paréntesis: $2(x^2)$ y resuelve de adentro hacia afuera.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el dominio de $f(x)=\frac{7}{x+3}$?
- **Opciones:** **$\mathbb{R}\setminus\{-3\}$ (✓)** | $\mathbb{R}\setminus\{3\}$ | $\mathbb{R}\setminus\{0\}$
- **Feedback:** ¡Exacto! El denominador $x+3$ se hace cero cuando $x=-3$, así que ese valor se excluye.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el dominio de $f(x)=\sqrt{x-5}$?
  - **Opciones:** **$x\ge 5$ (✓)** | $x\le 5$ | $x\neq 5$

---

### Tema 2: Función Lineal y Pendiente (y = mx + b)
- **Subtema:** Lectura rápida de inclinación y corte vertical
- **ID:** `tema-mat-fun-recta` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ✏️ **Abrir Cuaderno Borrador Táctil** (`SCRATCHPAD_WHITEBOARD`) — *Resuelve tus pasos a mano en hoja cuadriculada*
- **Prerrequisito:** `tema-mat-fun-dominio`
- **Regla de Oro:** $y = mx + b$: $m$ = pendiente · $b$ = corte con el eje $Y$.
- **Resumen base:** Toda línea recta se escribe como $y = mx + b$. El número $m$ indica qué tan empinada sube o baja, y $b$ indica dónde cruza el eje vertical $Y$.
- **Analogía:** En un taxi, $b$ es la tarifa base al subir y $m$ es lo que sube por cada kilómetro.

**🌍 ¿Para qué sirve en la vida real?**
Cuando pides un taxi en La Paz, la tarifa base (banderazo) es como $b$ y lo que sube por cada kilómetro es $m$. En una cancha de fútbol, la pendiente de una rampa nos dice qué tan empinada es, y en una cuenta de luz, el cargo fijo y el costo por kWh siguen una función lineal.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $y = 5 - 2x$ la pendiente es $-2$ y no $5$? ¡Si el $5$ está primero!"
- **Profe:** "Imagina que $y = mx + b$ es como un taxi: primero te cobran la tarifa base $b$ (que puede ser negativa si te dan un descuento) y luego suman $m$ por cada kilómetro. En $y = 5 - 2x$, el $5$ es la tarifa base $b$ y el $-2$ es lo que cambia por kilómetro, o sea $m$. El orden en que se escribe no importa, lo que importa es el signo que acompaña a la $x$."
- **Mateo:** "¡Ah! Entonces $m$ siempre es el número que multiplica a la $x$, aunque esté después. ¡El $5$ es $b$!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identificar $m$ y $b$ — La forma $y = mx + b$:** Toda recta se escribe como $y = mx + b$, donde **$m$ es la pendiente** (cuánto sube o baja $y$ por cada unidad que avanza $x$) y **$b$ es el corte con el eje $Y$** (el valor de $y$ cuando $x=0$). Si la ecuación viene como $y = 5 - 2x$, reescríbela como $y = -2x + 5$ para ver que $m = -2$ y $b = 5$.
- **2️⃣ Calcular la pendiente — $m = \frac{\text{cambio en } y}{\text{cambio en } x}$:** Si tienes dos puntos $(x_1, y_1)$ y $(x_2, y_2)$, la pendiente es $m = \frac{y_2 - y_1}{x_2 - x_1}$. Por ejemplo, entre $(1, 3)$ y $(4, 9)$: $m = \frac{9 - 3}{4 - 1} = \frac{6}{3} = 2$. **Siempre resta en el mismo orden** para no equivocarte de signo.
- **3️⃣ Hallar el corte con el eje $Y$ — Sustituir $x = 0$:** El corte vertical $b$ es el valor de $y$ cuando $x = 0$. En $y = 3x - 2$, si $x = 0$, entonces $y = 3(0) - 2 = -2$. Así que $b = -2$. **Siempre sustituye $x=0$** para confirmar $b$.
- **4️⃣ Escribir la ecuación — Armar $y = mx + b$:** Con $m$ y $b$ conocidos, la ecuación es $y = mx + b$. Por ejemplo, si $m = 4$ y $b = -1$, entonces $y = 4x - 1$. **Verifica** que al sustituir $x=0$ obtengas $y=-1$.
- **5️⃣ Interpretar la pendiente — Signo y valor de $m$:** Si $m > 0$, la recta sube de izquierda a derecha; si $m < 0$, baja; si $m = 0$, es horizontal. Cuanto mayor sea $|m|$, más empinada es. En $y = -2x + 5$, $m = -2$ indica que por cada unidad que avanzas en $x$, $y$ baja 2 unidades.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Identificar $m$ y $b$ en $y = 3x - 2$**
> **Problema:** Dada la ecuación $y = 3x - 2$, identifica la pendiente $m$ y el corte con el eje $Y$, $b$.
> 1. La ecuación está en la forma $y = mx + b$. Aquí el número que multiplica a $x$ es $3$, así que $m = 3$.
> 2. El término independiente (sin $x$) es $-2$, así que $b = -2$.
> 3. Verificación: si $x = 0$, $y = 3(0) - 2 = -2$, que coincide con $b$.
> **Respuesta final:** $m = 3$, $b = -2$

> **🎯 Nivel Examen — Ecuación con términos reordenados**
> **Problema:** En la ecuación $y = 5 - 2x$, ¿cuál es la pendiente y cuál es el corte con el eje $Y$?
> 1. Reescribimos la ecuación en la forma $y = mx + b$: $y = -2x + 5$.
> 2. El coeficiente de $x$ es $-2$, por lo tanto $m = -2$.
> 3. El término independiente es $5$, por lo tanto $b = 5$.
> 4. Verificación: si $x = 0$, $y = 5 - 2(0) = 5$, que coincide con $b$.
> **Respuesta final:** $m = -2$, $b = 5$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: intercambiar $m$ y $b$:** En $y = 5 - 2x$, creer que $m = 5$ y $b = -2$.
- ✅ **Forma correcta:** Reescribir como $y = -2x + 5$, entonces $m = -2$ y $b = 5$.
- 💡 **Por qué pasa:** El orden en que se escriben los términos confunde: parece que el primer número es la pendiente, pero la pendiente es el coeficiente de $x$. Para blindarte, siempre localiza el número que multiplica a $x$ y el término sin $x$.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ En la ecuación $y = 7 - 4x$, ¿cuál es la pendiente $m$?
- **Opciones:** $7$ | **$-4$ (✓)** | $4$
- **Feedback:** ¡Exacto! La pendiente es el coeficiente de $x$, que es $-4$. El $7$ es el corte con el eje $Y$.

- **⚡ Mini-Check adicional:** ⚡ Si una recta pasa por $(0, 3)$ y $(2, 7)$, ¿cuál es su pendiente?
  - **Opciones:** **$2$ (✓)** | $3$ | $4$

---

### Tema 3: Parábola y Vértice V(h, k)
- **Subtema:** Punto máximo o mínimo de una cuadrática
- **ID:** `tema-mat-fun-parabola` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ✏️ **Abrir Cuaderno Borrador Táctil** (`SCRATCHPAD_WHITEBOARD`) — *Resuelve tus pasos a mano en hoja cuadriculada*
- **Prerrequisito:** `tema-mat-fun-recta`
- **Regla de Oro:** $y = (x - h)^2 + k \Rightarrow V(h, k)$.
- **Resumen base:** En forma canónica $y = a(x - h)^2 + k$, el vértice se lee al instante: cambias el signo al número dentro del paréntesis ($h$) y mantienes el de afuera ($k$).
- **Analogía:** El vértice es el punto más alto de un tiro de básquet o el punto más bajo de una hamaca.

**🌍 ¿Para qué sirve en la vida real?**
Cuando lanzas una pelota en el recreo o ves una salteña volar por los aires, su trayectoria dibuja una parábola. El vértice es el punto más alto (o más bajo) de esa curva, y saber calcularlo te ayuda a predecir dónde caerá o cuál es la altura máxima. En Bolivia, los arquitectos usan parábolas para diseñar puentes y canchas, y los estudiantes lo aplican en física para calcular trayectorias.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué en $y = (x - 2)^2 - 4$ el vértice es $(2, -4)$ y no $(-2, -4)$? ¡Si el paréntesis dice menos 2!"
- **Profe:** "Imagina que el paréntesis es una balanza: para que $x - 2$ sea cero, necesitas que $x$ sea $2$. Ese $2$ es el valor que hace que la parábola toque su punto más bajo o más alto. Es como el número que equilibra la balanza."
- **Mateo:** "¡Ah! Entonces el vértice es el punto de equilibrio, y por eso cambio el signo del número dentro del paréntesis."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Forma canónica — La ecuación $y = a(x - h)^2 + k$:** Toda parábola se puede escribir en esta forma. Aquí **$a$** controla si abre hacia arriba ($a>0$) o hacia abajo ($a<0$). Los números **$h$** y **$k$** son las coordenadas del vértice: $V(h, k)$.
- **2️⃣ El signo de $h$ — Cambio de signo dentro del paréntesis:** En la expresión $(x - h)^2$, el número que resta se toma con **signo opuesto** para el vértice. Si ves $(x - 2)^2$, entonces $h = 2$. Si ves $(x + 3)^2$, entonces $h = -3$. Esto pasa porque el vértice ocurre cuando el paréntesis vale cero: $x - h = 0 \Rightarrow x = h$.
- **3️⃣ El valor de $k$ — El número fuera del paréntesis:** El término $k$ se suma o resta fuera del paréntesis y **mantiene su signo**. En $y = (x - 2)^2 - 4$, $k = -4$. Así, el vértice es $V(2, -4)$.
- **4️⃣ Vértice directo — Leer el vértice sin cálculos:** Con la forma canónica, el vértice se lee al instante: $V(h, k)$. Solo cambias el signo del número dentro del paréntesis y mantienes el de afuera. Por ejemplo, en $y = 2(x + 1)^2 + 3$, el vértice es $V(-1, 3)$.
- **5️⃣ ¿Máximo o mínimo? — Depende del signo de $a$:** Si $a > 0$, la parábola abre hacia arriba y el vértice es el **punto mínimo**. Si $a < 0$, abre hacia abajo y el vértice es el **punto máximo**. Por ejemplo, $y = -3(x - 4)^2 + 5$ tiene vértice $V(4, 5)$ y es un máximo porque $a = -3 < 0$.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Vértice de una parábola sencilla**
> **Problema:** Encuentra el vértice de $y = (x - 3)^2 + 2$.
> 1. La ecuación está en forma canónica $y = a(x - h)^2 + k$.
> 2. Identificamos: $a = 1$, dentro del paréntesis $(x - 3)$ entonces $h = 3$ (cambiamos el signo de $-3$ a $+3$).
> 3. El término fuera es $+2$, entonces $k = 2$.
> 4. Por lo tanto, el vértice es $V(3, 2)$.
> **Respuesta final:** $V(3, 2)$

> **🎯 Nivel Examen — Vértice con coeficiente y signo negativo**
> **Problema:** Determina el vértice y si es máximo o mínimo para $y = -2(x + 1)^2 - 5$.
> 1. Forma canónica: $y = a(x - h)^2 + k$. Aquí $a = -2$.
> 2. Dentro del paréntesis: $(x + 1)$ se escribe como $(x - (-1))$, entonces $h = -1$.
> 3. El término fuera es $-5$, entonces $k = -5$.
> 4. El vértice es $V(-1, -5)$. Como $a = -2 < 0$, la parábola abre hacia abajo, así que el vértice es un **punto máximo**.
> **Respuesta final:** $V(-1, -5)$, punto máximo.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: No cambiar el signo de $h$:** En $y = (x - 2)^2 - 4$, escribir $V(-2, -4)$.
- ✅ **Forma correcta:** En $y = (x - 2)^2 - 4$, el vértice es $V(2, -4)$.
- 💡 **Por qué pasa:** Es común pensar que el número dentro del paréntesis se copia tal cual. Pero el vértice ocurre cuando $x - h = 0$, así que $x = h$. Por eso, si ves $(x - 2)$, $h = 2$. Para blindarte, pregúntate: ¿qué valor de $x$ hace que el paréntesis sea cero?

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el vértice de $y = (x + 4)^2 - 1$?
- **Opciones:** $V(4, -1)$ | **$V(-4, -1)$ (✓)** | $V(-4, 1)$
- **Feedback:** ¡Exacto! Cambiaste el signo de $+4$ a $-4$ y mantuviste $-1$.

- **⚡ Mini-Check adicional:** ⚡ Si $y = -3(x - 5)^2 + 7$, ¿el vértice es máximo o mínimo?
  - **Opciones:** **Máximo (✓)** | Mínimo | No se puede saber

---

### Tema 4: Logaritmos Básicos
- **Subtema:** Definición exponencial inversa (5°–6° Sec.)
- **ID:** `tema-mat-logaritmos` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ✏️ **Abrir Cuaderno Borrador Táctil** (`SCRATCHPAD_WHITEBOARD`) — *Resuelve tus pasos a mano en hoja cuadriculada*
- **Prerrequisito:** `tema-mat-fun-parabola`
- **Regla de Oro:** $\log_b(N) = x \iff b^x = N$.
- **Resumen base:** El logaritmo responde a una pregunta simple: ¿a qué exponente debo elevar la base para obtener el argumento?
- **Analogía:** El logaritmo es el buscador de exponentes.

**🌍 ¿Para qué sirve en la vida real?**
En Bolivia, cuando un negocio como una salteñería duplica sus ventas cada mes, los logaritmos nos dicen en cuántos meses llegará a cierto número de ventas. También los usamos para medir terremotos (escala de Richter) o el crecimiento de una población, y hasta para calcular cuánto tiempo tarda un capital en duplicarse con interés compuesto en un banco.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué no puedo simplemente dividir 8 entre 2 para resolver $\log_2(8)$? Si 8 dividido 2 es 4, ¿no sería 4 la respuesta?"
- **Profe:** "Mateo, el logaritmo no es una división, es un **buscador de exponentes**. Piensa en una máquina que solo acepta la base 2 y le preguntas: ¿a qué número debo elevar 2 para que salga 8? La máquina prueba: $2^1=2$, $2^2=4$, $2^3=8$... ¡y ahí está! La respuesta es 3, no 4."
- **Mateo:** "¡Ah! Entonces $\log_2(8)$ me dice cuántas veces multiplico 2 por sí mismo para llegar a 8. ¡Es como contar los pasos en una escalera de multiplicaciones!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ La pregunta del logaritmo — ¿Qué significa $\log_b(N) = x$?:** El logaritmo responde a la pregunta: **¿a qué exponente debo elevar la base $b$ para obtener el número $N$?** Por ejemplo, $\log_2(8)$ pregunta: ¿a qué potencia elevo 2 para que dé 8? La respuesta es 3 porque $2^3 = 8$. **No es una división**, es una búsqueda del exponente.
- **2️⃣ La regla de oro — Equivalencia fundamental: $\log_b(N) = x \iff b^x = N$:** Esta doble flecha significa que las dos expresiones son equivalentes: si el logaritmo vale $x$, entonces la base elevada a $x$ da $N$. **Siempre que veas un logaritmo, puedes reescribirlo como una potencia** para resolverlo. Por ejemplo, $\log_3(9) = 2$ porque $3^2 = 9$.
- **3️⃣ Cómo encontrar el exponente — Prueba con potencias sucesivas de la base:** Para calcular $\log_b(N)$, prueba elevar la base $b$ a exponentes enteros positivos: $b^1, b^2, b^3, \ldots$ hasta que obtengas $N$. **Si $N$ no es una potencia exacta**, el logaritmo no será un número entero, pero en estos ejercicios básicos siempre lo será. Ejemplo: $\log_5(25)$: $5^1=5$, $5^2=25$, entonces $\log_5(25)=2$.
- **4️⃣ Logaritmos especiales — Logaritmo de 1 y logaritmo de la base:** Dos casos que siempre debes recordar: **$\log_b(1) = 0$** porque $b^0 = 1$ para cualquier base $b>0, b\neq1$. Y **$\log_b(b) = 1$** porque $b^1 = b$. Por ejemplo, $\log_7(1)=0$ y $\log_7(7)=1$.
- **5️⃣ Verificación — Comprueba tu respuesta con la potencia:** Siempre que obtengas un valor para el logaritmo, **verifica elevando la base a ese valor** y comprueba que dé el argumento. Si $\log_4(64)=3$, entonces $4^3 = 4\times4\times4 = 64$. ¡Correcto! Esta verificación evita errores como dividir en lugar de buscar el exponente.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Calcular un logaritmo exacto**
> **Problema:** Calcula el valor de $\log_3(27)$.
> 1. Preguntamos: ¿a qué exponente $x$ debemos elevar la base $3$ para obtener $27$? Es decir, $3^x = 27$.
> 2. Probamos con exponentes enteros: $3^1 = 3$, $3^2 = 9$, $3^3 = 27$.
> 3. Como $3^3 = 27$, entonces $x = 3$. Verificamos: $3^3 = 27$.
> **Respuesta final:** $\log_3(27) = 3$

> **🎯 Nivel Examen — Logaritmo con base fraccionaria**
> **Problema:** Calcula el valor de $\log_{1/2}(8)$.
> 1. Buscamos $x$ tal que $(\frac{1}{2})^x = 8$.
> 2. Recordamos que $(\frac{1}{2})^x = \frac{1}{2^x}$. Entonces la ecuación es $\frac{1}{2^x} = 8$.
> 3. Multiplicamos ambos lados por $2^x$: $1 = 8 \cdot 2^x$, es decir $2^x = \frac{1}{8}$.
> 4. Pero $\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$. Por lo tanto, $2^x = 2^{-3}$, así que $x = -3$.
> 5. Verificamos: $(\frac{1}{2})^{-3} = (2^{-1})^{-3} = 2^{3} = 8$. ¡Correcto!
> **Respuesta final:** $\log_{1/2}(8) = -3$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Dividir el argumento entre la base:** $\log_2(8) \stackrel{?}{=} 8 \div 2 = 4$
- ✅ **Forma correcta: Buscar el exponente:** $\log_2(8) = 3$ porque $2^3 = 8$
- 💡 **Por qué pasa:** Confundimos el logaritmo con una división porque vemos dos números y pensamos en repartir. Para blindarte, **siempre reescribe el logaritmo como una potencia** y pregúntate: ¿a qué exponente elevo la base para obtener el argumento? Luego verifica elevando.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el valor de $\log_5(125)$?
- **Opciones:** **$3$ (✓)** | $25$ | $5$
- **Feedback:** ¡Exacto! $\log_5(125)=3$ porque $5^3 = 125$. Has entendido que el logaritmo busca el exponente.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el valor de $\log_2(1)$?
  - **Opciones:** **$0$ (✓)** | $1$ | $2$

---

### 📈 Laboratorio Gamificado: Juego Relámpago: Pendientes y Logaritmos
- **Subtema / Descripción:** Evalúa funciones lineales y logaritmos en segundos
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `FUNCTIONS`)
- **Meta del juego:** Acierta 4 retos rápidos de funciones y logaritmos (**4** aciertos/victorias)
- **Resumen:** Acierta 4 retos rápidos de funciones y logaritmos

### Tema 6: Propiedades de los Logaritmos (Producto, Cociente y Potencia)
- **Subtema:** Juntar y separar logaritmos de igual base
- **ID:** `tema-mat-log-propiedades` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ✏️ **Abrir Cuaderno Borrador Táctil** (`SCRATCHPAD_WHITEBOARD`) — *Resuelve tus pasos a mano en hoja cuadriculada*
- **Prerrequisito:** `lab-mat-funciones-sprint`
- **Regla de Oro:** $\log(A\cdot B) = \log A + \log B$ · $\log(A/B) = \log A - \log B$ · $\log(A^n) = n\log A$.
- **Resumen base:** Los logaritmos transforman multiplicaciones en sumas, divisiones en restas y potencias en multiplicaciones simples.
- **Analogía:** Un logaritmo baja cada operación un escalón de dificultad: multiplicar baja a sumar, elevar baja a multiplicar.

**🌍 ¿Para qué sirve en la vida real?**
Cuando calculas cuánto crece tu plata en una libreta de ahorro o cuántas salteñas puedes comprar con Bs. 100 si el precio sube cada semana, los logaritmos convierten multiplicaciones gigantes en sumas manejables. En Bolivia, los ingenieros usan estas propiedades para medir la magnitud de un sismo o la intensidad de una señal de internet.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, ¿por qué $\log_2(4) + \log_2(2)$ no es $\log_2(6)$? Si sumo 4 y 2 me da 6, ¿no?"
- **Profe:** "Imagina que los logaritmos son como escaleras: multiplicar es subir dos escalones, pero el logaritmo te baja un escalón y lo convierte en sumar. Entonces, sumar logaritmos es como juntar dos montones de salteñas en una sola bolsa: el total se multiplica, no se suma."
- **Mateo:** "¡Ah! Entonces $\log_2(4) + \log_2(2)$ es como juntar 4 y 2 en un solo grupo de 8, porque $4 \times 2 = 8$. ¡Tiene sentido!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Propiedad del producto — $\log_b(A \cdot B) = \log_b A + \log_b B$:** El logaritmo de un producto es igual a la **suma de los logaritmos** de cada factor. Esto funciona porque si $x = \log_b A$ y $y = \log_b B$, entonces $A = b^x$ y $B = b^y$. Al multiplicar: $A \cdot B = b^x \cdot b^y = b^{x+y}$. Luego, $\log_b(A \cdot B) = x+y = \log_b A + \log_b B$. **Nunca sumes los argumentos**; los argumentos se multiplican.
- **2️⃣ Propiedad del cociente — $\log_b\left(\frac{A}{B}\right) = \log_b A - \log_b B$:** El logaritmo de un cociente es la **resta de los logaritmos**. Si $A = b^x$ y $B = b^y$, entonces $\frac{A}{B} = \frac{b^x}{b^y} = b^{x-y}$. Por definición, $\log_b\left(\frac{A}{B}\right) = x-y = \log_b A - \log_b B$. **El orden importa**: el logaritmo del numerador va primero.
- **3️⃣ Propiedad de la potencia — $\log_b(A^n) = n \cdot \log_b A$:** El logaritmo de una potencia baja el exponente como **multiplicador**. Si $A = b^x$, entonces $A^n = (b^x)^n = b^{nx}$. Así, $\log_b(A^n) = nx = n \cdot \log_b A$. **Solo funciona si el exponente está en todo el argumento**; no aplica a $\log_b(A) + n$.
- **4️⃣ Combinar y separar — De suma a producto y viceversa:** Puedes **juntar** dos logaritmos de la misma base en uno solo: $\log_b A + \log_b B = \log_b(A \cdot B)$. También puedes **separar** un logaritmo de un producto: $\log_b(A \cdot B) = \log_b A + \log_b B$. Lo mismo para resta y cociente. **La base debe ser la misma** en todos los términos; si no, no se puede aplicar directamente.
- **5️⃣ Verificación con números — Comprobación paso a paso:** Ejemplo: $\log_2(4) + \log_2(2)$. Calculamos cada logaritmo: $\log_2(4) = 2$ porque $2^2=4$; $\log_2(2) = 1$ porque $2^1=2$. Sumamos: $2+1=3$. Ahora aplicamos la propiedad: $\log_2(4) + \log_2(2) = \log_2(4 \cdot 2) = \log_2(8)$. Como $2^3=8$, $\log_2(8)=3$. **Coincide**. Si hubiéramos sumado los argumentos: $\log_2(4+2)=\log_2(6)$, que no es 3 (es aproximadamente 2.585), **error**.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Juntar logaritmos en una suma**
> **Problema:** Simplifica: $\log_3(9) + \log_3(3)$.
> 1. Paso 1: Verificamos que las bases son iguales: ambos son base 3.
> 2. Paso 2: Aplicamos la propiedad del producto: $\log_3(9) + \log_3(3) = \log_3(9 \cdot 3)$.
> 3. Paso 3: Multiplicamos los argumentos: $9 \cdot 3 = 27$, entonces queda $\log_3(27)$.
> 4. Paso 4: Calculamos $\log_3(27)$: como $3^3 = 27$, el resultado es $3$.
> **Respuesta final:** $\log_3(9) + \log_3(3) = 3$

> **🎯 Nivel Examen — Separar y simplificar con potencias**
> **Problema:** Expresa como suma de logaritmos: $\log_5\left(\frac{25 \cdot \sqrt{5}}{5}\right)$.
> 1. Paso 1: Simplificamos la fracción dentro del logaritmo: $\frac{25 \cdot \sqrt{5}}{5} = 5 \cdot \sqrt{5}$.
> 2. Paso 2: Escribimos $\sqrt{5}$ como potencia: $\sqrt{5} = 5^{1/2}$. Entonces el argumento es $5 \cdot 5^{1/2} = 5^{1 + 1/2} = 5^{3/2}$.
> 3. Paso 3: Aplicamos la propiedad de la potencia: $\log_5(5^{3/2}) = \frac{3}{2} \cdot \log_5(5)$.
> 4. Paso 4: Como $\log_5(5) = 1$, el resultado es $\frac{3}{2} \cdot 1 = \frac{3}{2}$.
> 5. Paso 5: También podemos expresarlo como suma: $\log_5(25) + \log_5(\sqrt{5}) - \log_5(5) = 2 + \frac{1}{2} - 1 = \frac{3}{2}$. **Ambos caminos coinciden**.
> **Respuesta final:** $\log_5\left(\frac{25 \cdot \sqrt{5}}{5}\right) = \frac{3}{2}$

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Sumar los argumentos:** $\log_2(4) + \log_2(2) = \log_2(4+2) = \log_2(6)$
- ✅ **Forma correcta: Multiplicar los argumentos:** $\log_2(4) + \log_2(2) = \log_2(4 \cdot 2) = \log_2(8) = 3$
- 💡 **Por qué pasa:** Confundimos la suma de logaritmos con la suma de argumentos. La propiedad dice que al sumar logaritmos, los argumentos se multiplican. Para blindarte, pregúntate: '¿Estoy sumando logaritmos o sumando números dentro del logaritmo?'. Si es lo primero, multiplica los argumentos.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ ¿Cuál es el resultado de $\log_2(8) + \log_2(4)$?
- **Opciones:** $\log_2(12)$ | **$\log_2(32)$ (✓)** | $5$
- **Feedback:** ¡Exacto! $\log_2(8) + \log_2(4) = \log_2(8 \cdot 4) = \log_2(32)$. Aunque $\log_2(32)=5$, la expresión simplificada es $\log_2(32)$.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el valor de $\log_3(27) - \log_3(9)$?
  - **Opciones:** $\log_3(3)$ | **$1$ (✓)** | $\log_3(18)$

---

## 19. Educación Financiera Escolar

- **ID:** `camp-mat-finanzas` | **Grado sugerido:** 5° Prim. a 3° Sec. | **Duración:** 3 semanas
- **Enfoque:** Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple.

### Tema 1: Presupuesto y Ahorro Semanal (Bs.)
- **Subtema:** Ingresos, gastos y metas de ahorro
- **ID:** `tema-mat-fin-ahorro` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Regla de Oro:** Ahorro = Ingresos − Gastos · Meta = Ahorro semanal × Semanas.
- **Resumen base:** Ahorrar no es guardar lo que sobra por suerte: es calcular Ingresos − Gastos cada semana y multiplicarlo para alcanzar una meta.
- **Analogía:** Tu alcancía crece rápido cuando separas tu ahorro apenas recibes tu mesada.

**🌍 ¿Para qué sirve en la vida real?**
Cada semana recibes tu mesada o el dinero para tus gastos en el colegio. Si no calculas bien cuánto entra y cuánto sale, nunca sabrás cuánto puedes ahorrar para comprarte ese celular, unos audífonos o ir al paseo de fin de año con tus amigos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, yo recibo Bs. 100 cada semana, pero al final nunca me queda nada. ¿Cómo hago para ahorrar si todo se me va en salteñas y pasajes?"
- **Profe:** "Mateo, piensa en tu alcancía como un balde con una fuga: primero tienes que saber cuánta agua entra (ingresos) y cuánta se escapa por los agujeros (gastos). El ahorro es el agua que queda dentro, y si la multiplicas por las semanas, llenas el balde hasta la meta."
- **Mateo:** "¡Ah! Entonces no es guardar lo que sobra, sino calcular lo que queda después de restar los gastos y multiplicarlo por las semanas."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Identifica tus ingresos — Ingresos semanales: $I$:** Suma todo el dinero que recibes en una semana: mesada, propinas, ventas de empanadas, etc. Por ejemplo, si recibes Bs. 100 de mesada y Bs. 20 por vender salteñas, tus ingresos son $I = 100 + 20 = 120$ Bs. **Anota siempre este número al inicio de la semana.**
- **2️⃣ Suma tus gastos — Gastos semanales: $G$:** Haz una lista de todos los gastos de la semana: pasajes, comida, cuadernos, salidas. Por ejemplo: pasajes Bs. 20, salteñas Bs. 15, cuaderno Bs. 5. Suma: $G = 20 + 15 + 5 = 40$ Bs. **Sé honesto y no olvides los gastos pequeños.**
- **3️⃣ Calcula el ahorro semanal — Ahorro semanal: $A = I - G$:** Resta los gastos de los ingresos: $A = 120 - 40 = 80$ Bs. Este es el dinero que realmente te queda cada semana. **Si el resultado es negativo, estás gastando más de lo que recibes y debes ajustar.**
- **4️⃣ Define tu meta y calcula las semanas — Meta de ahorro: $M$ y semanas: $S = \frac{M}{A}$:** Supón que quieres comprar unos audífonos de Bs. 400. Entonces $M = 400$. Para saber cuántas semanas necesitas, divide la meta entre el ahorro semanal: $S = \frac{400}{80} = 5$ semanas. **Si el resultado no es entero, redondea hacia arriba porque no puedes ahorrar fracciones de semana.**
- **5️⃣ Verifica tu plan — Comprobación: $A \times S = M$:** Multiplica el ahorro semanal por las semanas para ver si alcanzas la meta: $80 \times 5 = 400$ Bs. ¡Exacto! **Siempre verifica que el producto coincida con la meta; si no, revisa tus cálculos.**

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Ahorro semanal y meta sencilla**
> **Problema:** Recibes Bs. 100 de mesada cada semana. Gastas Bs. 40 en pasajes y comida. ¿Cuánto ahorras por semana? Si quieres comprar un cuaderno digital de Bs. 240, ¿en cuántas semanas lo lograrás?
> 1. Ingresos semanales: $I = 100$ Bs.
> 2. Gastos semanales: $G = 40$ Bs.
> 3. Ahorro semanal: $A = I - G = 100 - 40 = 60$ Bs.
> 4. Meta: $M = 240$ Bs.
> 5. Semanas necesarias: $S = \frac{M}{A} = \frac{240}{60} = 4$ semanas.
> 6. Verificación: $60 \times 4 = 240$ Bs. ¡Correcto!
> **Respuesta final:** Ahorras Bs. 60 por semana y necesitas 4 semanas para alcanzar Bs. 240.

> **🎯 Nivel Examen — Presupuesto con gastos variables y meta**
> **Problema:** Mateo recibe Bs. 150 cada semana por su mesada y trabajos ocasionales. Sus gastos semanales son: pasajes Bs. 30, alimentación Bs. 50, materiales del colegio Bs. 20 y salidas Bs. 25. Si quiere ahorrar para una bicicleta de Bs. 900, ¿cuántas semanas necesitará? Además, si decide reducir sus salidas a Bs. 10, ¿cuántas semanas ahorrará?
> 1. Ingresos semanales: $I = 150$ Bs.
> 2. Gastos originales: $G = 30 + 50 + 20 + 25 = 125$ Bs.
> 3. Ahorro semanal original: $A = 150 - 125 = 25$ Bs.
> 4. Semanas para la bicicleta: $S = \frac{900}{25} = 36$ semanas.
> 5. Si reduce salidas a Bs. 10, nuevos gastos: $G' = 30 + 50 + 20 + 10 = 110$ Bs.
> 6. Nuevo ahorro semanal: $A' = 150 - 110 = 40$ Bs.
> 7. Nuevas semanas: $S' = \frac{900}{40} = 22.5$ semanas. Como no se puede fraccionar, redondeamos a 23 semanas.
> 8. Verificación: $40 \times 23 = 920$ Bs., que supera la meta de 900 Bs.
> **Respuesta final:** Con gastos originales necesitará 36 semanas; reduciendo salidas, necesitará 23 semanas (redondeando hacia arriba).

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Multiplicar todo el ingreso sin restar gastos:** Si recibes Bs. 100 y quieres ahorrar para Bs. 400, erróneamente calculas $\frac{400}{100} = 4$ semanas, ignorando que gastas Bs. 40 cada semana.
- ✅ **Forma correcta: Restar gastos primero:** Ahorro semanal = $100 - 40 = 60$ Bs. Luego $\frac{400}{60} \approx 6.67$, redondeando a 7 semanas.
- 💡 **Por qué pasa:** Olvidamos que no todo el ingreso está disponible para ahorrar; los gastos son inevitables. Para blindarte, escribe siempre la fórmula $A = I - G$ antes de dividir.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si tus ingresos semanales son Bs. 80 y tus gastos son Bs. 30, ¿cuál es tu ahorro semanal?
- **Opciones:** Bs. 110 | **Bs. 50 (✓)** | Bs. 30
- **Feedback:** ¡Exacto! Restaste correctamente: $80 - 30 = 50$ Bs. Ese es tu ahorro semanal.

- **⚡ Mini-Check adicional:** ⚡ Si ahorras Bs. 50 por semana y quieres juntar Bs. 300, ¿cuántas semanas necesitas?
  - **Opciones:** **6 semanas (✓)** | 5 semanas | 7 semanas

---

### Tema 2: Comparar Ofertas (Precio Unitario)
- **Subtema:** Cómo saber qué paquete conviene más en el mercado
- **ID:** `tema-mat-fin-ofertas` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-fin-ahorro`
- **Regla de Oro:** $\text{Precio Unitario} = \frac{\text{Precio Total}}{\text{Cantidad}}$.
- **Resumen base:** El paquete más barato en total no siempre es la mejor oferta. Divide el precio entre la cantidad para ver cuánto cuesta 1 unidad.
- **Analogía:** Si 3 jugos cuestan Bs. 24 (Bs. 8 c/u) y 5 jugos cuestan Bs. 35 (Bs. 7 c/u), el pack de 5 es más inteligente.

**🌍 ¿Para qué sirve en la vida real?**
En el mercado de tu ciudad, en el supermercado o en la tienda de la esquina, ves ofertas como '3 salteñas por Bs. 15' o '5 empanadas por Bs. 20'. Para saber cuál te conviene más, necesitas comparar el precio por unidad, no solo el precio total. Esto te ayuda a ahorrar en el día a día y a tomar decisiones inteligentes con tu dinero.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si un paquete de 3 jugos cuesta Bs. 24 y otro de 5 jugos cuesta Bs. 35, ¿no es más barato el de 3 porque cuesta menos en total?"
- **Profe:** "Imagina que compras jugos para compartir con tus amigos. No importa cuánto pagas en total, sino cuánto te cuesta cada jugo individualmente. Es como comparar el precio de una salteña suelta con el de un paquete de 3: necesitas saber el precio por salteña."
- **Mateo:** "¡Ah! Entonces el de 5 jugos es más barato por jugo, aunque pague más en total. ¡Tengo que dividir!"

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entender el precio unitario — ¿Qué es el precio unitario?:** El **precio unitario** es lo que cuesta **una sola unidad** de un producto. Se calcula dividiendo el **precio total** entre la **cantidad de unidades**. Así puedes comparar ofertas con diferentes tamaños de paquete.
- **2️⃣ Fórmula del precio unitario — $\text{Precio Unitario} = \frac{\text{Precio Total}}{\text{Cantidad}}$:** Esta fórmula te da el costo por unidad. Por ejemplo, si pagas Bs. 24 por 3 jugos, divides $24 \div 3 = 8$. Eso significa que cada jugo cuesta Bs. 8. **Siempre divide el precio total entre la cantidad**.
- **3️⃣ Comparar ofertas — Compara los precios unitarios:** Para saber qué oferta conviene más, calcula el precio unitario de cada una y **compara los resultados**. El que tenga el **precio unitario más bajo** es la mejor oferta. No te dejes llevar solo por el precio total.
- **4️⃣ Ejemplo con jugos — Oferta A: 3 jugos por Bs. 24 vs. Oferta B: 5 jugos por Bs. 35:** Calcula: Oferta A: $24 \div 3 = 8$ Bs. por jugo. Oferta B: $35 \div 5 = 7$ Bs. por jugo. Como $7 < 8$, la **Oferta B** es más barata por unidad, aunque el precio total sea mayor.
- **5️⃣ Cuidado con la trampa — No elijas solo por el precio total:** La trampa común es pensar que el paquete más barato en total es siempre el mejor. **Siempre calcula el precio unitario** para comparar correctamente. A veces pagar más en total te da más producto y un mejor precio por unidad.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Comparar salteñas**
> **Problema:** En el mercado, un paquete de 3 salteñas cuesta Bs. 15 y un paquete de 5 salteñas cuesta Bs. 20. ¿Cuál oferta tiene el precio unitario más bajo?
> 1. Calcula el precio unitario del paquete de 3: $15 \div 3 = 5$ Bs. por salteña.
> 2. Calcula el precio unitario del paquete de 5: $20 \div 5 = 4$ Bs. por salteña.
> 3. Compara: $4 < 5$, así que el paquete de 5 tiene el precio unitario más bajo.
> **Respuesta final:** El paquete de 5 salteñas es más conveniente porque cada salteña cuesta Bs. 4 en lugar de Bs. 5.

> **🎯 Nivel Examen — Ofertas de cuadernos**
> **Problema:** Una librería ofrece: 2 cuadernos por Bs. 10, 4 cuadernos por Bs. 18 y 6 cuadernos por Bs. 24. ¿Cuál es la mejor oferta? Calcula el precio unitario de cada una.
> 1. Oferta 1: $10 \div 2 = 5$ Bs. por cuaderno.
> 2. Oferta 2: $18 \div 4 = 4.5$ Bs. por cuaderno.
> 3. Oferta 3: $24 \div 6 = 4$ Bs. por cuaderno.
> 4. Compara: $4 < 4.5 < 5$, así que la oferta de 6 cuadernos por Bs. 24 tiene el precio unitario más bajo.
> **Respuesta final:** La mejor oferta es 6 cuadernos por Bs. 24, con un precio unitario de Bs. 4 por cuaderno.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Elegir solo por precio total:** Paquete A: 3 jugos por Bs. 24 (total Bs. 24) vs. Paquete B: 5 jugos por Bs. 35 (total Bs. 35). Elegir A porque Bs. 24 < Bs. 35.
- ✅ **Forma correcta: Comparar precio unitario:** Paquete A: $24 \div 3 = 8$ Bs./jugo. Paquete B: $35 \div 5 = 7$ Bs./jugo. Como $7 < 8$, el Paquete B es mejor.
- 💡 **Por qué pasa:** Es natural pensar que pagar menos en total es mejor, pero eso ignora la cantidad. Para blindarte, **siempre divide** antes de decidir.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si un paquete de 4 empanadas cuesta Bs. 12 y otro de 6 empanadas cuesta Bs. 18, ¿cuál tiene el precio unitario más bajo?
- **Opciones:** El paquete de 4 empanadas | El paquete de 6 empanadas | **Ambos tienen el mismo precio unitario (✓)**
- **Feedback:** ¡Correcto! $12 \div 4 = 3$ Bs. y $18 \div 6 = 3$ Bs. Ambos cuestan Bs. 3 por empanada.

- **⚡ Mini-Check adicional:** ⚡ Un paquete de 2 gaseosas cuesta Bs. 10 y otro de 3 gaseosas cuesta Bs. 12. ¿Cuál es la mejor oferta?
  - **Opciones:** El paquete de 2 gaseosas | **El paquete de 3 gaseosas (✓)** | No se puede determinar

---

### Tema 3: Interés Simple Escolar
- **Subtema:** Cómo crece el dinero ahorrado con el tiempo
- **ID:** `tema-mat-fin-interes` | **Umbral de desbloqueo:** 70%
- **🎮 Juego / Herramienta interactiva:** ⚔️ **Jugar Reto Relámpago 60s (Combos)** (`MATH_BLITZ_60_GAME`) — *Entrena agilidad mental con multiplicador x2/x3/x4*
- **Prerrequisito:** `tema-mat-fin-ofertas`
- **Regla de Oro:** $I = \frac{C \cdot r \cdot t}{100}$ (Capital × Tasa% × Años ÷ 100).
- **Resumen base:** Cuando ahorras dinero en una cuenta que paga interés anual, ganas un porcentaje extra cada año sobre tu capital inicial.
- **Analogía:** El interés es como la "renta" que el banco te paga por guardar tu dinero con ellos.

**🌍 ¿Para qué sirve en la vida real?**
Cuando guardas tus ahorros en una libreta de ahorro del banco o en una cooperativa, el dinero crece gracias al interés. Por ejemplo, si ahorras para comprar una salteña o una pizza, el banco te paga un extra por tener tu dinero guardado. En Bolivia, muchas familias usan el interés simple para planificar sus ahorros y cumplir metas como un viaje o comprar cuadernos.

**💬 Diálogo aclaratorio (Mateo y Profe):**
- **Mateo:** "Profe, si guardo Bs. 500 en el banco al 10% anual, ¿al final del año tendré Bs. 500 o Bs. 550? ¿Y si lo dejo 2 años?"
- **Profe:** "Imagina que el banco es como un amigo que te paga una 'renta' por cuidar tu dinero. Esa renta es un porcentaje de lo que guardaste, y se calcula por cada año. Así, el interés es solo la renta extra, no tu capital."
- **Mateo:** "¡Ah! Entonces el interés es como la propina que me dan por prestar mi dinero, y mi capital sigue siendo mío."

**🧭 Enseñanza paso a paso ("Cero Saltos"):**
- **1️⃣ Entiende la fórmula — Fórmula del interés simple: $I = \frac{C \cdot r \cdot t}{100}$:** El interés ($I$) se calcula multiplicando el **capital inicial** ($C$), la **tasa de interés anual** ($r$ en porcentaje) y el **tiempo en años** ($t$), y luego dividiendo entre 100. Esto funciona porque la tasa está en porcentaje, así que dividir entre 100 la convierte a decimal. Por ejemplo, si $C=500$, $r=10$, $t=2$, entonces $I = \frac{500 \cdot 10 \cdot 2}{100}$.
- **2️⃣ Identifica los datos — Reconoce $C$, $r$ y $t$ en el problema:** Antes de calcular, extrae los datos: **Capital inicial** ($C$) es el dinero que depositas, **tasa** ($r$) es el porcentaje anual (sin el signo %), y **tiempo** ($t$) son los años. Si el tiempo está en meses, conviértelo a años dividiendo entre 12. Por ejemplo, 6 meses = $\frac{6}{12} = 0.5$ años.
- **3️⃣ Multiplica sin saltos — Multiplica $C \cdot r \cdot t$ paso a paso:** Primero multiplica $C \cdot r$: $500 \cdot 10 = 5000$. Luego multiplica por $t$: $5000 \cdot 2 = 10000$. Finalmente divide entre 100: $\frac{10000}{100} = 100$. Así obtienes el interés ganado: **Bs. 100**.
- **4️⃣ Distingue interés de monto total — El interés es solo la ganancia; el monto total es $C + I$:** El interés ($I$) es lo que el banco te paga extra. El **monto total** ($M$) es tu capital más el interés: $M = C + I$. En el ejemplo, $M = 500 + 100 = 600$ Bs. Si la pregunta pide '¿cuánto tendrás en total?', debes sumar; si pide '¿cuánto interés ganaste?', solo da $I$.
- **5️⃣ Verifica con la lógica — Comprueba que el interés sea razonable:** Si la tasa es del 10% anual, en un año el interés es $10\%$ de $C$: $0.10 \cdot 500 = 50$. En 2 años, $50 \cdot 2 = 100$. Coincide con la fórmula. Siempre puedes calcular el interés anual primero y luego multiplicar por los años para verificar.

**🧩 Ejemplos resueltos paso a paso:**

> **🟢 Nivel Básico — Interés simple en 2 años**
> **Problema:** Calcula el interés simple que genera un capital de Bs. 500 al $10\%$ anual durante 2 años.
> 1. Identificamos: $C = 500$, $r = 10$, $t = 2$.
> 2. Aplicamos la fórmula: $I = \frac{C \cdot r \cdot t}{100} = \frac{500 \cdot 10 \cdot 2}{100}$.
> 3. Multiplicamos: $500 \cdot 10 = 5000$; luego $5000 \cdot 2 = 10000$.
> 4. Dividimos: $\frac{10000}{100} = 100$.
> **Respuesta final:** El interés ganado es $I = 100$ Bs.

> **🎯 Nivel Examen — Interés simple con tiempo en meses**
> **Problema:** Una cooperativa paga una tasa de interés simple del $8\%$ anual. Si depositas Bs. 1200 durante 6 meses, ¿cuánto interés ganarás?
> 1. Identificamos: $C = 1200$, $r = 8$, $t = 6$ meses. Convertimos a años: $t = \frac{6}{12} = 0.5$ años.
> 2. Aplicamos la fórmula: $I = \frac{1200 \cdot 8 \cdot 0.5}{100}$.
> 3. Multiplicamos: $1200 \cdot 8 = 9600$; luego $9600 \cdot 0.5 = 4800$.
> 4. Dividimos: $\frac{4800}{100} = 48$.
> **Respuesta final:** El interés ganado es $I = 48$ Bs.

**🚨 Contraste Anti-Trampa:**
- ❌ **Error típico: Sumar el capital al interés cuando solo piden interés:** Si $C=500$, $r=10\%$, $t=2$, el interés es $I=100$. Error: responder $500+100=600$ Bs cuando la pregunta pide solo el interés.
- ✅ **Forma correcta: identificar qué se pide:** Si la pregunta dice '¿cuánto interés ganaste?', la respuesta es $I=100$ Bs. Si dice '¿cuánto tendrás en total?', entonces $M=500+100=600$ Bs.
- 💡 **Por qué pasa:** Confundimos el interés con el monto total porque pensamos en el dinero que tendremos al final. Para evitarlo, lee con cuidado: si la pregunta usa 'interés', 'ganancia' o 'renta', solo calcula $I$; si usa 'monto total' o 'saldo final', suma $C+I$.

**⚡ Mini-Check de comprensión:**
- **Pregunta:** ⚡ Si depositas Bs. 800 al $5\%$ anual durante 3 años, ¿cuál es el interés simple ganado?
- **Opciones:** **$I = 120$ Bs (✓)** | $I = 920$ Bs | $I = 40$ Bs
- **Feedback:** ¡Correcto! Aplicaste $I = \frac{800 \cdot 5 \cdot 3}{100} = \frac{12000}{100} = 120$ Bs. El interés es solo la ganancia, no el total.

- **⚡ Mini-Check adicional:** ⚡ ¿Cuál es el monto total después de 2 años si el capital es Bs. 1000 y el interés simple ganado es Bs. 200?
  - **Opciones:** Bs. 200 | **Bs. 1200 (✓)** | Bs. 1000

---

### 💰 Laboratorio Gamificado: Juego Relámpago: Decisiones Inteligentes (Bs.)
- **Subtema / Descripción:** Elige la mejor oferta y calcula tu ahorro e interés simple
- **Juego / Motor usado:** `BLITZ_SPRINT` (Herramienta: `MATH_BLITZ_60_GAME` · Temática: `FINANCE`)
- **Meta del juego:** Acierta 4 decisiones financieras escolares (**4** aciertos/victorias)
- **Resumen:** Acierta 4 decisiones financieras escolares
