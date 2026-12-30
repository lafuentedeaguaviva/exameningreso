import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones de expansión de Estequiometría (Volumen Molar CNPT y Rendimiento Porcentual)
 */
export const CAMP_QUIMICA_EXPANSION_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-niv-qui-volumen-molar": {
    "topicId": "tema-niv-qui-volumen-molar",
    "realWorldHook": "¿Alguna vez inflaste un globo y te preguntaste cuánto aire le cabe? En química, si conocemos los moles de un gas, podemos saber exactamente su volumen en condiciones normales. ¡Es como un truco de magia con números!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué todos los gases ocupan el mismo volumen si tienen diferentes masas?",
      "profeExplain": "¡Buena pregunta, Mateo! En CNPT (0 °C y 1 atm), un mol de cualquier gas ocupa 22.4 litros. Por eso, si tienes 2 moles de gas, multiplicas 2 × 22.4 L/mol y obtienes 44.8 L. Es como dice el gráfico: '2 mol × 22.4 L/mol = 44.8 L'.",
      "mateoAha": "¡Ah, ya entendí! No importa qué gas sea, en CNPT siempre es 22.4 L por mol. Entonces 2 moles son 44.8 L."
    },
    "visualDiagramUrl": "svg://equation-balance?left=2+mol+%C3%97+22.4+L%2Fmol&right=44.8+L&hint=Gases+en+CNPT",
    "visualDiagramCaption": "Volumen molar en CNPT: 2 moles de gas × 22.4 L/mol = 44.8 L.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Entiende qué es CNPT",
        "detail": "CNPT significa Condiciones Normales de Presión y Temperatura.\nSon 0 °C (273.15 K) y 1 atmósfera de presión.\nEn estas condiciones, cualquier gas se comporta de manera ideal.\nPor eso, 1 mol de gas ocupa siempre 22.4 litros.\nEsto solo aplica a gases, no a líquidos ni sólidos."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "La fórmula del volumen molar",
        "detail": "La fórmula es: V = n × 22.4 L/mol.\nDonde V es el volumen en litros.\nn es la cantidad de sustancia en moles.\n22.4 L/mol es el volumen molar en CNPT.\nSolo multiplica los moles por 22.4 y listo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Aplica la fórmula correctamente",
        "detail": "Identifica los moles de gas que tienes.\nAsegúrate de que el gas esté en CNPT.\nMultiplica esos moles por 22.4 L/mol.\nEl resultado será el volumen en litros.\nRecuerda: si tienes líquidos o sólidos, no uses esta fórmula."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "¿Cuántos litros ocupan 3 moles de gas nitrógeno (N₂) en CNPT?",
        "stepsLatex": [
          "Identificamos: n = 3 mol, gas en CNPT.",
          "Aplicamos la fórmula: V = n × 22.4 L/mol.",
          "V = 3 × 22.4 = 67.2 L."
        ],
        "finalAnswerLatex": "3 moles de N₂ en CNPT ocupan 67.2 litros."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En un experimento, se producen 0.5 moles de dióxido de carbono (CO₂) en CNPT. ¿Qué volumen ocupará? Si el gas se almacena en un globo, ¿cuántos globos de 2 litros se necesitarían para contenerlo todo?",
        "stepsLatex": [
          "Calculamos el volumen: V = 0.5 mol × 22.4 L/mol = 11.2 L.",
          "Para saber cuántos globos de 2 L se necesitan, dividimos: 11.2 L ÷ 2 L/globo = 5.6.",
          "Como no podemos tener medio globo, necesitamos 6 globos (el último tendrá menos gas)."
        ],
        "finalAnswerLatex": "El CO₂ ocupa 11.2 L en CNPT, y se necesitan 6 globos de 2 L para contenerlo."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Calcular el volumen de 2 moles de agua líquida usando 22.4 L/mol: V = 2 × 22.4 = 44.8 L (¡incorrecto!).",
      "rightTitle": "Forma correcta",
      "rightLatex": "El volumen molar de 22.4 L/mol solo aplica a gases en CNPT. Para líquidos, usa la densidad: V = masa / densidad.",
      "whyItHappens": "Es común olvidar que el volumen molar es una propiedad de los gases ideales en CNPT, no de líquidos o sólidos. ¡Siempre revisa el estado de la sustancia!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el volumen molar de un gas en CNPT?",
      "options": [
        "22.4 L/mol",
        "24.5 L/mol",
        "1 L/mol"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! En CNPT, 1 mol de cualquier gas ocupa 22.4 litros.",
      "retryFeedback": "Casi. Recuerda que en CNPT el volumen molar es 22.4 L/mol. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes 0.5 moles de gas en CNPT, ¿qué volumen ocupa?",
        "options": [
          "11.2 L",
          "22.4 L",
          "44.8 L"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! 0.5 × 22.4 = 11.2 L.",
        "retryFeedback": "Pista: multiplica los moles por 22.4 L/mol. 0.5 × 22.4 = ?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el volumen molar en CNPT.",
      "¡Excelente trabajo! Sigue así.",
      "¡Eres un crack de los gases!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa la fórmula y vuelve a intentarlo.",
      "Los errores son oportunidades para aprender. ¡Sigue adelante!",
      "Recuerda: solo para gases en CNPT. ¡Tú puedes!"
    ]
  },
  "tema-niv-qui-rendimiento-pureza": {
    "topicId": "tema-niv-qui-rendimiento-pureza",
    "realWorldHook": "¿Alguna vez cocinaste empanadas y te salieron menos de las que esperabas? ¡Eso es rendimiento! En química, medimos cuánto producto obtienes realmente comparado con lo que la teoría dice que deberías obtener.",
    "comic": {
      "mateoAsk": "Profe, si la teoría dice que debo obtener 20 g de producto, pero solo obtengo 16 g, ¿qué pasó? ¿Hice algo mal?",
      "profeExplain": "¡No hiciste nada mal, Mateo! En el laboratorio siempre hay pérdidas. El rendimiento porcentual se calcula así: 16 g obtenidos reales ÷ 20 g teóricos × 100 = 80 %. Eso significa que lograste el 80% de lo que esperabas.",
      "mateoAha": "¡Ah, ya entendí! El rendimiento porcentual es como cuando haces empanadas: si la receta dice 20 pero solo salen 16 enteras, tienes 80% de rendimiento."
    },
    "visualDiagramUrl": "svg://equation-balance?left=(16+g+%C3%B7+20+g)+%C3%97+100&right=80%25&hint=Rendimiento+porcentual",
    "visualDiagramCaption": "Rendimiento porcentual: 16 g obtenidos reales ÷ 20 g teóricos × 100 = 80 %.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Identifica la masa teórica",
        "detail": "La masa teórica es lo que calculas con la estequiometría, como si todo saliera perfecto.\nPor ejemplo, si la ecuación dice que de 20 g de reactivo obtendrás 20 g de producto, esa es tu masa teórica.\nSiempre se calcula antes de hacer el experimento."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Mide la masa real",
        "detail": "La masa real es lo que obtienes físicamente en el laboratorio después de filtrar, secar, etc.\nPuede ser menor que la teórica por pérdidas en la manipulación, reacciones incompletas o productos secundarios.\nPor ejemplo, si al final pesas 16 g, esa es tu masa real."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Aplica la fórmula del rendimiento",
        "detail": "Usa la fórmula: %R = (masa real ÷ masa teórica) × 100.\nDivide la masa real entre la masa teórica y multiplica por 100.\nEl resultado siempre será menor o igual a 100%.\nEjemplo: (16 g ÷ 20 g) × 100 = 80%."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Si la masa teórica de un producto es 50 g y la masa real obtenida es 40 g, ¿cuál es el rendimiento porcentual?",
        "stepsLatex": [
          "Masa real = 40 g, masa teórica = 50 g",
          "\\%R = \\frac{40}{50} \\times 100",
          "\\%R = 0.8 \\times 100 = 80\\%"
        ],
        "finalAnswerLatex": "\\%R = 80\\%"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una práctica, se esperaba obtener 25 g de un compuesto, pero solo se obtuvieron 20 g. ¿Cuál es el rendimiento porcentual? Si el compuesto se vende a Bs. 10 por gramo, ¿cuánto dinero se perdió por el rendimiento menor al 100%?",
        "stepsLatex": [
          "Masa real = 20 g, masa teórica = 25 g",
          "\\%R = \\frac{20}{25} \\times 100 = 80\\%",
          "Masa teórica - masa real = 25 g - 20 g = 5 g perdidos",
          "Pérdida económica = 5 g \\times Bs. 10/g = Bs. 50"
        ],
        "finalAnswerLatex": "Rendimiento = 80\\%, pérdida = Bs. 50"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "\\%R = \\frac{20}{16} \\times 100 = 125\\%",
      "rightTitle": "Forma correcta",
      "rightLatex": "\\%R = \\frac{16}{20} \\times 100 = 80\\%",
      "whyItHappens": "A veces invertimos la fórmula y ponemos la masa teórica arriba. Recuerda: el rendimiento nunca puede superar el 100%, porque la masa real siempre es menor o igual a la teórica."
    },
    "miniCheck": {
      "prompt": "⚡ Si la masa teórica es 30 g y la masa real es 24 g, ¿cuál es el rendimiento porcentual?",
      "options": [
        "80%",
        "125%",
        "24%"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! (24 ÷ 30) × 100 = 80%. ¡Muy bien!",
      "retryFeedback": "Casi. Recuerda dividir masa real entre masa teórica y multiplicar por 100."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estas afirmaciones es verdadera sobre el rendimiento porcentual?",
        "options": [
          "Siempre es mayor a 100%",
          "Puede ser menor o igual a 100%",
          "Solo se aplica a líquidos"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! El rendimiento porcentual nunca supera el 100% porque la masa real no puede ser mayor que la teórica.",
        "retryFeedback": "Piénsalo: la masa real es lo que obtienes, y la teórica es lo máximo posible. ¿Puedes obtener más de lo máximo?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el rendimiento porcentual.",
      "¡Eres un crack de la química!",
      "¡Sigue así, cada vez lo haces mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la fórmula y vuelve a intentarlo.",
      "¡Ánimo! Los errores son parte del aprendizaje.",
      "¡Tú puedes! Solo recuerda: real entre teórica por 100."
    ]
  }
};
