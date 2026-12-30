import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas de Biología y Vida (6 campamentos · 21 temas con gráficos SVG exactos)
 */
export const CAMP_BIOLOGIA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-niv-bio-niveles": {
    "topicId": "tema-niv-bio-niveles",
    "realWorldHook": "¿Sabías que tu cuerpo está hecho de células que se organizan como los ladrillos de una casa? ¡Y en el Altiplano, un rebaño de llamas forma una población, pero si sumamos la paja brava y los zorros, tenemos una comunidad!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos que un rebaño de llamas es una población y no una comunidad?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: 'Población (1 especie)' se refiere a un solo tipo de organismo, como todas las llamas del rebaño. En cambio, 'Comunidad (varias)' incluye diferentes especies que viven juntas, como las llamas, la paja brava y los zorros. Y si a esa comunidad le sumamos los factores abióticos como el agua y el suelo, obtenemos un 'Ecosistema = Comunidad + factores abióticos'.",
      "mateoAha": "¡Ah, ya entiendo! Población es una sola especie, comunidad son varias especies, y ecosistema es la comunidad más el ambiente físico."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=NIVELES+DE+ORGANIZACI%C3%93N&title=C%C3%A9lula+%E2%86%92+Ecosistema&left=Poblaci%C3%B3n+%281+especie%29&right=Comunidad+%28varias%29&footer=Ecosistema+%3D+Comunidad+%2B+factores+abi%C3%B3ticos",
    "visualDiagramCaption": "Niveles de organización: 1 especie = Población; varias especies = Comunidad; + factores abióticos = Ecosistema.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Niveles dentro del organismo",
        "detail": "La célula es la unidad básica de la vida.\nVarias células similares forman un tejido.\nLos tejidos se unen para formar órganos.\nLos órganos trabajan juntos en sistemas.\nY los sistemas forman un organismo completo, como tú o una llama."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Niveles ecológicos: población y comunidad",
        "detail": "Una población es un grupo de individuos de la misma especie que viven en un mismo lugar.\nPor ejemplo, todas las llamas de un rebaño en el Altiplano.\nUna comunidad está formada por todas las poblaciones de diferentes especies que conviven en ese lugar.\nPor ejemplo, las llamas, la paja brava y los zorros que interactúan."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Ecosistema: comunidad + ambiente",
        "detail": "El ecosistema incluye a la comunidad de seres vivos más los factores abióticos.\nLos factores abióticos son elementos no vivos como el agua, el suelo, la luz solar y la temperatura.\nAsí, el ecosistema es la suma de la comunidad y su entorno físico.\nEn el Altiplano, el ecosistema incluye llamas, paja brava, zorros, el suelo árido, el agua de lluvia y el aire frío."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: niveles de organización",
        "problemLatex": "Ordena correctamente los niveles de organización biológica desde lo más pequeño hasta lo más grande: organismo, célula, tejido, órgano, sistema.",
        "stepsLatex": [
          "La célula es la unidad más pequeña de vida.",
          "Varias células forman un tejido.",
          "Los tejidos forman órganos.",
          "Los órganos forman sistemas.",
          "Los sistemas forman un organismo."
        ],
        "finalAnswerLatex": "Célula → Tejido → Órgano → Sistema → Organismo"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: población vs comunidad",
        "problemLatex": "En una pradera del Altiplano hay 30 llamas, 15 ovejas y 5 zorros. Además, crece paja brava y hay un pequeño lago. ¿Cuál es la población de llamas? ¿Cuál es la comunidad? ¿Qué factores abióticos identificas?",
        "stepsLatex": [
          "La población de llamas son las 30 llamas, porque son de la misma especie.",
          "La comunidad incluye a todos los seres vivos: las 30 llamas, las 15 ovejas, los 5 zorros y la paja brava.",
          "Los factores abióticos son el agua del lago, el suelo y el aire."
        ],
        "finalAnswerLatex": "Población de llamas: 30 llamas. Comunidad: llamas, ovejas, zorros y paja brava. Factores abióticos: agua, suelo y aire."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir población con comunidad",
      "wrongLatex": "Decir que un rebaño de llamas es una comunidad porque hay muchas llamas.",
      "rightTitle": "Forma correcta: población es una sola especie",
      "rightLatex": "Un rebaño de llamas es una población porque todos son de la misma especie. Una comunidad incluiría otras especies como plantas y otros animales.",
      "whyItHappens": "Es fácil pensar que muchos individuos ya forman una comunidad, pero la comunidad requiere varias especies interactuando."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué es una población?",
      "options": [
        "Un grupo de individuos de la misma especie que viven en el mismo lugar.",
        "Un grupo de diferentes especies que viven juntas.",
        "El conjunto de factores abióticos de un lugar."
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Una población está formada por individuos de la misma especie.",
      "retryFeedback": "Pista: recuerda que población se refiere a una sola especie, como todas las llamas de un rebaño."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué incluye un ecosistema?",
        "options": [
          "Solo a los seres vivos de un lugar.",
          "A la comunidad de seres vivos más los factores abióticos.",
          "Únicamente a los factores abióticos como el agua y el suelo."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El ecosistema es la comunidad más el ambiente físico.",
        "retryFeedback": "Pista: el ecosistema suma lo vivo y lo no vivo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando los niveles de organización.",
      "¡Excelente trabajo! Sigue así."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la diferencia entre población y comunidad.",
      "¡Ánimo! Vuelve a intentarlo, lo estás haciendo bien."
    ]
  },
  "tema-niv-bio-ecologia": {
    "topicId": "tema-niv-bio-ecologia",
    "realWorldHook": "¿Sabías que cuando comes un plato de arroz con pollo, estás conectado con el Sol y con un montón de seres vivos? En Bolivia, desde el altiplano hasta el oriente, cada bocado cuenta una historia de energía que viaja por la cadena trófica. ¡Hoy vamos a descubrir quién come a quién y cómo se recicla todo en la naturaleza!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué las plantas son tan importantes en la cadena alimenticia? ¿Acaso no comen ellas también?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: 'Cadena trófica: Productores (plantas) → Consumidores → Descomponedores (hongos y bacterias)'. Las plantas son productores porque fabrican su propio alimento usando la energía del Sol, y solo ~10% de esa energía pasa al siguiente eslabón. Los consumidores, como los animales, comen a otros seres vivos, y los descomponedores, como hongos y bacterias, reciclan la materia.",
      "mateoAha": "¡Ah, ya entiendo! Las plantas son como la cocina que prepara la comida con luz solar, los animales son los comensales y los hongos son los que reciclan los restos. ¡Todo está conectado!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=CADENA+TR%C3%93FICA&title=Flujo+de+Energ%C3%ADa+Solar&left=Productores+%28Plantas%29&right=Consumidores+%E2%86%92+Hongos&footer=Solo+%7E10%25+de+la+energ%C3%ADa+pasa+al+siguiente+eslab%C3%B3n",
    "visualDiagramCaption": "Cadena trófica: Productores (plantas) → Consumidores → Descomponedores (hongos y bacterias).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Productores: la cocina del ecosistema",
        "detail": "Los productores son organismos autótrofos, como las plantas, algas y algunas bacterias.\nFabrican su propio alimento a partir de la luz solar, el agua y el dióxido de carbono mediante la fotosíntesis.\nPor eso decimos que son la base de toda cadena trófica: sin ellos, no habría energía para los demás.\nEn Bolivia, los pastizales del altiplano, los árboles de la Amazonía y hasta el fitoplancton de los lagos son productores."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Consumidores: los comensales",
        "detail": "Los consumidores son heterótrofos: no pueden fabricar su alimento y deben comer a otros seres vivos.\nSe clasifican en primarios (herbívoros, comen plantas), secundarios (carnívoros que comen herbívoros) y terciarios (comen a otros carnívoros).\nCada vez que la energía pasa de un eslabón a otro, se pierde aproximadamente el 90% en forma de calor y actividades vitales; solo el 10% queda disponible para el siguiente nivel.\nPor eso las cadenas tróficas suelen tener pocos eslabones: no alcanza la energía para muchos más."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Descomponedores: el equipo de reciclaje",
        "detail": "Los descomponedores, como hongos y bacterias, se alimentan de restos de organismos y de desechos.\nTransforman la materia orgánica en sustancias inorgánicas que vuelven al suelo, al agua y al aire.\nAsí, los nutrientes pueden ser reutilizados por los productores, cerrando el ciclo.\nSin ellos, los restos se acumularían y los nutrientes no estarían disponibles para las plantas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica los niveles tróficos en la siguiente cadena: pasto → conejo → zorro → hongos.",
        "stepsLatex": [
          "El pasto es un organismo autótrofo que fabrica su alimento con luz solar: es un productor.",
          "El conejo come pasto: es un consumidor primario (herbívoro).",
          "El zorro come conejos: es un consumidor secundario (carnívoro).",
          "Los hongos descomponen los restos de todos ellos: son descomponedores."
        ],
        "finalAnswerLatex": "Productor: pasto; Consumidor primario: conejo; Consumidor secundario: zorro; Descomponedores: hongos."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En un ecosistema de los valles de Bolivia, la energía solar que llega a las plantas es de 10,000 kcal. Si solo el 10% de la energía pasa de un nivel trófico al siguiente, ¿cuánta energía estará disponible para un consumidor terciario?",
        "stepsLatex": [
          "Energía en productores (plantas): 10,000 kcal.",
          "Energía para consumidores primarios (herbívoros): 10% de 10,000 = 1,000 kcal.",
          "Energía para consumidores secundarios (carnívoros que comen herbívoros): 10% de 1,000 = 100 kcal.",
          "Energía para consumidores terciarios (carnívoros que comen a otros carnívoros): 10% de 100 = 10 kcal."
        ],
        "finalAnswerLatex": "La energía disponible para un consumidor terciario es de 10 kcal."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir autótrofos con heterótrofos: creer que las plantas son heterótrofas porque absorben agua y minerales del suelo.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Los autótrofos fabrican su propio alimento (plantas, algas); los heterótrofos necesitan comer a otros seres vivos (animales, hongos).",
      "whyItHappens": "Porque las plantas absorben agua y minerales, pero eso no es 'comer' en el sentido de obtener energía de otros organismos; ellas producen su propio alimento con la fotosíntesis."
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida de comprensión",
      "options": [
        "Las plantas son heterótrofas porque absorben agua del suelo.",
        "Las plantas son autótrofas porque fabrican su propio alimento usando la luz solar.",
        "Los hongos son productores porque descomponen materia orgánica."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Las plantas son autótrofas: producen su alimento mediante la fotosíntesis, usando luz solar, agua y dióxido de carbono.",
      "retryFeedback": "Recuerda: los autótrofos fabrican su propio alimento; los heterótrofos deben comer a otros. ¿Quiénes fabrican su alimento con luz solar?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta rápida",
        "options": [
          "El zorro es un consumidor primario.",
          "El conejo es un consumidor secundario.",
          "El pasto es un productor."
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El pasto es un productor porque fabrica su alimento con la luz del sol.",
        "retryFeedback": "Piensa en quién fabrica su propio alimento en la cadena: pasto → conejo → zorro → hongos."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la ecología! 🌱",
      "¡Dominas la cadena trófica como un experto! 🦊",
      "¡Sigue así, científico! 🔬"
    ],
    "funErrorMessages": [
      "¡No te preocupes, vuelve a intentarlo! 💪",
      "¡Casi! Revisa los conceptos y prueba de nuevo. 🌟",
      "¡Ánimo! Cada error te acerca al éxito. 🚀"
    ]
  },
  "tema-niv-bio-taxonomia": {
    "topicId": "tema-niv-bio-taxonomia",
    "realWorldHook": "¿Sabías que cuando compras champiñones en el mercado de La Paz, en realidad estás comprando un ser vivo que NO es planta? ¡Y que los científicos usan un nombre secreto en latín para cada especie, como si fuera su apellido y nombre?",
    "comic": {
      "mateoAsk": "Profe, ¿por qué los hongos no son plantas si crecen en la tierra como ellas?",
      "profeExplain": "¡Buena pregunta, Mateo! En el gráfico ves los 5 reinos: Monera, Protista, Fungi, Plantae y Animalia. Los hongos forman el reino Fungi porque no hacen fotosíntesis, sino que absorben su alimento. Además, cada especie tiene un nombre científico binomial: Género + especie, como en Homo sapiens.",
      "mateoAha": "¡Ah! Entonces los hongos son su propio reino, Fungi, y el nombre científico es como apellido (Género) + nombre (especie)."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=TAXONOM%C3%8DA+%C2%B7+5+REINOS&title=Dominio+%E2%86%92+Especie&left=Monera+%C2%B7+Protista&right=Fungi+%C2%B7+Plantae+%C2%B7+Animalia&footer=Nombre+cient%C3%ADfico%3A+G%C3%A9nero+%2B+especie",
    "visualDiagramCaption": "Los 5 reinos de la vida: Monera, Protista, Fungi, Plantae y Animalia.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los 5 reinos de la vida",
        "detail": "Los seres vivos se clasifican en 5 reinos según su tipo de célula y nutrición:\n1. Monera: bacterias, células procariotas (sin núcleo).\n2. Protista: protozoos y algas, células eucariotas simples.\n3. Fungi: hongos, eucariotas, nutrición por absorción.\n4. Plantae: plantas, eucariotas, hacen fotosíntesis.\n5. Animalia: animales, eucariotas, nutrición por ingestión."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Nomenclatura binomial",
        "detail": "Cada especie tiene un nombre científico de dos palabras en latín:\n- Primera palabra: Género, con mayúscula inicial.\n- Segunda palabra: especie, con minúscula.\nSe escribe en cursiva o subrayado.\nEjemplo: Homo sapiens (ser humano).\nHomo = Género, sapiens = especie."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Hongos: reino Fungi",
        "detail": "Los hongos NO son plantas porque:\n- No realizan fotosíntesis.\n- Se alimentan absorbiendo nutrientes del ambiente.\n- Su pared celular es de quitina, no de celulosa.\nEjemplo: los champiñones pertenecen al reino Fungi."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Identifica el Género y la especie en el nombre científico *Canis lupus* (lobo).",
        "stepsLatex": [
          "La primera palabra es *Canis*: empieza con mayúscula, es el Género.",
          "La segunda palabra es *lupus*: empieza con minúscula, es la especie."
        ],
        "finalAnswerLatex": "Género: *Canis*, especie: *lupus*."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una feria de Bolivia, un vendedor ofrece champiñones y los llama 'plantas'. ¿A qué reino pertenecen realmente y por qué?",
        "stepsLatex": [
          "Los champiñones son hongos, por lo tanto pertenecen al reino Fungi.",
          "No son plantas porque no realizan fotosíntesis; obtienen su alimento por absorción.",
          "Además, su pared celular es de quitina, no de celulosa."
        ],
        "finalAnswerLatex": "Reino Fungi, porque no hacen fotosíntesis y se nutren por absorción."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Clasificar a los hongos como plantas (Reino Plantae).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Los hongos pertenecen al Reino Fungi.",
      "whyItHappens": "Porque los hongos crecen en la tierra y a veces parecen plantas, pero no hacen fotosíntesis."
    },
    "miniCheck": {
      "prompt": "⚡ ¿A qué reino pertenecen los champiñones?",
      "options": [
        "Plantae",
        "Fungi",
        "Animalia"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Los champiñones son hongos y pertenecen al reino Fungi porque no hacen fotosíntesis.",
      "retryFeedback": "Pista: recuerda que los hongos no son plantas, tienen su propio reino."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En el nombre científico *Homo sapiens*, ¿qué parte es el Género?",
        "options": [
          "Homo",
          "sapiens",
          "Ninguna"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! *Homo* es el Género y va con mayúscula.",
        "retryFeedback": "Pista: el Género es la primera palabra y va con mayúscula."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los 5 reinos y la nomenclatura binomial.",
      "¡Genial! Ahora puedes clasificar seres vivos como un científico."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa los pasos y vuelve a intentarlo.",
      "¡Tú puedes! Recuerda que los hongos no son plantas."
    ]
  },
  "tema-niv-bio-evolucion": {
    "topicId": "tema-niv-bio-evolucion",
    "realWorldHook": "¿Sabías que los osos hormigueros tienen lenguas larguísimas para comer hormigas? Eso no pasó de la noche a la mañana: la naturaleza fue seleccionando a los que tenían lenguas un poquito más largas. ¡Hoy descubrirás cómo funciona ese filtro natural!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué algunos animales sobreviven mejor que otros? ¿Es porque son más fuertes?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: 'Variación y Adaptación'. Ahí dice que el 'Mejor adaptado' es el que deja 'Más descendencia'. No sobrevive el más fuerte, sino el mejor adaptado. Por ejemplo, un murciélago y una ballena tienen huesos similares en sus extremidades, pero cada uno está adaptado a su ambiente: volar o nadar.",
      "mateoAha": "¡Ah, ya entiendo! No se trata de fuerza, sino de estar bien adaptado al lugar donde vives. Y si eso se hereda, los hijos también lo tendrán."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=SELECCI%C3%93N+NATURAL&title=Variaci%C3%B3n+y+Adaptaci%C3%B3n&left=Mejor+adaptado&right=M%C3%A1s+descendencia&footer=No+sobrevive+el+m%C3%A1s+fuerte%2C+sino+el+mejor+adaptado",
    "visualDiagramCaption": "Selección natural: los organismos mejor adaptados dejan más descendencia.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Variabilidad heredable",
        "detail": "Dentro de una misma especie, los individuos no son idénticos: hay variaciones.\nPor ejemplo, algunos escarabajos son verdes y otros marrones.\nEstas diferencias pueden heredarse de padres a hijos.\nSin variación heredable, no hay evolución posible."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El ambiente como filtro",
        "detail": "El ambiente pone pruebas: depredadores, clima, alimento.\nLos individuos con variaciones que les ayudan a superar esas pruebas sobreviven más y se reproducen más.\nAsí, el ambiente 'filtra' a los mejor adaptados.\nNo es que el animal 'decida' cambiar, sino que nace con una variación que resulta útil."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Órganos homólogos vs. análogos",
        "detail": "Órganos homólogos: tienen el mismo origen embrionario y estructura básica, aunque cumplan funciones distintas.\nEjemplo: el ala de un murciélago y la aleta de una ballena tienen los mismos huesos (húmero, radio, cúbito, etc.), pero uno vuela y la otra nada.\nÓrganos análogos: tienen función similar pero origen distinto.\nEjemplo: el ala de un insecto y el ala de un ave: ambos vuelan, pero sus estructuras son completamente diferentes.\nLa clave: homólogos = mismo ancestro; análogos = misma función, distinto ancestro."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "En una población de polillas, algunas son claras y otras oscuras. En un bosque con corteza oscura, ¿cuáles tienen más probabilidad de sobrevivir y reproducirse?",
        "stepsLatex": [
          "Las polillas oscuras se camuflan mejor en la corteza oscura.",
          "Por eso, son menos vistas por los depredadores y sobreviven más.",
          "Al sobrevivir más, dejan más descendencia, que hereda el color oscuro."
        ],
        "finalAnswerLatex": "Las polillas oscuras tienen más probabilidad de sobrevivir y reproducirse."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Un grupo de bacterias vive en un ambiente con un antibiótico. Algunas bacterias tienen una mutación que las hace resistentes. Explica cómo la selección natural actúa en este caso y por qué es un problema para la salud.",
        "stepsLatex": [
          "Las bacterias resistentes sobreviven al antibiótico, mientras que las no resistentes mueren.",
          "Las resistentes se reproducen y transmiten su resistencia a la descendencia.",
          "Con el tiempo, la población se vuelve mayoritariamente resistente, haciendo que el antibiótico pierda eficacia."
        ],
        "finalAnswerLatex": "La selección natural favorece a las bacterias resistentes, aumentando su proporción en la población y dificultando el tratamiento."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Creer que 'el más apto' es el más fuerte físicamente, como el león más grande.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El más apto es el mejor adaptado al ambiente. Por ejemplo, un ratón pequeño y rápido puede ser más apto que un ratón grande y lento si hay muchos depredadores.",
      "whyItHappens": "Porque en el lenguaje cotidiano 'apto' suena a 'fuerte', pero en evolución se refiere a la capacidad de sobrevivir y reproducirse en un ambiente específico."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué significa 'el más apto' en la selección natural?",
      "options": [
        "El que tiene más fuerza física",
        "El que está mejor adaptado a su ambiente",
        "El que vive más años"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La aptitud se mide por la capacidad de sobrevivir y reproducirse en un ambiente dado, no por la fuerza.",
      "retryFeedback": "Pista: recuerda el gráfico: 'No sobrevive el más fuerte, sino el mejor adaptado'."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué son órganos homólogos?",
        "options": [
          "Órganos que tienen la misma función pero distinto origen",
          "Órganos que tienen el mismo origen pero pueden tener funciones distintas",
          "Órganos que son idénticos en todas las especies"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Los homólogos comparten un ancestro común, aunque su función pueda cambiar.",
        "retryFeedback": "Pista: piensa en el ala del murciélago y la aleta de la ballena: mismos huesos, diferente uso."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás pensando como un verdadero biólogo evolutivo.",
      "¡Excelente! La selección natural ya no tiene secretos para ti.",
      "¡Fantástico! Sigue así, cada vez entiendes mejor la evolución."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa el paso a paso y vuelve a intentarlo.",
      "¡Ánimo! La evolución es un tema fascinante, sigue practicando.",
      "¡Tú puedes! Recuerda: el ambiente es el filtro, no la fuerza."
    ]
  },
  "tema-niv-bio-proeu": {
    "topicId": "tema-niv-bio-proeu",
    "realWorldHook": "¿Sabías que las bacterias que te dan dolor de garganta son células sin núcleo, mientras que las células de tu cuerpo y de las plantas sí tienen un núcleo bien cerrado? ¡Hoy descubriremos por qué son tan distintas y cómo eso explica desde una hoja verde hasta un yogur!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que las bacterias no tienen núcleo si igual tienen ADN? ¿Y por qué las plantas necesitan cloroplastos y pared celular?",
      "profeExplain": "Mira el gráfico: a la izquierda ves una célula procariota, sin núcleo definido, con su ADN suelto en el citoplasma. A la derecha, una célula eucariota con un núcleo bien definido donde vive el ADN. Las células vegetales además tienen pared celular y cloroplastos, pero ¡ojo! también tienen mitocondrias.",
      "mateoAha": "¡Ah! Entonces procariota = sin núcleo, eucariota = con núcleo, y las vegetales suman pared celular y cloroplastos, pero no pierden las mitocondrias."
    },
    "visualDiagramUrl": "svg://bio-cell?highlight=nucleo&label=Procariota+vs+Eucariota",
    "visualDiagramCaption": "Célula eucariota con núcleo definido (donde vive el ADN) frente a procariota sin núcleo.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Procariota: sin núcleo definido",
        "detail": "Las células procariotas, como las bacterias, NO tienen un núcleo con membrana que encierre su ADN.\nSu ADN está en una región llamada nucleoide, flotando en el citoplasma.\nNo tienen orgánulos membranosos como mitocondrias o cloroplastos.\nSu tamaño es muy pequeño (1-10 micrómetros).\nEjemplo: la bacteria que usamos para hacer yogur."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Eucariota: con núcleo definido",
        "detail": "Las células eucariotas (animales, vegetales y hongos) SÍ tienen un núcleo con membrana que guarda el ADN.\nPoseen orgánulos membranosos: mitocondrias (para energía), retículo endoplasmático, aparato de Golgi, etc.\nSon más grandes (10-100 micrómetros).\nEjemplo: una célula de tu piel o una célula de hoja."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Vegetal vs. Animal: diferencias extra",
        "detail": "Las células vegetales tienen PARED CELULAR de celulosa (rigidez) y CLOROPLASTOS (fotosíntesis).\nLas células animales NO tienen pared celular ni cloroplastos.\nPero ¡ambas tienen mitocondrias! Las vegetales también respiran.\nLas vegetales suelen tener una gran vacuola central; las animales, vacuolas pequeñas.\nEjemplo: célula de hoja = eucariota vegetal con cloroplastos, pared celular y mitocondrias."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identifica el tipo de célula",
        "problemLatex": "Observa una célula que tiene núcleo definido, mitocondrias y cloroplastos. ¿Qué tipo de célula es?",
        "stepsLatex": [
          "Paso 1: Tiene núcleo definido → es eucariota.",
          "Paso 2: Tiene cloroplastos y (probablemente) pared celular → es vegetal.",
          "Paso 3: También tiene mitocondrias, lo cual es correcto en vegetales."
        ],
        "finalAnswerLatex": "Es una célula eucariota vegetal."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: compara bacteria y célula de hoja",
        "problemLatex": "Una bacteria (procariota) y una célula de hoja (eucariota vegetal). ¿Cuál de las siguientes afirmaciones es correcta?\nA) La bacteria tiene núcleo y la célula de hoja no.\nB) La célula de hoja tiene pared celular y cloroplastos, pero no mitocondrias.\nC) La bacteria no tiene núcleo definido; la célula de hoja sí tiene núcleo, pared celular y cloroplastos.\nD) Ambas tienen cloroplastos.",
        "stepsLatex": [
          "Paso 1: La bacteria es procariota → sin núcleo definido. Descartar A.",
          "Paso 2: La célula vegetal tiene mitocondrias (realiza respiración celular). Descartar B.",
          "Paso 3: La bacteria no tiene cloroplastos. Descartar D.",
          "Paso 4: La opción C es correcta: bacteria sin núcleo; célula de hoja con núcleo, pared y cloroplastos."
        ],
        "finalAnswerLatex": "La afirmación correcta es la C."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: creer que las vegetales no tienen mitocondrias",
      "wrongLatex": "\\text{Las células vegetales solo tienen cloroplastos y no mitocondrias.}",
      "rightTitle": "Forma correcta: las vegetales también tienen mitocondrias",
      "rightLatex": "\\text{Las células vegetales tienen cloroplastos Y mitocondrias; ambas son necesarias.}",
      "whyItHappens": "Como nos enseñan que los cloroplastos son para la fotosíntesis, pensamos que las mitocondrias sobran. Pero las plantas también respiran y necesitan energía de las mitocondrias."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas células NO tiene núcleo definido?",
      "options": [
        "Célula animal",
        "Bacteria",
        "Célula vegetal"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Las bacterias son procariotas y no tienen núcleo con membrana; su ADN está suelto en el citoplasma.",
      "retryFeedback": "Pista: recuerda que las procariotas son las más simples, como las bacterias. Las eucariotas (animales y vegetales) sí tienen núcleo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué estructura tienen las células vegetales pero NO las animales?",
        "options": [
          "Mitocondrias",
          "Pared celular y cloroplastos",
          "Núcleo"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La pared celular y los cloroplastos son exclusivos de las células vegetales (y algunas algas).",
        "retryFeedback": "Pista: las mitocondrias y el núcleo están en ambas. Busca lo que da rigidez y color verde."
      },
      {
        "prompt": "⚡ ¿Las bacterias tienen ADN?",
        "options": [
          "Sí, pero no está en un núcleo",
          "No, no tienen ADN",
          "Solo algunas tienen ADN"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! Las bacterias tienen ADN circular en el nucleoide, pero no un núcleo con membrana.",
        "retryFeedback": "Pista: todo ser vivo necesita ADN para funcionar. Las bacterias lo tienen, pero no encerrado en un núcleo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la diferencia entre procariotas y eucariotas.",
      "¡Excelente! Ahora puedes explicar esto hasta a tu mascota.",
      "¡Bravo! Eres un experto en células."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Repasa la regla de oro: procariota = sin núcleo, eucariota = con núcleo.",
      "¡Ánimo! Vuelve a mirar el gráfico y verás que todo tiene sentido.",
      "¡Sigue intentando! Cada error te acerca al acierto."
    ]
  },
  "tema-niv-bio-celula": {
    "topicId": "tema-niv-bio-celula",
    "realWorldHook": "¿Sabías que tu cuerpo es como una ciudad llena de fábricas y centrales eléctricas? ¡Pues cada célula también tiene sus propios trabajadores y oficinas! Hoy vamos a descubrir cómo funciona esa ciudad microscópica.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué dicen que la mitocondria es la fábrica de energía? ¿Y qué hace el ribosoma?",
      "profeExplain": "Mira el gráfico de la célula eucariota: la mitocondria está destacada como la fábrica de energía ATP, y el ribosoma es como una pequeña fábrica de proteínas. El núcleo guarda el ADN, el manual de instrucciones. ¡Cada organelo tiene su oficio!",
      "mateoAha": "¡Ah, entonces la mitocondria produce ATP y el ribosoma fabrica proteínas! Son como la central eléctrica y la fábrica de la ciudad celular."
    },
    "visualDiagramUrl": "svg://bio-cell?highlight=mitocondria&label=C%C3%A9lula+Eucariota",
    "visualDiagramCaption": "Organelos de la célula eucariota: destacando la mitocondria (fábrica de energía ATP).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La célula: una ciudad en miniatura",
        "detail": "Imagina una ciudad: necesita energía, fábricas, un centro de control y una muralla.\nLa célula tiene lo mismo: mitocondrias (central eléctrica), ribosomas (fábricas de proteínas), núcleo (centro de control con ADN) y membrana plasmática (muralla que la protege).\nCada organelo cumple un oficio único y trabajan en equipo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Mitocondria: la central eléctrica",
        "detail": "La mitocondria produce ATP, la molécula que da energía a la célula.\nEs como una central eléctrica que genera electricidad para toda la ciudad.\nSin mitocondrias, la célula no tendría energía para hacer sus funciones."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Ribosoma y núcleo: fábrica y manual",
        "detail": "El ribosoma fabrica proteínas siguiendo las instrucciones del ADN.\nEl núcleo guarda el ADN, que es como el manual de instrucciones de la célula.\nAsí, el núcleo envía mensajes y los ribosomas construyen lo necesario."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "¿Qué organelo sintetiza proteínas?",
        "stepsLatex": [
          "Recordamos que el ribosoma es la fábrica de proteínas.",
          "Por lo tanto, el ribosoma sintetiza proteínas."
        ],
        "finalAnswerLatex": "El ribosoma."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una célula, la mitocondria no funciona bien. ¿Qué le faltaría a la célula?",
        "stepsLatex": [
          "La mitocondria produce ATP, la energía de la célula.",
          "Si no funciona, la célula tendría poca energía.",
          "Entonces le faltaría ATP."
        ],
        "finalAnswerLatex": "Le faltaría energía (ATP)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "La pared celular está en todas las células.",
      "rightTitle": "Forma correcta",
      "rightLatex": "La membrana plasmática está en todas las células; la pared celular solo en plantas, hongos y bacterias.",
      "whyItHappens": "Es fácil confundir la pared celular con la membrana plasmática porque ambas protegen la célula, pero la pared es un extra que solo tienen algunos seres vivos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué organelo produce ATP?",
      "options": [
        "Ribosoma",
        "Mitocondria",
        "Núcleo"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La mitocondria es la central eléctrica que produce ATP.",
      "retryFeedback": "Pista: recuerda que la mitocondria es como una central eléctrica."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué organelo guarda el ADN?",
        "options": [
          "Núcleo",
          "Ribosoma",
          "Membrana plasmática"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El núcleo es el centro de control que guarda el ADN.",
        "retryFeedback": "Pista: el ADN es el manual de instrucciones y está en el núcleo."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando la ciudad celular.",
      "¡Excelente! La célula no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa los organelos y sus funciones.",
      "¡Tú puedes! Vuelve a intentarlo con calma."
    ]
  },
  "tema-niv-bio-membrana": {
    "topicId": "tema-niv-bio-membrana",
    "realWorldHook": "¿Alguna vez has visto cómo una pasa se hincha cuando la pones en agua? ¡Eso es la membrana celular en acción! La membrana decide qué entra y qué sale de la célula, como un portero súper inteligente. Hoy aprenderás cómo lo hace, ¡y verás que a veces necesita energía (ATP) y a veces no!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces la célula gasta energía para mover cosas y otras veces no? ¿No que siempre necesita ATP?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la membrana celular es una bicapa fosfolipídica semipermeable. En el transporte pasivo, como la ósmosis (sin ATP), las moléculas se mueven de donde hay más a donde hay menos, sin gastar energía. En cambio, en el transporte activo, como la bomba (usa ATP), la célula gasta ATP para mover sustancias de donde hay menos a donde hay más, como pedalear cuesta arriba.",
      "mateoAha": "¡Ah, ya entendí! Ósmosis es como dejarse llevar por la corriente (sin ATP), y la bomba es como remar contra la corriente (con ATP). ¡Qué genial!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=MEMBRANA+CELULAR&title=Transporte+Pasivo+vs.+Activo&left=%C3%93smosis+%28sin+ATP%29&right=Bomba+%28usa+ATP%29&footer=Bicapa+fosfolip%C3%ADdica+semipermeable",
    "visualDiagramCaption": "Membrana celular: el transporte pasivo (ósmosis) no gasta ATP; el activo sí gasta ATP.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La membrana celular: el portero de la célula",
        "detail": "La membrana celular es una capa delgada que rodea a la célula.\nEstá formada por una bicapa de fosfolípidos, que son como dos filas de moléculas con cabeza y cola.\nEs semipermeable: deja pasar algunas cosas (como agua y gases) pero bloquea otras (como iones grandes).\nSu función es regular lo que entra y sale, manteniendo a la célula sana y equilibrada."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Transporte pasivo: sin gastar ATP",
        "detail": "En el transporte pasivo, las sustancias se mueven de donde hay más concentración a donde hay menos.\nEsto ocurre sin gastar energía (ATP), porque es como dejarse llevar por una pendiente.\nHay dos tipos principales: difusión (para moléculas pequeñas como el oxígeno) y ósmosis (para el agua).\nLa ósmosis es el paso de agua a través de la membrana, y no gasta ATP."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Transporte activo: usando ATP",
        "detail": "En el transporte activo, la célula mueve sustancias de donde hay menos a donde hay más concentración.\nPara lograrlo, necesita energía: gasta ATP (la moneda energética de la célula).\nUn ejemplo es la bomba de iones, que saca iones de sodio (Na+) y mete iones de potasio (K+) usando ATP.\nEs como pedalear cuesta arriba en bicicleta: requiere esfuerzo extra."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: ósmosis",
        "problemLatex": "En un vaso hay agua con mucha sal (alta concentración) y dentro de una célula hay agua con poca sal (baja concentración). ¿Qué proceso ocurre para que el agua entre o salga de la célula? ¿Gasta ATP?",
        "stepsLatex": [
          "El agua se mueve de donde hay menos concentración de solutos (dentro de la célula) a donde hay más concentración de solutos (fuera de la célula).",
          "Este movimiento de agua a través de la membrana se llama ósmosis.",
          "La ósmosis es un tipo de transporte pasivo, por lo tanto, no gasta ATP."
        ],
        "finalAnswerLatex": "Ocurre ósmosis: el agua sale de la célula (de menor a mayor concentración de solutos) y no gasta ATP."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: bomba de sodio-potasio",
        "problemLatex": "La bomba de sodio-potasio saca 3 iones de sodio (Na+) hacia fuera y mete 2 iones de potasio (K+) hacia dentro de la célula. Si dentro hay más potasio y fuera más sodio, ¿este proceso es pasivo o activo? ¿Por qué?",
        "stepsLatex": [
          "La bomba mueve iones en contra de sus gradientes de concentración: saca Na+ cuando ya hay más Na+ fuera, y mete K+ cuando ya hay más K+ dentro.",
          "Para mover sustancias de donde hay menos a donde hay más, se necesita energía.",
          "La célula gasta ATP para realizar este transporte.",
          "Por lo tanto, es transporte activo."
        ],
        "finalAnswerLatex": "Es transporte activo porque va contra el gradiente de concentración y requiere ATP."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir ósmosis con transporte activo",
      "wrongLatex": "Pensar que la ósmosis gasta ATP porque mueve agua a través de la membrana.",
      "rightTitle": "Forma correcta: la ósmosis es pasiva",
      "rightLatex": "La ósmosis es el paso de agua de mayor a menor concentración de agua (o de menor a mayor concentración de solutos) y NO gasta ATP.",
      "whyItHappens": "A veces confundimos el movimiento de agua con un proceso que requiere energía, pero la ósmosis es un tipo de difusión facilitada que ocurre espontáneamente sin gasto energético."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estos procesos NO gasta ATP?",
      "options": [
        "Bomba de sodio-potasio",
        "Ósmosis",
        "Transporte activo de glucosa"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La ósmosis es transporte pasivo, el agua se mueve sin gastar ATP.",
      "retryFeedback": "Pista: recuerda que el transporte pasivo ocurre de más a menos concentración y no necesita energía."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de transporte usa ATP para mover sustancias de menor a mayor concentración?",
        "options": [
          "Difusión simple",
          "Ósmosis",
          "Transporte activo"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El transporte activo gasta ATP para ir contra el gradiente.",
        "retryFeedback": "Pista: piensa en el ejemplo de pedalear cuesta arriba, eso requiere energía."
      },
      {
        "prompt": "⚡ La membrana celular es semipermeable porque...",
        "options": [
          "Deja pasar todas las sustancias",
          "Solo deja pasar agua",
          "Permite el paso selectivo de algunas sustancias"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Correcto! La membrana regula qué entra y sale, no es completamente permeable ni impermeable.",
        "retryFeedback": "Pista: la membrana actúa como un portero que selecciona lo que pasa."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el transporte celular como un experto.",
      "¡Excelente trabajo! La célula estaría orgullosa de ti.",
      "¡Sigue así! Cada vez entiendes mejor cómo funciona la vida a nivel celular."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los pasos y verás que pronto lo entiendes.",
      "¡Ánimo! La práctica hace al maestro, vuelve a intentarlo.",
      "¡Tú puedes! Revisa la diferencia entre pasivo y activo, y lo lograrás."
    ]
  },
  "tema-niv-bio-energia": {
    "topicId": "tema-niv-bio-energia",
    "realWorldHook": "¿Alguna vez te has preguntado cómo las plantas obtienen su alimento sin comer? ¡Y cómo tu cuerpo convierte un pan en energía para correr! Hoy descubriremos que las células tienen una batería recargable llamada ATP.",
    "comic": {
      "mateoAsk": "Profe, ¿las plantas solo hacen fotosíntesis? ¿Y qué es eso del ATP?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la luz solar se transforma en glucosa durante la fotosíntesis en el cloroplasto, y luego esa glucosa se convierte en ATP en la mitocondria mediante la respiración celular. Las plantas también hacen respiración celular, ¡no solo fotosíntesis!",
      "mateoAha": "¡Ah, entonces el ATP es como una batería recargable que todas las células usan para obtener energía!"
    },
    "visualDiagramUrl": "svg://bio-energy?mode=photosynthesis",
    "visualDiagramCaption": "Fotosíntesis y respiración celular: la luz solar se transforma en glucosa y luego en ATP.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Fotosíntesis: capturar la luz",
        "detail": "La fotosíntesis ocurre en el cloroplasto de las células vegetales.\nAllí se usa la energía de la luz solar para transformar dióxido de carbono (CO₂) y agua (H₂O) en glucosa y oxígeno (O₂).\nLa ecuación general es: 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂.\nLa glucosa guarda la energía química que luego se usará."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Respiración celular: liberar energía",
        "detail": "La respiración celular ocurre en la mitocondria de casi todas las células, incluidas las de plantas y animales.\nEn este proceso, la glucosa se combina con oxígeno para liberar energía en forma de ATP, dióxido de carbono y agua.\nLa ecuación simplificada es: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía (ATP).\nAsí, la energía almacenada en la glucosa se transforma en una forma utilizable por la célula."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "ATP: la batería universal",
        "detail": "El ATP (adenosín trifosfato) es como una batería recargable que todas las células usan para realizar sus funciones.\nCuando la célula necesita energía, rompe un enlace de ATP y lo convierte en ADP, liberando energía.\nLuego, durante la respiración celular, el ADP se vuelve a cargar a ATP.\nPor eso decimos que el ATP es la moneda energética de la célula."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Completa la ecuación de la fotosíntesis: $6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{luz} \\rightarrow \\text{?} + 6\\,\\text{O}_2$",
        "stepsLatex": [
          "La fotosíntesis produce glucosa y oxígeno.",
          "La fórmula de la glucosa es $\\text{C}_6\\text{H}_{12}\\text{O}_6$.",
          "Entonces, el producto que falta es la glucosa."
        ],
        "finalAnswerLatex": "$\\text{C}_6\\text{H}_{12}\\text{O}_6$ (glucosa)"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Una planta de maíz produce 180 g de glucosa en un día. ¿Cuántos gramos de oxígeno libera? (Masas molares: glucosa = 180 g/mol, O₂ = 32 g/mol)",
        "stepsLatex": [
          "La ecuación balanceada es: $6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2$.",
          "Por cada mol de glucosa (180 g) se producen 6 moles de O₂.",
          "6 moles de O₂ = $6 \\times 32 = 192$ g de O₂.",
          "Como se producen 180 g de glucosa (1 mol), se liberan 192 g de O₂."
        ],
        "finalAnswerLatex": "192 g de $\\text{O}_2$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Las plantas solo realizan fotosíntesis y no respiración celular.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Las plantas realizan fotosíntesis en los cloroplastos y también respiración celular en las mitocondrias.",
      "whyItHappens": "Es común pensar que como las plantas producen su propio alimento, no necesitan respirar. Pero la respiración celular es necesaria para obtener energía de la glucosa en todas las células vivas, incluidas las vegetales."
    },
    "miniCheck": {
      "prompt": "⚡ ¿En qué organelo celular se realiza la fotosíntesis?",
      "options": [
        "Mitocondria",
        "Cloroplasto",
        "Núcleo"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La fotosíntesis ocurre en el cloroplasto, donde se captura la energía solar.",
      "retryFeedback": "Pista: es el organelo verde que contiene clorofila."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la función principal del ATP?",
        "options": [
          "Almacenar información genética",
          "Transportar oxígeno",
          "Proporcionar energía a la célula"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El ATP es la molécula que suministra energía para las actividades celulares.",
        "retryFeedback": "Pista: es como una batería recargable para la célula."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás dominando la bioenergética.",
      "¡Genial! Sigue así, científico en acción.",
      "¡Fantástico! La energía fluye en ti."
    ],
    "funErrorMessages": [
      "¡No te desanimes! Revisa el paso y vuelve a intentarlo.",
      "¡Casi! La práctica te hará experto.",
      "¡Ánimo! Cada error es una oportunidad para aprender."
    ]
  },
  "tema-niv-bio-mitosis": {
    "topicId": "tema-niv-bio-mitosis",
    "realWorldHook": "¿Alguna vez te raspaste la rodilla jugando fútbol y al día siguiente ya estaba cicatrizando? ¡Eso es porque tus células se dividen como fotocopiadoras! En Bolivia, cada vez que te curas una herida, millones de células hacen mitosis para reparar tu piel.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace una célula para convertirse en dos células igualitas? ¿No se le pierde información en el camino?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: una célula madre con 46 cromosomas se divide y da dos células hijas, cada una con 46 cromosomas idénticos. Es como si fotocopiáramos un libro completo para tener dos copias exactamente iguales. Así, cuando te raspas la rodilla, las células de tu piel hacen mitosis para cerrar la herida sin perder ni un solo dato.",
      "mateoAha": "¡Ah, ya entendí! La mitosis es como sacar dos fotocopias idénticas de un libro: las dos células hijas tienen los mismos 46 cromosomas que la célula madre."
    },
    "visualDiagramUrl": "svg://bio-division?mode=mitosis&n2=46",
    "visualDiagramCaption": "Mitosis: 1 célula madre (46 cromosomas) se divide en 2 células hijas idénticas (46 cromosomas).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "La célula madre se prepara",
        "detail": "Antes de dividirse, la célula madre duplica su ADN.\nAsí, cada cromosoma tiene una copia extra.\nEn humanos, la célula madre tiene 46 cromosomas (2n).\nDespués de duplicar, hay 92 cromátidas hermanas, pero siguen siendo 46 cromosomas.\nEsta preparación ocurre en la interfase."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Los cromosomas se alinean y separan",
        "detail": "Los cromosomas se condensan y se alinean en el centro de la célula (metafase).\nLuego, las cromátidas hermanas se separan hacia polos opuestos (anafase).\nCada polo recibe una copia idéntica de cada cromosoma.\nAl final, se forman dos núcleos nuevos (telofase)."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Dos células hijas idénticas",
        "detail": "La célula se divide en dos (citocinesis).\nCada célula hija recibe 46 cromosomas, igual que la madre.\nSon diploides (2n) y genéticamente idénticas.\nAsí creces y reparas tejidos: 1 célula → 2 células iguales."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Una célula madre con 46 cromosomas hace mitosis. ¿Cuántas células hijas se forman y cuántos cromosomas tiene cada una?",
        "stepsLatex": [
          "La mitosis produce 2 células hijas.",
          "Cada célula hija recibe una copia idéntica de los 46 cromosomas.",
          "Por lo tanto, cada célula hija tiene 46 cromosomas (2n)."
        ],
        "finalAnswerLatex": "Se forman 2 células hijas, cada una con 46 cromosomas."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Después de una cirugía, un paciente necesita regenerar tejido. Si una célula madre con 46 cromosomas se divide por mitosis tres veces seguidas, ¿cuántas células hijas se obtienen en total y cuántos cromosomas tiene cada una?",
        "stepsLatex": [
          "Cada división mitótica duplica el número de células: 1 → 2 → 4 → 8.",
          "Después de 3 divisiones, hay 2^3 = 8 células hijas.",
          "Cada célula hija conserva 46 cromosomas idénticos."
        ],
        "finalAnswerLatex": "Se obtienen 8 células hijas, cada una con 46 cromosomas."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir mitosis con meiosis: creer que la mitosis produce 4 células con la mitad de cromosomas (23).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Mitosis: 1 célula madre (46) → 2 células hijas idénticas (46 cada una).",
      "whyItHappens": "Porque la meiosis también es división celular, pero ocurre en células sexuales y produce 4 células con 23 cromosomas. La mitosis es para el cuerpo y mantiene el número de cromosomas."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántas células hijas se forman en la mitosis y con cuántos cromosomas?",
      "options": [
        "2 células hijas con 46 cromosomas cada una",
        "4 células hijas con 23 cromosomas cada una",
        "1 célula hija con 92 cromosomas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! La mitosis produce 2 células hijas idénticas con el mismo número de cromosomas (46).",
      "retryFeedback": "Recuerda: la mitosis es para el cuerpo, no para gametos. Produce 2 células iguales a la madre."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿En qué proceso se forman los gametos (óvulos y espermatozoides)?",
        "options": [
          "Mitosis",
          "Meiosis",
          "Fotosíntesis"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La meiosis produce gametos con la mitad de cromosomas.",
        "retryFeedback": "La mitosis es para células del cuerpo; la meiosis para células sexuales."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tus células estarían orgullosas.",
      "¡Perfecto! Ya dominas la mitosis como un experto.",
      "¡Sigue así! La biología es divertida."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa el paso a paso y vuelve a intentar.",
      "¡Ánimo! Cada error te acerca a la respuesta correcta.",
      "¡Tú puedes! La mitosis es más fácil de lo que parece."
    ]
  },
  "tema-niv-bio-meiosis": {
    "topicId": "tema-niv-bio-meiosis",
    "realWorldHook": "¿Sabías que cada uno de nosotros empezó con una sola célula que tenía 46 cromosomas? Para formar un bebé, papá y mamá aportan 23 cada uno. ¡La meiosis es la fábrica que produce esos gametos con la mitad de cromosomas!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace el cuerpo para que los óvulos y espermatozoides tengan solo 23 cromosomas si las otras células tienen 46?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: una célula madre con 46 cromosomas entra en meiosis y, después de dos divisiones seguidas, produce 4 gametos distintos, cada uno con 23 cromosomas. Así, cuando se unen el óvulo y el espermatozoide, el bebé vuelve a tener 46 exactos.",
      "mateoAha": "¡Ah, ya entendí! La meiosis reduce a la mitad el número de cromosomas y además crea 4 células diferentes. Por eso somos únicos."
    },
    "visualDiagramUrl": "svg://bio-division?mode=meiosis&n2=46",
    "visualDiagramCaption": "Meiosis: 1 célula madre (46 cromosomas) produce 4 gametos distintos (23 cromosomas cada uno).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es la meiosis?",
        "detail": "La meiosis es un tipo especial de división celular que ocurre en las células germinales, las que producen óvulos y espermatozoides.\nA diferencia de la mitosis, que hace copias idénticas, la meiosis busca reducir el número de cromosomas a la mitad y generar diversidad.\nSe realizan dos divisiones consecutivas: Meiosis I y Meiosis II.\nAl final, de una célula madre diploide (2n = 46) se obtienen 4 células hijas haploides (n = 23)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Meiosis I: la división reductora",
        "detail": "En la Meiosis I, los cromosomas homólogos se emparejan y pueden intercambiar fragmentos (entrecruzamiento), lo que aumenta la variabilidad.\nLuego, los homólogos se separan y se forman dos células hijas, cada una con 23 cromosomas pero cada cromosoma aún tiene dos cromátidas.\nAquí es donde ocurre la reducción: de 46 cromosomas (2n) a 23 cromosomas (n) por célula."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Meiosis II: la división ecuacional",
        "detail": "En la Meiosis II, las dos células hijas se dividen de nuevo, separando las cromátidas hermanas.\nEl resultado final son 4 células haploides, cada una con 23 cromosomas simples (una cromátida).\nEstas 4 células son los gametos: en el hombre, 4 espermatozoides; en la mujer, un óvulo funcional y tres cuerpos polares que se degeneran.\n¡Y cada gameto es genéticamente distinto gracias al entrecruzamiento y la segregación independiente!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Una célula germinal humana tiene 46 cromosomas. ¿Cuántos cromosomas tendrá cada gameto después de la meiosis?",
        "stepsLatex": [
          "La célula madre es diploide: 2n = 46.",
          "La meiosis reduce el número de cromosomas a la mitad: n = 23.",
          "Se producen 4 gametos, cada uno con 23 cromosomas."
        ],
        "finalAnswerLatex": "Cada gameto tendrá 23 cromosomas (n = 23)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Si un óvulo humano (n = 23) es fecundado por un espermatozoide (n = 23), ¿cuántos cromosomas tendrá el cigoto? Explica por qué.",
        "stepsLatex": [
          "El óvulo aporta 23 cromosomas y el espermatozoide aporta 23 cromosomas.",
          "Al unirse, sumamos: 23 + 23 = 46 cromosomas.",
          "El cigoto recupera el número diploide (2n = 46) de la especie humana."
        ],
        "finalAnswerLatex": "El cigoto tendrá 46 cromosomas (2n = 46)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "La meiosis produce células diploides (46 cromosomas).",
      "rightTitle": "Forma correcta",
      "rightLatex": "La meiosis produce células haploides (23 cromosomas).",
      "whyItHappens": "A veces confundimos meiosis con mitosis, que sí produce células diploides idénticas. Pero la meiosis reduce a la mitad el número de cromosomas para formar gametos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos cromosomas tiene un gameto humano después de la meiosis?",
      "options": [
        "46 cromosomas",
        "23 cromosomas",
        "92 cromosomas"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La meiosis reduce el número de cromosomas a la mitad: 23.",
      "retryFeedback": "Recuerda: la célula madre tiene 46 y la meiosis la reduce a la mitad. ¿Cuál es la mitad de 46?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántas células hijas se producen al final de la meiosis?",
        "options": [
          "2 células",
          "4 células",
          "8 células"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La meiosis produce 4 células haploides.",
        "retryFeedback": "Piensa: son dos divisiones seguidas. Después de la primera división hay 2 células, y luego cada una se divide otra vez. ¿Cuántas en total?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando la meiosis.",
      "¡Eres un crack de la genética!",
      "¡Sigue así, cada vez entiendes mejor!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, vuelve a intentarlo!",
      "¡Casi! Revisa el paso a paso y lo lograrás.",
      "¡Ánimo! La práctica te hará experto."
    ]
  },
  "tema-niv-bio-reproduccion": {
    "topicId": "tema-niv-bio-reproduccion",
    "realWorldHook": "¿Sabías que algunas bacterias pueden crear copias idénticas de sí mismas en minutos, mientras que tú tienes una mezcla única de genes de tus papás? ¡Hoy descubriremos por qué existen estas dos formas de reproducción!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué unas cosas se reproducen solas y otras necesitan dos?",
      "profeExplain": "¡Buena pregunta, Mateo! En la reproducción asexual, como en las bacterias, solo hay 1 padre y el resultado son clones idénticos. En cambio, en la reproducción sexual, como en los mamíferos y las flores, se necesitan 2 padres que aportan gametos (n + n = 2n), y eso crea variabilidad genética. Así que: asexual = clones, sexual = variabilidad.",
      "mateoAha": "¡Ah, ya entiendo! La asexual es como sacar fotocopias de un mismo molde, y la sexual es como mezclar dos recetas diferentes."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=REPRODUCCI%C3%93N&title=Asexual+vs.+Sexual&left=1+padre+%3D+clones&right=2+padres+%3D+variabilidad&footer=La+reproducci%C3%B3n+sexual+mezcla+gametos+%28n+%2B+n+%3D+2n%29",
    "visualDiagramCaption": "Reproducción asexual (1 padre = clones) frente a reproducción sexual (2 padres = variabilidad genética).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Reproducción asexual: clones rápidos",
        "detail": "En la reproducción asexual interviene un solo progenitor.\nNo hay unión de gametos ni mezcla de material genético.\nEl resultado son descendientes genéticamente idénticos al padre: clones.\nEjemplo: las bacterias se reproducen por bipartición, dividiéndose en dos células iguales.\nTambién ocurre en algunas plantas (por estolones) y en la regeneración de estrellas de mar."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Reproducción sexual: variabilidad genética",
        "detail": "En la reproducción sexual intervienen dos progenitores.\nCada uno produce gametos (células sexuales) con la mitad de la información genética: n.\nLa unión de dos gametos (n + n) forma un cigoto con 2n, es decir, con la información completa.\nEsta combinación genera variabilidad genética: los hijos son diferentes entre sí y de sus padres.\nEjemplo: los mamíferos y las flores se reproducen sexualmente."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "No confundas: las plantas también tienen reproducción sexual",
        "detail": "Aunque muchas plantas se reproducen asexualmente (por esquejes, estolones, etc.), las flores son órganos de reproducción sexual.\nEn las flores, el polen (gameto masculino) se une al óvulo (gameto femenino) para formar semillas.\nCada semilla contiene un embrión con una combinación única de genes.\nPor eso, las plantas con flores también generan variabilidad genética."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identifica el tipo de reproducción",
        "problemLatex": "Una bacteria se divide en dos células idénticas. ¿Qué tipo de reproducción es y cuántos progenitores intervienen?",
        "stepsLatex": [
          "La bacteria se divide por bipartición, un proceso asexual.",
          "En la reproducción asexual interviene un solo progenitor.",
          "Las células hijas son clones genéticamente idénticos a la madre."
        ],
        "finalAnswerLatex": "Reproducción asexual, con 1 progenitor, y se generan clones."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: compara y explica",
        "problemLatex": "En un jardín, un jardinero planta esquejes de rosas (reproducción asexual) y también siembra semillas de rosas (reproducción sexual). Explica qué diferencias habrá entre las plantas obtenidas por cada método en cuanto a su información genética.",
        "stepsLatex": [
          "Los esquejes son copias genéticas de la planta madre, porque la reproducción asexual produce clones.",
          "Las semillas se forman por la unión de gametos (polen y óvulo), dando una combinación única de genes.",
          "Por eso, las plantas de esqueje serán idénticas entre sí y a la madre, mientras que las de semilla serán genéticamente diversas."
        ],
        "finalAnswerLatex": "Los esquejes producen clones idénticos; las semillas producen plantas con variabilidad genética."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Pensar que todas las plantas se reproducen solo asexualmente, porque vemos que de una ramita sale otra planta.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Las plantas también tienen reproducción sexual: las flores producen gametos que se unen para formar semillas con nueva combinación genética.",
      "whyItHappens": "Es fácil confundirse porque la reproducción asexual en plantas es muy visible (esquejes, estolones), pero las flores son órganos sexuales que a menudo pasan desapercibidos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas afirmaciones es verdadera sobre la reproducción asexual?",
      "options": [
        "Intervienen dos progenitores y hay variabilidad genética.",
        "Interviene un solo progenitor y se generan clones.",
        "Solo ocurre en bacterias y no en plantas."
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! En la reproducción asexual hay un solo progenitor y los descendientes son clones genéticamente idénticos.",
      "retryFeedback": "Recuerda: asexual significa sin unión de gametos, por lo tanto un solo progenitor y clones. ¿Cuál opción coincide?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En la reproducción sexual, ¿qué resultado se obtiene de la unión de dos gametos?",
        "options": [
          "Un clon con la misma información genética del padre.",
          "Un cigoto con el doble de información genética (2n) y variabilidad.",
          "Dos células hijas idénticas."
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La unión de dos gametos (n + n) forma un cigoto 2n, que da variabilidad genética.",
        "retryFeedback": "Piensa: cada gameto aporta la mitad de la información, al unirse se completa 2n. ¿Cuál opción describe eso?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando la reproducción asexual y sexual.",
      "¡Excelente! Ya sabes diferenciar clones de variabilidad.",
      "¡Sigue así! La biología se te da muy bien."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Repasa los pasos y vuelve a intentarlo.",
      "¡Ánimo! Cada error es una oportunidad para aprender.",
      "¡Tú puedes! Revisa la explicación y prueba de nuevo."
    ]
  },
  "tema-niv-bio-adn-base": {
    "topicId": "tema-niv-bio-adn-base",
    "realWorldHook": "¿Alguna vez te preguntaste por qué te pareces a tus papás o por qué tienes el mismo color de ojos que tu abuela? ¡Todo está escrito en un manual diminuto dentro de tus células! Vamos a descubrir cómo se guarda y se copia esa información.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos que el ADN es como una biblioteca? ¿Y qué significa que las células tienen 46 cromosomas pero los gametos solo 23?",
      "profeExplain": "¡Exacto, Mateo! Imagina que el ADN es una biblioteca: cada cromosoma es un tomo y cada gen es una receta específica. En el gráfico viste que A se une con T y C con G, como en ATCGTA ↔ TAGCAT. Esa complementariedad permite copiar la información con precisión. Las células de tu cuerpo tienen 46 cromosomas (2n), pero los óvulos y espermatozoides solo 23 (n) para que al unirse recuperen los 46.",
      "mateoAha": "¡Ah, ya entiendo! Entonces los gametos tienen la mitad de cromosomas para que al juntarse formen una célula con el número correcto. ¡Y la complementariedad A-T y C-G es la clave para copiar bien el ADN!"
    },
    "visualDiagramUrl": "svg://dna-transcription?dna=ATCGTA&rna=TAGCAT",
    "visualDiagramCaption": "Complementariedad de ADN: A se une con T, y C se une con G (ATCGTA ↔ TAGCAT).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El ADN: la biblioteca de la vida",
        "detail": "El ADN (ácido desoxirribonucleico) es una molécula que guarda las instrucciones para que tu cuerpo funcione.\nImagina una biblioteca gigante: cada libro es un cromosoma, y dentro de cada libro hay recetas llamadas genes.\nCada gen es un segmento de ADN que contiene la información para un rasgo específico, como el color de ojos.\nLa complementariedad de bases (A con T, C con G) asegura que la información se copie correctamente cuando la célula se divide."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Genes y cromosomas: organización del ADN",
        "detail": "El ADN se enrolla y empaqueta formando cromosomas, que son visibles durante la división celular.\nEn los humanos, cada célula somática (del cuerpo) tiene 46 cromosomas, organizados en 23 pares.\nCada par está formado por un cromosoma heredado del padre y otro de la madre.\nLos genes están ubicados en posiciones específicas (loci) dentro de los cromosomas."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Diploides (2n) vs. Haploides (n)",
        "detail": "Las células somáticas son diploides (2n): tienen dos juegos completos de cromosomas, es decir, 46 en humanos.\nLos gametos (óvulos y espermatozoides) son haploides (n): tienen un solo juego, 23 cromosomas.\nCuando un óvulo (n=23) se une a un espermatozoide (n=23), forman un cigoto diploide (2n=46).\nAsí se mantiene constante el número de cromosomas de generación en generación."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: número de cromosomas",
        "problemLatex": "Si una célula de la piel humana tiene 46 cromosomas, ¿cuántos cromosomas tendrá un óvulo humano?",
        "stepsLatex": [
          "Las células del cuerpo (somáticas) son diploides: 2n = 46.",
          "Los gametos (óvulos y espermatozoides) son haploides: n = 23.",
          "Por lo tanto, un óvulo tiene 23 cromosomas."
        ],
        "finalAnswerLatex": "Un óvulo humano tiene 23 cromosomas (n = 23)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: complementariedad del ADN",
        "problemLatex": "Dada la secuencia de ADN ATCGTA, ¿cuál es la secuencia complementaria?",
        "stepsLatex": [
          "La complementariedad de bases es: A se une con T, y C se une con G.",
          "Para ATCGTA, emparejamos: A→T, T→A, C→G, G→C, T→A, A→T.",
          "La secuencia complementaria es TAGCAT."
        ],
        "finalAnswerLatex": "La secuencia complementaria es TAGCAT."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Decir que un gameto tiene 46 cromosomas (2n).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Un gameto tiene 23 cromosomas (n).",
      "whyItHappens": "A veces confundimos el número de cromosomas de las células somáticas con el de los gametos. Recuerda: los gametos son haploides, tienen la mitad para que al unirse recuperen el número diploide."
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: ¿Cuántos cromosomas tiene un espermatozoide humano?",
      "options": [
        "46 cromosomas",
        "23 cromosomas",
        "92 cromosomas"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Los espermatozoides son gametos haploides, tienen 23 cromosomas (n).",
      "retryFeedback": "Pista: recuerda que los gametos tienen la mitad de cromosomas que las células del cuerpo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta: En el ADN, ¿con qué base se une la citosina (C)?",
        "options": [
          "Con adenina (A)",
          "Con timina (T)",
          "Con guanina (G)"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! La citosina (C) siempre se une con la guanina (G).",
        "retryFeedback": "Pista: recuerda la regla de complementariedad: A-T y C-G."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Estás dominando el código de la vida.",
      "¡Genial! La genética ya no tiene secretos para ti.",
      "¡Sigue así! Cada paso te acerca a ser un experto en ADN."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla de complementariedad y vuelve a intentarlo.",
      "¡Ánimo! La práctica hace al maestro. Inténtalo de nuevo.",
      "¡Casi! Recuerda que los gametos tienen la mitad de cromosomas."
    ]
  },
  "tema-niv-bio-adn": {
    "topicId": "tema-niv-bio-adn",
    "realWorldHook": "¿Sabías que dentro de cada célula de tu cuerpo hay un libro de instrucciones gigante llamado ADN? Cuando tu cuerpo necesita fabricar algo, copia una parte de ese libro en un papelito llamado ARN para llevarlo a la fábrica. ¡Es como copiar una receta del libro maestro para cocinarla en la cocina!",
    "comic": {
      "mateoAsk": "Profe, si el ADN tiene Timina (T), ¿por qué en el ARN aparece Uracilo (U)? ¿No debería ser igual?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: la cadena de ADN TACGGA se transcribe a ARN como AUGCCU. Fíjate que donde había una T en el ADN, ahora hay una U en el ARN. En el ARN, la Timina (T) es reemplazada por el Uracilo (U), y las demás bases se emparejan igual: A con U, C con G.",
      "mateoAha": "¡Ah, ya entendí! En el ARN nunca hay T, siempre se usa U. Es como cambiar una pieza por otra en la receta."
    },
    "visualDiagramUrl": "svg://dna-transcription?dna=TACGGA&rna=AUGCCU",
    "visualDiagramCaption": "Transcripción de ADN a ARNm: en el ARN la U reemplaza a la T (TACGGA → AUGCCU).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Conoce las bases nitrogenadas",
        "detail": "El ADN tiene cuatro bases: Adenina (A), Timina (T), Citosina (C) y Guanina (G).\nEn el ARN, la Timina (T) no existe; en su lugar está el Uracilo (U).\nPor eso, las bases del ARN son: A, U, C y G.\nRegla de emparejamiento en el ADN: A con T, C con G.\nRegla de emparejamiento en el ARN: A con U, T con A, C con G."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Aprende la regla de transcripción",
        "detail": "Para transcribir una cadena de ADN a ARN, lees la cadena molde de ADN y escribes la base complementaria en ARN.\nSi en el ADN hay A, en el ARN escribes U.\nSi en el ADN hay T, en el ARN escribes A.\nSi en el ADN hay C, en el ARN escribes G.\nSi en el ADN hay G, en el ARN escribes C.\nRecuerda: en el ARN nunca escribas T, siempre U."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Practica con un ejemplo",
        "detail": "Tomemos la cadena molde de ADN: TACGGA.\nLeemos base por base:\nT → A\nA → U\nC → G\nG → C\nG → C\nA → U\nEntonces, la cadena de ARN resultante es: AUGCCU.\n¡Listo! Ya tienes tu ARN mensajero."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Transcribe la cadena de ADN `ATG-C` a ARN mensajero.",
        "stepsLatex": [
          "Separa las bases: A, T, G, C.",
          "Aplica la regla: A→U, T→A, G→C, C→G.",
          "Escribe el resultado: UAC-G."
        ],
        "finalAnswerLatex": "`UAC-G`"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Si tienes la cadena de ADN `TACGGA`, ¿cuál es la cadena de ARN mensajero correspondiente?",
        "stepsLatex": [
          "Lee cada base del ADN: T, A, C, G, G, A.",
          "Encuentra la base complementaria en ARN: T→A, A→U, C→G, G→C, G→C, A→U.",
          "Une las bases: A U G C C U."
        ],
        "finalAnswerLatex": "`AUGCCU`"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Escribir Timina (T) en el ARN: por ejemplo, transcribir `TACGGA` como `ATGCCT` (incorrecto).",
      "rightTitle": "Forma correcta",
      "rightLatex": "En el ARN se usa Uracilo (U) en lugar de Timina: `TACGGA` → `AUGCCU`.",
      "whyItHappens": "A veces olvidamos que el ARN tiene Uracilo en lugar de Timina. ¡Recuerda: en el ARN nunca hay T!"
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: ¿Qué base reemplaza a la Timina (T) en el ARN?",
      "options": [
        "Adenina (A)",
        "Uracilo (U)",
        "Guanina (G)"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! En el ARN, el Uracilo (U) reemplaza a la Timina (T).",
      "retryFeedback": "Casi. Recuerda: en el ARN no hay T, se usa U. ¿Cuál será?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta rápida: Si en el ADN hay una Citosina (C), ¿qué base tendrá el ARN?",
        "options": [
          "Guanina (G)",
          "Adenina (A)",
          "Uracilo (U)"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La Citosina (C) en el ADN se empareja con Guanina (G) en el ARN.",
        "retryFeedback": "Piensa: en el ADN, C se empareja con G. En el ARN es igual. ¿Cuál es?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la transcripción a ARN.",
      "¡Eres un experto en bases nitrogenadas!",
      "¡Sigue así, científico!"
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa la regla: en ARN, T se cambia por U.",
      "¡Inténtalo de nuevo! La práctica te hará maestro.",
      "¡Ánimo! Cada error es una oportunidad para aprender."
    ]
  },
  "tema-niv-bio-genetica": {
    "topicId": "tema-niv-bio-genetica",
    "realWorldHook": "¿Alguna vez te preguntaste por qué tienes los ojos de tu mamá o el cabello de tu papá? ¡La genética mendeliana te lo explica con un cuadro súper fácil! Con el cuadro de Punnett puedes predecir qué rasgos heredarán los hijos, como si fuera una tabla de multiplicar de la vida.",
    "comic": {
      "mateoAsk": "Profe, si mis papás tienen ojos cafés, ¿por qué mi hermanita tiene ojos verdes? ¿No debería ser igual?",
      "profeExplain": "¡Buena pregunta, Mateo! En el cuadro de Punnett Aa × Aa, cada padre aporta un alelo. El resultado es AA (25%), Aa (50%) y aa (25%). Por eso, aunque los papás tengan ojos cafés (Aa), puede salir un hijo con ojos verdes (aa) si ambos heredan el alelo recesivo.",
      "mateoAha": "¡Ah, ya entendí! El cuadro de Punnett es como una tabla de multiplicar: cruzas los alelos y ves las proporciones. ¡No todos los hijos salen iguales!"
    },
    "visualDiagramUrl": "svg://punnett-square?p1=A,a&p2=A,a",
    "visualDiagramCaption": "Cuadro de Punnett Aa × Aa: produce AA (25%), Aa (50%) y aa (25%).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Alelos dominantes y recesivos",
        "detail": "Cada gen tiene dos alelos, uno de mamá y uno de papá.\nEl alelo dominante (A) se expresa aunque esté acompañado de uno recesivo (a).\nEl alelo recesivo (a) solo se expresa si está en doble dosis (aa).\nAsí, AA y Aa muestran el rasgo dominante, mientras que aa muestra el recesivo."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Construir el cuadro de Punnett",
        "detail": "Dibuja una cuadrícula de 2x2.\nColoca los alelos de un padre en la fila superior (por ejemplo, A y a).\nColoca los alelos del otro padre en la columna izquierda (A y a).\nCombina cada alelo de la fila con cada alelo de la columna para llenar las cuatro casillas."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Interpretar proporciones",
        "detail": "Cuenta cuántas casillas tienen cada combinación.\nEn el cruce Aa × Aa, obtienes:\n1 casilla AA (25%)\n2 casillas Aa (50%)\n1 casilla aa (25%)\nEntonces, 3 de 4 (75%) muestran el rasgo dominante y 1 de 4 (25%) el recesivo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Cruce $Aa \\times Aa$. ¿Cuál es la probabilidad de obtener un hijo con genotipo $aa$?",
        "stepsLatex": [
          "Construimos el cuadro de Punnett con los alelos $A$ y $a$ de cada padre.",
          "Las combinaciones posibles son: $AA$, $Aa$, $Aa$, $aa$.",
          "Contamos: 1 de 4 casillas es $aa$.",
          "La probabilidad es $\\frac{1}{4} = 25\\%$."
        ],
        "finalAnswerLatex": "$25\\%$"
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "En una familia, ambos padres son heterocigotos $Aa$ para el color de ojos (café dominante, verde recesivo). Si tienen 4 hijos, ¿cuántos se espera que tengan ojos verdes?",
        "stepsLatex": [
          "El cruce es $Aa \\times Aa$.",
          "Del cuadro de Punnett, la proporción de $aa$ (ojos verdes) es $25\\%$.",
          "Para 4 hijos, esperamos $4 \\times 25\\% = 1$ hijo con ojos verdes.",
          "Pero recuerda: es una probabilidad, no una garantía."
        ],
        "finalAnswerLatex": "Se espera 1 hijo con ojos verdes (25\\%)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir genotipo con fenotipo: decir que un hijo $Aa$ tiene ojos verdes porque tiene el alelo $a$.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El genotipo $Aa$ produce fenotipo dominante (ojos cafés), porque $A$ es dominante. Solo $aa$ muestra el rasgo recesivo (ojos verdes).",
      "whyItHappens": "Es fácil pensar que el alelo recesivo se expresa siempre, pero necesita estar en doble dosis. El dominante 'tapa' al recesivo en los heterocigotos."
    },
    "miniCheck": {
      "prompt": "⚡ En el cruce $Aa \\times Aa$, ¿qué porcentaje de descendientes tendrá el fenotipo dominante?",
      "options": [
        "25%",
        "50%",
        "75%"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! El 75% (3 de 4) muestra el rasgo dominante porque AA y Aa lo expresan.",
      "retryFeedback": "Pista: cuenta cuántas casillas del cuadro de Punnett tienen al menos un alelo A."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el genotipo de un individuo que muestra el rasgo recesivo?",
        "options": [
          "AA",
          "Aa",
          "aa"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El rasgo recesivo solo se expresa cuando ambos alelos son recesivos (aa).",
        "retryFeedback": "Recuerda: el alelo recesivo necesita estar en doble dosis para manifestarse."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Dominas el cuadro de Punnett como un campeón.",
      "¡Excelente! Ya puedes predecir rasgos heredados.",
      "¡Sigue así! La genética es tu aliada."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa el cuadro de Punnett y vuelve a intentarlo.",
      "¡Casi! Recuerda que el alelo dominante se expresa en Aa.",
      "¡Ánimo! La práctica te hará experto."
    ]
  },
  "tema-niv-bio-herencia": {
    "topicId": "tema-niv-bio-herencia",
    "realWorldHook": "¿Sabías que tu grupo sanguíneo puede salvar vidas? En Bolivia, cuando donas sangre, tu tipo (A, B, AB u O) es clave. Y algo aún más curioso: ¡el sexo de un bebé lo decide el espermatozoide del papá, no la mamá!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué si mi mamá es O y mi papá es AB, yo soy A? ¿No debería ser O o AB?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, el grupo O es recesivo (ii), así que tu mamá solo puede dar un alelo i. Tu papá AB tiene alelos A y B, y como son codominantes, puede dar cualquiera de los dos. Si te dio el A, tú serás A (IAi). Además, recuerda: O es donante universal y AB es receptor universal, y el sexo lo determina el espermatozoide (X o Y).",
      "mateoAha": "¡Ah, ya entendí! El grupo O no es dominante, es recesivo, y por eso a veces no se ve. Y el sexo depende del espermatozoide, no de la mamá."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=HERENCIA+HUMANA&title=Grupos+ABO+y+Sexo+%28XX+%2F+XY%29&left=O+%3D+Donante+universal&right=AB+%3D+Receptor+universal&footer=El+espermatozoide+%28X+o+Y%29+determina+el+sexo+biol%C3%B3gico",
    "visualDiagramCaption": "Herencia humana: O es donante universal, AB es receptor universal, y el par sexual es XX o XY.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Los alelos del grupo sanguíneo",
        "detail": "El grupo sanguíneo está controlado por un gen con tres alelos: I^A, I^B e i.\nI^A produce el antígeno A.\nI^B produce el antígeno B.\ni no produce ningún antígeno.\nCuando I^A e I^B están juntos, ambos se expresan: eso es codominancia.\nEl alelo i es recesivo, por eso el grupo O solo aparece si los dos alelos son i (ii)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Codominancia: el grupo AB",
        "detail": "En el grupo AB, el genotipo es I^A I^B.\nComo ninguno domina al otro, la persona produce antígenos A y B al mismo tiempo.\nPor eso AB es receptor universal: puede recibir sangre de cualquier grupo.\nEn cambio, O no tiene antígenos, por eso es donante universal.\nPero O solo se hereda si ambos padres aportan el alelo i."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Determinación del sexo: XX y XY",
        "detail": "Las mujeres tienen dos cromosomas X (XX) y los varones un X y un Y (XY).\nLa madre siempre aporta un cromosoma X en el óvulo.\nEl padre puede aportar un X o un Y en el espermatozoide.\nSi el espermatozoide lleva X, el bebé será XX (mujer).\nSi lleva Y, el bebé será XY (varón).\nPor eso el sexo biológico lo determina el espermatozoide del padre."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: grupo sanguíneo",
        "problemLatex": "Una madre con grupo O (ii) y un padre con grupo AB (I^A I^B) tienen un hijo. ¿Qué grupos sanguíneos puede tener el hijo?",
        "stepsLatex": [
          "La madre solo puede dar el alelo i.",
          "El padre puede dar I^A o I^B.",
          "Si recibe I^A de papá y i de mamá: genotipo I^A i → grupo A.",
          "Si recibe I^B de papá y i de mamá: genotipo I^B i → grupo B."
        ],
        "finalAnswerLatex": "El hijo puede ser grupo A (I^A i) o grupo B (I^B i)."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: herencia del sexo",
        "problemLatex": "Una pareja quiere saber si es posible que tengan una niña. La madre es XX y el padre es XY. ¿Qué probabilidad hay de que el bebé sea niña? Explica.",
        "stepsLatex": [
          "La madre aporta siempre un cromosoma X en el óvulo.",
          "El padre produce espermatozoides con X o con Y en igual proporción (50% cada uno).",
          "Si el espermatozoide lleva X, el bebé será XX (niña).",
          "Si lleva Y, será XY (niño).",
          "Por lo tanto, la probabilidad de niña es 1/2 o 50%."
        ],
        "finalAnswerLatex": "La probabilidad de tener una niña es del 50% (1/2), porque el espermatozoide del padre puede llevar X o Y."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: creer que O es dominante",
      "wrongLatex": "Si O fuera dominante, dos padres O solo tendrían hijos O. Pero en realidad O es recesivo (ii).",
      "rightTitle": "Forma correcta: O es recesivo",
      "rightLatex": "El grupo O solo se expresa cuando el genotipo es ii. Si hay un alelo I^A o I^B, se expresará A o B (o AB si están ambos).",
      "whyItHappens": "Porque el alelo i no produce antígenos y es recesivo frente a I^A e I^B. Es fácil confundirse porque O es donante universal, pero eso no lo hace dominante."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el genotipo de una persona con grupo sanguíneo O?",
      "options": [
        "I^A I^B",
        "I^A i",
        "ii"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! El grupo O es recesivo y necesita dos alelos i (ii) para expresarse.",
      "retryFeedback": "Recuerda: el alelo i es recesivo, así que para que se vea el grupo O, ambos alelos deben ser i."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Quién determina el sexo biológico del bebé?",
        "options": [
          "La madre, porque aporta el óvulo",
          "El padre, porque su espermatozoide puede llevar X o Y",
          "Ambos por igual"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El espermatozoide del padre es el que lleva X o Y, y eso define el sexo.",
        "retryFeedback": "Piensa: la madre siempre aporta X, el padre puede aportar X o Y. Entonces, ¿quién marca la diferencia?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Estás dominando la herencia como un experto.",
      "¡Excelente trabajo! La codominancia y los cromosomas ya no tienen secretos para ti.",
      "¡Sigue así! Cada paso te acerca a ser un crack de la biología."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte del aprendizaje. Inténtalo de nuevo.",
      "¡Ánimo! Revisa los pasos y verás que pronto lo entiendes.",
      "¡Tú puedes! La práctica hace al maestro."
    ]
  },
  "tema-niv-bio-huesos": {
    "topicId": "tema-niv-bio-huesos",
    "realWorldHook": "¿Sabías que tu fémur es tan fuerte que podría soportar hasta 30 veces tu peso? ¡Y en Bolivia, cuando juegas fútbol o corres por el altiplano, tus huesos y músculos trabajan juntos como un equipo campeón!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el fémur es el hueso más largo? ¿Y qué es la diáfisis?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: un hueso largo como el fémur tiene epífisis en los extremos (las puntas redondeadas) y diáfisis en el centro (la parte alargada). La diáfisis es la zona más resistente y está formada por tejido compacto, por eso el fémur puede soportar tanto peso. Además, el esqueleto adulto tiene 206 huesos, y la columna tiene 7 cervicales, 12 torácicas y 5 lumbares.",
      "mateoAha": "¡Ah, ya entiendo! La diáfisis es el centro del hueso y las epífisis son los extremos. ¡Y el fémur es el más largo porque su diáfisis es enorme!"
    },
    "visualDiagramUrl": "svg://bio-long-bone?highlight=diafisis",
    "visualDiagramCaption": "Estructura de un hueso largo (como el fémur): epífisis en los extremos y diáfisis en el centro.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Cuántos huesos tenemos?",
        "detail": "El esqueleto humano adulto tiene exactamente 206 huesos.\nCuando nacemos tenemos más de 300, pero algunos se fusionan al crecer.\nEstos huesos se dividen en: axiales (cráneo, columna, costillas) y apendiculares (brazos y piernas).\nLos huesos protegen órganos vitales, como el cráneo al cerebro y las costillas al corazón y pulmones."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Huesos clave y sus nombres",
        "detail": "Cráneo: protege el cerebro.\nColumna vertebral: sostiene el cuerpo y protege la médula espinal. Tiene 7 vértebras cervicales, 12 torácicas y 5 lumbares.\nFémur: el hueso más largo, está en el muslo.\nHúmero: está en el brazo, entre el hombro y el codo.\nEs importante no confundirlos: el fémur es del muslo y el húmero del brazo."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Estructura de un hueso largo",
        "detail": "Un hueso largo como el fémur tiene tres partes principales:\nEpífisis: los extremos redondeados, cubiertos de cartílago para articular.\nDiáfisis: la parte central alargada, formada por tejido óseo compacto.\nCavidad medular: en el centro de la diáfisis, contiene médula ósea.\nLa diáfisis es la zona más resistente y soporta la mayor parte del peso."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificando huesos",
        "problemLatex": "¿Cuál de estos huesos es el más largo del cuerpo humano?",
        "stepsLatex": [
          "El fémur está en el muslo y es el hueso más largo.",
          "El húmero está en el brazo y es más corto que el fémur.",
          "La tibia está en la pierna, pero es más corta que el fémur."
        ],
        "finalAnswerLatex": "El fémur es el hueso más largo del cuerpo humano."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: estructura ósea",
        "problemLatex": "Observa el gráfico de un hueso largo. ¿Cómo se llama la parte central alargada y qué función cumple?",
        "stepsLatex": [
          "La parte central alargada se llama diáfisis.",
          "La diáfisis está formada por tejido óseo compacto, que le da resistencia.",
          "Su función principal es soportar el peso y permitir el movimiento."
        ],
        "finalAnswerLatex": "La diáfisis es la parte central del hueso largo y su función es soportar el peso y resistir fuerzas."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir húmero con fémur",
      "wrongLatex": "Decir que el húmero es el hueso del muslo.",
      "rightTitle": "Forma correcta: ubicación de cada hueso",
      "rightLatex": "El húmero está en el brazo y el fémur en el muslo.",
      "whyItHappens": "A veces los nombres suenan parecido o los confundimos por su forma alargada. Recuerda: fémur suena a 'fémur' como 'femur' en inglés, pero está en la pierna; húmero suena a 'hombro' y está en el brazo."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos huesos tiene el esqueleto humano adulto?",
      "options": [
        "206",
        "300",
        "150"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! El esqueleto adulto tiene 206 huesos.",
      "retryFeedback": "Casi. Recuerda que al nacer tenemos más de 300, pero al crecer algunos se fusionan y quedan 206."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el hueso más largo del cuerpo?",
        "options": [
          "Húmero",
          "Fémur",
          "Tibia"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El fémur es el hueso más largo.",
        "retryFeedback": "Pista: está en el muslo y es el más largo."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un experto en huesos!",
      "¡Sigue así, campeón del esqueleto!",
      "¡Tus conocimientos son tan fuertes como un fémur!"
    ],
    "funErrorMessages": [
      "¡No te rindas! Los huesos se aprenden con práctica.",
      "¡Ánimo! Revisa la lección y vuelve a intentar.",
      "¡Tú puedes! Cada error te acerca al éxito."
    ]
  },
  "tema-niv-bio-anatomia": {
    "topicId": "tema-niv-bio-anatomia",
    "realWorldHook": "¿Alguna vez corriste para alcanzar el micro y sentiste que el corazón te latía rapidísimo? Eso pasa porque tu corazón y tus pulmones trabajan en equipo para llevarte oxígeno a todo el cuerpo. ¡Hoy descubriremos cómo lo hacen!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el corazón late más fuerte cuando hago deporte? ¿Y qué tiene que ver con los pulmones?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: el ventrículo izquierdo del corazón bombea sangre oxigenada por la arteria aorta hacia todo el cuerpo. Esa sangre recogió el oxígeno en los alvéolos pulmonares, que son como pequeñas estaciones de carga. Así, el corazón y los pulmones trabajan juntos para que ninguna célula se quede sin oxígeno.",
      "mateoAha": "¡Ah, ya entendí! Los pulmones cargan la sangre de oxígeno y el corazón la reparte por las arterias como autopistas. ¡Qué genial!"
    },
    "visualDiagramUrl": "svg://bio-heart?highlight=aorta",
    "visualDiagramCaption": "Corazón y circulación: el ventrículo izquierdo bombea sangre oxigenada por la arteria aorta.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El viaje del oxígeno: de los alvéolos a la sangre",
        "detail": "Cuando inhalas, el aire rico en oxígeno llega a los pulmones.\nEn los pulmones hay millones de saquitos llamados alvéolos.\nEn los alvéolos, el oxígeno pasa a la sangre y el dióxido de carbono sale de la sangre al aire.\nAsí, la sangre se vuelve oxigenada (roja brillante)."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El corazón: la bomba que impulsa la sangre",
        "detail": "El corazón tiene cuatro cámaras: dos aurículas y dos ventrículos.\nLa sangre oxigenada llega al lado izquierdo del corazón.\nEl ventrículo izquierdo la bombea con fuerza hacia la arteria aorta.\nLa arteria aorta es la arteria más grande y sale del corazón."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Arterias y venas: autopistas de ida y vuelta",
        "detail": "Las arterias son los vasos que salen del corazón y llevan sangre a todo el cuerpo.\nLas venas son los vasos que regresan la sangre al corazón.\nRecuerda: arteria = sale; vena = regresa.\nAsí, la sangre oxigenada viaja por arterias y la sangre con dióxido de carbono vuelve por venas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificando arterias y venas",
        "problemLatex": "Indica si la siguiente afirmación es verdadera o falsa: 'Las venas son los vasos que salen del corazón hacia el cuerpo'.",
        "stepsLatex": [
          "Recordamos la regla de oro: las arterias salen del corazón y las venas regresan a él.",
          "La afirmación dice que las venas salen del corazón, lo cual contradice la regla.",
          "Por lo tanto, la afirmación es falsa."
        ],
        "finalAnswerLatex": "Falso. Las venas regresan al corazón; las arterias salen de él."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: intercambio gaseoso en los alvéolos",
        "problemLatex": "Explica brevemente dónde ocurre el intercambio de oxígeno y dióxido de carbono en los pulmones y qué vaso sanguíneo lleva la sangre oxigenada desde el corazón al cuerpo.",
        "stepsLatex": [
          "El intercambio gaseoso ocurre en los alvéolos pulmonares, donde el oxígeno pasa a la sangre y el CO2 sale.",
          "La sangre oxigenada es bombeada por el ventrículo izquierdo hacia la arteria aorta.",
          "La arteria aorta es la encargada de llevar esa sangre oxigenada al resto del cuerpo."
        ],
        "finalAnswerLatex": "El intercambio ocurre en los alvéolos y la arteria aorta lleva la sangre oxigenada desde el corazón al cuerpo."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir arterias con venas",
      "wrongLatex": "Creer que las venas salen del corazón y las arterias regresan a él.",
      "rightTitle": "Forma correcta: recordar la regla de oro",
      "rightLatex": "Arterias = salen del corazón; venas = regresan al corazón.",
      "whyItHappens": "A veces nos confundimos porque las arterias y venas están por todo el cuerpo, pero la clave está en la dirección: si sale del corazón es arteria, si regresa es vena."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la función principal de los alvéolos pulmonares?",
      "options": [
        "Bombear sangre al cuerpo",
        "Intercambiar oxígeno y dióxido de carbono",
        "Transportar sangre al corazón"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Los alvéolos son los sitios donde ocurre el intercambio gaseoso: el oxígeno entra a la sangre y el CO2 sale.",
      "retryFeedback": "Casi. Recuerda: los alvéolos son como pequeños saquitos donde la sangre se carga de oxígeno y suelta el dióxido de carbono."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué vaso sanguíneo sale del ventrículo izquierdo del corazón?",
        "options": [
          "La vena cava",
          "La arteria aorta",
          "La arteria pulmonar"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La arteria aorta es la que sale del ventrículo izquierdo y lleva sangre oxigenada al cuerpo.",
        "retryFeedback": "Pista: es la arteria más grande del cuerpo y su nombre empieza con 'aorta'."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tu corazón y pulmones están orgullosos de ti.",
      "¡Excelente! Ya dominas el viaje del oxígeno.",
      "¡Sigue así! Eres un experto en circulación y respiración."
    ],
    "funErrorMessages": [
      "¡No te rindas! Repasa la regla de oro y vuelve a intentarlo.",
      "Casi lo tienes. Piensa en el corazón como una bomba y en las arterias como autopistas de salida.",
      "¡Ánimo! Cada error te acerca más a entenderlo."
    ]
  },
  "tema-niv-bio-dig-exc": {
    "topicId": "tema-niv-bio-dig-exc",
    "realWorldHook": "¿Alguna vez te has preguntado qué pasa con el pan que comes en el desayuno? ¡Tu cuerpo lo descompone, absorbe los nutrientes y elimina lo que no necesita! El intestino delgado y los riñones son los superhéroes de ese proceso.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace el cuerpo para quedarse con lo bueno de la comida y botar lo malo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: en el estómago se mezclan los alimentos con jugos gástricos y enzimas. Luego, en el intestino delgado, como una esponja, se absorben los nutrientes hacia la sangre. Y en los riñones, millones de nefronas filtran la sangre y forman la orina para eliminar desechos.",
      "mateoAha": "¡Ah, ya entiendo! El intestino delgado absorbe los nutrientes y la nefrona es el colador fino del riñón. ¡No debo confundir nefrona con neurona!"
    },
    "visualDiagramUrl": "svg://bio-digestive?highlight=estomago",
    "visualDiagramCaption": "Sistema digestivo: en el estómago se mezclan los alimentos con jugos gástricos y enzimas.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "El viaje de la comida: digestión y absorción",
        "detail": "La comida entra por la boca y viaja al estómago, donde se mezcla con jugos gástricos y enzimas.\nDespués pasa al intestino delgado, que es como una esponja: absorbe los nutrientes hacia la sangre.\nLo que no se absorbe pasa al intestino grueso, que absorbe principalmente agua y forma las heces."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El riñón y su unidad: la nefrona",
        "detail": "La sangre con desechos llega a los riñones.\nCada riñón tiene millones de nefronas, que son como coladores finos.\nLa nefrona filtra la sangre, reabsorbe lo útil y forma la orina con los desechos."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "No confundas: nefrona vs. neurona",
        "detail": "Nefrona: unidad funcional del riñón, filtra la sangre.\nNeurona: célula del sistema nervioso, transmite impulsos.\n¡Son palabras parecidas pero totalmente distintas! Recuerda: nefrona → riñón; neurona → cerebro."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "¿Dónde se absorbe la mayoría de los nutrientes? ¿Cuál es la unidad funcional del riñón?",
        "stepsLatex": [
          "El intestino delgado es el encargado de absorber los nutrientes hacia la sangre.",
          "La nefrona es la unidad funcional del riñón, donde se filtra la sangre."
        ],
        "finalAnswerLatex": "Intestino delgado; Nefrona."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Mateo comió un plato de silpancho con arroz y papas. Explica qué parte del sistema digestivo absorbe los nutrientes y cómo los riñones eliminan los desechos.",
        "stepsLatex": [
          "En el estómago, los alimentos se mezclan con jugos gástricos y enzimas.",
          "En el intestino delgado se absorben los nutrientes hacia la sangre.",
          "La sangre con desechos llega a los riñones, donde las nefronas filtran y forman la orina."
        ],
        "finalAnswerLatex": "Intestino delgado absorbe nutrientes; nefronas filtran la sangre y forman la orina."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "La nefrona es la célula del sistema nervioso.",
      "rightTitle": "Forma correcta",
      "rightLatex": "La nefrona es la unidad funcional del riñón; la neurona es la célula del sistema nervioso.",
      "whyItHappens": "Las palabras nefrona y neurona suenan parecido, pero una está en el riñón y la otra en el cerebro. ¡Presta atención a la primera sílaba!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la función principal del intestino delgado?",
      "options": [
        "Absorber nutrientes hacia la sangre",
        "Producir jugos gástricos",
        "Filtrar la sangre y formar orina"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El intestino delgado es como una esponja que absorbe los nutrientes.",
      "retryFeedback": "Pista: recuerda que el estómago produce jugos gástricos y el riñón filtra la sangre. ¿Qué hace el intestino delgado?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se llama la unidad funcional del riñón?",
        "options": [
          "Neurona",
          "Nefrona",
          "Nefritis"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! La nefrona es la unidad funcional del riñón.",
        "retryFeedback": "Cuidado con las palabras parecidas: neurona está en el sistema nervioso. La del riñón es nefrona."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tu cerebro y tus riñones están orgullosos.",
      "¡Sigue así, científico en acción!",
      "¡Perfecto! Ya dominas la filtración renal."
    ],
    "funErrorMessages": [
      "¡Tranquilo! Revisa los pasos y vuelve a intentarlo.",
      "¡Ánimo! Cada error te acerca al acierto.",
      "¡No te rindas! La práctica hace al maestro."
    ]
  },
  "tema-niv-bio-nerv-end": {
    "topicId": "tema-niv-bio-nerv-end",
    "realWorldHook": "¿Alguna vez tocaste algo caliente y retiraste la mano sin pensar? ¡Eso es tu sistema nervioso trabajando a toda velocidad! Las neuronas son como cables eléctricos que llevan mensajes instantáneos por todo tu cuerpo.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace el cuerpo para enviar señales tan rápido cuando tocamos algo caliente?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el dibujo de la neurona: las dendritas reciben las señales, el soma las procesa y el axón las envía a toda velocidad, como un cable de fibra óptica. Luego, en la sinapsis, la señal pasa a otra neurona para que puedas retirar la mano al instante.",
      "mateoAha": "¡Ah, ya entendí! La neurona recibe por las dendritas, envía por el axón y se comunica por la sinapsis. ¡Es como un mensajero ultrarrápido!"
    },
    "visualDiagramUrl": "svg://bio-neuron?highlight=axon",
    "visualDiagramCaption": "Neurona: recibe señales por dendritas y las envía a toda velocidad a través del axón.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Las dendritas reciben la señal",
        "detail": "Imagina que tocas una olla caliente. En ese momento, unas células especiales de tu piel detectan el calor y generan una señal eléctrica.\nEsa señal llega a las dendritas, que son como pequeñas ramitas que reciben el mensaje.\nLas dendritas están conectadas al cuerpo de la neurona, llamado soma.\nAsí, la información entra por las dendritas y se dirige al soma."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El axón envía la señal a toda velocidad",
        "detail": "El soma procesa la señal y la pasa al axón, que es una fibra larga y delgada.\nEl axón es como un cable de fibra óptica: conduce el impulso eléctrico muy rápido, sin perder fuerza.\nGracias al axón, la señal viaja desde tu mano hasta la médula espinal y luego al cerebro.\nTodo esto ocurre en milisegundos, por eso retiras la mano casi sin pensar."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "La sinapsis comunica a las neuronas",
        "detail": "Cuando la señal llega al final del axón, necesita pasar a otra neurona o a una célula muscular.\nEse punto de conexión se llama sinapsis.\nEn la sinapsis, la señal eléctrica se convierte en una señal química llamada neurotransmisor.\nEl neurotransmisor cruza el pequeño espacio y activa a la siguiente neurona, continuando el mensaje.\nAsí, la información fluye sin interrupciones por todo el sistema nervioso."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: Partes de la neurona",
        "problemLatex": "Completa: Las ______ reciben las señales, el ______ las conduce y la ______ las transmite a otra neurona.",
        "stepsLatex": [
          "Las dendritas son las ramificaciones que reciben las señales de otras neuronas o del ambiente.",
          "El axón es la prolongación que conduce el impulso eléctrico desde el soma hasta el final.",
          "La sinapsis es la conexión entre neuronas donde se transmite la señal."
        ],
        "finalAnswerLatex": "Las dendritas reciben, el axón conduce y la sinapsis transmite."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen: Tocar algo caliente",
        "problemLatex": "Al tocar una olla caliente, la señal nerviosa viaja desde la piel hasta el cerebro. Ordena el recorrido: axón, dendritas, sinapsis, soma.",
        "stepsLatex": [
          "Las dendritas de la neurona sensorial reciben el estímulo de calor en la piel.",
          "La señal pasa al soma y luego al axón, que la conduce hacia la médula espinal.",
          "En la sinapsis, la señal se transmite a la siguiente neurona para llegar al cerebro y ordenar retirar la mano."
        ],
        "finalAnswerLatex": "Recorrido: dendritas → soma → axón → sinapsis."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Confundir neurona con nefrona",
      "wrongLatex": "La nefrona es la célula del sistema nervioso que transmite señales.",
      "rightTitle": "Forma correcta: Neurona vs. nefrona",
      "rightLatex": "La neurona es la célula del sistema nervioso; la nefrona es la unidad funcional del riñón.",
      "whyItHappens": "Sus nombres se parecen mucho, pero pertenecen a sistemas diferentes: una está en el cerebro y la otra en los riñones."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué parte de la neurona recibe las señales?",
      "options": [
        "El axón",
        "Las dendritas",
        "La sinapsis"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Las dendritas son las ramificaciones que reciben las señales de otras neuronas o del ambiente.",
      "retryFeedback": "Casi. Recuerda: las dendritas son como ramitas que atrapan el mensaje. El axón lo envía."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué estructura conduce la señal a toda velocidad?",
        "options": [
          "El soma",
          "El axón",
          "La dendrita"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El axón es como un cable de fibra óptica que lleva el impulso eléctrico rápidamente.",
        "retryFeedback": "Piensa en el cable largo que sale del cuerpo de la neurona. Ese es el axón."
      },
      {
        "prompt": "⚡ ¿Cómo se llama la conexión entre dos neuronas?",
        "options": [
          "Sinapsis",
          "Nefrona",
          "Axón"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Excelente! La sinapsis es el espacio donde se comunican las neuronas mediante neurotransmisores.",
        "retryFeedback": "No es la nefrona (esa está en el riñón). La conexión entre neuronas se llama sinapsis."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Tu cerebro está feliz con tantas neuronas activas.",
      "¡Sigue así! Estás aprendiendo cómo tu cuerpo envía mensajes ultrarrápidos.",
      "¡Perfecto! Ya dominas el cableado eléctrico del cuerpo."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Hasta los científicos se confunden a veces. Sigue intentando.",
      "¡Ánimo! Cada error te acerca más a entender el sistema nervioso.",
      "¡Tú puedes! Repasa los pasos y verás que es más fácil de lo que parece."
    ]
  },
  "tema-niv-bio-endocrino": {
    "topicId": "tema-niv-bio-endocrino",
    "realWorldHook": "¿Alguna vez te has preguntado por qué después de comer un plato de silpancho o una salteña te da sueño? ¡Tu sistema endocrino está trabajando! Las glándulas liberan hormonas como mensajeros químicos que viajan por la sangre para regular tu energía, crecimiento y azúcar en la sangre.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo hace el cuerpo para saber cuándo debe bajar el azúcar después de comer? ¿Hay algún mensajero especial?",
      "profeExplain": "¡Exacto, Mateo! El páncreas produce insulina, una hormona que actúa como mensajero químico. Cuando comes, la insulina viaja por la sangre y les dice a las células que absorban la glucosa. Además, la tiroides produce tiroxina, que regula el crecimiento y la energía. Así, el sistema endocrino mantiene todo en equilibrio.",
      "mateoAha": "¡Ah, ya entiendo! Las hormonas son como cartas químicas que viajan por el río de la sangre y llevan instrucciones a órganos específicos. ¡Qué genial!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=SISTEMA+ENDOCRINO&title=Gl%C3%A1ndulas+y+Hormonas&left=P%C3%A1ncreas+%E2%86%92+Insulina&right=Tiroides+%E2%86%92+Tiroxina&footer=Mensajeros+qu%C3%ADmicos+que+viajan+por+la+sangre",
    "visualDiagramCaption": "Sistema endocrino: el páncreas produce insulina y la tiroides produce tiroxina.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "¿Qué es el sistema endocrino?",
        "detail": "El sistema endocrino está formado por glándulas que producen hormonas.\nLas hormonas son sustancias químicas que viajan por la sangre.\nCada hormona tiene una función específica y actúa sobre un órgano o tejido determinado.\nPor ejemplo, el páncreas produce insulina, la tiroides produce tiroxina y las glándulas suprarrenales producen adrenalina."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "El páncreas y la insulina",
        "detail": "El páncreas es una glándula que está detrás del estómago.\nCuando comemos, los niveles de glucosa (azúcar) en la sangre suben.\nEl páncreas detecta este aumento y libera insulina.\nLa insulina permite que la glucosa entre a las células para usarla como energía.\nAsí, el nivel de azúcar en la sangre vuelve a la normalidad."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Tiroides y suprarrenales",
        "detail": "La tiroides está en el cuello y produce tiroxina, que regula el crecimiento y el metabolismo.\nLas glándulas suprarrenales están sobre los riñones y producen adrenalina, que prepara al cuerpo para situaciones de emergencia.\nCada hormona viaja por la sangre y actúa solo en las células que tienen receptores específicos.\nAsí, el sistema endocrino coordina funciones vitales como el crecimiento, la energía y la respuesta al estrés."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Después de almorzar, el nivel de glucosa en la sangre de Ana sube. ¿Qué hormona libera el páncreas y qué efecto tiene?",
        "stepsLatex": [
          "El páncreas detecta el aumento de glucosa en la sangre.",
          "Libera la hormona insulina.",
          "La insulina permite que la glucosa entre a las células.",
          "El nivel de glucosa en la sangre disminuye."
        ],
        "finalAnswerLatex": "El páncreas libera insulina, que baja el azúcar en la sangre."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Juan tiene miedo porque ve un perro bravo. Su corazón late rápido y siente mucha energía. ¿Qué glándula y hormona están actuando? Explica brevemente.",
        "stepsLatex": [
          "La situación de miedo activa las glándulas suprarrenales.",
          "Estas glándulas liberan adrenalina a la sangre.",
          "La adrenalina aumenta la frecuencia cardíaca y prepara al cuerpo para huir o luchar.",
          "Por eso Juan siente el corazón acelerado y energía extra."
        ],
        "finalAnswerLatex": "Las glándulas suprarrenales liberan adrenalina, que prepara al cuerpo para emergencias."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "La insulina es una proteína que transporta oxígeno en la sangre.",
      "rightTitle": "Forma correcta",
      "rightLatex": "La insulina es una hormona que regula el azúcar en la sangre. La hemoglobina es la proteína que transporta oxígeno.",
      "whyItHappens": "Es fácil confundir porque ambas son proteínas que viajan en la sangre, pero tienen funciones muy diferentes. La insulina es una hormona producida por el páncreas, mientras que la hemoglobina está dentro de los glóbulos rojos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué hormona produce el páncreas para bajar el azúcar en la sangre?",
      "options": [
        "Tiroxina",
        "Insulina",
        "Adrenalina"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La insulina es la hormona que produce el páncreas para que la glucosa entre a las células.",
      "retryFeedback": "Casi. Recuerda: el páncreas produce una hormona que baja el azúcar. ¿Será tiroxina, insulina o adrenalina?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué glándula produce la adrenalina?",
        "options": [
          "Páncreas",
          "Tiroides",
          "Suprarrenales"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! Las glándulas suprarrenales producen adrenalina, la hormona de la emergencia.",
        "retryFeedback": "Pista: están ubicadas sobre los riñones. ¿Cuál será?"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Tu sistema endocrino está bien entendido.",
      "¡Genial! Ya sabes cómo las hormonas regulan tu cuerpo.",
      "¡Felicidades! Eres un experto en mensajeros químicos."
    ],
    "funErrorMessages": [
      "¡Ánimo! Revisa los pasos y vuelve a intentarlo.",
      "No te preocupes, las hormonas son un tema nuevo. ¡Sigue practicando!",
      "Casi lo tienes. Recuerda la función de cada glándula."
    ]
  },
  "tema-niv-bio-inmune": {
    "topicId": "tema-niv-bio-inmune",
    "realWorldHook": "¿Alguna vez te has preguntado por qué después de tener sarampión o varicela ya no te da otra vez? ¡Tu cuerpo tiene un ejército interno que recuerda a los invasores! Y cuando te ponen una vacuna, es como un simulacro de bomberos: tu cuerpo aprende a apagar el fuego antes de que ocurra.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué me tengo que poner vacunas si estoy sano? ¿No es mejor no pincharme?",
      "profeExplain": "¡Excelente pregunta, Mateo! Mira el gráfico: los antígenos son los invasores, como virus o bacterias. Los glóbulos blancos producen anticuerpos para neutralizarlos. La vacuna es como un entrenamiento: le muestra al cuerpo un antígeno debilitado o inactivado para que aprenda a defenderse sin enfermarnos. Así, cuando llegue el invasor de verdad, ya tendremos anticuerpos listos y memoria inmunitaria.",
      "mateoAha": "¡Ah, entonces la vacuna es como un simulacro de bomberos! El cuerpo aprende a apagar el fuego antes de que ocurra."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=SISTEMA+INMUNOL%C3%93GICO&title=Defensa+del+Cuerpo&left=Ant%C3%ADgenos+%28invasores%29&right=Anticuerpos+%2B+Vacunas&footer=Los+gl%C3%B3bulos+blancos+crean+memoria+inmunitaria",
    "visualDiagramCaption": "Sistema inmunológico: los glóbulos blancos producen anticuerpos para neutralizar antígenos.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave",
        "title": "Antígenos: los invasores",
        "detail": "Los antígenos son sustancias extrañas que entran a nuestro cuerpo, como virus, bacterias o toxinas.\nNuestro sistema inmunitario los reconoce como 'no propios' y activa la alarma.\nCada antígeno tiene una forma particular, como una llave que solo abre cierta cerradura."
      },
      {
        "badge": "2️⃣ Paso clave",
        "title": "Anticuerpos: defensa específica",
        "detail": "Los linfocitos B son glóbulos blancos que fabrican anticuerpos.\nCada anticuerpo es como un 'traje a medida' que se une solo a un antígeno específico.\nCuando el anticuerpo se pega al antígeno, lo neutraliza o marca al invasor para que otras células lo destruyan."
      },
      {
        "badge": "3️⃣ Paso clave",
        "title": "Vacunas: entrenamiento de memoria",
        "detail": "La vacuna contiene antígenos debilitados o inactivados, o instrucciones para fabricarlos.\nNo causan la enfermedad, pero enseñan al sistema inmunitario a reconocer al invasor.\nDespués de la vacuna, quedan células de memoria que responden rápido si el patógeno real aparece."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico",
        "problemLatex": "Si un virus entra al cuerpo, ¿qué células producen anticuerpos específicos contra él?",
        "stepsLatex": [
          "Los linfocitos B reconocen el antígeno del virus.",
          "Se activan y se convierten en células plasmáticas que fabrican anticuerpos.",
          "Los anticuerpos se unen al virus y lo neutralizan."
        ],
        "finalAnswerLatex": "Los linfocitos B producen anticuerpos específicos."
      },
      {
        "level": "EXAMEN",
        "title": "Reto tipo examen / vida diaria",
        "problemLatex": "Ana tiene gripe causada por un virus. ¿Le ayudaría tomar antibióticos? Explica por qué.",
        "stepsLatex": [
          "Los antibióticos solo atacan bacterias, no virus.",
          "La gripe es causada por un virus, por lo que los antibióticos no son efectivos.",
          "El sistema inmunitario debe combatir el virus con anticuerpos específicos."
        ],
        "finalAnswerLatex": "No, los antibióticos no matan virus; solo atacan bacterias."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Tomar antibióticos para curar un resfriado viral.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Usar antibióticos solo cuando un médico confirma una infección bacteriana.",
      "whyItHappens": "Es común pensar que los antibióticos sirven para todo, pero solo funcionan contra bacterias. Los virus necesitan otras defensas, como los anticuerpos o antivirales específicos."
    },
    "miniCheck": {
      "prompt": "⚡ Pregunta rápida: ¿Qué produce el cuerpo después de una vacuna?",
      "options": [
        "Antibióticos",
        "Anticuerpos y células de memoria",
        "Antígenos debilitados"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La vacuna entrena al sistema inmunitario para producir anticuerpos y células de memoria.",
      "retryFeedback": "Pista: la vacuna no es un antibiótico, sino un entrenamiento para el sistema inmunitario."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Segunda pregunta rápida: ¿Los antibióticos pueden matar virus?",
        "options": [
          "Sí, siempre",
          "No, solo matan bacterias",
          "Depende del virus"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Los antibióticos solo atacan bacterias, no virus.",
        "retryFeedback": "Recuerda: los virus son diferentes de las bacterias; los antibióticos no funcionan contra ellos."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack del sistema inmunitario!",
      "¡Tu cerebro está más protegido que un castillo!"
    ],
    "funErrorMessages": [
      "¡Tranquilo, sigue intentando! La práctica te hace experto.",
      "¡No pasa nada! Revisa la explicación y vuelve a probar."
    ]
  },
  "tema-bio-botanica-partes": {
    "topicId": "tema-bio-botanica-partes",
    "realWorldHook": "¿Cómo logra un árbol gigante subir agua desde las raíces hasta la copa sin tener corazón? ¡Gracias a dos tuberías microscópicas: el Xilema y el Floema!",
    "comic": {
      "mateoAsk": "Profe, siempre confundo cuál sube agua y cuál reparte el alimento: ¿Xilema o Floema?",
      "profeExplain": "¡Truco infalible, Mateo! El Xilema sube agua y sales minerales desde la raíz hasta las hojas (savia bruta). El Floema reparte la glucosa fabricada en las hojas hacia toda la planta (savia elaborada). Y en las hojas están los estomas, unos poros por donde entra CO2 y sale O2.",
      "mateoAha": "¡Qué fácil! Xilema = agua desde la raíz; Floema = comida (glucosa) desde las hojas."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=BOT%C3%81NICA+%C2%B7+TEJIDOS&title=Xilema+%C2%B7+Floema+%C2%B7+Estomas&left=Xilema%3A+Agua+y+minerales+%28%E2%86%91%29&right=Floema%3A+Glucosa+%28reparte%29&footer=Estomas+en+hojas+%3D+intercambio+de+CO2+y+O2",
    "visualDiagramCaption": "Transporte vegetal: Xilema (agua), Floema (glucosa) y Estomas (gases).",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Raíz y Xilema", "detail": "La raíz absorbe agua y sales minerales del suelo y el Xilema las sube hasta las hojas." },
      { "badge": "2️⃣ Paso clave", "title": "Hojas, Clorofila y Estomas", "detail": "La clorofila capta la luz y los estomas permiten entrar CO2 y salir O2." },
      { "badge": "3️⃣ Paso clave", "title": "Floema", "detail": "Distribuye la glucosa producida en la fotosíntesis hacia tallos, raíces y frutos." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Tejido conductor de agua", "problemLatex": "¿Qué tejido sube agua desde la raíz?", "stepsLatex": ["El agua y sales minerales viajan por el Xilema."], "finalAnswerLatex": "Xilema." },
      { "level": "EXAMEN", "title": "Intercambio gaseoso", "problemLatex": "¿Por qué poros de la hoja entra el CO2?", "stepsLatex": ["Por los estomas."], "finalAnswerLatex": "Estomas." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "El floema sube agua desde la raíz.", "rightTitle": "Forma correcta", "rightLatex": "El xilema sube agua; el floema reparte glucosa.", "whyItHappens": "Invertir las dos tuberías vegetales." },
    "miniCheck": { "prompt": "⚡ ¿Qué tejido transporta glucosa desde las hojas?", "options": ["Xilema", "Floema", "Estoma"], "correctIndex": 1, "successFeedback": "¡Exacto! El Floema reparte el alimento (glucosa).", "retryFeedback": "Xilema sube agua; ¿cuál reparte glucosa?" },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué estructura de la hoja deja entrar CO2?", "options": ["Xilema", "Estoma", "Raíz"], "correctIndex": 1, "successFeedback": "¡Muy bien! Los estomas regulan los gases.", "retryFeedback": "Son poros microscópicos en la epidermis de la hoja." }],
    "funSuccessMessages": ["¡Genial! Ya dominas el transporte vegetal."],
    "funErrorMessages": ["¡Repasa Xilema (agua) vs. Floema (glucosa)!"]
  },
  "tema-bio-flores-semillas": {
    "topicId": "tema-bio-flores-semillas",
    "realWorldHook": "¿Sabías que cuando comes una manzana o un durazno te estás comiendo el ovario maduro de una flor? Hoy descubres cómo nacen las semillas y los frutos.",
    "comic": {
      "mateoAsk": "Profe, ¿cómo sé cuál es la parte masculina y cuál la femenina de una flor?",
      "profeExplain": "¡Súper fácil! El ESTAMBRE es la parte masculina y produce el polen. El PISTILO es la parte femenina y guarda los óvulos. Después de la polinización y fecundación, cada óvulo forma la semilla y el ovario se convierte en el fruto.",
      "mateoAha": "¡Anotado! Estambre = polen; Pistilo = óvulos; Óvulo → semilla; Ovario → fruto."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=REPRODUCCI%C3%93N+VEGETAL&title=Flor+%C2%B7+Polinizaci%C3%B3n+%C2%B7+Fruto&left=Estambre+%28masculino+%E2%86%92+polen%29&right=Pistilo+%28femenino+%E2%86%92+%C3%B3vulos%29&footer=%C3%93vulo+%E2%86%92+Semilla+%C2%B7+Ovario+%E2%86%92+Fruto",
    "visualDiagramCaption": "Partes reproductivas de la flor y formación de semilla y fruto.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Estambre y Pistilo", "detail": "Estambre (antera) produce polen; Pistilo (estigma y ovario) guarda los óvulos." },
      { "badge": "2️⃣ Paso clave", "title": "Polinización y Fecundación", "detail": "Insectos o viento llevan el polen al estigma. Luego el óvulo se fecunda." },
      { "badge": "3️⃣ Paso clave", "title": "Semilla y Fruto", "detail": "El óvulo fecundado origina la semilla y el ovario madura en fruto." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Órgano masculino", "problemLatex": "¿Qué estructura produce polen?", "stepsLatex": ["El estambre (en la antera)."], "finalAnswerLatex": "Estambre." },
      { "level": "EXAMEN", "title": "Origen del fruto", "problemLatex": "¿Qué parte de la flor se transforma en fruto?", "stepsLatex": ["El ovario."], "finalAnswerLatex": "Ovario." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "El óvulo se convierte en fruto.", "rightTitle": "Forma correcta", "rightLatex": "El óvulo forma la semilla y el ovario forma el fruto.", "whyItHappens": "Confundir las estructuras internas del pistilo." },
    "miniCheck": { "prompt": "⚡ ¿Qué parte de la flor se convierte en fruto?", "options": ["Estambre", "Ovario", "Pétalo"], "correctIndex": 1, "successFeedback": "¡Exacto! El ovario madura formando el fruto.", "retryFeedback": "El óvulo da la semilla; ¿qué estructura envuelve a los óvulos?" },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Cómo se llama el traslado del polen al estigma?", "options": ["Germinación", "Polinización", "Transpiración"], "correctIndex": 1, "successFeedback": "¡Muy bien! Se llama polinización.", "retryFeedback": "Viene de la palabra 'polen'." }],
    "funSuccessMessages": ["¡Excelente! Ya entiendes el ciclo completo de las flores."],
    "funErrorMessages": ["¡Revisa estambre (polen) vs. pistilo (óvulo/ovario)!"]
  },
  "tema-bio-hongos-protistas": {
    "topicId": "tema-bio-hongos-protistas",
    "realWorldHook": "El pan que comes usa levadura (un hongo unicelular) y en los charcos viven amebas (protistas). ¡Ninguno de los dos es una planta!",
    "comic": {
      "mateoAsk": "Profe, si los champiñones crecen en el suelo como las plantas, ¿por qué no están en el Reino Plantae?",
      "profeExplain": "¡Porque no tienen clorofila ni hacen fotosíntesis! Son heterótrofos que absorben nutrientes, su cuerpo está hecho de filamentos llamados HIFAS (micelio) y su pared celular es de QUITINA, no de celulosa.",
      "mateoAha": "¡Claro! Fungi = heterótrofos + hifas + quitina. Y las amebas y algas simples son Protistas."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=FUNGI+Y+PROTISTAS&title=Reino+Fungi+%C2%B7+Reino+Protista&left=Fungi%3A+Quitina+%2B+Hifas+%28levadura%29&right=Protista%3A+Amebas+y+Algas&footer=Los+hongos+NO+hacen+fotos%C3%ADntesis+%28son+heter%C3%B3trofos%29",
    "visualDiagramCaption": "Diferencias clave del Reino Fungi y el Reino Protista.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Reino Fungi", "detail": "Nutrición heterótrofa por absorción; pared celular de quitina; filamentos llamados hifas; incluye levaduras." },
      { "badge": "2️⃣ Paso clave", "title": "Reino Protista", "detail": "Eucariotas simples (protozoos como la ameba y el paramecio, más algas unicelulares)." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Pared celular", "problemLatex": "¿De qué está hecha la pared de los hongos?", "stepsLatex": ["Plantas = celulosa; Hongos = quitina."], "finalAnswerLatex": "Quitina." },
      { "level": "EXAMEN", "title": "Levaduras", "problemLatex": "¿A qué reino pertenece la levadura del pan?", "stepsLatex": ["Es un hongo unicelular → Reino Fungi."], "finalAnswerLatex": "Reino Fungi." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Los hongos son plantas con pared de celulosa.", "rightTitle": "Forma correcta", "rightLatex": "Los hongos son heterótrofos con pared de quitina.", "whyItHappens": "Asociar todo lo que crece en la tierra con plantas." },
    "miniCheck": { "prompt": "⚡ ¿De qué material es la pared celular de los hongos?", "options": ["Celulosa", "Quitina", "Almidón"], "correctIndex": 1, "successFeedback": "¡Correcto! Quitina (la misma sustancia del caparazón de insectos).", "retryFeedback": "Celulosa es de plantas; ¿cuál es de hongos?" },
    "extraMiniChecks": [{ "prompt": "⚡ ¿A qué reino pertenecen las amebas?", "options": ["Monera", "Protista", "Fungi"], "correctIndex": 1, "successFeedback": "¡Exacto! Las amebas son protozoos del Reino Protista.", "retryFeedback": "Son eucariotas unicelulares: Reino Protista." }],
    "funSuccessMessages": ["¡Genial! Ya distingues Fungi, Protistas y Plantas."],
    "funErrorMessages": ["¡Recuerda: hongos = quitina + heterótrofos!"]
  },
  "tema-bio-virus-bacterias": {
    "topicId": "tema-bio-virus-bacterias",
    "realWorldHook": "¿Por qué cuando tienes gripe el médico te dice que NO tomes antibióticos? Porque los antibióticos destruyen bacterias, ¡pero los virus ni siquiera son células!",
    "comic": {
      "mateoAsk": "Profe, ¿entonces un virus no es una célula como una bacteria?",
      "profeExplain": "¡Exacto, Mateo! Las bacterias son células procariotas vivas (por eso los antibióticos las atacan). Los virus son partículas acelulares: solo tienen ADN o ARN dentro de una cápside proteica y necesitan secuestrar una célula huésped. Contra los virus usamos VACUNAS.",
      "mateoAha": "¡Qué importante! Bacteria = célula (antibiótico) · Virus = acelular (vacuna)."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=MICROBIOLOG%C3%8DA&title=Virus+vs.+Bacterias&left=Bacteria%3A+C%C3%A9lula+viva+%28antibi%C3%B3tico%29&right=Virus%3A+ADN%2FARN+%2B+c%C3%A1pside+%28vacuna%29&footer=Los+antibi%C3%B3ticos+NO+matan+virus",
    "visualDiagramCaption": "Diferencias estructurales y médicas entre bacterias y virus.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Bacterias (células vivas)", "detail": "Procariotas con pared celular; se reproducen por bipartición; sensibles a antibióticos." },
      { "badge": "2️⃣ Paso clave", "title": "Virus (acelulares)", "detail": "ADN o ARN + cápside proteica; necesitan célula huésped; se previenen con vacunas." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Antibióticos", "problemLatex": "¿Por qué los antibióticos no curan la gripe?", "stepsLatex": ["La gripe es viral y los virus no tienen células bacterianas."], "finalAnswerLatex": "Los antibióticos solo matan bacterias." },
      { "level": "EXAMEN", "title": "Estructura viral", "problemLatex": "¿Qué compone básicamente a un virus?", "stepsLatex": ["Material genético (ADN o ARN) + cápside proteica."], "finalAnswerLatex": "ADN/ARN + cápside." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Tomar antibióticos para la gripe viral.", "rightTitle": "Forma correcta", "rightLatex": "Antibióticos solo para bacterias; vacunas para prevenir virus.", "whyItHappens": "Confundir infecciones bacterianas con virales." },
    "miniCheck": { "prompt": "⚡ ¿Cuál SÍ es una célula viva independiente?", "options": ["Un virus", "Una bacteria", "Una cápside"], "correctIndex": 1, "successFeedback": "¡Correcto! La bacteria es una célula procariota viva.", "retryFeedback": "El virus es acelular." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué necesita un virus para multiplicarse?", "options": ["Antibióticos", "Una célula huésped", "Clorofila"], "correctIndex": 1, "successFeedback": "¡Exacto! Usa la maquinaria de la célula huésped.", "retryFeedback": "Como no tiene célula propia, secuestra otra célula." }],
    "funSuccessMessages": ["¡Brillante! Ya sabes por qué no se usan antibióticos contra virus."],
    "funErrorMessages": ["¡Repasa: bacteria = célula viva; virus = acelular!"]
  },
  "tema-bio-biomoleculas": {
    "topicId": "tema-bio-biomoleculas",
    "realWorldHook": "Todo tu cuerpo está construido con 4 tipos de piezas LEGO químicas: Carbohidratos, Lípidos, Proteínas (incluidas las Enzimas) y Ácidos Nucleicos.",
    "comic": {
      "mateoAsk": "Profe, siempre confundo cuál es el ladrillo de las proteínas y cuál el del ADN.",
      "profeExplain": "¡Memoriza las parejas! Glucosa → Carbohidratos (energía rápida). Ácidos grasos → Lípidos (membranas y reserva). AMINOÁCIDOS → Proteínas y Enzimas (catalizadores). NUCLEÓTIDOS → ADN y ARN.",
      "mateoAha": "¡Clarísimo! Proteína = aminoácidos; ADN = nucleótidos; Enzima = proteína que acelera reacciones."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=BIOQU%C3%8DMICA&title=Las+4+Biomol%C3%A9culas&left=Glucosa+%E2%86%92+Carbohidratos+%C2%B7+L%C3%ADpidos&right=Amino%C3%A1cidos+%E2%86%92+Prote%C3%ADnas+%C2%B7+Nucle%C3%B3tidos+%E2%86%92+ADN&footer=Enzimas+%3D+prote%C3%ADnas+que+aceleran+reacciones",
    "visualDiagramCaption": "Monómeros y funciones de las 4 biomoléculas de la vida.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Energía y Membrana", "detail": "• Carbohidratos (monosacáridos/glucosa): energía rápida.\n• Lípidos (fosfolípidos): membrana celular y reserva." },
      { "badge": "2️⃣ Paso clave", "title": "Estructura y Genética", "detail": "• Proteínas y Enzimas (aminoácidos): estructura y aceleración de reacciones.\n• Ácidos nucleicos (nucleótidos): ADN y ARN." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Monómero de proteínas", "problemLatex": "¿Qué unidad forma las proteínas?", "stepsLatex": ["Cadenas de aminoácidos."], "finalAnswerLatex": "Aminoácidos." },
      { "level": "EXAMEN", "title": "Función enzimática", "problemLatex": "¿Qué función cumplen las enzimas?", "stepsLatex": ["Son biocatalizadores."], "finalAnswerLatex": "Acelerar reacciones químicas sin consumirse." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Las proteínas están hechas de nucleótidos.", "rightTitle": "Forma correcta", "rightLatex": "Proteínas = aminoácidos · ADN/ARN = nucleótidos.", "whyItHappens": "Mezclar los monómeros." },
    "miniCheck": { "prompt": "⚡ ¿Cuál es el monómero de las proteínas?", "options": ["Nucleótido", "Aminoácido", "Glucosa"], "correctIndex": 1, "successFeedback": "¡Exacto! Los aminoácidos forman proteínas.", "retryFeedback": "Nucleótido es del ADN; glucosa de carbohidratos." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué biomolécula forma la bicapa de la membrana celular?", "options": ["Lípidos (fosfolípidos)", "Ácidos nucleicos", "Almidón"], "correctIndex": 0, "successFeedback": "¡Muy bien! Los fosfolípidos forman la bicapa.", "retryFeedback": "Recuerda la bicapa lipídica." }],
    "funSuccessMessages": ["¡Súper! Dominas los ladrillos químicos de la vida."],
    "funErrorMessages": ["¡Repasa cada biomolécula con su monómero!"]
  },
  "tema-bio-ciclo-celular": {
    "topicId": "tema-bio-ciclo-celular",
    "realWorldHook": "Antes de dividirse, la célula copia su ADN en la Fase S. Y para fabricar una proteína, el ribosoma lee el ARNm de 3 en 3 letras (codones) empezando por AUG.",
    "comic": {
      "mateoAsk": "Profe, ¿cuál es la diferencia entre Transcripción y Traducción?",
      "profeExplain": "¡Piénsalo como idiomas! Transcripción es copiar ADN → ARNm dentro del núcleo. Traducción es leer ese ARNm en el RIBOSOMA en grupos de 3 letras (CODONES, empezando en AUG) para ensamblar una proteína.",
      "mateoAha": "¡Genial! Fase S = duplica ADN. Traducción = ARNm → Proteína en el ribosoma."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=CICLO+Y+S%C3%8DNTESIS&title=Fase+S+%C2%B7+Cod%C3%B3n+AUG+%C2%B7+Traducci%C3%B3n&left=Fase+S+%28interfase%29%3A+duplica+ADN&right=Traducci%C3%B3n+%28ribosoma%29%3A+ARNm+%E2%86%92+Prote%C3%ADna&footer=Cada+3+bases+del+ARNm+%3D+1+Cod%C3%B3n+%28Inicio%3A+AUG%29",
    "visualDiagramCaption": "Duplicación en Fase S y traducción del ARNm en el ribosoma.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Interfase: Fase S y Citocinesis", "detail": "En Fase S se replica el ADN. Al final de la mitosis, la citocinesis divide el citoplasma." },
      { "badge": "2️⃣ Paso clave", "title": "Traducción y Codones", "detail": "El ribosoma lee tripletes de ARNm (codones, inicio AUG) para unir aminoácidos." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Fase S", "problemLatex": "¿En qué fase se duplica el ADN?", "stepsLatex": ["S de Síntesis."], "finalAnswerLatex": "Fase S." },
      { "level": "EXAMEN", "title": "Codón de inicio", "problemLatex": "¿Qué codón inicia la traducción?", "stepsLatex": ["AUG (metionina)."], "finalAnswerLatex": "AUG." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "La traducción ocurre en el núcleo creando ARN.", "rightTitle": "Forma correcta", "rightLatex": "Transcripción = ADN→ARN (núcleo); Traducción = ARN→Proteína (ribosoma).", "whyItHappens": "Confundir ambos pasos del dogma central." },
    "miniCheck": { "prompt": "⚡ ¿En qué etapa se duplica el ADN antes de la mitosis?", "options": ["Fase G1", "Fase S", "Citocinesis"], "correctIndex": 1, "successFeedback": "¡Exacto! S de Síntesis de ADN.", "retryFeedback": "Recuerda la letra S de Síntesis." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Dónde ocurre la traducción de ARNm a proteína?", "options": ["En el ribosoma", "En la vacuola", "En el lisosoma"], "correctIndex": 0, "successFeedback": "¡Muy bien! El ribosoma traduce los codones.", "retryFeedback": "¿Qué organelo fabrica proteínas?" }],
    "funSuccessMessages": ["¡Nivel molecular dominado!"],
    "funErrorMessages": ["¡Repasa Fase S y Traducción en ribosoma!"]
  },
  "tema-bio-biotecnologia": {
    "topicId": "tema-bio-biotecnologia",
    "realWorldHook": "¿Cómo se producen millones de dosis de insulina humana usando bacterias o cómo se edita un gen defectuoso? ¡Bienvenidos a PCR, Transgénicos y CRISPR!",
    "comic": {
      "mateoAsk": "Profe, ¿qué diferencia hay entre PCR y CRISPR?",
      "profeExplain": "¡La PCR es una FOTOCOPIADORA que hace millones de copias de un pedacito de ADN. En cambio, CRISPR-Cas9 son TIJERAS MOLECULARES que cortan y editan un gen específico. Y un transgénico es un organismo que recibió un gen de otra especie (como bacterias que fabrican insulina).",
      "mateoAha": "¡Clarísimo! PCR = fotocopiar ADN; CRISPR = editar genes; Transgénico = gen de otra especie."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=BIOTECNOLOG%C3%8DA&title=PCR+%C2%B7+Transg%C3%A9nicos+%C2%B7+CRISPR&left=PCR%3A+Amplifica+ADN+%28copias%29&right=CRISPR-Cas9%3A+Edita+genes&footer=Bacterias+transg%C3%A9nicas+producen+insulina+humana",
    "visualDiagramCaption": "Herramientas de biotecnología moderna.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "PCR y Transgénicos", "detail": "PCR multiplica ADN; transgénicos portan genes de otra especie (ej. insulina en bacterias)." },
      { "badge": "2️⃣ Paso clave", "title": "CRISPR-Cas9 y Células Madre", "detail": "CRISPR edita ADN con precisión; células madre originan distintos tejidos." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Función de la PCR", "problemLatex": "¿Para qué sirve la PCR?", "stepsLatex": ["Reacción en cadena de la polimerasa."], "finalAnswerLatex": "Amplificar millones de copias de ADN." },
      { "level": "EXAMEN", "title": "CRISPR-Cas9", "problemLatex": "¿Qué hace CRISPR-Cas9?", "stepsLatex": ["Tijeras moleculares guiadas."], "finalAnswerLatex": "Editar el ADN en un sitio específico." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "La PCR edita genes y CRISPR los fotocopia.", "rightTitle": "Forma correcta", "rightLatex": "PCR amplifica copias; CRISPR edita secuencias.", "whyItHappens": "Invertir las dos técnicas modernas." },
    "miniCheck": { "prompt": "⚡ ¿Qué técnica amplifica millones de copias de ADN?", "options": ["PCR", "Ósmosis", "Mitosis"], "correctIndex": 0, "successFeedback": "¡Exacto! La PCR es la fotocopiadora de ADN.", "retryFeedback": "Sus siglas significan Reacción en Cadena de la Polimerasa." },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué son las células madre?", "options": ["Células sin ADN", "Células capaces de originar distintos tejidos", "Bacterias transgénicas"], "correctIndex": 1, "successFeedback": "¡Muy bien! Pueden diferenciarse en múltiples tejidos.", "retryFeedback": "Son células no especializadas." }],
    "funSuccessMessages": ["¡Impecable! Dominas la biotecnología moderna."],
    "funErrorMessages": ["¡Repasa PCR (copiar) vs. CRISPR (editar)!"]
  },
  "tema-bio-salud-enfermedades": {
    "topicId": "tema-bio-salud-enfermedades",
    "realWorldHook": "En Bolivia y Latinoamérica es vital distinguir el mosquito del Dengue (`Aedes aegypti`) del insecto del Chagas (`vinchuca`), saber por qué el sol da Vitamina D y cuándo usar vacuna vs. suero.",
    "comic": {
      "mateoAsk": "Profe, ¿cuál es la diferencia entre una vacuna y un suero antiofídico?",
      "profeExplain": "¡La VACUNA entrena a tu cuerpo para que fabrique sus propios anticuerpos (inmunidad activa a largo plazo). El SUERO te da anticuerpos ya fabricados para actuar de emergencia al instante (inmunidad pasiva), por ejemplo ante una mordedura de serpiente.",
      "mateoAha": "¡Qué claro! Vacuna = entrenamiento previo; Suero = anticuerpos listos de emergencia. ¡Y Dengue = Aedes; Chagas = vinchuca!"
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=SALUD+P%C3%9ABLICA&title=Vectores+%C2%B7+Nutrici%C3%B3n+%C2%B7+Inmunidad&left=Dengue%3A+Aedes+%C2%B7+Chagas%3A+Vinchuca&right=Vacuna+%28activa%29+vs.+Suero+%28pasiva%29&footer=Sol+%E2%86%92+Vitamina+D+%C2%B7+Falta+de+hierro+%E2%86%92+Anemia",
    "visualDiagramCaption": "Vectores endémicos, nutrición y diferencia entre vacuna y suero.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Vectores clave", "detail": "• Dengue, Zika, Chikungunya → mosquito Aedes aegypti.\n• Mal de Chagas → vinchuca (Triatoma infestans)." },
      { "badge": "2️⃣ Paso clave", "title": "Nutrición e Inmunidad", "detail": "• Sol → Vitamina D · Falta de hierro → Anemia.\n• Vacuna = memoria activa · Suero = anticuerpos listos." }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Vector del Dengue", "problemLatex": "¿Qué mosquito transmite el Dengue?", "stepsLatex": ["Aedes aegypti."], "finalAnswerLatex": "Aedes aegypti." },
      { "level": "EXAMEN", "title": "Vacuna vs. Suero", "problemLatex": "¿Cuál aporta anticuerpos ya hechos en emergencia?", "stepsLatex": ["El suero (inmunidad pasiva)."], "finalAnswerLatex": "Suero." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "La vinchuca transmite el dengue.", "rightTitle": "Forma correcta", "rightLatex": "Aedes aegypti = Dengue · Vinchuca = Mal de Chagas.", "whyItHappens": "Mezclar los vectores." },
    "miniCheck": { "prompt": "⚡ ¿Qué insecto transmite el Mal de Chagas?", "options": ["Aedes aegypti", "La vinchuca", "La abeja"], "correctIndex": 1, "successFeedback": "¡Exacto! La vinchuca transmite Trypanosoma cruzi.", "retryFeedback": "Aedes transmite dengue; ¿cuál transmite Chagas?" },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué vitamina produce nuestra piel con la luz solar?", "options": ["Vitamina C", "Vitamina D", "Vitamina K"], "correctIndex": 1, "successFeedback": "¡Muy bien! La Vitamina D ayuda a fijar calcio.", "retryFeedback": "Piensa en la vitamina del sol y los huesos." }],
    "funSuccessMessages": ["¡Felicidades! Completaste los 8 campamentos de Biología y Vida."],
    "funErrorMessages": ["¡Repasa los vectores y vuelve a intentarlo!"]
  },
  "tema-niv-bio-musculos": {
    "topicId": "tema-niv-bio-musculos",
    "realWorldHook": "¿Cómo logra tu brazo levantar una mochila? ¡Gracias a millones de micro-motores llamados sarcómeros (actina + miosina) que tiran de los huesos mediante tendones!",
    "comic": {
      "mateoAsk": "Profe, siempre confundo tendones con ligamentos, ¿cuál es cuál?",
      "profeExplain": "¡Regla de oro, Mateo! TENDÓN une MÚSCULO con HUESO (para moverlo). LIGAMENTO une HUESO con HUESO (para estabilizar la articulación). Y dentro del músculo, la contracción ocurre cuando la ACTINA y la MIOSINA se deslizan en el SARCÓMERO usando ATP.",
      "mateoAha": "¡Clarísimo! Tendón = músculo-hueso; Ligamento = hueso-hueso; Sarcómero = actina + miosina."
    },
    "visualDiagramUrl": "svg://visual-card?theme=bio&badge=SISTEMA+MUSCULAR&title=Actina+%C2%B7+Miosina+%C2%B7+Tend%C3%B3n&left=Tend%C3%B3n%3A+M%C3%BAsculo+%E2%86%94+Hueso&right=Ligamento%3A+Hueso+%E2%86%94+Hueso&footer=Sarc%C3%B3mero+%3D+Actina+%2B+Miosina+%2B+ATP",
    "visualDiagramCaption": "Diferencia entre tendón y ligamento, y proteínas contráctiles del sarcómero.",
    "detailedSteps": [
      { "badge": "1️⃣ Paso clave", "title": "Tendones vs. Ligamentos", "detail": "• Tendón: tejido conectivo que une músculo con hueso.\n• Ligamento: tejido conectivo que une hueso con hueso en una articulación." },
      { "badge": "2️⃣ Paso clave", "title": "El Sarcómero (Actina y Miosina)", "detail": "Los filamentos de actina y miosina se deslizan entre sí usando ATP para acortar el músculo." },
      { "badge": "3️⃣ Paso clave", "title": "Tipos de Músculo", "detail": "• Esquelético (voluntario)\n• Cardíaco (involuntario, corazón)\n• Liso (involuntario, vísceras y vasos)" }
    ],
    "progressiveExamples": [
      { "level": "BASICO", "title": "Unión músculo-hueso", "problemLatex": "¿Qué estructura une el bíceps al hueso del antebrazo?", "stepsLatex": ["Músculo con hueso = Tendón."], "finalAnswerLatex": "Tendón." },
      { "level": "EXAMEN", "title": "Proteínas contráctiles", "problemLatex": "¿Qué proteínas se deslizan en el sarcómero?", "stepsLatex": ["Actina y Miosina."], "finalAnswerLatex": "Actina y Miosina." }
    ],
    "trapComparison": { "wrongTitle": "Error típico", "wrongLatex": "Los ligamentos unen músculos con huesos.", "rightTitle": "Forma correcta", "rightLatex": "Tendón = músculo-hueso · Ligamento = hueso-hueso.", "whyItHappens": "Invertir los dos tipos de tejido conectivo." },
    "miniCheck": { "prompt": "⚡ ¿Qué estructura une un hueso con otro hueso?", "options": ["Tendón", "Ligamento", "Sarcómero"], "correctIndex": 1, "successFeedback": "¡Exacto! El ligamento une hueso con hueso.", "retryFeedback": "Tendón une músculo con hueso; ¿cuál estabiliza dos huesos?" },
    "extraMiniChecks": [{ "prompt": "⚡ ¿Qué proteínas producen la contracción en el sarcómero?", "options": ["Actina y Miosina", "Quitina y Celulosa", "Insulina y Glucagón"], "correctIndex": 0, "successFeedback": "¡Muy bien! Actina y Miosina se deslizan usando ATP.", "retryFeedback": "Recuerda las dos proteínas del músculo." }],
    "funSuccessMessages": ["¡Excelente! Dominas la miología y artrología."],
    "funErrorMessages": ["¡Repasa tendón (músculo-hueso) vs. ligamento (hueso-hueso)!"]
  }
};
