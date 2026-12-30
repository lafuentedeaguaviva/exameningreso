import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para camp-mat-unidades.
 * Archivo modular autogenerado por scripts/generate-rich-math-lessons.mjs
 */
export const CAMP_MAT_UNIDADES_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-mat-uni-longitud": {
    "topicId": "tema-mat-uni-longitud",
    "realWorldHook": "Cuando viajas de La Paz a Oruro en flota, el letrero dice 'distancia: 230 km', pero el taxista cobra por metro recorrido en la ciudad. En el mercado, compras tela por metros, pero el vendedor mide con centímetros. En una carrera atlética, corres 5 km, pero el entrenador te dice que son 5000 m. ¡La escalera métrica está en todas partes!",
    "comic": {
      "mateoAsk": "Profe, si voy de kilómetros a metros, ¿multiplico o divido? Me confundo porque el número se hace más grande, pero no sé si eso es correcto.",
      "profeExplain": "Imagina que bajas una escalera: cada escalón que bajas te da más velocidad, así que multiplicas por 10. Si subes, te cansas y frenas, así que divides entre 10. En la escalera métrica, bajar de km a m son 3 escalones: multiplicas por 10 tres veces, o sea por 1000.",
      "mateoAha": "¡Ah! Entonces 1 km son 1000 m porque bajé 3 escalones y multipliqué por 1000. ¡Tiene sentido!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La escalera métrica",
        "title": "Las 7 unidades de longitud en orden",
        "detail": "La escalera tiene 7 escalones: **km** (kilómetro), **hm** (hectómetro), **dam** (decámetro), **m** (metro), **dm** (decímetro), **cm** (centímetro) y **mm** (milímetro). Cada escalón vale **10 veces** el siguiente. El metro es el centro de la escalera."
      },
      {
        "badge": "2️⃣ Bajar = multiplicar",
        "title": "Si bajas $n$ escalones, multiplicas por $10^n$",
        "detail": "Bajar significa ir de una unidad **grande** a una **pequeña**. Como en 1 unidad grande caben muchas pequeñas, el número **crece**. Cada escalón que bajas multiplicas por 10. Por ejemplo, de km a m bajas 3 escalones: $10 \\times 10 \\times 10 = 1000$."
      },
      {
        "badge": "3️⃣ Subir = dividir",
        "title": "Si subes $n$ escalones, divides entre $10^n$",
        "detail": "Subir significa ir de una unidad **pequeña** a una **grande**. Como necesitas muchas unidades pequeñas para formar una grande, el número **disminuye**. Cada escalón que subes divides entre 10. Por ejemplo, de m a km subes 3 escalones: divides entre $1000$."
      },
      {
        "badge": "4️⃣ Contar escalones",
        "title": "¿Cuántos escalones hay entre dos unidades?",
        "detail": "Para contar, simplemente cuenta los saltos en la escalera. De **km a m** hay 3 saltos (km→hm, hm→dam, dam→m). De **m a cm** hay 2 saltos (m→dm, dm→cm). De **mm a cm** hay 1 salto (mm→cm). ¡Siempre cuenta los escalones, no las unidades!"
      },
      {
        "badge": "5️⃣ Regla de oro",
        "title": "Bajar $n$ escalones = $\\times 10^n$ · Subir $n$ escalones = $\\div 10^n$",
        "detail": "Esta es la regla que resume todo. Si bajas, multiplicas por 10 elevado al número de escalones. Si subes, divides entre 10 elevado al número de escalones. **Nunca olvides**: bajar agranda el número, subir lo achica."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 2.5 km a metros",
        "problemLatex": "Convierte $2.5\\text{ km}$ a metros.",
        "stepsLatex": [
          "Identificamos las unidades: de **km** (kilómetro) a **m** (metro).",
          "Contamos escalones: km → hm → dam → m. Son **3 escalones** hacia abajo (bajamos).",
          "Como bajamos 3 escalones, multiplicamos por $10^3 = 1000$.",
          "Entonces: $2.5 \\times 1000 = 2500$.",
          "El resultado es $2500\\text{ m}$."
        ],
        "finalAnswerLatex": "$2.5\\text{ km} = 2500\\text{ m}$"
      },
      {
        "level": "EXAMEN",
        "title": "Convertir 4500 cm a dam",
        "problemLatex": "Un estudiante debe convertir $4500\\text{ cm}$ a decámetros (dam). ¿Cuál es el resultado?",
        "stepsLatex": [
          "Identificamos las unidades: de **cm** (centímetro) a **dam** (decámetro).",
          "Contamos escalones: cm → dm → m → dam. Son **3 escalones** hacia arriba (subimos).",
          "Como subimos 3 escalones, dividimos entre $10^3 = 1000$.",
          "Entonces: $4500 \\div 1000 = 4.5$.",
          "El resultado es $4.5\\text{ dam}$."
        ],
        "finalAnswerLatex": "$4500\\text{ cm} = 4.5\\text{ dam}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Dividir cuando se baja de km a m",
      "wrongLatex": "$2.5\\text{ km} \\div 1000 = 0.0025\\text{ m}$ (¡Incorrecto!)",
      "rightTitle": "Forma correcta: Multiplicar al bajar",
      "rightLatex": "$2.5\\text{ km} \\times 1000 = 2500\\text{ m}$",
      "whyItHappens": "Ocurre porque pensamos que 'km es más grande, entonces el número debe hacerse más pequeño'. Pero al convertir a una unidad más pequeña, necesitamos **más** unidades para cubrir la misma distancia. Para blindarte, recuerda: **bajar = multiplicar**."
    },
    "miniCheck": {
      "prompt": "⚡ Si conviertes $3\\text{ m}$ a centímetros, ¿qué operación debes hacer?",
      "options": [
        "Multiplicar por 100",
        "Dividir entre 100",
        "Multiplicar por 10"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! De m a cm bajas 2 escalones (m→dm→cm), así que multiplicas por $10^2 = 100$. $3 \\times 100 = 300\\text{ cm}$.",
      "retryFeedback": "Casi. Recuerda: de m a cm bajas 2 escalones. Cada escalón que bajas multiplicas por 10. Entonces multiplicas por $10 \\times 10 = 100$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos escalones hay de hm a dm?",
        "options": [
          "2 escalones",
          "3 escalones",
          "4 escalones"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! hm → dam → m → dm son 3 escalones. Si bajaras, multiplicarías por $10^3 = 1000$.",
        "retryFeedback": "Cuenta con cuidado: hm (1), dam (2), m (3), dm (4). Son 3 saltos, no 4. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Escalera dominada! Sigue bajando y multiplicando.",
      "¡Eso es! Ya puedes convertir como un experto.",
      "¡Perfecto! La escalera métrica ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "Tranquilo, la escalera métrica se aprende con práctica. Revisa si bajas o subes.",
      "No te preocupes, es común confundirse. Recuerda: bajar = multiplicar, subir = dividir."
    ]
  },
  "tema-mat-uni-masa-cap": {
    "topicId": "tema-mat-uni-masa-cap",
    "realWorldHook": "En una salteñería de La Paz, la cocinera pesa 2 kg de carne para 20 salteñas y prepara 3 L de jigote; en el laboratorio del colegio, medimos 250 mL de agua para un experimento. Siempre usamos kg, g, L y mL, y la clave está en saltar de 1000 en 1000.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué 1 kg son 1000 g y no 100? Si 'kilo' es mil, ¿no debería ser 1000? Pero a veces veo que 1 L son 1000 mL y me confundo con los saltos.",
      "profeExplain": "Imagina una escalera mágica donde cada escalón multiplica o divide por 10. Para ir de gramos a kilogramos subes 3 escalones: 10, 100, 1000. Es como cambiar Bs. 1000 en monedas de Bs. 1: necesitas mil monedas para tener un billete de 1000.",
      "mateoAha": "¡Ah! Entonces 'kilo' siempre es mil, y por eso 1 kg = 1000 g. Y para litros es igual: 1 L = 1000 mL. ¡Subir 3 escalones es dividir entre 1000!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ La escalera métrica",
        "title": "Cada escalón multiplica o divide por 10",
        "detail": "La escalera de masa tiene: **kilogramo (kg) → hectogramo (hg) → decagramo (dag) → gramo (g) → decigramo (dg) → centigramo (cg) → miligramo (mg)**. Cada vez que **bajas un escalón multiplicas por 10**; cada vez que **subes un escalón divides entre 10**. Para capacidad es igual: **kilolitro (kL) → hectolitro (hL) → decalitro (daL) → litro (L) → decilitro (dL) → centilitro (cL) → mililitro (mL)**."
      },
      {
        "badge": "2️⃣ Salto de 3 escalones",
        "title": "De kg a g (o de L a mL) hay 3 escalones: factor 1000",
        "detail": "Entre **kg y g** hay tres saltos: kg → hg → dag → g. Entonces **1 kg = 10 × 10 × 10 g = 1000 g**. Igual entre **L y mL**: L → dL → cL → mL, así que **1 L = 1000 mL**. Regla de oro: **1 kg = 1000 g**, **1 g = 1000 mg**, **1 L = 1000 mL**."
      },
      {
        "badge": "3️⃣ Convertir de unidad grande a pequeña",
        "title": "Multiplicar por 1000 al bajar 3 escalones",
        "detail": "Si tienes **2 kg** y quieres gramos, bajas 3 escalones: multiplicas por 1000. **2 × 1000 = 2000 g**. Si tienes **1.5 L** y quieres mL: **1.5 × 1000 = 1500 mL**. Multiplicar por 1000 es correr la coma tres lugares a la derecha (si no hay coma, agregas tres ceros)."
      },
      {
        "badge": "4️⃣ Convertir de unidad pequeña a grande",
        "title": "Dividir entre 1000 al subir 3 escalones",
        "detail": "Si tienes **750 mL** y quieres litros, subes 3 escalones: divides entre 1000. **750 ÷ 1000 = 0.75 L**. Dividir entre 1000 es correr la coma tres lugares a la izquierda (si no hay coma, se agregan ceros a la izquierda)."
      },
      {
        "badge": "5️⃣ La trampa del 100",
        "title": "'Kilo' siempre significa mil, no cien",
        "detail": "El prefijo **kilo** significa **1000**, no 100. Entre kg y g hay **tres** escalones, no dos. Por eso **1 kg = 1000 g** y nunca 100 g. Para blindarte, cuenta los escalones en voz alta: kg → hg → dag → g son **tres saltos**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 750 mL a litros",
        "problemLatex": "Convierte $750\\text{ mL}$ a litros.",
        "stepsLatex": [
          "Identificamos: vamos de **mL** (pequeña) a **L** (grande), subimos 3 escalones: mL → cL → dL → L.",
          "Subir 3 escalones significa **dividir entre 1000**: $750 \\div 1000$.",
          "Calculamos: $750 \\div 1000 = 0.75$.",
          "Entonces $750\\text{ mL} = 0.75\\text{ L}$."
        ],
        "finalAnswerLatex": "$750\\text{ mL} = 0.75\\text{ L}$"
      },
      {
        "level": "EXAMEN",
        "title": "Receta de salteñas: convertir y sumar",
        "problemLatex": "Una receta pide $2\\text{ kg}$ de carne y $500\\text{ g}$ de cebolla. ¿Cuántos gramos en total se necesitan?",
        "stepsLatex": [
          "Convertimos $2\\text{ kg}$ a gramos: bajamos 3 escalones (kg → hg → dag → g), multiplicamos por 1000: $2 \\times 1000 = 2000\\text{ g}$.",
          "La cebolla ya está en gramos: $500\\text{ g}$.",
          "Sumamos: $2000\\text{ g} + 500\\text{ g} = 2500\\text{ g}$.",
          "Total: $2500\\text{ g}$."
        ],
        "finalAnswerLatex": "$2500\\text{ g}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar factor 100 entre kg y g",
      "wrongLatex": "$1\\text{ kg} = 100\\text{ g}$ (incorrecto)",
      "rightTitle": "Forma correcta: factor 1000",
      "rightLatex": "$1\\text{ kg} = 1000\\text{ g}$",
      "whyItHappens": "Confundimos 'kilo' con 'cien' o contamos solo dos escalones. Para blindarte, recuerda que **kilo = 1000** y que entre kg y g hay **tres** saltos: kg → hg → dag → g."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos mililitros hay en $1.5\\text{ L}$?",
      "options": [
        "$150\\text{ mL}$",
        "$1500\\text{ mL}$",
        "$15\\text{ mL}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! De L a mL bajas 3 escalones y multiplicas por 1000: $1.5 \\times 1000 = 1500\\text{ mL}$.",
      "retryFeedback": "Casi. Recuerda: 1 L = 1000 mL, así que 1.5 L es 1.5 veces 1000. Multiplica $1.5 \\times 1000$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos kilogramos hay en $2500\\text{ g}$?",
        "options": [
          "$2.5\\text{ kg}$",
          "$25\\text{ kg}$",
          "$0.25\\text{ kg}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! De g a kg subes 3 escalones y divides entre 1000: $2500 \\div 1000 = 2.5\\text{ kg}$.",
        "retryFeedback": "Revisa: para ir de gramos a kilogramos divides entre 1000. $2500 \\div 1000 = 2.5$."
      }
    ],
    "funSuccessMessages": [
      "¡Salto perfecto de 1000! 🎉",
      "¡Dominas la escalera métrica! 🚀",
      "¡Cocina y laboratorio bajo control! 👨‍🍳🔬"
    ],
    "funErrorMessages": [
      "Tranquilo, cuenta los escalones: kg → hg → dag → g son tres. ¡Inténtalo de nuevo!",
      "Recuerda: 'kilo' siempre es mil. Vuelve a calcular con 1000."
    ]
  },
  "tema-mat-uni-tiempo": {
    "topicId": "tema-mat-uni-tiempo",
    "realWorldHook": "Cuando viajas en flota de La Paz a Cochabamba, el horario dice 7.5 horas, pero ¿cuántos minutos son? En la cocina, una receta pide hornear 1.25 horas y necesitas saber si son 1 hora y 15 minutos o 1 hora y 25 minutos. En el celular, los planes de datos se miden en segundos y minutos, y entender la base 60 te evita errores costosos.",
    "comic": {
      "mateoAsk": "Profe, si mi reloj marca 1.5 horas, ¿eso es 1 hora y 50 minutos? Porque 0.5 es la mitad de 1, y la mitad de 100 es 50...",
      "profeExplain": "Mateo, el tiempo no se mide en base 10 sino en base 60, como un reloj de 60 rayitas. Media vuelta de la manecilla (0.5) no son 50 rayitas, sino 30, porque la mitad de 60 es 30. Es como una pizza de 60 porciones: si comes la mitad, comes 30 porciones, no 50.",
      "mateoAha": "¡Ah! Entonces 0.5 horas son 30 minutos, no 50. ¡El reloj tiene 60 rayitas, no 100!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Base 60",
        "title": "El tiempo usa base 60: $1\\text{ h} = 60\\text{ min}$ y $1\\text{ min} = 60\\text{ s}$",
        "detail": "A diferencia de los números decimales (base 10), el tiempo se divide en 60 partes. Por eso, **una hora tiene 60 minutos** y **un minuto tiene 60 segundos**. Esta es la regla de oro: $1\\text{ día} = 24\\text{ h}$, $1\\text{ h} = 60\\text{ min}$, $1\\text{ min} = 60\\text{ s}$."
      },
      {
        "badge": "2️⃣ Horas a minutos",
        "title": "Para convertir horas a minutos, multiplica por 60",
        "detail": "Si tienes $x$ horas, cada hora son 60 minutos, así que multiplicas: $x \\times 60 = \\text{minutos}$. Por ejemplo, $2\\text{ h} = 2 \\times 60 = 120\\text{ min}$. **Siempre multiplica por 60** cuando vas de una unidad mayor a una menor."
      },
      {
        "badge": "3️⃣ Decimales de hora",
        "title": "La parte decimal de una hora se multiplica por 60 para obtener minutos",
        "detail": "Si tienes $2.5\\text{ h}$, separa la parte entera y la decimal: $2\\text{ h}$ y $0.5\\text{ h}$. La parte entera son $2\\text{ h}$. La parte decimal $0.5\\text{ h}$ se convierte multiplicando por 60: $0.5 \\times 60 = 30\\text{ min}$. Entonces $2.5\\text{ h} = 2\\text{ h} + 30\\text{ min} = 150\\text{ min}$."
      },
      {
        "badge": "4️⃣ Minutos a segundos",
        "title": "Para convertir minutos a segundos, multiplica por 60",
        "detail": "Cada minuto tiene 60 segundos. Si tienes $y$ minutos, multiplicas: $y \\times 60 = \\text{segundos}$. Por ejemplo, $3\\text{ min} = 3 \\times 60 = 180\\text{ s}$. **Otra vez, multiplica por 60** al pasar de mayor a menor."
      },
      {
        "badge": "5️⃣ Horas a segundos",
        "title": "Para convertir horas a segundos, multiplica por 3600",
        "detail": "Como $1\\text{ h} = 60\\text{ min}$ y $1\\text{ min} = 60\\text{ s}$, entonces $1\\text{ h} = 60 \\times 60 = 3600\\text{ s}$. Para convertir $z$ horas a segundos: $z \\times 3600$. Por ejemplo, $2\\text{ h} = 2 \\times 3600 = 7200\\text{ s}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 2.5 horas a minutos",
        "problemLatex": "Convierte $2.5\\text{ h}$ a minutos.",
        "stepsLatex": [
          "Separamos la parte entera y decimal: $2.5\\text{ h} = 2\\text{ h} + 0.5\\text{ h}$.",
          "Convertimos la parte entera: $2\\text{ h} \\times 60 = 120\\text{ min}$.",
          "Convertimos la parte decimal: $0.5\\text{ h} \\times 60 = 30\\text{ min}$.",
          "Sumamos: $120\\text{ min} + 30\\text{ min} = 150\\text{ min}$."
        ],
        "finalAnswerLatex": "$2.5\\text{ h} = 150\\text{ min}$"
      },
      {
        "level": "EXAMEN",
        "title": "Viaje en flota: 3.75 horas a horas y minutos",
        "problemLatex": "Un viaje en flota de La Paz a Cochabamba dura $3.75\\text{ h}$. ¿Cuántas horas y minutos son?",
        "stepsLatex": [
          "Separamos: $3.75\\text{ h} = 3\\text{ h} + 0.75\\text{ h}$.",
          "La parte entera son $3\\text{ h}$.",
          "Convertimos $0.75\\text{ h}$ a minutos: $0.75 \\times 60 = 45\\text{ min}$ (porque $0.75 = \\frac{3}{4}$ y $\\frac{3}{4} \\times 60 = 45$).",
          "Entonces el viaje dura $3\\text{ h} + 45\\text{ min} = 3\\text{ h } 45\\text{ min}$."
        ],
        "finalAnswerLatex": "$3.75\\text{ h} = 3\\text{ h } 45\\text{ min}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Creer que 1.5 horas son 1 hora y 50 minutos",
      "wrongLatex": "$1.5\\text{ h} \\neq 1\\text{ h } 50\\text{ min}$ (incorrecto)",
      "rightTitle": "Forma correcta: 1.5 horas son 1 hora y 30 minutos",
      "rightLatex": "$1.5\\text{ h} = 1\\text{ h} + 0.5\\text{ h} = 1\\text{ h} + (0.5 \\times 60)\\text{ min} = 1\\text{ h } 30\\text{ min}$",
      "whyItHappens": "Ocurre porque estamos acostumbrados a la base 10: pensamos que 0.5 es la mitad de 100, es decir 50. Pero en tiempo, 0.5 es la mitad de 60, o sea 30. Para blindarte, recuerda: **la parte decimal de una hora siempre se multiplica por 60** para obtener minutos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos minutos son $0.25\\text{ h}$?",
      "options": [
        "25 minutos",
        "15 minutos",
        "30 minutos"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $0.25 \\times 60 = 15$ minutos. $0.25$ es un cuarto de hora, y un cuarto de 60 es 15.",
      "retryFeedback": "Casi. Recuerda que $0.25$ es la cuarta parte de una hora, y una hora tiene 60 minutos. ¿Cuánto es $60 \\div 4$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos segundos hay en $2\\text{ min}$?",
        "options": [
          "120 segundos",
          "200 segundos",
          "60 segundos"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $2 \\times 60 = 120$ segundos. Cada minuto tiene 60 segundos.",
        "retryFeedback": "Piensa: cada minuto tiene 60 segundos. Si son 2 minutos, multiplica $2 \\times 60$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la base 60.",
      "¡Genial! Ahora sabes convertir tiempo como un experto.",
      "¡Perfecto! El reloj ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse con la base 60. ¡Sigue practicando!",
      "Recuerda: en tiempo, la parte decimal se multiplica por 60, no por 100. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-mat-uni-area-vol": {
    "topicId": "tema-mat-uni-area-vol",
    "realWorldHook": "Cuando compras un terreno en Bolivia, el precio se calcula por metro cuadrado ($\\text{m}^2$). Y cuando llenas un tanque de agua o compras una gaseosa, hablamos de litros ($\\text{L}$), que se conectan con el volumen en metros cúbicos ($\\text{m}^3$).",
    "comic": {
      "mateoAsk": "Profe, si un metro tiene 100 centímetros, ¿por qué un metro cuadrado no tiene 100 centímetros cuadrados? ¡No entiendo!",
      "profeExplain": "Imagina que un metro cuadrado es un cuadrado de 1 m por 1 m. Si lo divides en cuadraditos de 1 cm por 1 cm, necesitas 100 en cada lado, y como es largo por ancho, son $100 \\times 100 = 10\\,000$ cuadraditos. Es como una cancha de fútbol: si cada lado se multiplica por 100, el área se multiplica por $100^2$.",
      "mateoAha": "¡Ah! ¡Entonces un metro cuadrado tiene 10,000 centímetros cuadrados, no 100! ¡Es como una pizza que se corta en 100 pedacitos por lado!"
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ Entendiendo el área y el volumen",
        "title": "Área = largo × ancho; Volumen = largo × ancho × alto",
        "detail": "El **área** mide superficie (como el piso de una cancha) y se expresa en unidades cuadradas ($\\text{m}^2$, $\\text{cm}^2$). El **volumen** mide espacio ocupado (como el agua en un tanque) y se expresa en unidades cúbicas ($\\text{m}^3$, $\\text{cm}^3$)."
      },
      {
        "badge": "2️⃣ Escalones al cuadrado: ×100",
        "title": "De $\\text{m}^2$ a $\\text{cm}^2$: multiplicar por $100^2 = 10\\,000$",
        "detail": "Como $1\\text{ m} = 100\\text{ cm}$, un cuadrado de $1\\text{ m} \\times 1\\text{ m}$ tiene $100\\text{ cm} \\times 100\\text{ cm} = 10\\,000\\text{ cm}^2$. Por eso, para convertir de $\\text{m}^2$ a $\\text{cm}^2$ se multiplica por $10\\,000$, y para volver se divide entre $10\\,000$."
      },
      {
        "badge": "3️⃣ Escalones al cubo: ×1000",
        "title": "De $\\text{m}^3$ a $\\text{cm}^3$: multiplicar por $100^3 = 1\\,000\\,000$",
        "detail": "Un cubo de $1\\text{ m}$ por lado tiene $100\\text{ cm}$ por lado. Su volumen es $100 \\times 100 \\times 100 = 1\\,000\\,000\\text{ cm}^3$. Así, $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$. Para convertir de $\\text{m}^3$ a $\\text{cm}^3$ se multiplica por $1\\,000\\,000$."
      },
      {
        "badge": "4️⃣ El puente mágico: litros y metros cúbicos",
        "title": "$1\\text{ m}^3 = 1000\\text{ L}$ y $1\\text{ L} = 1000\\text{ cm}^3$",
        "detail": "Un tanque cúbico de $1\\text{ m}$ de lado puede guardar exactamente $1000$ botellas de $1$ litro. Por eso, $1\\text{ m}^3 = 1000\\text{ L}$. Además, como $1\\text{ L}$ ocupa $1000\\text{ cm}^3$, tenemos $1\\text{ L} = 1000\\text{ cm}^3$."
      },
      {
        "badge": "5️⃣ Conversiones combinadas",
        "title": "De $\\text{m}^3$ a litros y a $\\text{cm}^3$",
        "detail": "Para pasar de $\\text{m}^3$ a litros, multiplica por $1000$. Para pasar de litros a $\\text{cm}^3$, multiplica por $1000$. Si quieres de $\\text{m}^3$ a $\\text{cm}^3$, multiplica por $1\\,000\\,000$ (o por $1000$ dos veces: primero a litros y luego a $\\text{cm}^3$)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir área: de $\\text{m}^2$ a $\\text{cm}^2$",
        "problemLatex": "Convierte $2.5\\text{ m}^2$ a centímetros cuadrados.",
        "stepsLatex": [
          "Sabemos que $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$.",
          "Multiplicamos: $2.5 \\times 10\\,000 = 25\\,000$.",
          "Entonces, $2.5\\text{ m}^2 = 25\\,000\\text{ cm}^2$."
        ],
        "finalAnswerLatex": "$25\\,000\\text{ cm}^2$"
      },
      {
        "level": "EXAMEN",
        "title": "Volumen y capacidad: de $\\text{m}^3$ a litros y $\\text{cm}^3$",
        "problemLatex": "Un tanque de agua tiene un volumen de $3.5\\text{ m}^3$. ¿Cuántos litros de agua puede almacenar? ¿Y cuántos centímetros cúbicos?",
        "stepsLatex": [
          "Para convertir a litros: $1\\text{ m}^3 = 1000\\text{ L}$, entonces $3.5 \\times 1000 = 3500\\text{ L}$.",
          "Para convertir a centímetros cúbicos: $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$, entonces $3.5 \\times 1\\,000\\,000 = 3\\,500\\,000\\text{ cm}^3$.",
          "También podemos hacerlo en dos pasos: $3.5\\text{ m}^3 = 3500\\text{ L}$ y como $1\\text{ L} = 1000\\text{ cm}^3$, $3500 \\times 1000 = 3\\,500\\,000\\text{ cm}^3$."
        ],
        "finalAnswerLatex": "$3500\\text{ L}$ y $3\\,500\\,000\\text{ cm}^3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir escalones lineales con cuadráticos",
      "wrongLatex": "Decir que $1\\text{ m}^2 = 100\\text{ cm}^2$ (¡Falso!)",
      "rightTitle": "Forma correcta: elevar el factor al cuadrado",
      "rightLatex": "$1\\text{ m}^2 = (100\\text{ cm})^2 = 100^2\\text{ cm}^2 = 10\\,000\\text{ cm}^2$",
      "whyItHappens": "Es común pensar que como $1\\text{ m} = 100\\text{ cm}$, solo se multiplica por 100. Pero el área es bidimensional: hay que multiplicar por 100 dos veces (largo y ancho). Para blindarte, recuerda: **si la unidad está al cuadrado, el factor también se eleva al cuadrado**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos centímetros cuadrados hay en $1\\text{ m}^2$?",
      "options": [
        "$100\\text{ cm}^2$",
        "$10\\,000\\text{ cm}^2$",
        "$1\\,000\\text{ cm}^2$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $1\\text{ m}^2 = (100\\text{ cm})^2 = 10\\,000\\text{ cm}^2$. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda que el área es largo × ancho: $100 \\times 100 = 10\\,000$. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un tanque tiene $2\\text{ m}^3$, ¿cuántos litros contiene?",
        "options": [
          "$200\\text{ L}$",
          "$2000\\text{ L}$",
          "$20\\,000\\text{ L}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! $1\\text{ m}^3 = 1000\\text{ L}$, entonces $2 \\times 1000 = 2000\\text{ L}$.",
        "retryFeedback": "Revisa: cada metro cúbico son 1000 litros. Multiplica $2 \\times 1000$. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Eres un maestro de las conversiones!",
      "¡Impresionante! Ahora puedes calcular el agua de cualquier tanque.",
      "¡Sigue así! Las unidades ya no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, es un error común. Recuerda: área → cuadrado, volumen → cubo.",
      "¡Casi! Vuelve a revisar el factor de conversión. ¡La práctica te hará experto!"
    ]
  },
  "tema-mat-uni-velocidad": {
    "topicId": "tema-mat-uni-velocidad",
    "realWorldHook": "Cuando viajas en flota de La Paz a Cochabamba, el letrero dice que el bus va a 80 km/h, pero en Física necesitas saber cuántos metros recorre por segundo. También cuando compras un celular o una pantalla, el tamaño se da en pulgadas y necesitas convertirlo a centímetros para saber si cabe en tu mochila.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué para pasar de km/h a m/s tengo que dividir entre 3.6? ¿No sería más fácil multiplicar?",
      "profeExplain": "Imagina que tienes 3600 segundos en una hora y 1000 metros en un kilómetro. Al dividir 3600 entre 1000 obtienes 3.6, que es el número de veces que 1 m/s cabe en 1 km/h. Es como cambiar un billete de 100 Bs por monedas de 10 Bs: recibes más monedas, pero cada una vale menos.",
      "mateoAha": "¡Ah! Entonces 3.6 es como el tipo de cambio entre km/h y m/s, y por eso al pasar a m/s el número se hace más pequeño."
    },
    "detailedSteps": [
      {
        "badge": "1️⃣ El porqué del 3.6",
        "title": "De km/h a m/s: dividir entre 3.6",
        "detail": "Para convertir $1\\text{ km/h}$ a $\\text{m/s}$, escribimos $1\\text{ km} = 1000\\text{ m}$ y $1\\text{ h} = 3600\\text{ s}$. Entonces $1\\text{ km/h} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{1000}{3600}\\text{ m/s}$. Simplificamos: $\\frac{1000}{3600} = \\frac{10}{36} = \\frac{5}{18} \\approx 0.2777...\\text{ m/s}$. Pero es más práctico usar el factor $3.6$: $1\\text{ km/h} = \\frac{1}{3.6}\\text{ m/s}$. Por eso, para pasar de km/h a m/s **dividimos entre 3.6**."
      },
      {
        "badge": "2️⃣ De m/s a km/h: multiplicar por 3.6",
        "title": "El camino de regreso",
        "detail": "Si $1\\text{ km/h} = \\frac{1}{3.6}\\text{ m/s}$, entonces multiplicando ambos lados por $3.6$ obtenemos $3.6\\text{ km/h} = 1\\text{ m/s}$. Así, para convertir de m/s a km/h **multiplicamos por 3.6**. Ejemplo: $20\\text{ m/s} \\times 3.6 = 72\\text{ km/h}$."
      },
      {
        "badge": "3️⃣ Sistema inglés: pulgadas a centímetros",
        "title": "1 pulgada = 2.54 cm",
        "detail": "El sistema inglés usa pulgadas, pies, millas. Para convertir pulgadas a centímetros, multiplicamos por $2.54$. Por ejemplo, una pantalla de $6\\text{ pulgadas}$ mide $6 \\times 2.54 = 15.24\\text{ cm}$. Para convertir centímetros a pulgadas, dividimos entre $2.54$."
      },
      {
        "badge": "4️⃣ Otras conversiones útiles del sistema inglés",
        "title": "Pies, yardas y millas",
        "detail": "Recuerda: $1\\text{ pie} = 30.48\\text{ cm}$, $1\\text{ yarda} = 91.44\\text{ cm}$, $1\\text{ milla} = 1.60934\\text{ km}$. Para convertir millas a kilómetros, multiplicamos por $1.60934$; para kilómetros a millas, dividimos entre $1.60934$."
      },
      {
        "badge": "5️⃣ Verificación con un ejemplo completo",
        "title": "Convertir 90 km/h a m/s y luego a pulgadas por segundo",
        "detail": "Primero: $90\\text{ km/h} \\div 3.6 = 25\\text{ m/s}$. Luego, $25\\text{ m/s} = 2500\\text{ cm/s}$. Para pasar a pulgadas por segundo, dividimos entre $2.54$: $2500 \\div 2.54 \\approx 984.25\\text{ pulg/s}$. Así comprobamos que las conversiones son coherentes."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Convertir 72 km/h a m/s",
        "problemLatex": "Un bus viaja a $72\\text{ km/h}$. ¿Cuál es su velocidad en $\\text{m/s}$?",
        "stepsLatex": [
          "Usamos la regla: para pasar de km/h a m/s, dividimos entre $3.6$.",
          "$72 \\div 3.6 = 20$.",
          "Por lo tanto, $72\\text{ km/h} = 20\\text{ m/s}$."
        ],
        "finalAnswerLatex": "$20\\text{ m/s}$"
      },
      {
        "level": "EXAMEN",
        "title": "Velocidad en m/s y conversión a pulgadas por segundo",
        "problemLatex": "Un ciclista va a $36\\text{ km/h}$. ¿Cuál es su velocidad en $\\text{m/s}$ y en pulgadas por segundo? (1 pulgada = 2.54 cm)",
        "stepsLatex": [
          "Convertimos km/h a m/s: $36 \\div 3.6 = 10\\text{ m/s}$.",
          "Convertimos m/s a cm/s: $10\\text{ m/s} = 10 \\times 100\\text{ cm/s} = 1000\\text{ cm/s}$.",
          "Convertimos cm/s a pulg/s: $1000 \\div 2.54 \\approx 393.7008\\text{ pulg/s}$.",
          "Redondeamos a dos decimales: $393.70\\text{ pulg/s}$."
        ],
        "finalAnswerLatex": "$10\\text{ m/s} \\approx 393.70\\text{ pulg/s}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar por 3.6 en lugar de dividir",
      "wrongLatex": "$72\\text{ km/h} \\times 3.6 = 259.2\\text{ m/s}$ (¡imposible! Un avión supersónico va a ~340 m/s)",
      "rightTitle": "Forma correcta: dividir entre 3.6",
      "rightLatex": "$72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$",
      "whyItHappens": "Confundimos la dirección de la conversión. Recuerda: al pasar de km/h a m/s, el número debe hacerse más pequeño porque 1 m/s es más rápido que 1 km/h. Si el resultado es mayor, algo anda mal."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el factor para convertir de km/h a m/s?",
      "options": [
        "Multiplicar por 3.6",
        "Dividir entre 3.6",
        "Multiplicar por 2.54"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Para pasar de km/h a m/s dividimos entre 3.6 porque 1 m/s equivale a 3.6 km/h.",
      "retryFeedback": "Casi. Recuerda: si vas a m/s, el número debe ser menor que en km/h. Entonces, ¿dividir o multiplicar?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una pantalla mide 5 pulgadas, ¿cuántos centímetros mide?",
        "options": [
          "5 cm",
          "12.7 cm",
          "2.54 cm"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $5 \\times 2.54 = 12.7$ cm.",
        "retryFeedback": "Revisa: cada pulgada equivale a 2.54 cm. Multiplica 5 por 2.54."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de las conversiones!",
      "¡Velocidad supersónica! Has dominado el 3.6.",
      "¡Perfecto! Ahora puedes convertir hasta la velocidad de una salteña voladora."
    ],
    "funErrorMessages": [
      "Tranquilo, hasta los mejores se confunden con el 3.6. Repasa la regla: km/h a m/s se divide.",
      "No pasa nada, vuelve a intentarlo. Recuerda: 1 m/s = 3.6 km/h, así que al revés divides."
    ]
  }
};
