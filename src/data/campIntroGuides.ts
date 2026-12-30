import type { CampIntroGuideContent } from '../types/campIntroGuide';

/**
 * Explicaciones detalladas de inicio para los 74 campamentos,
 * pensadas para niños y jóvenes con lenguaje claro, ejemplos reales y mapa de temas.
 */
export const CAMP_INTRO_GUIDES: Record<string, CampIntroGuideContent> = {
  "camp-mat-basicas": {
    "campId": "camp-mat-basicas",
    "welcomeTitle": "¡Bienvenido al Campamento de Suma y Resta desde Cero!",
    "kidFriendlyHook": "¿Alguna vez te dieron cambio en la tienda y no supiste rápido si estaba bien? ¿O viste números grandes como 3.005 y 3.500 y te confundiste al alinearlos para sumar o restar? Aquí vas a dominar la suma y la resta de verdad, sin adivinar ni enredarte.",
    "bigIdeaTitle": "La Gran Idea: los números viven en columnas ordenadas",
    "bigIdeaExplanation": "Sumar y restar números grandes NO es memorizar cosas difíciles. Es como jugar con monedas de Bs. 1 (Unidades), billetes de Bs. 10 (Decenas) y billetes de Bs. 100 (Centenas). Si pones cada moneda y cada billete en su columna correcta, ¡cualquier suma o resta se vuelve súper fácil!",
    "realLifeExamples": [
      "🛒 Ir a la feria o al quiosco: sumar lo que compras y calcular cuánto cambio te deben devolver sin que te falte ni un peso.",
      "🎮 En videojuegos o deportes: sumar puntos ganados, restar vidas o goles en contra y saber exactamente cuánto te falta para ganar.",
      "💰 Ahorrar para algo que quieres: saber cuánto dinero tienes hoy y cuánto te falta juntar para llegar a tu meta."
    ],
    "whatYouAlreadyKnow": [
      "Contar objetos de 1 en 1 y reconocer los números del 0 al 9.",
      "Juntar cosas pequeñas (como 2 + 3 = 5) o quitar algunas (como 5 − 2 = 3).",
      "¡Con solo eso ya estás 100% listo para empezar!"
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "El valor posicional: el mapa del número",
        "kidSummary": "Cada dígito vale distinto según la columna que ocupa (U=1, D=10, C=100, UM=1000, DM=10000). Alinear y leer bien estas columnas evita todos los errores al sumar o restar."
      },
      {
        "order": 2,
        "title": "Sumas con Llevadas (Acarreo)",
        "kidSummary": "Para sumar números grandes sin equivocarte, empieza siempre por la derecha (unidades). Cada vez que una columna llega a 10 o más, anotas la unidad y llevas el 1 a la siguiente columna."
      },
      {
        "order": 3,
        "title": "Restas Prestándose del Vecino",
        "kidSummary": "Si en una columna el número de arriba es menor que el de abajo, le pides prestado 1 al vecino de la izquierda: ese vecino baja en 1 y tu número suma +10."
      },
      {
        "order": 4,
        "title": "Restas con Ceros (Truco Ninja −1)",
        "kidSummary": "Cuando hay varios ceros seguidos arriba (como 500 o 1000), pedir prestado en cadena enreda. Mejor usa el Truco Ninja: bájale 1 a AMBOS números y resta directo sin prestar."
      },
      {
        "order": 5,
        "title": "Problemas Reales de Suma y Resta",
        "kidSummary": "En problemas de compras con cambio siempre haces 2 pasos ordenados: primero sumas todo lo que compraste y después lo restas al billete con el que pagas."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de entrenar. Si algo no sale a la primera, lees la explicación paso a paso, usas la pizarra para rayar y lo intentas de nuevo hasta dominarlo."
  },
  "camp-mat-mult-div": {
    "campId": "camp-mat-mult-div",
    "welcomeTitle": "¡Bienvenido a 2. Multiplicación y División!",
    "kidFriendlyHook": "Multiplicación de 1 y 2 cifras, división exacta/residuo, divisor de 2 cifras y problemas de 4 operaciones. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 2. Multiplicación y División (4° a 6° Prim.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Multiplicación por 1 Cifra y Tablas",
        "kidSummary": "Multiplicar por 1 cifra es sumar repetidamente. Si descompones en decenas y unidades, nunca te trabas."
      },
      {
        "order": 2,
        "title": "Multiplicación por 2 Cifras (Escalera de Ceros)",
        "kidSummary": "Para multiplicar por 2 cifras, primero multiplicas por las unidades y luego por las decenas dejando un cero (espacio) a la derecha."
      },
      {
        "order": 3,
        "title": "División Exacta y con Residuo (1 Cifra)",
        "kidSummary": "Dividir es repartir en partes iguales. Lo que sobra se llama residuo y SIEMPRE debe ser menor que el divisor."
      },
      {
        "order": 4,
        "title": "División por 2 Cifras (Estimación)",
        "kidSummary": "Al dividir entre 2 cifras, estima cuántas veces cabe el divisor y comprueba multiplicando Cociente × Divisor."
      },
      {
        "order": 5,
        "title": "Problemas con las 4 Operaciones",
        "kidSummary": "El verdadero superpoder de las 4 operaciones es saber cuál usar al leer un problema: multiplicar para totales repetidos, sumar para juntar, restar para hallar cambio o diferencia, dividir para repartir."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-fracciones": {
    "campId": "camp-mat-fracciones",
    "welcomeTitle": "¡Bienvenido a 3. Fracciones desde Cero!",
    "kidFriendlyHook": "Mixtas, equivalentes, homogéneas, MCM en heterogéneas, multiplicación y división de fracciones. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 3. Fracciones desde Cero (5° Prim. a 1° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Fracciones Propias, Impropias y Números Mixtos",
        "kidSummary": "Una fracción es propia si el numerador es menor que el denominador (< 1) e impropia si es mayor (> 1). Toda fracción impropia se puede escribir como número mixto (entero + fracción)."
      },
      {
        "order": 2,
        "title": "Fracciones Equivalentes y Simplificación (MCD)",
        "kidSummary": "Dos fracciones son equivalentes cuando representan la misma porción aunque tengan números distintos. Para simplificar, divide numerador y denominador por el mismo divisor común."
      },
      {
        "order": 3,
        "title": "Suma y Resta de Fracciones Homogéneas",
        "kidSummary": "Cuando las fracciones tienen el MISMO denominador (homogéneas), solo sumas o restas los numeradores y copias el denominador igual."
      },
      {
        "order": 4,
        "title": "Mínimo Común Múltiplo (MCM) en Fracciones Heterogéneas",
        "kidSummary": "Cuando los denominadores son distintos, halla el Mínimo Común Múltiplo (MCM) para convertir ambas fracciones al mismo denominador pequeño y evita números gigantes."
      },
      {
        "order": 5,
        "title": "Multiplicación de Fracciones y \"Fracción de un Total\"",
        "kidSummary": "Multiplicar fracciones es directo: multiplicas recto (numerador×numerador y denominador×denominador). Además, la palabra \"DE\" (ej. 3/4 de 80) siempre significa multiplicar."
      },
      {
        "order": 6,
        "title": "División de Fracciones (Invertir y Multiplicar)",
        "kidSummary": "Para dividir fracciones nunca dividas recto: conserva la primera, cambia ÷ por × y voltea la segunda fracción."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-decimales": {
    "campId": "camp-mat-decimales",
    "welcomeTitle": "¡Bienvenido a 4. Decimales sin Errores!",
    "kidFriendlyHook": "Valor posicional 10×10, comparación/redondeo, suma/resta alineando la coma, multiplicación y división. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 4. Decimales sin Errores (5° Prim. a 1° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Lectura y Valor Posicional Decimal",
        "kidSummary": "Un número decimal divide la unidad en 10 partes (décimas), 100 partes (centésimas) o 1000 partes (milésimas). En un tablero de 100 cuadritos, cada cuadrito vale 0.01."
      },
      {
        "order": 2,
        "title": "Comparar, Ordenar y Redondear Decimales",
        "kidSummary": "Tener más cifras después de la coma NO hace más grande a un decimal. Iguala el largo con ceros para comparar y usa la regla del 5 para redondear."
      },
      {
        "order": 3,
        "title": "Suma y Resta Alineando la Coma",
        "kidSummary": "Para sumar o restar decimales nunca alinees a la derecha como con enteros: alinea la coma en columna vertical y rellena los espacios vacíos con ceros."
      },
      {
        "order": 4,
        "title": "Multiplicación de Decimales (Conteo de Cifras)",
        "kidSummary": "Al multiplicar decimales, ignora las comas, multiplica como enteros normales y al final cuenta el total de cifras decimales entre ambos factores."
      },
      {
        "order": 5,
        "title": "División de Decimales (Quitar la Coma al Divisor)",
        "kidSummary": "Si el divisor tiene coma, corre la coma el MISMO número de lugares a la derecha tanto en el dividendo como en el divisor hasta que el divisor sea entero."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-porcentajes": {
    "campId": "camp-mat-porcentajes",
    "welcomeTitle": "¡Bienvenido a 5. Porcentajes y Vida Real!",
    "kidFriendlyHook": "Fracción ↔ Decimal ↔ %, atajos mentales, descuentos/IVA y variación porcentual. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 5. Porcentajes y Vida Real (6° Prim. a 2° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Fracción ↔ Decimal ↔ Porcentaje",
        "kidSummary": "Fracciones, decimales y porcentajes son 3 formas de escribir lo mismo. Divide el numerador entre el denominador para obtener el decimal y multiplica por 100 para el porcentaje."
      },
      {
        "order": 2,
        "title": "Cálculo Rápido de Porcentajes",
        "kidSummary": "Hallar el 10% de cualquier número es solo quitar un cero (dividir entre 10). Con eso puedes calcular el 20%, 30% o 50% en 3 segundos en tu cabeza."
      },
      {
        "order": 3,
        "title": "Descuentos, Recargos e IVA (Vida Real)",
        "kidSummary": "Para hallar un precio con descuento, calcula el monto del descuento y réstalo al precio original (o multiplica directamente por el porcentaje que SÍ pagas)."
      },
      {
        "order": 4,
        "title": "Variación Porcentual y Hallar el 100% Original",
        "kidSummary": "Para saber cuánto porcentaje subió o bajó un precio, divide el cambio entre el precio INICIAL. Y si conoces una parte (ej. 20% = 6), multiplica hasta llegar al 100%."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-unidades": {
    "campId": "camp-mat-unidades",
    "welcomeTitle": "¡Bienvenido a 6. Sistemas de Unidades!",
    "kidFriendlyHook": "Escalera métrica (km–mm), masa, litros, tiempo, áreas/volúmenes y velocidad (km/h ↔ m/s). Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 6. Sistemas de Unidades (6° Prim. a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Escalera Métrica de Longitud",
        "kidSummary": "El Sistema Métrico funciona como una escalera de 7 escalones donde cada paso vale 10. Si bajas hacia unidades más pequeñas multiplicas; si subes hacia unidades más grandes divides."
      },
      {
        "order": 2,
        "title": "Masa y Capacidad (kg, g, L, mL)",
        "kidSummary": "La misma escalera métrica sirve para gramos (masa) y litros (capacidad). En la vida diaria los saltos más usados son de 3 escalones (factor 1000)."
      },
      {
        "order": 3,
        "title": "Conversiones de Tiempo (Base 60)",
        "kidSummary": "El tiempo NO usa base 10 sino base 60 (sistema sexagesimal). Por eso media hora ($0.5\\\\text{ h}$) son 30 minutos y 1 hora tiene 3600 segundos."
      },
      {
        "order": 4,
        "title": "Superficie (m²) y Volumen (m³ ↔ L)",
        "kidSummary": "En áreas ($\\\\text{m}^2$) cada escalón vale $10^2 = 100$. En volúmenes ($\\\\text{m}^3$) cada escalón vale $10^3 = 1000$. Y el puente mágico con litros es: $1\\\\text{ m}^3 = 1000\\\\text{ L}$."
      },
      {
        "order": 5,
        "title": "Velocidad (km/h ↔ m/s) y Sistema Inglés",
        "kidSummary": "Para pasar de km/h a m/s divide entre 3.6 (y multiplica por 3.6 para volver). En el sistema inglés, recuerda que 1 pulgada equivale a 2.54 cm."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-regla-tres": {
    "campId": "camp-mat-regla-tres",
    "welcomeTitle": "¡Bienvenido a 7. Regla de Tres y Proporcionalidad!",
    "kidFriendlyHook": "Razones, regla de tres directa, inversa, compuesta, repartos proporcionales y escalas. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 7. Regla de Tres y Proporcionalidad (1° a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Razones y Proporciones",
        "kidSummary": "Una razón compara dos cantidades mediante división ($a/b$). Dos razones iguales forman una proporción y siempre cumplen la regla del producto cruzado."
      },
      {
        "order": 2,
        "title": "Regla de Tres Simple Directa",
        "kidSummary": "Dos magnitudes son directas si al doble de una le corresponde el doble de la otra (cuadernos y costo, gasolina y kilómetros). Se resuelve multiplicando en cruz."
      },
      {
        "order": 3,
        "title": "Regla de Tres Simple Inversa",
        "kidSummary": "Es inversa cuando al aumentar una magnitud la otra DISMINUYE (más obreros = menos días; más velocidad = menos tiempo). ¡NO multipliques en cruz: multiplica en línea recta!"
      },
      {
        "order": 4,
        "title": "Regla de Tres Compuesta",
        "kidSummary": "Cuando intervienen 3 o más variables (máquinas, horas y piezas), el método más rápido y seguro es reducir primero a la unidad: ¿cuánto hace 1 máquina en 1 hora?"
      },
      {
        "order": 5,
        "title": "Reparto Proporcional y Escalas de Mapas",
        "kidSummary": "Para repartir una cantidad proporcionalmente a partes (ej. 2 y 3), suma las partes, divide el total para hallar el valor de 1 parte ($k$) y multiplica. En mapas, $1\\\\text{ km} = 100\\\\,000\\\\text{ cm}$."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-aritmetica": {
    "campId": "camp-mat-aritmetica",
    "welcomeTitle": "¡Bienvenido a 8. Aritmética de Secundaria!",
    "kidFriendlyHook": "Enteros y signos, PEMDAS, primos/divisibilidad, MCM/MCD, potencias/raíces y notación científica. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 8. Aritmética de Secundaria (1° a 2° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Números Enteros y Ley de Signos (+ / −)",
        "kidSummary": "En secundaria aparecen los números negativos. Al sumar, signos distintos se restan y gana el mayor. Al multiplicar o dividir, signos iguales dan positivo (+) y distintos dan negativo (−)."
      },
      {
        "order": 2,
        "title": "Operaciones Combinadas (PEMDAS)",
        "kidSummary": "Antes de sumar o restar, resuelve siempre paréntesis, multiplicaciones y divisiones. Así evitas el error #1 de secundaria."
      },
      {
        "order": 3,
        "title": "Números Primos y Criterios de Divisibilidad",
        "kidSummary": "Todo número compuesto puede desarmarse en un producto único de números primos (2, 3, 5, 7, 11...). Esta es la llave maestra para el MCM, MCD y fracciones."
      },
      {
        "order": 4,
        "title": "MCM y MCD (Coincidencias y Repartos)",
        "kidSummary": "Usa MCM cuando dos eventos periódicos vuelven a coincidir; usa MCD cuando repartes en grupos máximos iguales."
      },
      {
        "order": 5,
        "title": "Potencias y Raíces Exactas",
        "kidSummary": "Una potencia multiplica la base por sí misma tantas veces como indique el exponente. La raíz hace exactamente el camino de regreso."
      },
      {
        "order": 6,
        "title": "Notación Científica",
        "kidSummary": "Deja exactamente un dígito entre 1 y 9 antes de la coma y cuenta cuántos lugares la moviste."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-algebra": {
    "campId": "camp-mat-algebra",
    "welcomeTitle": "¡Bienvenido a 9. Álgebra Básica y Polinomios!",
    "kidFriendlyHook": "Términos semejantes, valor numérico, leyes de exponentes y multiplicación/división de monomios. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 9. Álgebra Básica y Polinomios (2° a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Términos Semejantes y Expresiones",
        "kidSummary": "Solo puedes sumar o restar términos que tengan la misma letra y el mismo exponente."
      },
      {
        "order": 2,
        "title": "Valor Numérico de Polinomios",
        "kidSummary": "Reemplaza la letra $x$ por el número dado entre paréntesis y resuelve primero las potencias antes de multiplicar."
      },
      {
        "order": 3,
        "title": "Leyes de Exponentes",
        "kidSummary": "Producto de bases iguales suma exponentes; cociente resta; potencia de potencia multiplica."
      },
      {
        "order": 4,
        "title": "Multiplicación y División de Monomios y Polinomios",
        "kidSummary": "Al multiplicar o dividir expresiones algebraicas, opera primero los números (coeficientes) y luego las letras iguales sumando o restando sus exponentes."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-factorizacion": {
    "campId": "camp-mat-factorizacion",
    "welcomeTitle": "¡Bienvenido a 10. Productos Notables y Factorización I (Casos I–IV)!",
    "kidFriendlyHook": "Factor común, agrupación, binomio al cuadrado, trinomio cuadrado perfecto y diferencia de cuadrados. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 10. Productos Notables y Factorización I (Casos I–IV) (2° a 4° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Caso I: Factor Común Monomio y Polinomio",
        "kidSummary": "Antes de probar cualquier fórmula, mira si todos los términos comparten un número divisor (MCD) o una letra repetida con menor exponente."
      },
      {
        "order": 2,
        "title": "Caso II: Factor Común por Agrupación de Términos",
        "kidSummary": "Cuando no hay un factor común para todos los términos, los agrupas en parejas (2 y 2), sacas factor común en cada pareja y luego sacas el paréntesis repetido."
      },
      {
        "order": 3,
        "title": "Productos Notables (Binomio al Cuadrado)",
        "kidSummary": "Elevar un binomio al cuadrado siempre produce 3 términos: el primero al cuadrado, el DOBLE del primero por el segundo, y el segundo al cuadrado."
      },
      {
        "order": 4,
        "title": "Caso III: Trinomio Cuadrado Perfecto (TCP)",
        "kidSummary": "Sacas raíz cuadrada al primero y al último término; si el doble de su producto es igual al término central, escribes el binomio al cuadrado."
      },
      {
        "order": 5,
        "title": "Caso IV: Diferencia de Cuadrados (a² − b²)",
        "kidSummary": "Cuando ves dos cuadrados separados por un signo MENOS, sacas ambas raíces y escribes suma por diferencia."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-factorizacion-2": {
    "campId": "camp-mat-factorizacion-2",
    "welcomeTitle": "¡Bienvenido a 11. Factorización II: Trinomios, Cubos y Ruffini!",
    "kidFriendlyHook": "Trinomio x²+bx+c, Aspa Simple, suma y diferencia de cubos y Regla de Ruffini paso a paso. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 11. Factorización II: Trinomios, Cubos y Ruffini (3° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Caso VI: Trinomio x² + bx + c",
        "kidSummary": "Busca dos números que multiplicados den $c$ y sumados den $b$."
      },
      {
        "order": 2,
        "title": "Caso VII: Trinomio ax² + bx + c (Aspa Simple)",
        "kidSummary": "Descompones el primer término ($ax^2$) y el último ($c$) en columnas, multiplicas en aspa (cruz) y verificas que la suma dé exactamente el término central $bx$."
      },
      {
        "order": 3,
        "title": "Caso IX: Suma y Diferencia de Cubos (a³ ± b³)",
        "kidSummary": "Saca la raíz cúbica de ambos términos; arma un paréntesis corto (con el mismo signo) y un paréntesis largo (con signo opuesto en el medio y último positivo)."
      },
      {
        "order": 4,
        "title": "Regla de Ruffini y Polinomios de Grado 3",
        "kidSummary": "Prueba los divisores del término independiente en la tabla de Ruffini. Cuando el resto da 0, encontraste un factor $(x - r)$ y bajas el grado del polinomio."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-ecuaciones": {
    "campId": "camp-mat-ecuaciones",
    "welcomeTitle": "¡Bienvenido a 12. Ecuaciones (1° y 2° Grado)!",
    "kidFriendlyHook": "Ecuaciones lineales, con paréntesis, con fracciones, planteo/inecuaciones y cuadráticas. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 12. Ecuaciones (1° y 2° Grado) (2° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Ecuaciones Lineales (1° Grado)",
        "kidSummary": "Para despejar x, haz la operación contraria en ambos lados de la balanza hasta dejar la x sola."
      },
      {
        "order": 2,
        "title": "Ecuaciones con Paréntesis (Propiedad Distributiva)",
        "kidSummary": "Antes de mover términos, elimina los paréntesis multiplicando el factor externo por CADA término interno (o dividiendo ambos lados)."
      },
      {
        "order": 3,
        "title": "Ecuaciones con Fracciones",
        "kidSummary": "Primero despeja sumas o restas sueltas; luego el número que está dividiendo a la $x$ pasa multiplicando al otro lado."
      },
      {
        "order": 4,
        "title": "Problemas de Planteo e Inecuaciones (>, <)",
        "kidSummary": "Traduce palabra por palabra: \"doble\" es $2x$, \"triple\" es $3x$, \"aumentado\" es $+$. En inecuaciones se despeja igual que una ecuación."
      },
      {
        "order": 5,
        "title": "Ecuaciones Cuadráticas (2° Grado)",
        "kidSummary": "Una ecuación cuadrática tiene hasta 2 soluciones. Factorízala como $(x - r_1)(x - r_2) = 0$ o usa la fórmula general."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-sistemas": {
    "campId": "camp-mat-sistemas",
    "welcomeTitle": "¡Bienvenido a 13. Sistemas de Ecuaciones 2×2!",
    "kidFriendlyHook": "Métodos de Sustitución, Igualación, Reducción y problemas reales con dos incógnitas. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 13. Sistemas de Ecuaciones 2×2 (3° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Método de Sustitución",
        "kidSummary": "Si ya conoces a qué equivale una letra (ej. $y = 2x$), sustitúyela en la segunda ecuación para quedarte con una sola incógnita."
      },
      {
        "order": 2,
        "title": "Método de Igualación",
        "kidSummary": "Si ambas ecuaciones tienen despejada la misma letra ($y = \\\\dots$ y $y = \\\\dots$), entonces sus dos lados derechos deben ser iguales."
      },
      {
        "order": 3,
        "title": "Método de Reducción (Eliminación)",
        "kidSummary": "Suma o resta las dos ecuaciones para eliminar una variable al instante y despeja la otra."
      },
      {
        "order": 4,
        "title": "Problemas Reales con 2 Incógnitas",
        "kidSummary": "Cuando conoces la suma ($S$) y la diferencia ($D$) de dos cantidades, el sistema se resuelve en 1 paso: el mayor es $(S+D)/2$."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-geometria": {
    "campId": "camp-mat-geometria",
    "welcomeTitle": "¡Bienvenido a 14. Geometría Plana!",
    "kidFriendlyHook": "Ángulos, triángulos, cuadriláteros/polígonos, Teorema de Pitágoras y circunferencia. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 14. Geometría Plana (2° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Ángulos: Complementarios, Suplementarios y Opuestos",
        "kidSummary": "Antes de entrar a figuras, domina los 3 secretos de los ángulos: complementarios suman 90°, suplementarios sobre una recta suman 180° y los opuestos por el vértice siempre miden igual."
      },
      {
        "order": 2,
        "title": "Áreas y Ángulos de Triángulos",
        "kidSummary": "Los ángulos internos de todo triángulo suman $180^\\\\circ$ y su área es base por altura dividido entre 2."
      },
      {
        "order": 3,
        "title": "Cuadriláteros y Polígonos (Trapecio, Rombo)",
        "kidSummary": "Aprende las fórmulas clave del trapecio, el rombo y cómo calcular la suma de ángulos internos de cualquier polígono de $n$ lados."
      },
      {
        "order": 4,
        "title": "Teorema de Pitágoras",
        "kidSummary": "La hipotenusa siempre es el lado más largo (frente al ángulo de 90°)."
      },
      {
        "order": 5,
        "title": "Circunferencia: Área y Perímetro",
        "kidSummary": "Si el problema te da el diámetro, divídelo entre 2 inmediatamente para hallar el radio."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-geo-espacio": {
    "campId": "camp-mat-geo-espacio",
    "welcomeTitle": "¡Bienvenido a 15. Geometría del Espacio (3D)!",
    "kidFriendlyHook": "Cubos, prismas, cilindros, conos/pirámides (1/3), esferas y área superficial total. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 15. Geometría del Espacio (3D) (3° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Cubos y Prismas Rectangulares",
        "kidSummary": "El volumen mide cuánto espacio cabe adentro de una caja o cubo. En un cubo de arista $a$, sus 3 dimensiones son iguales: $V = a^3$."
      },
      {
        "order": 2,
        "title": "Volumen de Cilindros",
        "kidSummary": "Para cualquier cilindro, calcula el área del círculo de la base ($\\\\pi r^2$) y multiplícala por la altura $h$."
      },
      {
        "order": 3,
        "title": "Conos y Pirámides (Factor 1/3)",
        "kidSummary": "Todo sólido que termina en punta (cono o pirámide) guarda exactamente la tercera parte del volumen de su cilindro o prisma correspondiente."
      },
      {
        "order": 4,
        "title": "Esferas y Área Superficial Total (3D)",
        "kidSummary": "Distingue claramente el VOLUMEN (espacio interno en $\\\\text{cm}^3$) del ÁREA SUPERFICIAL (papel necesario para envolver por fuera en $\\\\text{cm}^2$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-estadistica": {
    "campId": "camp-mat-estadistica",
    "welcomeTitle": "¡Bienvenido a 16. Estadística y Probabilidad!",
    "kidFriendlyHook": "Media, mediana, moda, probabilidad clásica, tablas de frecuencia (%) y rango. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 16. Estadística y Probabilidad (2° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Media Aritmética (Promedio)",
        "kidSummary": "El promedio reparte la suma total en partes iguales entre todos los datos."
      },
      {
        "order": 2,
        "title": "Mediana y Moda",
        "kidSummary": "La Moda es el valor que más se repite. La Mediana es el valor que queda justo al medio DESPUÉS de ordenar la lista de menor a mayor."
      },
      {
        "order": 3,
        "title": "Probabilidad Clásica (Laplace)",
        "kidSummary": "La probabilidad mide qué tan posible es un evento dividiendo los casos favorables entre todos los casos posibles."
      },
      {
        "order": 4,
        "title": "Tablas de Frecuencia (%) y Rango de Datos",
        "kidSummary": "Una tabla de frecuencias resume encuestas convirtiendo conteos en porcentajes ($f/N \\\\times 100\\\\%$). El Rango mide qué tan dispersos están los datos."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-trigonometria": {
    "campId": "camp-mat-trigonometria",
    "welcomeTitle": "¡Bienvenido a 17. Trigonometría 1: Fundamentos!",
    "kidFriendlyHook": "Grados y radianes, SOHCAHTOA, ángulos notables (30°/45°/60°) y signos por cuadrantes. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 17. Trigonometría 1: Fundamentos (4° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Identificar Cateto Opuesto, Adyacente e Hipotenusa",
        "kidSummary": "Antes de aplicar cualquier fórmula trigonométrica, identifica el lado frente a 90° (Hipotenusa), el lado frente a tu ángulo θ (Opuesto) y el vecino (Adyacente)."
      },
      {
        "order": 2,
        "title": "Grados y Radianes",
        "kidSummary": "Media vuelta son $180^\\\\circ$ y equivale exactamente a $\\\\pi$ radianes."
      },
      {
        "order": 3,
        "title": "Razones Trigonométricas (SOHCAHTOA)",
        "kidSummary": "Identifica el cateto opuesto, el adyacente y la hipotenusa antes de dividir."
      },
      {
        "order": 4,
        "title": "Ángulos Notables (30°, 45°, 60°)",
        "kidSummary": "Domina la tabla de 30°, 45° y 60°: aparece en casi todos los exámenes de colegio y universidad."
      },
      {
        "order": 5,
        "title": "Signos en los 4 Cuadrantes (\"Todas Sin TaCos\")",
        "kidSummary": "En el círculo trigonométrico, el seno es la coordenada vertical ($y$) y el coseno es la horizontal ($x$). Por eso cambian de signo según el cuadrante."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-trig-2": {
    "campId": "camp-mat-trig-2",
    "welcomeTitle": "¡Bienvenido a 18. Trigonometría 2: Identidades y Leyes!",
    "kidFriendlyHook": "Identidad pitagórica, Ley de Senos, Ley de Cosenos y problemas de alturas y elevación. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 18. Trigonometría 2: Identidades y Leyes (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Identidad Pitagórica (sen² + cos² = 1)",
        "kidSummary": "La identidad madre de la trigonometría viene directo de Pitágoras en un círculo de radio 1: $\\\\sin^2\\\\theta + \\\\cos^2\\\\theta = 1$."
      },
      {
        "order": 2,
        "title": "Ley de Senos en Triángulos",
        "kidSummary": "En CUALQUIER triángulo (no solo rectángulos), cada lado dividido entre el seno de su ángulo opuesto da siempre la misma proporción."
      },
      {
        "order": 3,
        "title": "Ley de Cosenos (Pitágoras Generalizado)",
        "kidSummary": "Cuando conoces dos lados y el ángulo que forman entre sí (LAL), usa la Ley de Cosenos para hallar el lado opuesto."
      },
      {
        "order": 4,
        "title": "Problemas de Alturas y Elevación",
        "kidSummary": "Cuando conoces la distancia horizontal al suelo y el ángulo de elevación hacia la cima, la tangente conecta directamente altura y distancia."
      },
      {
        "order": 5,
        "title": "Razones Recíprocas (csc, sec, cot) y Reducción",
        "kidSummary": "Cada razón básica tiene una pareja dada vuelta: cosecante (de seno), secante (de coseno) y cotangente (de tangente). Además reducimos ángulos mayores a 90° al primer cuadrante."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-funciones-log": {
    "campId": "camp-mat-funciones-log",
    "welcomeTitle": "¡Bienvenido a 19. Funciones: Dominio, Recta, Parábola y Exponencial!",
    "kidFriendlyHook": "Evaluación y dominio, función lineal (y=mx+b), parábola/vértice y función exponencial. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 19. Funciones: Dominio, Recta, Parábola y Exponencial (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Evaluación f(x) y Dominio de Funciones",
        "kidSummary": "Una función $f(x)$ transforma cada entrada $x$ en una salida única. Su Dominio son todos los valores permitidos de $x$ sin romper las 2 leyes prohibidas: dividir entre 0 o raíz par de negativo."
      },
      {
        "order": 2,
        "title": "Función Lineal y Pendiente (y = mx + b)",
        "kidSummary": "Toda línea recta se escribe como $y = mx + b$. El número $m$ indica qué tan empinada sube o baja, y $b$ indica dónde cruza el eje vertical $Y$."
      },
      {
        "order": 3,
        "title": "Parábola y Vértice V(h, k)",
        "kidSummary": "En forma canónica $y = a(x - h)^2 + k$, el vértice se lee al instante: cambias el signo al número dentro del paréntesis ($h$) y mantienes el de afuera ($k$)."
      },
      {
        "order": 4,
        "title": "Función Exponencial y Crecimiento Rápido",
        "kidSummary": "En una función exponencial, la variable $x$ está arriba en el exponente. Sirve para modelar ahorros, poblaciones o bacterias que se duplican."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-logaritmos": {
    "campId": "camp-mat-logaritmos",
    "welcomeTitle": "¡Bienvenido a 20. Logaritmos y Ecuaciones Logarítmicas!",
    "kidFriendlyHook": "Definición de logaritmo, propiedades (producto/cociente/potencia), cambio de base y ecuaciones. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 20. Logaritmos y Ecuaciones Logarítmicas (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Logaritmos Básicos",
        "kidSummary": "El logaritmo responde a una pregunta simple: ¿a qué exponente debo elevar la base para obtener el argumento?"
      },
      {
        "order": 2,
        "title": "Propiedades de los Logaritmos (Producto, Cociente y Potencia)",
        "kidSummary": "Los logaritmos transforman multiplicaciones en sumas, divisiones en restas y potencias en multiplicaciones simples."
      },
      {
        "order": 3,
        "title": "Cambio de Base, log Decimal y ln Natural",
        "kidSummary": "Si no ves número en la base de $\\\\log$, es base 10; $\\\\ln$ es base $e$. Y con la fórmula de cambio de base puedes calcular cualquier base en segundos."
      },
      {
        "order": 4,
        "title": "Ecuaciones Logarítmicas y Exponenciales",
        "kidSummary": "Para resolver $\\\\log_b(x) = y$, pasa a forma exponencial $x = b^y$ y comprueba siempre que el argumento final sea positivo ($x > 0$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-mat-finanzas": {
    "campId": "camp-mat-finanzas",
    "welcomeTitle": "¡Bienvenido a 21. Educación Financiera Escolar!",
    "kidFriendlyHook": "Presupuesto y ahorro semanal (Bs.), comparar ofertas por precio unitario e interés simple. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 21. Educación Financiera Escolar (5° Prim. a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Presupuesto y Ahorro Semanal (Bs.)",
        "kidSummary": "Ahorrar no es guardar lo que sobra por suerte: es calcular Ingresos − Gastos cada semana y multiplicarlo para alcanzar una meta."
      },
      {
        "order": 2,
        "title": "Comparar Ofertas (Precio Unitario)",
        "kidSummary": "El paquete más barato en total no siempre es la mejor oferta. Divide el precio entre la cantidad para ver cuánto cuesta 1 unidad."
      },
      {
        "order": 3,
        "title": "Interés Simple Escolar",
        "kidSummary": "Cuando ahorras dinero en una cuenta que paga interés anual, ganas un porcentaje extra cada año sobre tu capital inicial."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-magnitudes": {
    "campId": "camp-fis-magnitudes",
    "welcomeTitle": "¡Bienvenido a 1. Medidas de Longitud y Tiempo!",
    "kidFriendlyHook": "Paso a paso: km a m, metros a cm/mm, minutos a segundos y horas a segundos. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 1. Medidas de Longitud y Tiempo (1° a 2° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Longitud: Kilómetros y Metros (1 km = 1000 m)",
        "kidSummary": "Para distancias largas entre barrios o ciudades usamos kilómetros (km). En Física la unidad oficial es el metro (m): 1 km equivale exactamente a 1000 metros."
      },
      {
        "order": 2,
        "title": "Longitud Pequeña: Metros, Centímetros y Milímetros",
        "kidSummary": "Para cosas pequeñas usamos la regla escolar: 1 metro tiene 100 centímetros (cm), y cada centímetro tiene 10 milímetros (mm)."
      },
      {
        "order": 3,
        "title": "Tiempo: Minutos y Segundos (1 min = 60 s)",
        "kidSummary": "El tiempo en Física se mide en segundos (s). Como el reloj funciona de 60 en 60, cada minuto tiene exactamente 60 segundos."
      },
      {
        "order": 4,
        "title": "Tiempo: Horas a Minutos y Segundos (1 h = 3600 s)",
        "kidSummary": "Una hora tiene 60 minutos, y cada minuto tiene 60 segundos. Si multiplicas 60 × 60 obtienes que 1 hora tiene 3600 segundos."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-masa-volumen": {
    "campId": "camp-fis-masa-volumen",
    "welcomeTitle": "¡Bienvenido a 2. Medidas de Masa y Volumen!",
    "kidFriendlyHook": "Uno por uno: kg a gramos, toneladas, Litros a mililitros y metros cúbicos (m³). La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 2. Medidas de Masa y Volumen (1° a 2° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Masa: Kilogramos y Gramos (1 kg = 1000 g)",
        "kidSummary": "La masa mide cuánta materia tiene algo. La unidad oficial es el kilogramo (kg), que equivale a 1000 gramos (g)."
      },
      {
        "order": 2,
        "title": "Masa Grande: Toneladas y Kilogramos (1 t = 1000 kg)",
        "kidSummary": "Para cosas gigantes como un camión o una ballena usamos la Tonelada (t). Una tonelada equivale a 1000 kilogramos."
      },
      {
        "order": 3,
        "title": "Volumen Cotidiano: Litros y Mililitros (1 L = 1000 mL)",
        "kidSummary": "El volumen mide el espacio que ocupa un líquido. Una botella de 1 Litro (L) tiene exactamente 1000 mililitros (mL), que es lo mismo que 1000 cm³."
      },
      {
        "order": 4,
        "title": "Volumen Grande: Metros Cúbicos y Litros (1 m³ = 1000 L)",
        "kidSummary": "Para tanques de agua grandes usamos el metro cúbico (m³): imagina una caja gigante de 1 metro de ancho, 1 metro de largo y 1 metro de alto. ¡Ahí caben 1000 Litros!"
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-despejes-notacion": {
    "campId": "camp-fis-despejes-notacion",
    "welcomeTitle": "¡Bienvenido a 3. Masa vs. Peso, Notación y Despejes!",
    "kidFriendlyHook": "Diferencia entre kg y Newtons, potencias de 10 positivas, negativas y despejes. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 3. Masa vs. Peso, Notación y Despejes (2° a 3° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Masa vs. Peso (¿Cambias si vas a la Luna?)",
        "kidSummary": "Tu masa (kg) es la cantidad de materia de tu cuerpo y es igual en cualquier planeta. Tu peso (Newtons) es la fuerza con que la gravedad te jala hacia abajo."
      },
      {
        "order": 2,
        "title": "Notación Científica: Números Gigantes (10⁺ⁿ)",
        "kidSummary": "Para no escribir tantos ceros en números gigantes (como la distancia al Sol), usamos potencias positivas de 10: el exponente cuenta cuántos lugares saltó la coma."
      },
      {
        "order": 3,
        "title": "Notación Científica: Números Diminutos (10⁻ⁿ)",
        "kidSummary": "Cuando un número empieza con cero coma algo ($0.004$), es súper chiquito. Saltamos la coma hacia la derecha hasta pasar el primer dígito y usamos exponente negativo."
      },
      {
        "order": 4,
        "title": "Despeje de Fórmulas Paso a Paso",
        "kidSummary": "No necesitas memorizar 3 fórmulas para lo mismo. Aprende a mover letras al otro lado del igual con su operación contraria."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-vectores": {
    "campId": "camp-fis-vectores",
    "welcomeTitle": "¡Bienvenido a 4. Vectores desde Cero: Flechas y Pitágoras!",
    "kidFriendlyHook": "Escalares vs. vectores 1D, Pitágoras 2D, descomposición Fx/Fy y suma por componentes. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 4. Vectores desde Cero: Flechas y Pitágoras (3° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Escalares vs. Vectores y Suma en 1D",
        "kidSummary": "Un escalar solo necesita un número (masa, tiempo); un vector necesita dirección y sentido (fuerza, velocidad). En la misma línea, igual sentido suma y opuesto resta."
      },
      {
        "order": 2,
        "title": "Vectores Perpendiculares (Resultante 2D)",
        "kidSummary": "Dos vectores perpendiculares (90°) se combinan exactamente con el Teorema de Pitágoras."
      },
      {
        "order": 3,
        "title": "Descomposición Rectangular (Fx y Fy)",
        "kidSummary": "Todo vector inclinado con ángulo $\\\\theta$ respecto a la horizontal se separa en dos componentes perpendiculares: horizontal ($F_x$) y vertical ($F_y$)."
      },
      {
        "order": 4,
        "title": "Suma de Vectores por Componentes",
        "kidSummary": "Cuando varios vectores apuntan en distintas direcciones, primero sumas todas las $F_x$, luego todas las $F_y$, y al final aplicas Pitágoras."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-cinematica": {
    "campId": "camp-fis-cinematica",
    "welcomeTitle": "¡Bienvenido a 5. Cinemática I: MRU (Velocidad Constante)!",
    "kidFriendlyHook": "Distancia vs. desplazamiento, hallar distancia, hallar velocidad/tiempo y factor 3.6. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 5. Cinemática I: MRU (Velocidad Constante) (3° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Posición, Distancia vs. Desplazamiento",
        "kidSummary": "La distancia suma todo el camino recorrido por tus pasos; el desplazamiento solo mira la línea recta desde el punto inicial hasta el punto final."
      },
      {
        "order": 2,
        "title": "MRU: Calcular la Distancia (d = v · t)",
        "kidSummary": "Cuando un móvil avanza siempre a la misma velocidad constante, para saber qué tan lejos llegó solo multiplicas su velocidad por el tiempo."
      },
      {
        "order": 3,
        "title": "MRU: Calcular Velocidad (v = d/t) y Tiempo (t = d/v)",
        "kidSummary": "Si ya sabes la distancia que recorrió el auto, puedes descubrir qué tan rápido iba ($v = d/t$) o cuánto tiempo tardó ($t = d/v$)."
      },
      {
        "order": 4,
        "title": "MRU con Conversión (km/h ↔ m/s)",
        "kidSummary": "Si el velocímetro marca en km/h pero el reloj mide en segundos, primero divide la velocidad entre 3.6 para pasar a m/s y recién aplica $d = v \\\\cdot t$."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-mruv": {
    "campId": "camp-fis-mruv",
    "welcomeTitle": "¡Bienvenido a 6. Cinemática II: MRUV y Aceleración!",
    "kidFriendlyHook": "Qué es acelerar, velocidad final, distancia acelerada (½at²) y frenado. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 6. Cinemática II: MRUV y Aceleración (3° a 4° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "¿Qué es la Aceleración? (a = Δv / t)",
        "kidSummary": "La aceleración mide qué tan rápido cambia tu velocidad. Si un auto acelera a 3 m/s², significa que cada segundo su velocidad aumenta en 3 m/s."
      },
      {
        "order": 2,
        "title": "MRUV: Velocidad Final (vf = v0 + a·t)",
        "kidSummary": "Para hallar la velocidad final, tomas la velocidad con la que empezó ($v_0$) y le sumas el salto de velocidad que ganó ($a \\\\cdot t$)."
      },
      {
        "order": 3,
        "title": "MRUV: Distancia Acelerada (d = v0·t + ½·a·t²)",
        "kidSummary": "Como la velocidad va subiendo cada segundo, no podemos usar $d = v\\\\cdot t$. Usamos la fórmula con $\\\\frac{1}{2}at^2$, y si parte del reposo ($v_0 = 0$) queda súper corta."
      },
      {
        "order": 4,
        "title": "MRUV: Frenado y Desaceleración",
        "kidSummary": "Cuando un auto frena, la aceleración va en contra del movimiento (signo negativo) y su velocidad baja segundo a segundo hasta llegar a $v_f = 0$."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-parabolico": {
    "campId": "camp-fis-parabolico",
    "welcomeTitle": "¡Bienvenido a 7. Cinemática III: Caída Libre y Tiro Vertical!",
    "kidFriendlyHook": "Gravedad g = 10 m/s², tiempo de subida, tiempo de vuelo y altura máxima. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 7. Cinemática III: Caída Libre y Tiro Vertical (4° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Caída Libre (g = 10 m/s²)",
        "kidSummary": "La caída libre es un MRUV vertical donde la aceleración siempre es la gravedad $g = 10\\\\text{ m/s}^2$."
      },
      {
        "order": 2,
        "title": "Tiro Vertical: Tiempo de Subida y Vuelo",
        "kidSummary": "Cuando lanzas una pelota hacia arriba, la gravedad le quita 10 m/s cada segundo hasta que se frena en la cima. Lo que tarda en subir es igual a lo que tarda en bajar."
      },
      {
        "order": 3,
        "title": "Tiro Vertical: Altura Máxima (h máx = v₀² / 2g)",
        "kidSummary": "Para saber qué tan alto llega una pelota lanzada hacia arriba, elevas su velocidad inicial al cuadrado y la divides entre el doble de la gravedad ($2g = 20$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-tiro-parabolico": {
    "campId": "camp-fis-tiro-parabolico",
    "welcomeTitle": "¡Bienvenido a 8. Cinemática IV: Movimiento Parabólico!",
    "kidFriendlyHook": "Tiro horizontal desde mesas/aviones y tiro oblicuo con ángulo (vx y vy). La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 8. Cinemática IV: Movimiento Parabólico (4° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Tiro Horizontal (Desde una Mesa o Avión)",
        "kidSummary": "Si una pelota rueda fuera de una mesa, hace dos cosas a la vez: hacia adelante avanza parejo (MRU) y hacia abajo cae por la gravedad."
      },
      {
        "order": 2,
        "title": "Tiro Parabólico Oblicuo (Con Ángulo θ)",
        "kidSummary": "Cuando pateas un balón inclinado con un ángulo $\\\\theta$, primero separas la velocidad en $v_x = v_0\\\\cos\\\\theta$ (para la distancia) y $v_y = v_0\\\\sin\\\\theta$ (para el tiempo y la altura)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-dinamica": {
    "campId": "camp-fis-dinamica",
    "welcomeTitle": "¡Bienvenido a 9. Estática, Leyes de Newton y Plano Inclinado!",
    "kidFriendlyHook": "Equilibrio (ΣF = 0), 2da Ley de Newton (F = m·a), fricción y descomposición en rampas. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 9. Estática, Leyes de Newton y Plano Inclinado (4° a 5° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Estática, Peso y Equilibrio (ΣF = 0)",
        "kidSummary": "En equilibrio, fuerzas hacia arriba = fuerzas hacia abajo y fuerzas a la derecha = fuerzas a la izquierda."
      },
      {
        "order": 2,
        "title": "Segunda Ley de Newton (F = m·a)",
        "kidSummary": "A mayor fuerza neta, mayor aceleración; a mayor masa, más cuesta acelerar."
      },
      {
        "order": 3,
        "title": "Fuerza de Rozamiento (Fricción)",
        "kidSummary": "El rozamiento se opone siempre al deslizamiento y se calcula multiplicando el coeficiente de aspereza ($\\\\mu$) por la fuerza Normal ($N$)."
      },
      {
        "order": 4,
        "title": "Plano Inclinado (Descomposición del Peso)",
        "kidSummary": "En una rampa inclinada ángulo $\\\\theta$, el peso se divide en dos: una parte jala hacia abajo de la rampa ($W\\\\sin\\\\theta$) y otra presiona contra la rampa ($N = W\\\\cos\\\\theta$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-energia": {
    "campId": "camp-fis-energia",
    "welcomeTitle": "¡Bienvenido a 10. Trabajo, Potencia y Energía Mecánica!",
    "kidFriendlyHook": "Trabajo (J), Potencia (W) por separado, Ec/Ep y Conservación de la Energía. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 10. Trabajo, Potencia y Energía Mecánica (4° a 5° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Trabajo Mecánico (W = F · d en Joules)",
        "kidSummary": "En Física realizas trabajo mecánico cuando aplicas una fuerza y logras mover el objeto una distancia ($W = F \\\\cdot d$). Se mide en Joules (J)."
      },
      {
        "order": 2,
        "title": "Potencia Mecánica (P = W / t en Watts)",
        "kidSummary": "La potencia mide qué tan rápido haces un trabajo: divides el trabajo ($W$ en Joules) entre el tiempo ($t$ en segundos). Se mide en Watts (W)."
      },
      {
        "order": 3,
        "title": "Energía Cinética y Potencial (Ec y Ep)",
        "kidSummary": "La energía cinética depende de la velocidad al cuadrado; la potencial depende de la altura."
      },
      {
        "order": 4,
        "title": "Conservación de la Energía Mecánica",
        "kidSummary": "Sin rozamiento, la energía mecánica total se conserva: toda la energía potencial arriba se convierte en energía cinética abajo."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-fluidos-termo": {
    "campId": "camp-fis-fluidos-termo",
    "welcomeTitle": "¡Bienvenido a 11. Fluidos: Densidad, Presión y Pascal!",
    "kidFriendlyHook": "Densidad (ρ = m/V), presión en sólidos, hidrostática (P = ρgh), Pascal y Arquímedes. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 11. Fluidos: Densidad, Presión y Pascal (5° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Densidad (ρ = m/V): ¿Por qué flota o se hunde?",
        "kidSummary": "La densidad te dice qué tan apretada está la masa dentro de un volumen. Si es menos denso que el agua, flota; si es más denso, se hunde."
      },
      {
        "order": 2,
        "title": "Presión en Sólidos (P = F/A)",
        "kidSummary": "La presión mide qué tan concentrada está una fuerza sobre una superficie. A menor área, mayor presión."
      },
      {
        "order": 3,
        "title": "Presión Hidrostática en Líquidos (P = ρgh)",
        "kidSummary": "En agua pura, cada metro de profundidad aumenta la presión en 10 kPa."
      },
      {
        "order": 4,
        "title": "Principio de Pascal y Empuje de Arquímedes",
        "kidSummary": "La presión aplicada a un líquido encerrado se transmite por igual en todas direcciones, permitiendo multiplicar fuerzas en una prensa hidráulica."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-termodinamica": {
    "campId": "camp-fis-termodinamica",
    "welcomeTitle": "¡Bienvenido a 12. Calor, Temperatura y Gases Ideales!",
    "kidFriendlyHook": "Escalas °C ↔ Kelvin, calor sensible (Q = m·c·ΔT) y Leyes de Boyle y Charles. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 12. Calor, Temperatura y Gases Ideales (5° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Escalas Térmicas (Celsius ↔ Kelvin)",
        "kidSummary": "La escala Kelvin siempre es 273 unidades mayor que la escala Celsius."
      },
      {
        "order": 2,
        "title": "Calor Sensible (Q = m·c·ΔT)",
        "kidSummary": "Para calcular el calor absorbido o cedido, multiplica masa por calor específico por el cambio de temperatura ($\\\\Delta T = T_f - T_i$)."
      },
      {
        "order": 3,
        "title": "Leyes de los Gases Ideales (Boyle y Charles)",
        "kidSummary": "En un gas encerrado, si aprietas el volumen (a temperatura constante) la presión sube; si calientas el gas (en Kelvin) el volumen o presión suben."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-fluidos-elec": {
    "campId": "camp-fis-fluidos-elec",
    "welcomeTitle": "¡Bienvenido a 13. Electricidad y Circuitos en Casa!",
    "kidFriendlyHook": "Ley de Coulomb, Ley de Ohm (V = IR), circuitos serie/paralelo y consumo eléctrico en Bs. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 13. Electricidad y Circuitos en Casa (5° a 6° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Carga Eléctrica y Ley de Coulomb",
        "kidSummary": "Cargas de igual signo se repelen y opuestas se atraen. La fuerza eléctrica disminuye con el CUADRADO de la distancia que las separa."
      },
      {
        "order": 2,
        "title": "Ley de Ohm (V = I·R)",
        "kidSummary": "El triángulo V-I-R te permite despejar voltaje, corriente o resistencia en 2 segundos."
      },
      {
        "order": 3,
        "title": "Circuitos en Serie y Paralelo (Req)",
        "kidSummary": "En SERIE las resistencias se suman directo ($R_1 + R_2$). En PARALELO abren caminos alternos y la resistencia total disminuye ($\\\\frac{R_1 R_2}{R_1 + R_2}$)."
      },
      {
        "order": 4,
        "title": "Potencia Eléctrica (P = V·I) y Consumo en Bs.",
        "kidSummary": "La potencia eléctrica en Watts es voltaje por corriente ($P = V\\\\cdot I$). Para saber cuánto pagas en Bs. en tu factura de luz, multiplicas los kWh por el precio del kWh."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-fis-ondas-optica": {
    "campId": "camp-fis-ondas-optica",
    "welcomeTitle": "¡Bienvenido a 14. Ondas, Sonido y Óptica Geométrica!",
    "kidFriendlyHook": "Velocidad de onda (v = λ·f), sonido y Ley de Reflexión en espejos planos. La física explica cómo se mueve el mundo real: desde una pelota en el aire hasta la corriente que carga tu celular.",
    "bigIdeaTitle": "La Gran Idea de 14. Ondas, Sonido y Óptica Geométrica (6° Sec.)",
    "bigIdeaExplanation": "Antes de usar una fórmula, siempre imaginamos qué está pasando en la realidad (fuerzas, velocidades, energía o cargas).",
    "realLifeExamples": [
      "⚽ Entender velocidades, caídas, choques y trayectorias en deportes y juegos.",
      "⚡ Comprender cómo funcionan los circuitos, imanes, la luz y la temperatura en casa.",
      "🧭 Leer gráficos y despejar ecuaciones paso a paso sin enredarte."
    ],
    "whatYouAlreadyKnow": [
      "Saber sumar, restar, multiplicar y dividir con calma.",
      "Imaginar cada problema como una escena real antes de calcular."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Ondas y Sonido (v = λ · f)",
        "kidSummary": "Una onda viaja llevando energía sin llevar materia. Su velocidad depende de qué tan largas son las olas ($\\\\lambda$) y cuántas pasan por segundo ($f$)."
      },
      {
        "order": 2,
        "title": "Óptica Geométrica: Espejos y Reflexión",
        "kidSummary": "En óptica geométrica, todo rayo de luz que rebota en un espejo plano sale con el mismo ángulo con el que entró ($\\theta_i = \\theta_r$) medido desde la línea normal."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-atomo": {
    "campId": "camp-qui-atomo",
    "welcomeTitle": "¡Bienvenido a 1. Materia, Mezclas y Cambios de Estado!",
    "kidFriendlyHook": "Sustancias puras vs. mezclas, estados de la materia y cambios físicos vs. químicos. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 1. Materia, Mezclas y Cambios de Estado (1° a 2° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Sustancias Puras vs. Mezclas (Homogéneas y Heterogéneas)",
        "kidSummary": "Una mezcla homogénea se ve uniforme (1 sola fase, como agua con azúcar disuelta). Una mezcla heterogénea deja ver sus partes (2+ fases, como agua con aceite)."
      },
      {
        "order": 2,
        "title": "Estados de la Materia y Cambios de Estado",
        "kidSummary": "La materia puede estar sólida, líquida o gaseosa. Al calentar o enfriar cambia de estado sin dejar de ser la misma sustancia."
      },
      {
        "order": 3,
        "title": "Cambios Físicos vs. Cambios Químicos",
        "kidSummary": "En un cambio físico cambia la forma o el estado, pero la sustancia sigue siendo la misma. En un cambio químico se forman sustancias nuevas (hay reacción)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-estructura-tabla": {
    "campId": "camp-qui-estructura-tabla",
    "welcomeTitle": "¡Bienvenido a 2. El Átomo, Tabla Periódica y Enlaces!",
    "kidFriendlyHook": "Protones/neutrones (Z, A), grupos/periodos, regla del octeto y enlaces iónico/covalente. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 2. El Átomo, Tabla Periódica y Enlaces (2° a 3° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Estructura Atómica (Z, A y Neutrones)",
        "kidSummary": "El número atómico $Z$ indica los protones; los neutrones se hallan restando $A - Z$."
      },
      {
        "order": 2,
        "title": "Tabla Periódica: Grupos, Periodos y Metales",
        "kidSummary": "La Tabla Periódica ordena los elementos por su número atómico Z. Las filas horizontales son Periodos y las columnas verticales son Grupos."
      },
      {
        "order": 3,
        "title": "Electrones de Valencia y Regla del Octeto",
        "kidSummary": "Los electrones de la última capa (valencia) deciden cómo se combina un átomo. Casi todos los átomos buscan llegar a 8 electrones en su capa externa para estar estables."
      },
      {
        "order": 4,
        "title": "Enlaces Químicos (Iónico, Covalente e Iones)",
        "kidSummary": "Un Metal + No Metal transfieren electrones formando un Enlace Iónico ($\\\\text{NaCl}$). Dos No Metales comparten electrones formando un Enlace Covalente ($\\\\text{H}_2\\\\text{O}$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-inorganica": {
    "campId": "camp-qui-inorganica",
    "welcomeTitle": "¡Bienvenido a 3. Nomenclatura I: Valencias, Óxidos y Bases!",
    "kidFriendlyHook": "Regla del cero, Óxidos Básicos (Metal+O), Anhídridos (No Metal+O) e Hidróxidos (−OH). Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 3. Nomenclatura I: Valencias, Óxidos y Bases (3° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Estados de Oxidación (Valencias) y Regla del Cero",
        "kidSummary": "En toda molécula neutra la suma de cargas es cero. El Hidrógeno casi siempre vale $+1$ y el Oxígeno $-2$."
      },
      {
        "order": 2,
        "title": "Óxidos Básicos (Metal + Oxígeno)",
        "kidSummary": "Un Metal unido al Oxígeno ($-2$) forma un Óxido Básico. Se cruzan las valencias y se simplifican si ambos son pares."
      },
      {
        "order": 3,
        "title": "Óxidos Ácidos / Anhídridos (No Metal + Oxígeno)",
        "kidSummary": "Cuando un No Metal (como Carbono o Azufre) se une al Oxígeno forma un Óxido Ácido o Anhídrido."
      },
      {
        "order": 4,
        "title": "Hidróxidos o Bases (Metal + Grupo −OH)",
        "kidSummary": "Los hidróxidos se reconocen al instante porque terminan en el grupo $(OH)^-$ (hidróxido). Se forman al unir un óxido básico con agua."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-acidos-sales": {
    "campId": "camp-qui-acidos-sales",
    "welcomeTitle": "¡Bienvenido a 4. Nomenclatura II: Ácidos Hidrácidos, Oxácidos y Sales!",
    "kidFriendlyHook": "Ácidos sin oxígeno (HCl), ácidos con oxígeno (H₂SO₄) y sales binarias/oxisales. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 4. Nomenclatura II: Ácidos Hidrácidos, Oxácidos y Sales (3° a 4° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Ácidos Hidrácidos (H + No Metal sin Oxígeno)",
        "kidSummary": "Los ácidos hidrácidos son súper fáciles: llevan Hidrógeno ($+1$) adelante y un No Metal (como Cloro o Azufre) atrás, ¡sin oxígeno!"
      },
      {
        "order": 2,
        "title": "Ácidos Oxácidos (H + No Metal + Oxígeno)",
        "kidSummary": "Los ácidos oxácidos tienen 3 elementos: Hidrógeno adelante, un No Metal en el medio y Oxígeno al final (se forman sumando Anhídrido + Agua)."
      },
      {
        "order": 3,
        "title": "Sales Binarias y Oxisales (NaCl, CaCO₃)",
        "kidSummary": "Las sales nacen cuando el metal reemplaza al hidrógeno de un ácido. Si no tienen oxígeno son Sales Binarias ($\\\\text{NaCl}$, terminan en \"-uro\"); si tienen oxígeno son Oxisales ($\\\\text{CaCO}_3$, terminan en \"-ito/-ato\")."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-reacciones": {
    "campId": "camp-qui-reacciones",
    "welcomeTitle": "¡Bienvenido a 5. Reacciones y Balanceo Químico!",
    "kidFriendlyHook": "Tipos de reacciones, balanceo por tanteo y conservación de la masa (Lavoisier). Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 5. Reacciones y Balanceo Químico (3° a 4° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Tipos de Reacciones Químicas",
        "kidSummary": "Síntesis une dos cosas en una ($A+B\\\\to AB$); descomposición rompe una en varias ($AB\\\\to A+B$); combustión quema con $\\\\text{O}_2$ dando $\\\\text{CO}_2 + \\\\text{H}_2\\\\text{O}$."
      },
      {
        "order": 2,
        "title": "Balanceo de Ecuaciones Químicas por Tanteo",
        "kidSummary": "Para igualar átomos a la izquierda y derecha SOLO cambias los coeficientes grandes de adelante (nunca los subíndices)."
      },
      {
        "order": 3,
        "title": "Ley de Conservación de la Masa (Lavoisier)",
        "kidSummary": "En una reacción química cerrada, la materia no se crea ni se destruye: si reaccionan 12 g de carbono con 32 g de oxígeno, obtienes exactamente 44 g de CO₂."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-estequiometria": {
    "campId": "camp-qui-estequiometria",
    "welcomeTitle": "¡Bienvenido a 6. Estequiometría I: Masa Molar, Moles y Avogadro!",
    "kidFriendlyHook": "Masa molar (g/mol), gramos → moles, moles → gramos y número de Avogadro. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 6. Estequiometría I: Masa Molar, Moles y Avogadro (4° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Masa Molar de Compuestos (g/mol)",
        "kidSummary": "Multiplica la masa atómica de cada elemento por su subíndice y suma los resultados."
      },
      {
        "order": 2,
        "title": "De Gramos a Moles (n = m / M)",
        "kidSummary": "Para saber cuántos moles hay en una muestra en gramos, divides la masa ($m$) entre su Masa Molar ($M$)."
      },
      {
        "order": 3,
        "title": "De Moles a Gramos (m = n · M)",
        "kidSummary": "Si ya conoces cuántos moles tienes ($n$) y quieres saber cuántos gramos pesan en la balanza, multiplicas los moles por la Masa Molar ($M$)."
      },
      {
        "order": 4,
        "title": "Número de Avogadro (6.02 × 10²³ Partículas)",
        "kidSummary": "Así como 1 docena siempre tiene 12 cosas, 1 mol siempre tiene $6.02 \\\\times 10^{23}$ partículas (átomos o moléculas)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-estequiometria-reacciones": {
    "campId": "camp-qui-estequiometria-reacciones",
    "welcomeTitle": "¡Bienvenido a 7. Estequiometría II: Mol–Mol, Masa–Masa y Limitante!",
    "kidFriendlyHook": "Proporción mol–mol, cálculos gramo–gramo paso a paso y reactivo limitante. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 7. Estequiometría II: Mol–Mol, Masa–Masa y Limitante (4° a 5° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Relaciones Estequiométricas Mol–Mol",
        "kidSummary": "Los coeficientes grandes de una ecuación balanceada indican la proporción exacta en moles."
      },
      {
        "order": 2,
        "title": "Estequiometría Gramo–Gramo (Masa–Masa)",
        "kidSummary": "Nunca compares gramos directo con coeficientes. Sigue 3 pasos verticales: 1) pasa gramos A a moles A, 2) usa la proporción mol–mol, 3) pasa moles B a gramos B."
      },
      {
        "order": 3,
        "title": "Reactivo Limitante y Reactivo en Exceso",
        "kidSummary": "El reactivo limitante es el que se acaba primero y detiene la reacción (decide cuánto producto se forma). El que sobra es el reactivo en exceso."
      },
      {
        "order": 4,
        "title": "Volumen Molar de Gases en CNPT (22.4 L/mol)",
        "kidSummary": "En Condiciones Normales de Presión y Temperatura (0 °C y 1 atm), exactamente 1 mol de cualquier gas ocupa 22.4 Litros."
      },
      {
        "order": 5,
        "title": "Rendimiento Porcentual y Pureza de Reactivos",
        "kidSummary": "En la vida real casi nunca se obtiene el 100% teórico por pérdidas. El rendimiento porcentual mide qué tan eficiente fue tu reacción."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-soluciones": {
    "campId": "camp-qui-soluciones",
    "welcomeTitle": "¡Bienvenido a 8. Soluciones, Porcentaje y Molaridad!",
    "kidFriendlyHook": "Soluto y solvente (% m/m), concentración molar (M = n/V) y diluciones (C₁V₁ = C₂V₂). Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 8. Soluciones, Porcentaje y Molaridad (4° a 5° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Soluto, Solvente y Porcentaje en Masa (% m/m)",
        "kidSummary": "El soluto es lo que está en menor cantidad y se disuelve (como el azúcar); el solvente es el que disuelve (como el agua). El % m/m compara masa de soluto entre masa total de solución."
      },
      {
        "order": 2,
        "title": "Concentración Molar / Molaridad (M = n / V)",
        "kidSummary": "Para hallar la molaridad divide los moles de soluto entre los Litros de solución. Si el volumen está en mL, divide entre 1000 primero."
      },
      {
        "order": 3,
        "title": "Diluciones (C₁ · V₁ = C₂ · V₂)",
        "kidSummary": "Cuando agregas agua a un jugo concentrado, la cantidad de azúcar (soluto) no cambia; solo aumenta el volumen total y baja la concentración."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-gases-ph": {
    "campId": "camp-qui-gases-ph",
    "welcomeTitle": "¡Bienvenido a 9. Leyes de los Gases Ideales!",
    "kidFriendlyHook": "Ley de Boyle (P–V), Ley de Charles (V–T en Kelvin) y ecuación PV = nRT. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 9. Leyes de los Gases Ideales (5° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Ley de Boyle (P₁ · V₁ = P₂ · V₂)",
        "kidSummary": "Si aprietas el volumen de un gas a la mitad (manteniendo temperatura fija), la presión se duplica."
      },
      {
        "order": 2,
        "title": "Ley de Charles (V₁ / T₁ = V₂ / T₂ en Kelvin)",
        "kidSummary": "A presión constante, si calientas un gas (sube su temperatura en Kelvin), su volumen aumenta en la misma proporción."
      },
      {
        "order": 3,
        "title": "Ecuación General de Gases Ideales (PV = nRT)",
        "kidSummary": "La ecuación $PV = nRT$ relaciona presión, volumen, moles y temperatura absoluta ($T$ en Kelvin, con $R = 0.082$)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-acidos-ph": {
    "campId": "camp-qui-acidos-ph",
    "welcomeTitle": "¡Bienvenido a 10. Ácidos, Bases, pH y Neutralización!",
    "kidFriendlyHook": "Escala de pH (0–14), relación pH + pOH = 14 y neutralización Ácido + Base → Sal + Agua. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 10. Ácidos, Bases, pH y Neutralización (5° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Escala de pH (0 a 14): Ácidos, Neutros y Bases",
        "kidSummary": "La escala de pH va de 0 a 14: menor que 7 es ÁCIDO (como el limón), exactamente 7 es NEUTRO (agua pura) y mayor que 7 es BASE o alcalino (como el jabón)."
      },
      {
        "order": 2,
        "title": "Cálculo de pH y pOH (pH + pOH = 14)",
        "kidSummary": "El pH y el pOH son dos caras de la misma moneda: juntos siempre suman exactamente 14."
      },
      {
        "order": 3,
        "title": "Neutralización Ácido–Base",
        "kidSummary": "Al mezclar un ácido con una base se neutralizan entre sí, formando siempre una Sal y Agua."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-organica-fisico": {
    "campId": "camp-qui-organica-fisico",
    "welcomeTitle": "¡Bienvenido a 11. Química Orgánica: Carbono e Hidrocarburos!",
    "kidFriendlyHook": "Tetravalencia y prefijos IUPAC, alcanos, alquenos/alquinos y fórmulas semidesarrolladas. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 11. Química Orgánica: Carbono e Hidrocarburos (5° a 6° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "El Carbono (4 Enlaces) y Prefijos IUPAC",
        "kidSummary": "El Carbono siempre forma 4 enlaces (tetravalencia). Los nombres empiezan según el número de carbonos: 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent."
      },
      {
        "order": 2,
        "title": "Alcanos (CₙH₂ₙ₊₂): Enlaces Simples",
        "kidSummary": "Los Alcanos tienen solo enlaces simples y terminan en \"-ano\". Para saber cuántos hidrógenos tienen, multiplicas los carbonos por 2 y sumas 2."
      },
      {
        "order": 3,
        "title": "Alquenos (CₙH₂ₙ) y Alquinos (CₙH₂ₙ₋₂)",
        "kidSummary": "Los Alquenos tienen al menos un enlace DOBLE y usan $\\\\text{C}_n\\\\text{H}_{2n}$. Los Alquinos tienen un enlace TRIPLE y usan $\\\\text{C}_n\\\\text{H}_{2n-2}$."
      },
      {
        "order": 4,
        "title": "Fórmulas Moleculares vs. Semidesarrolladas",
        "kidSummary": "En una cadena semidesarrollada ($\\\\text{CH}_3 - \\\\text{CH}_2 - \\\\text{CH}_3$), cada carbono completa sus 4 enlaces sumando los guiones que lo rodean más sus hidrógenos."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-qui-grupos-bio": {
    "campId": "camp-qui-grupos-bio",
    "welcomeTitle": "¡Bienvenido a 12. Grupos Funcionales y Biomoléculas!",
    "kidFriendlyHook": "Alcoholes (−OH), aldehídos/cetonas, ácidos carboxílicos (−COOH) y biomoléculas. Todo lo que tocas, respiras o comes está hecho de átomos y moléculas. Aquí descubres cómo se combinan sin magia ni confusión.",
    "bigIdeaTitle": "La Gran Idea de 12. Grupos Funcionales y Biomoléculas (6° Sec.)",
    "bigIdeaExplanation": "La química es como armar piezas de LEGO invisibles: si conoces las reglas de unión y conteo, cualquier fórmula y reacción tiene sentido.",
    "realLifeExamples": [
      "🧪 Entender etiquetas, mezclas, acidez (pH) y reacciones de la vida diaria.",
      "⚗️ Nombrar compuestos y balancear ecuaciones químicas paso a paso.",
      "🔬 Conectar la tabla periódica con materiales que usas todos los días."
    ],
    "whatYouAlreadyKnow": [
      "Manejar operaciones básicas y proporciones simples.",
      "Ir paso a paso: primero el átomo, luego el enlace y después la reacción."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Alcoholes (−OH) y Éteres (−O−)",
        "kidSummary": "Un Alcohol lleva el grupo $-\\\\text{OH}$ pegado a un carbono y su nombre termina en \"-ol\" (como el Etanol). Un Éter tiene un oxígeno puente en el medio ($-\\\\text{O}-$)."
      },
      {
        "order": 2,
        "title": "Aldehídos (−CHO) y Cetonas (−CO−)",
        "kidSummary": "Los Aldehídos llevan $-\\\\text{CHO}$ en la punta (-al) y las Cetonas llevan $-\\\\text{CO}-$ en el medio de la cadena (-ona, como la acetona)."
      },
      {
        "order": 3,
        "title": "Ácidos Carboxílicos (−COOH) y Ésteres",
        "kidSummary": "Los Ácidos Carboxílicos llevan $-\\\\text{COOH}$ al final (-oico, como el vinagre). Al reaccionar con alcoholes forman Ésteres ($-\\\\text{COO}-$), que dan el olor a frutas."
      },
      {
        "order": 4,
        "title": "Biomoléculas Orgánicas (Glúcidos, Lípidos y Proteínas)",
        "kidSummary": "Glúcidos dan energía rápida (glucosa); Lípidos dan reserva energética (ácidos grasos); Proteínas forman tejidos y enzimas (aminoácidos)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-ecologia": {
    "campId": "camp-bio-ecologia",
    "welcomeTitle": "¡Bienvenido a 1. Ecología, Taxonomía y Evolución!",
    "kidFriendlyHook": "Niveles de organización biológica, cadenas tróficas, los 5 reinos y Selección Natural (Darwin). Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 1. Ecología, Taxonomía y Evolución (1° a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Niveles de Organización Biológica",
        "kidSummary": "La vida se organiza jerárquicamente desde lo microscópico hasta lo global: Célula → Tejido → Órgano → Sistema → Organismo → Población → Comunidad → Ecosistema."
      },
      {
        "order": 2,
        "title": "Ecología y Cadenas Tróficas",
        "kidSummary": "Toda cadena comienza en los productores (plantas) y se cierra con los descomponedores (hongos y bacterias)."
      },
      {
        "order": 3,
        "title": "Taxonomía y los 5 Reinos de la Vida",
        "kidSummary": "Los seres vivos se clasifican en 5 reinos según su tipo de célula y nutrición, y cada especie tiene un nombre científico binomial (*Género especie*)."
      },
      {
        "order": 4,
        "title": "Evolución y Selección Natural (Darwin)",
        "kidSummary": "La Selección Natural favorece la supervivencia y reproducción de los individuos con variaciones heredables mejor adaptadas a su entorno."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-escolar": {
    "campId": "camp-bio-escolar",
    "welcomeTitle": "¡Bienvenido a 2. Biología Celular, Membrana y Bioenergética!",
    "kidFriendlyHook": "Célula procariota vs. eucariota, organelos, membrana/transporte y fotosíntesis/ATP. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 2. Biología Celular, Membrana y Bioenergética (2° a 4° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Célula Procariota vs. Eucariota (Animal y Vegetal)",
        "kidSummary": "Las células procariotas (bacterias) no tienen núcleo definido; las eucariotas (animales, plantas, hongos) sí guardan su ADN dentro de un núcleo con membrana."
      },
      {
        "order": 2,
        "title": "La Célula y sus Organelos",
        "kidSummary": "Cada organelo cumple un oficio único: mitocondria produce ATP, ribosoma fabrica proteínas."
      },
      {
        "order": 3,
        "title": "Membrana Celular y Transporte (Pasivo vs. Activo)",
        "kidSummary": "La membrana celular regula lo que entra y sale. El transporte pasivo (difusión y ósmosis) NO gasta ATP; el transporte activo SÍ gasta ATP para ir contra corriente."
      },
      {
        "order": 4,
        "title": "Bioenergética (Fotosíntesis y ATP)",
        "kidSummary": "La fotosíntesis guarda energía solar en glucosa (cloroplasto); la respiración libera ATP (mitocondria)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-reproduccion": {
    "campId": "camp-bio-reproduccion",
    "welcomeTitle": "¡Bienvenido a 3. División Celular y Reproducción!",
    "kidFriendlyHook": "Mitosis, meiosis (gametos 2n → n) y reproducción asexual vs. sexual. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 3. División Celular y Reproducción (3° a 4° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Mitosis: División de Células del Cuerpo",
        "kidSummary": "La mitosis permite crecer y reparar heridas: 1 célula madre (46 cromosomas) se divide en 2 células hijas idénticas (46 cromosomas cada una)."
      },
      {
        "order": 2,
        "title": "Meiosis y Gametos (2n → n)",
        "kidSummary": "La meiosis realiza 2 divisiones seguidas para producir 4 gametos haploides ($n = 23$) con variabilidad genética."
      },
      {
        "order": 3,
        "title": "Reproducción Asexual vs. Sexual",
        "kidSummary": "En la reproducción asexual interviene 1 solo progenitor creando clones; en la sexual se unen dos gametos ($n + n = 2n$) dando variabilidad."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-genetica-anat": {
    "campId": "camp-bio-genetica-anat",
    "welcomeTitle": "¡Bienvenido a 4. Genética y Biología Molecular!",
    "kidFriendlyHook": "ADN, genes y cromosomas (2n/n), transcripción a ARN, Cuadro de Punnett y herencia ABO/sexual. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 4. Genética y Biología Molecular (4° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "ADN, Genes y Cromosomas (2n vs. n)",
        "kidSummary": "El ADN guarda la información genética organizado en genes y cromosomas. Las células del cuerpo son diploides ($2n = 46$) y los gametos son haploides ($n = 23$)."
      },
      {
        "order": 2,
        "title": "ADN y Transcripción a ARN",
        "kidSummary": "En el ARN no existe Timina (T): siempre se reemplaza por Uracilo (U)."
      },
      {
        "order": 3,
        "title": "Genética Mendeliana (Cuadro de Punnett)",
        "kidSummary": "Un alelo dominante (A) se expresa incluso en heterocigotos (Aa); el recesivo solo en (aa)."
      },
      {
        "order": 4,
        "title": "Herencia Humana: Grupos ABO y Cromosomas Sexuales",
        "kidSummary": "No toda herencia es dominante/recesiva simple: en el grupo sanguíneo AB ambos alelos se expresan juntos (codominancia), y el par XX/XY define el sexo biológico."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-anatomia": {
    "campId": "camp-bio-anatomia",
    "welcomeTitle": "¡Bienvenido a 5. Anatomía I: Huesos, Circulación y Digestión!",
    "kidFriendlyHook": "Osteología (huesos), sistemas circulatorio/respiratorio y digestivo/excretor (nefrona). Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 5. Anatomía I: Huesos, Circulación y Digestión (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Sistema Osteomuscular (Huesos Clave)",
        "kidSummary": "El esqueleto humano adulto tiene 206 huesos que protegen órganos vitales, sostienen el cuerpo y permiten el movimiento junto a los músculos."
      },
      {
        "order": 2,
        "title": "Sistemas Circulatorio y Respiratorio",
        "kidSummary": "El sistema respiratorio capta oxígeno en los alvéolos y el circulatorio lo bombea mediante el corazón a todas las células del cuerpo."
      },
      {
        "order": 3,
        "title": "Sistemas Digestivo y Excretor",
        "kidSummary": "El intestino delgado absorbe los nutrientes hacia la sangre y los riñones (mediante millones de nefronas) filtran los desechos formando la orina."
      },
      {
        "order": 4,
        "title": "Sistema Muscular y Articulaciones",
        "kidSummary": "Actina y miosina en el sarcómero, tendones (músculo-hueso) y ligamentos (hueso-hueso)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-sistemas-control": {
    "campId": "camp-bio-sistemas-control",
    "welcomeTitle": "¡Bienvenido a 6. Anatomía II: Control Nervioso, Endocrino e Inmune!",
    "kidFriendlyHook": "Neurona y sinapsis, hormonas y glándulas, y defensas del sistema inmunológico. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 6. Anatomía II: Control Nervioso, Endocrino e Inmune (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Sistema Nervioso: Neurona y Sinapsis",
        "kidSummary": "La neurona recibe señales por las dendritas, las conduce por el axón y las transmite a otra neurona mediante la sinapsis."
      },
      {
        "order": 2,
        "title": "Sistema Endocrino: Glándulas y Hormonas",
        "kidSummary": "Las glándulas endocrinas liberan hormonas a la sangre: el páncreas produce insulina (baja el azúcar), la tiroides produce tiroxina y las suprarrenales adrenalina."
      },
      {
        "order": 3,
        "title": "Sistema Inmunológico: Anticuerpos y Vacunas",
        "kidSummary": "Los glóbulos blancos (linfocitos) reconocen antígenos invasores y fabrican anticuerpos. Las vacunas entrenan la memoria inmunitaria sin enfermarnos."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-botanica-micro": {
    "campId": "camp-bio-botanica-micro",
    "welcomeTitle": "¡Bienvenido a 7. Botánica, Hongos y Microbiología (Virus vs. Bacterias)!",
    "kidFriendlyHook": "Xilema y floema, flor y polinización, reino Fungi/Protistas y virus vs. bacterias. Descubre cómo viven las plantas, los hongos y los microbios.",
    "bigIdeaTitle": "La Gran Idea de 7. Botánica, Hongos y Microbiología (3° a 5° Sec.)",
    "bigIdeaExplanation": "Cada reino tiene su propia estrategia de vida: las plantas fabrican su alimento, los hongos reciclan y los virus ni siquiera tienen célula.",
    "realLifeExamples": [
      "🌿 Entender cómo sube el agua en un árbol y cómo nacen las frutas de las flores.",
      "🍄 Saber por qué un hongo no es una planta y cómo fermenta la levadura.",
      "🦠 Comprender por qué los antibióticos matan bacterias pero nunca virus."
    ],
    "whatYouAlreadyKnow": [
      "Diferenciar célula eucariota y procariota.",
      "Curiosidad por la naturaleza y el mundo microscópico."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Botánica: Raíz, Hoja, Xilema y Floema",
        "kidSummary": "El xilema sube agua y sales minerales desde la raíz y el floema reparte la glucosa."
      },
      {
        "order": 2,
        "title": "Reproducción Vegetal: Flor, Polinización y Fruto",
        "kidSummary": "Estambre (polen) y pistilo (óvulos): el óvulo forma la semilla y el ovario el fruto."
      },
      {
        "order": 3,
        "title": "Reino Fungi y Protistas (Algas y Protozoos)",
        "kidSummary": "Hongos heterótrofos con pared de quitina (hifas/levaduras) y protistas eucariotas simples."
      },
      {
        "order": 4,
        "title": "Microbiología: Virus vs. Bacterias y Antibióticos",
        "kidSummary": "Bacterias son células vivas (antibióticos); virus son acelulares (se previenen con vacunas)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-bio-bioquimica-salud": {
    "campId": "camp-bio-bioquimica-salud",
    "welcomeTitle": "¡Bienvenido a 8. Bioquímica, Biotecnología y Salud Pública!",
    "kidFriendlyHook": "Biomoléculas y enzimas, ciclo celular y traducción, PCR/CRISPR y vectores de salud. El puente directo hacia ciencias de la salud y exámenes preuniversitarios.",
    "bigIdeaTitle": "La Gran Idea de 8. Bioquímica, Biotecnología y Salud Pública (5° a 6° Sec.)",
    "bigIdeaExplanation": "Conectamos la química de la célula (proteínas, ADN) con la medicina moderna (PCR, CRISPR, vacunas y salud pública).",
    "realLifeExamples": [
      "🧬 Entender cómo funcionan las pruebas PCR, la insulina transgénica y CRISPR.",
      "🍎 Conocer los ladrillos de la nutrición (carbohidratos, lípidos, proteínas).",
      "🦟 Prevenir enfermedades endémicas como Dengue (Aedes) y Chagas (vinchuca)."
    ],
    "whatYouAlreadyKnow": [
      "Bases de ADN, ARN, mitosis y sistema inmune.",
      "Ganas de dominar la biología a nivel preuniversitario."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Biomoléculas: Carbohidratos, Lípidos, Proteínas y Enzimas",
        "kidSummary": "Los monómeros de la vida (glucosa, ácidos grasos, aminoácidos, nucleótidos) y las enzimas."
      },
      {
        "order": 2,
        "title": "Ciclo Celular (Fase S) y Traducción de Proteínas",
        "kidSummary": "Duplicación del ADN en Fase S y lectura de codones (AUG) en el ribosoma."
      },
      {
        "order": 3,
        "title": "Biotecnología: PCR, Transgénicos y CRISPR",
        "kidSummary": "PCR amplifica ADN, transgénicos producen insulina y CRISPR edita genes."
      },
      {
        "order": 4,
        "title": "Salud Pública: Vectores, Nutrición y Vacunas vs. Sueros",
        "kidSummary": "Dengue (Aedes), Chagas (vinchuca), Vitamina D, anemia y vacuna vs. suero."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-ortografia": {
    "campId": "camp-leng-ortografia",
    "welcomeTitle": "¡Bienvenido a 1. Sílabas, Tildación y Diacrítica!",
    "kidFriendlyHook": "Diptongo/hiato, agudas/graves/esdrújulas, tildación especial (monosílabos, -mente) y tilde diacrítica. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 1. Sílabas, Tildación y Diacrítica (1° a 4° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Sílabas, Diptongo, Triptongo e Hiato",
        "kidSummary": "Las vocales se dividen en abiertas (a, e, o) y cerradas (i, u). El diptongo y el triptongo las mantienen unidas en una sílaba; el hiato las separa en sílabas distintas."
      },
      {
        "order": 2,
        "title": "Agudas, Graves, Esdrújulas y Sobresdrújulas",
        "kidSummary": "Identifica primero la sílaba con mayor fuerza (tónica) de derecha a izquierda: última = aguda, penúltima = grave, antepenúltima = esdrújula, anterior = sobresdrújula."
      },
      {
        "order": 3,
        "title": "Tildación Especial: Hiato, Monosílabos y -mente",
        "kidSummary": "El hiato acentual (í/ú junto a a/e/o) siempre lleva tilde. Los monosílabos (fue, fui, dio, vio, fe) nunca llevan tilde salvo los diacríticos. Los adverbios en -mente conservan la tilde del adjetivo original."
      },
      {
        "order": 4,
        "title": "Tilde Diacrítica (tú/tu, él/el, sí/si, aún/aun, qué/que)",
        "kidSummary": "La tilde diacrítica distingue palabras que se escriben igual pero cumplen funciones gramaticales distintas, incluidos interrogativos/exclamativos (qué, quién, cuándo, dónde, cómo)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-grafemas-puntuacion": {
    "campId": "camp-leng-grafemas-puntuacion",
    "welcomeTitle": "¡Bienvenido a 2. Ortografía de Letras y Homófonos!",
    "kidFriendlyHook": "Reglas B/V, C/S/Z/X, G/J/H/R/RR/LL/Y, homófonos trampa y palabras juntas o separadas (porque/sino). Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 2. Ortografía de Letras y Homófonos (2° a 4° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Uso de B y V (mb/nv, -aba, -bilidad, estuve/tuve)",
        "kidSummary": "Se escribe B después de M (cambio), antes de consonante (brazo, blanco), en terminaciones -aba del pasado (cantaba) y -bilidad (amabilidad). Se escribe V después de N (invierno), en -ívoro y en pretéritos estuve, anduve, tuve."
      },
      {
        "order": 2,
        "title": "Uso de C, S, Z y X (-ción/-sión, -ez/-eza, plurales)",
        "kidSummary": "Si una palabra deriva de otra con -to/-tor/-do/-dor lleva -ción (canción/cantor); si deriva de -so/-sor/-sivo lleva -sión (decisión/decisivo). Las palabras terminadas en Z cambian a C en plural (lápiz → lápices)."
      },
      {
        "order": 3,
        "title": "Uso de G, J, H, LL/Y y R/RR",
        "kidSummary": "Verbos en -ger/-gir llevan G (proteger, dirigir; excepto tejer/crujir). Terminaciones -aje/-eje llevan J (viaje, garaje). Llevan H los inicios hie-, hue-, hum- (hielo, huevo, humo). Se escribe RR solo entre vocales para sonido fuerte (perro vs. pero)."
      },
      {
        "order": 4,
        "title": "Homófonos Trampa (hay/ahí/ay, a ver/haber, has/haz, vaya/valla)",
        "kidSummary": "Reemplaza la palabra por su equivalente: \"hay\" = existe, \"ahí\" = allí, \"a ver\" = a mirar, \"haber\" = existir/auxiliar, \"has\" = tú hiciste (tener), \"haz\" = orden de hacer o manojo, \"vaya\" = verbo ir, \"valla\" = cerco/cartel."
      },
      {
        "order": 5,
        "title": "Palabras Juntas o Separadas (porque/por qué/porqué, sino/si no)",
        "kidSummary": "\"Por qué\" pregunta; \"porque\" responde/explica; \"el porqué\" es sustantivo (= el motivo); \"por que\" equivale a \"por el cual\". \"Sino\" une ideas opuestas (= pero sí); \"si no\" expresa condición negativa."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-puntuacion-estilo": {
    "campId": "camp-leng-puntuacion-estilo",
    "welcomeTitle": "¡Bienvenido a 3. Puntuación, Mayúsculas y Abreviaturas!",
    "kidFriendlyHook": "Coma/punto/punto y coma, dos puntos/comillas/raya, mayúsculas vs. minúsculas, siglas y números. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 3. Puntuación, Mayúsculas y Abreviaturas (2° a 5° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Coma, Punto y Punto y Coma",
        "kidSummary": "La coma separa enumeraciones, vocativos (llamar a alguien) y aclaraciones (entre dos comas). El punto y coma separa elementos largos que ya tienen comas o ideas muy ligadas. El punto cierra oraciones y párrafos."
      },
      {
        "order": 2,
        "title": "Dos Puntos, Comillas, Paréntesis y Raya",
        "kidSummary": "Los dos puntos anuncian una lista, cita textual o explicación (tras saludo de carta: \"Querida mamá:\"). Las comillas encierran citas exactas, apodos o ironías. Los paréntesis añaden datos aclaratorios (fechas, siglas). La raya (—) abre diálogos."
      },
      {
        "order": 3,
        "title": "Mayúsculas, Minúsculas y Signos ¿? ¡!",
        "kidSummary": "Llevan mayúscula los nombres propios (Bolivia, La Paz, Mateo), instituciones y el inicio de oración. Van en minúscula los días de la semana, meses, estaciones, gentilicios e idiomas. En español siempre se abren ¿ y ¡."
      },
      {
        "order": 4,
        "title": "Abreviaturas, Siglas, Acrónimos y Números",
        "kidSummary": "Las abreviaturas llevan punto y tilde si conservan la vocal tónica (pág., Ud., Atte.). Los símbolos (Bs, km, kg, h) NO llevan punto ni plural. Las siglas van en mayúsculas sin puntos (ONU, UMSA) y no llevan plural gráfico (\"las ONG\", no \"las ONGs\")."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-gramatica": {
    "campId": "camp-leng-gramatica",
    "welcomeTitle": "¡Bienvenido a 4. Gramática I: Sustantivo, Adjetivo y Pronombre!",
    "kidFriendlyHook": "Sustantivo y artículo, adjetivo calificativo y grados, determinantes y pronombres personales/posesivos/relativos. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 4. Gramática I: Sustantivo, Adjetivo y Pronombre (2° a 5° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Sustantivo y Artículo (Género, Número y Tipos)",
        "kidSummary": "El sustantivo nombra personas, lugares, objetos o ideas (propio, común, concreto, abstracto, colectivo). El artículo (el, la, los, las, un, una) lo presenta y concuerda con él. Sustantivos femeninos que empiezan con \"a\" tónica usan \"el\" en singular (\"el agua fría\")."
      },
      {
        "order": 2,
        "title": "El Adjetivo Calificativo, Grados y Apócope",
        "kidSummary": "El adjetivo califica al sustantivo y concuerda con él en género y número. Tiene tres grados: positivo (\"alto\"), comparativo (\"más alto que\") y superlativo (\"altísimo / muy alto\"). Algunos se acortan (apócope) delante de un sustantivo masculino singular: \"buen día\", \"gran libro\"."
      },
      {
        "order": 3,
        "title": "Determinantes: Demostrativos, Posesivos y Numerales",
        "kidSummary": "Los determinantes SIEMPRE acompañan a un sustantivo: demostrativos (este, ese, aquel), posesivos (mi, tu, su, nuestro), indefinidos (algún, mucho, varios) y numerales: cardinales (uno, dos), ordinales (primero, undécimo) y partitivos/fraccionarios (onceavo = 1/11)."
      },
      {
        "order": 4,
        "title": "Pronombres Personales, Posesivos y Relativos",
        "kidSummary": "El pronombre sustituye al sustantivo: personales tónicos (yo, tú, él, nosotros, conmigo, contigo, consigo) y átonos (me, te, se, lo, la, le, nos), posesivos (\"el mío\"), demostrativos (\"eso es justo\"). Ojo: \"mí\" y \"tú\" pronombre llevan tilde; \"ti\" nunca."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-verbos": {
    "campId": "camp-leng-verbos",
    "welcomeTitle": "¡Bienvenido a 5. Gramática II: El Verbo, Adverbio y Nexos!",
    "kidFriendlyHook": "Tiempos verbales, modos (Indicativo/Subjuntivo/Imperativo), verboides, adverbios invariables, preposiciones y conjunciones. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 5. Gramática II: El Verbo, Adverbio y Nexos (2° a 5° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "El Verbo: Persona, Número y Tiempos Verbales",
        "kidSummary": "El verbo tiene raíz (lexema) y desinencia (persona, número, tiempo). Distingue tiempos simples (canto, canté, cantaba, cantaré, cantaría) y compuestos con \"haber\" (he cantado, había cantado). El pretérito perfecto simple (\"canté\") indica acción terminada; el imperfecto (\"cantaba\") indica acción habitual o en curso."
      },
      {
        "order": 2,
        "title": "Modos Verbales (Indicativo, Subjuntivo, Imperativo) e Irregulares",
        "kidSummary": "Indicativo expresa hechos reales (\"estudia\"); Subjuntivo expresa deseo o duda (\"ojalá estudie\"); Imperativo da órdenes (\"¡estudia!\"). Los verbos irregulares cambian su raíz o terminación al conjugarse (caber → quepo, satisfacer → satisfizo, andar → anduve)."
      },
      {
        "order": 3,
        "title": "Los Verboides: Infinitivo, Gerundio y Participio",
        "kidSummary": "Los verboides NO tienen persona ni tiempo: Infinitivo (-ar, -er, -ir, funciona como sustantivo: \"leer es bueno\"), Gerundio (-ando, -iendo, indica acción simultánea o previa) y Participio (-ado, -ido, -to, -so, -cho, funciona como adjetivo o forma tiempos compuestos)."
      },
      {
        "order": 4,
        "title": "El Adverbio (Lugar, Tiempo, Modo, Cantidad, Duda)",
        "kidSummary": "El adverbio modifica a un verbo, adjetivo u otro adverbio y NUNCA cambia de género ni número. Clases: lugar (aquí, lejos), tiempo (hoy, aún), modo (bien, rápido, así), cantidad (muy, bastante, medio, poco), afirmación/negación (sí, jamás) y duda (quizás, tal vez)."
      },
      {
        "order": 5,
        "title": "Preposiciones, Conjunciones e Interjecciones",
        "kidSummary": "Las preposiciones (a, ante, bajo, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, sobre, tras) subordinan términos. Las conjunciones (y/e, ni, o/u, pero, porque, aunque) unen palabras u oraciones. Usa \"e\" ante \"i/hi\" (\"padre e hijo\") y \"u\" ante \"o/ho\" (\"siete u ocho\")."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-sintaxis-base": {
    "campId": "camp-leng-sintaxis-base",
    "welcomeTitle": "¡Bienvenido a 6. Gramática III: Concordancia y Oración Simple!",
    "kidFriendlyHook": "Concordancia nominal/verbal, sujeto (expreso/tácito/compuesto), predicado nominal vs. verbal, voz pasiva y OD/OI/CC. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 6. Gramática III: Concordancia y Oración Simple (3° a 6° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Concordancia Nominal y Verbal (Casos Trampa)",
        "kidSummary": "El verbo \"haber\" como impersonal (existencia) SIEMPRE va en singular: \"hubo muchos errores\", \"habrá premios\" (jamás \"hubieron\" ni \"habrán\"). Igual \"hacer\" con tiempo o clima (\"hace dos años\", no \"hacen\"). Con un sustantivo colectivo singular (\"la gente\", \"el grupo\"), el verbo va en singular."
      },
      {
        "order": 2,
        "title": "Sujeto (Expreso, Tácito, Compuesto) y Predicado",
        "kidSummary": "Ubica primero el verbo conjugado y pregunta \"¿Quién o quiénes?\". El sujeto puede estar escrito (expreso), sobrentendido (tácito: \"Comimos salteñas\" → Nosotros) o tener dos o más núcleos (compuesto: \"Mateo y Sofía estudian\")."
      },
      {
        "order": 3,
        "title": "Predicado Nominal vs. Verbal y Voz Pasiva",
        "kidSummary": "El Predicado Nominal usa un verbo copulativo (ser, estar, parecer) + un Atributo (\"Mateo es estudioso\"). El Predicado Verbal usa cualquier otro verbo con acción (\"Mateo lee un libro\"). En Voz Activa el sujeto realiza la acción; en Voz Pasiva el sujeto la recibe (\"El libro fue leído por Mateo\")."
      },
      {
        "order": 4,
        "title": "Complementos del Verbo: OD, OI y Circunstanciales",
        "kidSummary": "El Objeto Directo (OD) recibe directamente la acción (se reemplaza por lo, la, los, las). El Objeto Indirecto (OI) indica el destinatario (se reemplaza por le, les). Los Complementos Circunstanciales (CC) responden a dónde, cuándo, cómo, cuánto."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-sintaxis": {
    "campId": "camp-leng-sintaxis",
    "welcomeTitle": "¡Bienvenido a 7. Gramática IV: Oración Compuesta y Subordinación!",
    "kidFriendlyHook": "Oración simple vs. coordinada, yuxtapuestas, subordinadas sustantivas/adjetivas (cuyo) y subordinadas adverbiales. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 7. Gramática IV: Oración Compuesta y Subordinación (4° a 6° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Oración Simple vs. Compuesta Coordinada",
        "kidSummary": "Una oración simple tiene 1 verbo conjugado. Una compuesta coordinada une 2 o más verbos independientes mediante nexos: copulativos (y, e, ni), adversativos (pero, mas, sin embargo) o disyuntivos (o, u)."
      },
      {
        "order": 2,
        "title": "Oraciones Yuxtapuestas (Sin Nexo, con Puntuación)",
        "kidSummary": "La oración compuesta yuxtapuesta une dos o más proposiciones con igual jerarquía SIN usar palabras de enlace (como \"y\", \"pero\" o \"porque\"), separándolas únicamente por coma (,), punto y coma (;) o dos puntos (:)."
      },
      {
        "order": 3,
        "title": "Oración Subordinada Sustantiva y Adjetiva (Relativos)",
        "kidSummary": "En la subordinada sustantiva una proposición funciona como sujeto u objeto (\"Quiero [que vengas]\" = \"Quiero ESO\"). En la subordinada adjetiva funciona como adjetivo introducida por relativos (que, quien, el cual, cuyo): \"El libro [que compré] es genial\". \"Cuyo/cuya\" indica posesión."
      },
      {
        "order": 4,
        "title": "Oración Subordinada Adverbial (Causa, Condición, Concesión)",
        "kidSummary": "Las subordinadas adverbiales cumplen la función de un adverbio o circunstancial respecto al verbo principal: causales (\"porque\", \"ya que\"), condicionales (\"si ahorras...\"), concesivas (\"aunque llueva...\" = obstáculo que no impide) y finales (\"para que aprendas\")."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-leng-conectores": {
    "campId": "camp-leng-conectores",
    "welcomeTitle": "¡Bienvenido a 8. Redacción, Vicios y Comprensión Lectora!",
    "kidFriendlyHook": "Conectores lógicos, vicios de redacción (dequeísmo/redundancia), sinónimos/analogías e inferencia. Escribir y leer bien es tu superpoder para que todo el mundo entienda tus ideas con claridad y sin faltas.",
    "bigIdeaTitle": "La Gran Idea de 8. Redacción, Vicios y Comprensión Lectora (3° a 6° Sec.)",
    "bigIdeaExplanation": "Las reglas de ortografía, tildación, gramática y conectores no son castigos: son señales de tránsito para que quien te lee no se pierda.",
    "realLifeExamples": [
      "✍️ Escribir mensajes, tareas y exposiciones sin errores de ortografía ni puntuación.",
      "📖 Comprender textos largos rápido y encontrar la idea principal al instante.",
      "💬 Expresar tus argumentos con conectores claros y vocabulario preciso."
    ],
    "whatYouAlreadyKnow": [
      "Saber leer oraciones completas y tener ganas de mejorar tu expresión.",
      "Practicar con ejemplos reales hasta que te salga natural."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Conectores Lógicos y Cohesión del Párrafo",
        "kidSummary": "Para redactar un párrafo fluido, lee las dos ideas por separado y determina su relación lógica: contraste (sin embargo, no obstante), causa (porque, ya que), consecuencia (por lo tanto, así que) o adición (además, asimismo)."
      },
      {
        "order": 2,
        "title": "Vicios de Redacción (Redundancia, Dequeísmo y Cosismo)",
        "kidSummary": "Evita la redundancia/pleonasmo (\"subir arriba\", \"salir afuera\", \"lapso de tiempo\"), el dequeísmo (\"pienso de que\" → prueba con \"¿qué pienso?\": \"pienso eso\", NO \"pienso de eso\") y el cosismo (abusar de \"cosa\" en lugar de objeto, tema, asunto)."
      },
      {
        "order": 3,
        "title": "Sinónimos, Antónimos, Polisemia y Analogías Verbales",
        "kidSummary": "En toda analogía formula una frase puente exacta con el primer par (ej. \"El MÉDICO trabaja en el HOSPITAL\") y aplícala en el mismo orden al segundo par. Cuida también palabras polisémicas (un vocablo con varios significados según contexto)."
      },
      {
        "order": 4,
        "title": "Comprensión Lectora: Idea Principal, Tipos de Texto e Inferencia",
        "kidSummary": "La idea principal resume todo el párrafo; el texto narrativo cuenta hechos, el expositivo informa datos objetivos y el argumentativo defiende una tesis con razones. Una pregunta literal se lee directo; una inferencia deduce algo implícito."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-a1": {
    "campId": "camp-eng-a1",
    "welcomeTitle": "¡Bienvenido a 1. Inglés A1: Desde Cero (Audio 🔊)!",
    "kidFriendlyHook": "Verb To Be, artículos a/an/the, Present Simple (do/does) y vocabulario esencial. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada número y operación, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 1. Inglés A1: Desde Cero (Audio 🔊) (1° a 3° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Verb To Be & Pronouns (🔊 Audio)",
        "kidSummary": "El verbo To Be significa \"ser o estar\", pero en inglés también se usa para expresar tu edad y cómo te sientes."
      },
      {
        "order": 2,
        "title": "Articles A / An / The & Plurals (🔊 Audio)",
        "kidSummary": "Usa \"a\" antes de sonido consonante y \"an\" antes de sonido vocal (an apple, an hour). Para plurales agrega -s/-es/-ies."
      },
      {
        "order": 3,
        "title": "Present Simple & Do / Does (🔊 Audio)",
        "kidSummary": "Para rutinas con He/She/It agrega -s/-es/-ies al verbo en afirmativo, y usa \"Does\" para preguntar."
      },
      {
        "order": 4,
        "title": "Vocabulario Esencial & Listening A1 (🔊)",
        "kidSummary": "Usa el botón 🔊 en cada ejercicio para entrenar tu oído con pronunciación real en inglés."
      },
      {
        "order": 5,
        "title": "Have / Has & Adverbios de Frecuencia (🔊)",
        "kidSummary": "Usa have/has para posesión y familia (nunca para edad). Los adverbios de frecuencia van antes del verbo principal y después de To Be."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-a1-plus": {
    "campId": "camp-eng-a1-plus",
    "welcomeTitle": "¡Bienvenido a 2. Inglés A1+: Acciones, Existencia y Habilidades (Audio 🔊)!",
    "kidFriendlyHook": "Present Continuous (-ing), There is/are, Wh-Questions, can/can't y decir la hora. Aquí vas a entrenar tu mente paso a paso para entender el porqué de cada estructura, sin memorizar trucos vacíos ni saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 2. Inglés A1+: Acciones, Existencia y Habilidades (Audio 🔊) (2° a 4° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Present Continuous (-ing) (🔊 Audio)",
        "kidSummary": "Para acciones que ocurren en este momento usa: sujeto + am/is/are + verbo terminado en -ing."
      },
      {
        "order": 2,
        "title": "There is / There are & Countables (🔊 Audio)",
        "kidSummary": "Usa \"There is\" para 1 cosa o incontables (water, milk), y \"There are\" para 2 o más cosas contables."
      },
      {
        "order": 3,
        "title": "Wh-Questions & Possessives (🔊 Audio)",
        "kidSummary": "Las preguntas Wh- van siempre al inicio seguidas del auxiliar (do/does/is/are). Y los posesivos concuerdan con el dueño."
      },
      {
        "order": 4,
        "title": "Can / Can't & Telling the Time (🔊 Audio)",
        "kidSummary": "Usa can / can't + verbo base para habilidades (sin 'to' ni '-s') y lee la hora con o'clock, quarter past y half past."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-a2": {
    "campId": "camp-eng-a2",
    "welcomeTitle": "¡Bienvenido a 3. Inglés A2: Pasado, Preposiciones y Futuro (Audio 🔊)!",
    "kidFriendlyHook": "Was/Were y regulares (-ed), irregulares con didn't, pirámide in/on/at y going to vs. will. Aquí vas a entrenar tu mente paso a paso sin saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 3. Inglés A2: Pasado, Preposiciones y Futuro (Audio 🔊) (3° a 5° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Past Simple: Was / Were & Regular (-ed) (🔊)",
        "kidSummary": "Empieza el pasado dominando el To Be en pasado (was/were) y los verbos regulares con -ed / -ied antes de los irregulares."
      },
      {
        "order": 2,
        "title": "Past Simple & Verbos Irregulares (🔊)",
        "kidSummary": "Los verbos irregulares cambian su forma en pasado afirmativo (go → went), pero con \"didn't\" vuelven a su forma base."
      },
      {
        "order": 3,
        "title": "Preposiciones IN / ON / AT (🔊)",
        "kidSummary": "Visualiza una pirámide de lo más grande a lo más exacto: IN (años/meses) → ON (días/fechas) → AT (horas exactas)."
      },
      {
        "order": 4,
        "title": "Future: Going to vs. Will (🔊 Audio)",
        "kidSummary": "Usa \"going to\" cuando ya tienes un plan decidido; usa \"will\" para decisiones espontáneas, promesas u ofrecimientos."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-b1": {
    "campId": "camp-eng-b1",
    "welcomeTitle": "¡Bienvenido a 4. Inglés B1: Modales, Present Perfect y Condicionales (Audio 🔊)!",
    "kidFriendlyHook": "Modales (should, must, can), comparativos, falsos amigos, Present Perfect y condicionales. Aquí vas a entrenar tu mente paso a paso sin saltar pasos.",
    "bigIdeaTitle": "La Gran Idea de 4. Inglés B1: Modales, Present Perfect y Condicionales (Audio 🔊) (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Resolver situaciones de compras, medidas, porcentajes o cálculos diarios sin dudar.",
      "🎮 Pensar con lógica y detectar trampas típicas antes de equivocarte.",
      "📘 Sentirte seguro en clases, tareas y exámenes escolares."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad para entender por qué funcionan las cosas (no solo copiar fórmulas).",
      "Seguir el orden de los pasos desde el más básico hasta el más completo."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Modal Verbs: Should, Must, Can (🔊)",
        "kidSummary": "Los verbos modales expresan intención (consejo, deber, permiso) y siempre van seguidos del verbo en forma base sin \"to\"."
      },
      {
        "order": 2,
        "title": "Comparatives & Superlatives (🔊 Audio)",
        "kidSummary": "Adjetivos cortos (1 sílaba) agregan -er / -est (taller, tallest); adjetivos largos usan more / the most (more interesting)."
      },
      {
        "order": 3,
        "title": "Falsos Amigos & Listening B1 (🔊)",
        "kidSummary": "Los falsos amigos (false cognates) parecen palabras del español pero significan algo muy distinto. Escucha cada oración con 🔊 y dedúcelo por contexto."
      },
      {
        "order": 4,
        "title": "Present Perfect: Have / Has + Participio (🔊)",
        "kidSummary": "Conecta el pasado con el presente usando have/has + participio pasado, y diferencia since (inicio) vs. for (duración)."
      },
      {
        "order": 5,
        "title": "Conditionals: Zero & First Conditional (🔊)",
        "kidSummary": "Domina hechos reales (Zero) y consecuencias futuras (First: If + Present Simple, will + verbo base)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-b1-plus": {
    "campId": "camp-eng-b1-plus",
    "welcomeTitle": "¡Bienvenido a 5. Inglés B1+: Voz Pasiva, Phrasal Verbs y Conectores (Audio 🔊)!",
    "kidFriendlyHook": "Passive Voice (is made/was built), phrasal verbs, conectores lógicos y relative clauses. Aquí das el salto de hablar frases sueltas a construir ideas complejas con naturalidad.",
    "bigIdeaTitle": "La Gran Idea de 5. Inglés B1+: Voz Pasiva, Phrasal Verbs y Conectores (Audio 🔊) (5° a 6° Sec.)",
    "bigIdeaExplanation": "Cada tema nuevo se construye sobre el anterior como los escalones de una escalera: si entiendes el paso 1, el paso 2 se vuelve natural.",
    "realLifeExamples": [
      "🛒 Entender noticias, descripciones de inventos y textos reales en inglés.",
      "🎮 Usar phrasal verbs cotidianos sin traducir palabra por palabra.",
      "📘 Unir oraciones con conectores y pronombres relativos sin errores."
    ],
    "whatYouAlreadyKnow": [
      "Tiempos básicos (Present Simple, Past Simple, Present Perfect).",
      "Curiosidad para entender cómo se conectan las ideas en inglés."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Passive Voice: Present & Past (🔊 Audio)",
        "kidSummary": "Usa To Be + participio pasado (is spoken / was built by) cuando importa la acción más que quien la hizo."
      },
      {
        "order": 2,
        "title": "Phrasal Verbs Esenciales (🔊 Audio)",
        "kidSummary": "Domina give up, look for, look after, turn on y run into sin traducir palabra por palabra."
      },
      {
        "order": 3,
        "title": "Conectores: Although, Despite, Because, So (🔊)",
        "kidSummary": "Diferencia Although + oración vs. Despite + sustantivo (sin 'of') y causa vs. consecuencia."
      },
      {
        "order": 4,
        "title": "Relative Clauses: Who, Which, Where, Whose (🔊)",
        "kidSummary": "Une ideas con precisión usando who (personas), which (cosas), where (lugares) y whose (posesión)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-eng-b2": {
    "campId": "camp-eng-b2",
    "welcomeTitle": "¡Bienvenido a 6. Inglés B2: Second Conditional, Reported Speech y Reading (Audio 🔊)!",
    "kidFriendlyHook": "Second Conditional (would), used to vs. -ing/to, Reported Speech y comprensión lectora B2. Nivel examen preuniversitario y certificación internacional.",
    "bigIdeaTitle": "La Gran Idea de 6. Inglés B2: Second Conditional, Reported Speech y Reading (Audio 🔊) (6° Sec. / PreU)",
    "bigIdeaExplanation": "En nivel B2 aprendes a expresar hipótesis, reportar lo que otros dijeron y deducir vocabulario académico por contexto.",
    "realLifeExamples": [
      "🌍 Expresar situaciones imaginarias y consejos con 'If I were you...'.",
      "🗣️ Contar conversaciones en estilo indirecto sin errores de 'said/told'.",
      "📘 Resolver lecturas tipo examen B2 deduciendo palabras por conectores."
    ],
    "whatYouAlreadyKnow": [
      "Tiempos verbales A1–B1+ y conectores lógicos.",
      "Ganas de llevar tu inglés a nivel avanzado."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Second Conditional: Hipótesis e Imaginación (🔊)",
        "kidSummary": "If + Past Simple (o 'were'), ... would / could + verbo base para situaciones imaginarias."
      },
      {
        "order": 2,
        "title": "Used to vs. Gerund (-ing) & Infinitive (to) (🔊)",
        "kidSummary": "Hábitos pasados (used to / didn't use to) y cuándo usar -ing (enjoy, preposiciones) o to (decide)."
      },
      {
        "order": 3,
        "title": "Reported Speech: Said / Told & Backshift (🔊)",
        "kidSummary": "Cuenta lo que otros dijeron usando told + persona (sin 'to') y retrocediendo tiempos (will → would)."
      },
      {
        "order": 4,
        "title": "Reading & Academic Inference B2 (🔊 Audio)",
        "kidSummary": "Deduce vocabulario B2 por contexto usando conectores de contraste y causa-efecto."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-heb-alefbet": {
    "campId": "camp-heb-alefbet",
    "welcomeTitle": "¡Bienvenido a 1. Hebreo Bíblico: Alef-Bet Letra por Letra (Audio 🔊)!",
    "kidFriendlyHook": "Las 22 letras de derecha a izquierda (א–ת con Gematria), 5 Sofit y letras Begadkefat. Aprende el Alef-Bet bíblico letra por letra con ejemplos del Tanaj.",
    "bigIdeaTitle": "La Gran Idea de 1. Hebreo Bíblico: Alef-Bet Letra por Letra (Audio 🔊) (1° a 6° Sec.)",
    "bigIdeaExplanation": "El hebreo funciona como un rompecabezas de raíces de 3 letras: cuando reconoces la raíz, puedes descifrar familias enteras de palabras.",
    "realLifeExamples": [
      "🔤 Reconocer las letras del Alef-Bet y leer de derecha a izquierda con seguridad.",
      "🔊 Combinar consonantes con Niqqud (vocales) para leer palabras reales.",
      "🌱 Descubrir el significado de palabras y raíces bíblicas y cotidianas."
    ],
    "whatYouAlreadyKnow": [
      "Paciencia para practicar el trazo y el sonido de cada letra.",
      "Usar el botón de audio para entrenar el oído en cada lección."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "El Alef-Bet: Leer de Derecha a Izquierda (🔊)",
        "kidSummary": "El hebreo tiene 22 consonantes y se lee siempre de DERECHA a IZQUIERDA. Alef (א) y Ayin (ע) son silenciosas y adoptan la vocal que llevan."
      },
      {
        "order": 2,
        "title": "Las 5 Letras Sofit y Trampas Visuales (🔊)",
        "kidSummary": "Cinco letras cambian de forma cuando cierran una palabra (Sofit): כ→ך, מ→ם, נ→ן, פ→ף, צ→ץ."
      },
      {
        "order": 3,
        "title": "Letras Begadkefat y Punto Dagesh (🔊)",
        "kidSummary": "Las letras ב (Bet), כ (Kaf) y פ (Pe) cambian de sonido según lleven o no el puntito Dagesh en su barriga."
      },
      {
        "order": 4,
        "title": "Letra por Letra (1–7): א ב ג ד ה ו ז (🔊)",
        "kidSummary": "De Alef (1) a Zayin (7): sonido, trazo, Gematria y palabras bíblicas."
      },
      {
        "order": 5,
        "title": "Letra por Letra (8–14): ח ט י כ ל מ נ (🔊)",
        "kidSummary": "De Jet (8) a Nun (50): Yod, Kaf/Sofit, Lamed, Mem y Nun."
      },
      {
        "order": 6,
        "title": "Letra por Letra (15–22): ס ע פ צ ק ר ש ת (🔊)",
        "kidSummary": "De Samej (60) a Tav (400): las 22 letras completas del Tanaj."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-heb-niqqud": {
    "campId": "camp-heb-niqqud",
    "welcomeTitle": "¡Bienvenido a 2. Hebreo: Niqqud, Shevá y Kamatz Katan (Audio 🔊)!",
    "kidFriendlyHook": "Vocales Niqqud, Shevá, lectura real y reglas Daat Mikrá (Kamatz Katan, Maqqef, Dagesh Jazak).",
    "bigIdeaTitle": "La Gran Idea de 2. Hebreo: Niqqud, Shevá y Kamatz Katan (Audio 🔊) (1° a 6° Sec.)",
    "bigIdeaExplanation": "El hebreo funciona como un rompecabezas de raíces de 3 letras: cuando reconoces la raíz, puedes descifrar familias enteras de palabras.",
    "realLifeExamples": [
      "🔤 Reconocer las letras del Alef-Bet y leer de derecha a izquierda con seguridad.",
      "🔊 Combinar consonantes con Niqqud (vocales) para leer palabras reales.",
      "🌱 Descubrir el significado de palabras y raíces bíblicas y cotidianas."
    ],
    "whatYouAlreadyKnow": [
      "Paciencia para practicar el trazo y el sonido de cada letra.",
      "Usar el botón de audio para entrenar el oído en cada lección."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Vocales (Niqqud) y Punto Dagesh (🔊)",
        "kidSummary": "Las vocales en hebreo son puntos y rayitas (Niqqud) colocados debajo o arriba de cada consonante. El punto adentro (Dagesh) endurece la letra."
      },
      {
        "order": 2,
        "title": "Sílabas Hebreas y el Shevá (אְ) (🔊)",
        "kidSummary": "El Shevá son dos puntos verticales debajo de una letra. Al inicio de la palabra suena como una \"e\" muy corta (Shevá vocal); al cerrar sílaba es mudo (Shevá naj)."
      },
      {
        "order": 3,
        "title": "Lectura de Palabras Reales (Shalom, Selah, Emet) (🔊)",
        "kidSummary": "Lee en parejas: consonante + su vocal, avanzando siempre de derecha a izquierda."
      },
      {
        "order": 4,
        "title": "Daat Mikrá: Kamatz Katan (o), Maqqef y Dagesh Jazak (🔊)",
        "kidSummary": "Lee bien כָּל־ (Kol) y חָכְמָה (Jojmá) entendiendo el Kamatz Katan y el Maqqef."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-heb-vocab": {
    "campId": "camp-heb-vocab",
    "welcomeTitle": "¡Bienvenido a 3. Hebreo: Vocabulario, Prefijos y Plurales (Audio 🔊)!",
    "kidFriendlyHook": "Saludos modernos y bíblicos, prefijos הַ/וְ/בְּ/לְ y plurales -im/-ot. Vas a aprender a leer y comprender el hebreo paso a paso, desde las primeras letras y vocales hasta raíces y vocabulario vivo.",
    "bigIdeaTitle": "La Gran Idea de 3. Hebreo: Vocabulario, Prefijos y Plurales (Audio 🔊) (2° a 6° Sec.)",
    "bigIdeaExplanation": "El hebreo funciona como un rompecabezas de raíces de 3 letras: cuando reconoces la raíz, puedes descifrar familias enteras de palabras.",
    "realLifeExamples": [
      "🔤 Reconocer las letras del Alef-Bet y leer de derecha a izquierda con seguridad.",
      "🔊 Combinar consonantes con Niqqud (vocales) para leer palabras reales.",
      "🌱 Descubrir el significado de palabras y raíces bíblicas y cotidianas."
    ],
    "whatYouAlreadyKnow": [
      "Paciencia para practicar el trazo y el sonido de cada letra.",
      "Usar el botón de audio para entrenar el oído en cada lección."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Vocabulario Bíblico y Hebreo Moderno (🔊)",
        "kidSummary": "El Hebreo Moderno reutiliza las mismas raíces del Hebreo Bíblico: בֹּקֶר (mañana) + טוֹב (bueno) = \"Buenos días\"."
      },
      {
        "order": 2,
        "title": "Los 4 Prefijos Inseparables (הַ / וְ / בְּ / לְ) (🔊)",
        "kidSummary": "En hebreo (bíblico y moderno), palabras cortas como \"el\", \"y\", \"en\" y \"a/para\" se pegan directamente al inicio de la palabra."
      },
      {
        "order": 3,
        "title": "Género y Plurales (-im / -ot) (🔊)",
        "kidSummary": "En hebreo el plural masculino suele terminar en -im (־ִים) y el plural femenino en -ot (־וֹת)."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-heb-raices": {
    "campId": "camp-heb-raices",
    "welcomeTitle": "¡Bienvenido a 4. Hebreo: Raíces (Shoresh), Números y Berajot (Audio 🔊)!",
    "kidFriendlyHook": "Raíces de 3 letras, números del 1 al 10 y bendiciones/frases clave de la Torá. Vas a aprender a leer y comprender el hebreo paso a paso, desde las primeras letras y vocales hasta raíces y vocabulario vivo.",
    "bigIdeaTitle": "La Gran Idea de 4. Hebreo: Raíces (Shoresh), Números y Berajot (Audio 🔊) (2° a 6° Sec.)",
    "bigIdeaExplanation": "El hebreo funciona como un rompecabezas de raíces de 3 letras: cuando reconoces la raíz, puedes descifrar familias enteras de palabras.",
    "realLifeExamples": [
      "🔤 Reconocer las letras del Alef-Bet y leer de derecha a izquierda con seguridad.",
      "🔊 Combinar consonantes con Niqqud (vocales) para leer palabras reales.",
      "🌱 Descubrir el significado de palabras y raíces bíblicas y cotidianas."
    ],
    "whatYouAlreadyKnow": [
      "Paciencia para practicar el trazo y el sonido de cada letra.",
      "Usar el botón de audio para entrenar el oído en cada lección."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Raíces de 3 Letras (Shoresh) (🔊)",
        "kidSummary": "Casi todas las palabras hebreas nacen de una raíz (Shoresh) de 3 consonantes. Si reconoces la raíz, entiendes toda la familia de palabras."
      },
      {
        "order": 2,
        "title": "Números (1–10) y Saludos Cotidianos (🔊)",
        "kidSummary": "Aprende los primeros números del hebreo y conéctalos con el Shemá (Adonai Ejad = Uno)."
      },
      {
        "order": 3,
        "title": "Berajot (Bendiciones) y Frases de la Torá (🔊)",
        "kidSummary": "Las berajot (bendiciones) comienzan con \"Baruj Atá Adonai\" (Bendito eres Tú, Señor) y nos enseñan a agradecer con gozo cada día."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-heb-biblico-tiempos": {
    "campId": "camp-heb-biblico-tiempos",
    "welcomeTitle": "¡Bienvenido a 5. Hebreo Bíblico I: Vav Conversivo, Smijut y Tiempos (Audio 🔊)!",
    "kidFriendlyHook": "Vav HaHipuj (וַיֹּאמֶר / וְהָיָה), sufijos posesivos, Estado Constructo (Smijut) y Qatal/Yiqtol. El corazón gramatical del hebreo del Tanaj.",
    "bigIdeaTitle": "La Gran Idea de 5. Hebreo Bíblico I (3° a 6° Sec.)",
    "bigIdeaExplanation": "En hebreo bíblico, una sola palabra puede incluir sujeto, verbo, tiempo y posesivo mediante prefijos y sufijos.",
    "realLifeExamples": [
      "📜 Entender por qué וַיֹּאמֶר se traduce 'Y dijo' y וְאָהַבְתָּ 'Y amarás'.",
      "🏠 Leer constructos bíblicos como בֵּית לֶחֶם (Casa del pan) y תּוֹרַת ה׳.",
      "🕊️ Reconocer posesivos en Salmos: ה׳ רֹעִי (mi pastor), שְׁמוֹ (su nombre)."
    ],
    "whatYouAlreadyKnow": [
      "Leer consonantes y vocales Niqqud.",
      "Reconocer raíces de 3 letras (Shoresh)."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Vav HaHipuj: וַיֹּאמֶר y וְהָיָה en la Narrativa Bíblica (🔊)",
        "kidSummary": "Cómo el Vav conversivo invierte el tiempo entre pasado narrativo y futuro/mandato."
      },
      {
        "order": 2,
        "title": "Sufijos Posesivos: שְׁמוֹ, רֹעִי, עַמְּךָ, אֱלֹהֵינוּ (🔊)",
        "kidSummary": "Sufijos de posesión (-í, -já, -ó, -nu) pegados al final del sustantivo."
      },
      {
        "order": 3,
        "title": "Estado Constructo (Smijut): בֵּית אֵל, בֵּית לֶחֶם, תּוֹרַת ה׳ (🔊)",
        "kidSummary": "Cómo expresar 'X de Y' acortando el primer sustantivo y poniendo הַ en el segundo."
      },
      {
        "order": 4,
        "title": "Tiempos Bíblicos: Qatal (Pasado) vs. Yiqtol (Futuro) (🔊)",
        "kidSummary": "Sufijos atrás en Qatal y prefijos Eitan (א י ת נ) adelante en Yiqtol."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee cada explicación con calma y escucha el audio hebreo."
  },
  "camp-heb-binyanim": {
    "campId": "camp-heb-binyanim",
    "welcomeTitle": "¡Bienvenido a 6. Hebreo Bíblico II: Los 7 Binyanim del Verbo (Audio 🔊)!",
    "kidFriendlyHook": "Pa’al (Qal) vs. Nif’al, Pi’el vs. Hif’il y Hitpa’el reflexivo en raíces del Tanaj.",
    "bigIdeaTitle": "La Gran Idea de 6. Hebreo Bíblico II: Los 7 Binyanim (4° a 6° Sec.)",
    "bigIdeaExplanation": "La misma raíz de 3 consonantes cambia de voz (activa, pasiva, intensiva, causativa, reflexiva) según el edificio verbal (Binyan).",
    "realLifeExamples": [
      "🏛️ Distinguir בָּרָא (creó) de נִבְרְאוּ (fueron creados).",
      "📖 Ver cómo לָמַד (aprendió) pasa a לִמֵּד (enseñó) en Pi’el.",
      "🙏 Reconocer הִתְפַּלֵּל (orar) en Hitpa’el."
    ],
    "whatYouAlreadyKnow": [
      "Raíces de 3 letras (Shoresh) y prefijos básicos.",
      "Tiempos Qatal y Yiqtol."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Binyanim Simples: Pa’al (Qal) Activo vs. Nif’al Pasivo (🔊)",
        "kidSummary": "Activo simple vs. pasivo simple marcado por el prefijo נִ-."
      },
      {
        "order": 2,
        "title": "Binyanim Intensivo y Causativo: Pi’el vs. Hif’il (🔊)",
        "kidSummary": "Pi’el (i-e + Dagesh medio) vs. Hif’il causativo (הִ--ִי-)."
      },
      {
        "order": 3,
        "title": "Binyan Reflexivo: Hitpa’el (הִתְפַּעֵל) en el Tanaj (🔊)",
        "kidSummary": "Prefijo הִתְ- para acciones reflexivas y continuas (הִתְפַּלֵּל, הִתְהַלֵּךְ)."
      }
    ],
    "goldenMindset": "Cada Binyan tiene una señal visual clara; cuando la identificas, el texto bíblico cobra vida."
  },
  "camp-heb-daat-mikra": {
    "campId": "camp-heb-daat-mikra",
    "welcomeTitle": "¡Bienvenido a 7. Lectura Daat Mikrá: Teamim, Paralelismo y Tanaj (Audio 🔊)!",
    "kidFriendlyHook": "Acentos masoréticos (Etnajtá, Sof Pasuk), paralelismo poético, semántica bíblica y lectura guiada del Tanaj siguiendo el método de Daat Mikrá.",
    "bigIdeaTitle": "La Gran Idea de 7. Lectura Daat Mikrá (4° a 6° Sec.)",
    "bigIdeaExplanation": "Daat Mikrá integra texto masorético (Teamim), estructura literaria (paralelismo) y filología bíblica para comprender el Tanaj con precisión.",
    "realLifeExamples": [
      "🎶 Leer versículos respetando Etnajtá (֑) y Sof Pasuk (׃).",
      "🪞 Descifrar Salmos y Proverbios usando el paralelismo sinónimo y antitético.",
      "📜 Leer Génesis 1:1, el Shemá y el Salmo 23 directamente en hebreo."
    ],
    "whatYouAlreadyKnow": [
      "Alef-Bet, Niqqud, Kamatz Katan, Vav conversivo y Binyanim.",
      "Deseo de leer el Tanaj directamente en su idioma original."
    ],
    "roadmapSteps": [
      {
        "order": 1,
        "title": "Teamim (Acentos Masoréticos): Etnajtá y Sof Pasuk (🔊)",
        "kidSummary": "Las 3 funciones de los Teamim: sílaba tónica, sintaxis y cantilación."
      },
      {
        "order": 2,
        "title": "Daat Mikrá: Paralelismo Poético en Tehilim y Mishlei (🔊)",
        "kidSummary": "Paralelismo sinónimo (refuerza) y antitético (contrasta)."
      },
      {
        "order": 3,
        "title": "Semántica Bíblica Daat Mikrá: Jésed, Emet, Tzedek, Berit (🔊)",
        "kidSummary": "El significado profundo de los términos de pacto, santidad y justicia."
      },
      {
        "order": 4,
        "title": "Lectura Guiada del Tanaj: Bereshit 1:1, Shemá y Tehilim (🔊)",
        "kidSummary": "Lectura integrada de versículos reales del Tanaj."
      }
    ],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-parasha-bereshit": {
    "campId": "camp-parasha-bereshit",
    "welcomeTitle": "¡Bienvenido a Libro 1: Bereshit / Génesis (12 Parashot)!",
    "kidFriendlyHook": "De Bereshit a Vayejí: 7 Aliyot diarias, Haftará, Brit Hadashá y conexión mesiánica. En cada campamento recorres las porciones semanales de la Torá con su contexto, mensajes clave y conexiones claras para niños y jóvenes.",
    "bigIdeaTitle": "La Gran Idea de Libro 1: Bereshit / Génesis (12 Parashot) (1° a 6° Sec.)",
    "bigIdeaExplanation": "Cada Parashá cuenta una historia viva con enseñanzas prácticas para tu carácter, tu familia y tu vida diaria.",
    "realLifeExamples": [
      "📜 Ubicar fácilmente el libro, los capítulos, la Haftará y el Brit Hadashá de cada semana.",
      "💡 Comprender las enseñanzas principales de cada relato con lenguaje claro.",
      "🗓️ Seguir las 7 Aliyot paso a paso durante toda la semana."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad por conocer las historias, personajes y valores de cada porción.",
      "Leer o escuchar el resumen antes de responder las preguntas."
    ],
    "roadmapSteps": [],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-parasha-shemot": {
    "campId": "camp-parasha-shemot",
    "welcomeTitle": "¡Bienvenido a Libro 2: Shemot / Éxodo (11 Parashot)!",
    "kidFriendlyHook": "De Shemot a Pekudei: liberación de Egipto, Pésaj, Sinaí, Tabernáculo, Aliyot, Haftará y Brit Hadashá. En cada campamento recorres las porciones semanales de la Torá con su contexto, mensajes clave y conexiones claras para niños y jóvenes.",
    "bigIdeaTitle": "La Gran Idea de Libro 2: Shemot / Éxodo (11 Parashot) (1° a 6° Sec.)",
    "bigIdeaExplanation": "Cada Parashá cuenta una historia viva con enseñanzas prácticas para tu carácter, tu familia y tu vida diaria.",
    "realLifeExamples": [
      "📜 Ubicar fácilmente el libro, los capítulos, la Haftará y el Brit Hadashá de cada semana.",
      "💡 Comprender las enseñanzas principales de cada relato con lenguaje claro.",
      "🗓️ Seguir las 7 Aliyot paso a paso durante toda la semana."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad por conocer las historias, personajes y valores de cada porción.",
      "Leer o escuchar el resumen antes de responder las preguntas."
    ],
    "roadmapSteps": [],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-parasha-vayikra": {
    "campId": "camp-parasha-vayikra",
    "welcomeTitle": "¡Bienvenido a Libro 3: Vayikrá / Levítico (10 Parashot)!",
    "kidFriendlyHook": "De Vayikrá a Bejukotai: santidad, Yom Kipur, las 7 Fiestas (Moadim), Aliyot, Haftará y Brit Hadashá. En cada campamento recorres las porciones semanales de la Torá con su contexto, mensajes clave y conexiones claras para niños y jóvenes.",
    "bigIdeaTitle": "La Gran Idea de Libro 3: Vayikrá / Levítico (10 Parashot) (1° a 6° Sec.)",
    "bigIdeaExplanation": "Cada Parashá cuenta una historia viva con enseñanzas prácticas para tu carácter, tu familia y tu vida diaria.",
    "realLifeExamples": [
      "📜 Ubicar fácilmente el libro, los capítulos, la Haftará y el Brit Hadashá de cada semana.",
      "💡 Comprender las enseñanzas principales de cada relato con lenguaje claro.",
      "🗓️ Seguir las 7 Aliyot paso a paso durante toda la semana."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad por conocer las historias, personajes y valores de cada porción.",
      "Leer o escuchar el resumen antes de responder las preguntas."
    ],
    "roadmapSteps": [],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-parasha-bamidbar": {
    "campId": "camp-parasha-bamidbar",
    "welcomeTitle": "¡Bienvenido a Libro 4: Bamidbar / Números (10 Parashot)!",
    "kidFriendlyHook": "De Bamidbar a Masei: travesía por el desierto, Bendición Sacerdotal, Estrella de Jacob, Aliyot y Brit Hadashá. En cada campamento recorres las porciones semanales de la Torá con su contexto, mensajes clave y conexiones claras para niños y jóvenes.",
    "bigIdeaTitle": "La Gran Idea de Libro 4: Bamidbar / Números (10 Parashot) (1° a 6° Sec.)",
    "bigIdeaExplanation": "Cada Parashá cuenta una historia viva con enseñanzas prácticas para tu carácter, tu familia y tu vida diaria.",
    "realLifeExamples": [
      "📜 Ubicar fácilmente el libro, los capítulos, la Haftará y el Brit Hadashá de cada semana.",
      "💡 Comprender las enseñanzas principales de cada relato con lenguaje claro.",
      "🗓️ Seguir las 7 Aliyot paso a paso durante toda la semana."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad por conocer las historias, personajes y valores de cada porción.",
      "Leer o escuchar el resumen antes de responder las preguntas."
    ],
    "roadmapSteps": [],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  },
  "camp-parasha-devarim": {
    "campId": "camp-parasha-devarim",
    "welcomeTitle": "¡Bienvenido a Libro 5: Devarim / Deuteronomio (11 Parashot)!",
    "kidFriendlyHook": "De Devarim a Vezot HaBerajá: el Shemá, Jazak veEmatz, Cántico de Moisés, Aliyot, Haftará y Brit Hadashá. En cada campamento recorres las porciones semanales de la Torá con su contexto, mensajes clave y conexiones claras para niños y jóvenes.",
    "bigIdeaTitle": "La Gran Idea de Libro 5: Devarim / Deuteronomio (11 Parashot) (1° a 6° Sec.)",
    "bigIdeaExplanation": "Cada Parashá cuenta una historia viva con enseñanzas prácticas para tu carácter, tu familia y tu vida diaria.",
    "realLifeExamples": [
      "📜 Ubicar fácilmente el libro, los capítulos, la Haftará y el Brit Hadashá de cada semana.",
      "💡 Comprender las enseñanzas principales de cada relato con lenguaje claro.",
      "🗓️ Seguir las 7 Aliyot paso a paso durante toda la semana."
    ],
    "whatYouAlreadyKnow": [
      "Curiosidad por conocer las historias, personajes y valores de cada porción.",
      "Leer o escuchar el resumen antes de responder las preguntas."
    ],
    "roadmapSteps": [],
    "goldenMindset": "Aquí nadie nace sabiendo: equivocarse es parte normal de aprender. Lee la explicación completa de cada tema con calma, usa las pizarras paso a paso y practica hasta sentirte seguro."
  }
};
