import type { RichCampLessonContent } from '../../types/richLesson';

/**
 * Lecciones ricas "Cero Saltos" generadas con DeepSeek y auditadas para la Escuela de Química (34 temas completos).
 * Archivo generado por scripts/generate-rich-chemistry-lessons.mjs
 */
export const CAMP_QUIMICA_LESSONS: Record<string, RichCampLessonContent> = {
  "tema-niv-qui-materia": {
    "topicId": "tema-niv-qui-materia",
    "realWorldHook": "Cuando preparas un té dulce en casa o compras una sopa de fideo en el mercado, estás frente a mezclas. En Bolivia, distinguir si algo es sustancia pura o mezcla te ayuda a entender desde el agua de la llave hasta el aire que respiras.",
    "comic": {
      "mateoAsk": "Profe, ¿el agua con sal es una sustancia pura? Se ve transparente y uniforme, como si fuera solo agua.",
      "profeExplain": "¡Buena pregunta, Mateo! Aunque se vea uniforme, el agua con sal es una **mezcla homogénea** porque tiene **1 sola fase visible**, pero contiene dos componentes: agua y sal. En cambio, si echas aceite al agua, ves **2 fases** separadas: el aceite arriba y el agua abajo. Eso es una **mezcla heterogénea**. Como muestra nuestro gráfico: homogénea = 1 fase, heterogénea = 2 fases visibles.",
      "mateoAha": "¡Ah! Entonces lo que importa es si veo una sola capa o varias, no si es transparente."
    },
    "visualDiagramUrl": "svg://bar-chart?bars=Homog%C3%A9nea:1,Heterog%C3%A9nea:2&title=FASES+VISIBLES+EN+MEZCLAS",
    "visualDiagramCaption": "Mezcla homogénea: 1 sola fase uniforme (agua + sal); heterogénea: 2 o más fases visibles (agua + aceite).",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es una fase?",
        "title": "Fase = parte visible con aspecto uniforme",
        "detail": "Una **fase** es una porción del sistema que se ve igual en todas partes.\nSi ves una sola capa uniforme, hay **1 fase**.\nSi ves dos o más capas o partículas separadas, hay **2 o más fases**."
      },
      {
        "badge": "2️⃣ Mezcla homogénea",
        "title": "Homogénea = 1 fase uniforme",
        "detail": "En una **mezcla homogénea** no se distinguen sus componentes ni a simple vista ni con lupa.\nEjemplo: agua + sal disuelta. Todo se ve transparente y uniforme.\nTambién el aire que respiramos es una mezcla homogénea de gases."
      },
      {
        "badge": "3️⃣ Mezcla heterogénea",
        "title": "Heterogénea = 2 o más fases visibles",
        "detail": "En una **mezcla heterogénea** se ven las partes por separado.\nEjemplo: agua + aceite: el aceite flota y forma una capa aparte.\nAgua + arena: la arena se va al fondo y se distingue claramente."
      },
      {
        "badge": "4️⃣ Sustancia pura",
        "title": "Sustancia pura = un solo componente",
        "detail": "Una **sustancia pura** tiene una composición fija y no se puede separar por métodos físicos sencillos.\nEjemplo: el agua destilada ($\\text{H}_2\\text{O}$) es una sustancia pura.\nEl agua con sal NO es pura, es una mezcla homogénea."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Clasifica agua con sal",
        "problemLatex": "Tienes un vaso con agua y sal bien disuelta. ¿Es sustancia pura, mezcla homogénea o mezcla heterogénea?",
        "stepsLatex": [
          "Observamos: se ve una sola fase uniforme, transparente.",
          "Contiene dos componentes: agua y sal.",
          "Por tener 1 fase visible pero dos componentes, es **mezcla homogénea**."
        ],
        "finalAnswerLatex": "Mezcla homogénea (1 fase visible)."
      },
      {
        "level": "EXAMEN",
        "title": "Diferencia entre aire y agua con aceite",
        "problemLatex": "El aire que respiras y el agua con aceite, ¿son mezclas homogéneas o heterogéneas? Justifica.",
        "stepsLatex": [
          "El aire es una mezcla de gases (nitrógeno, oxígeno, etc.) que se ve uniforme: **1 fase** → homogénea.",
          "El agua con aceite muestra dos capas separadas: aceite arriba, agua abajo → **2 fases** → heterogénea.",
          "Conclusión: el aire es homogéneo; el agua con aceite es heterogéneo."
        ],
        "finalAnswerLatex": "Aire: homogénea (1 fase). Agua + aceite: heterogénea (2 fases)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Decir que el agua con sal es una **sustancia pura** porque se ve transparente.",
      "rightTitle": "Forma correcta",
      "rightLatex": "El agua con sal es una **mezcla homogénea** porque tiene 1 fase visible pero dos componentes: agua y sal.",
      "whyItHappens": "Confundimos 'transparente' con 'puro'. La transparencia solo indica que no vemos partículas separadas, pero puede haber sustancias disueltas. Para saber si es pura, hay que conocer su composición."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántas fases visibles tiene una mezcla homogénea?",
      "options": [
        "1 fase",
        "2 fases",
        "3 fases"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Una mezcla homogénea se ve uniforme, como una sola fase.",
      "retryFeedback": "Pista: recuerda el té dulce bien mezclado, ¿ves una o varias capas?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ El agua con arena es un ejemplo de:",
        "options": [
          "Sustancia pura",
          "Mezcla homogénea",
          "Mezcla heterogénea"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! El agua con arena muestra dos fases: arena y agua, por eso es heterogénea.",
        "retryFeedback": "Pista: ¿puedes ver la arena separada del agua? Entonces hay más de una fase."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya distingues fases como un experto.",
      "¡Sigue así! La química se te da muy bien.",
      "¡Perfecto! Ahora puedes clasificar mezclas en tu cocina."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Vuelve a mirar el ejemplo del té y la sopa.",
      "Casi lo tienes. Recuerda: homogénea = 1 fase, heterogénea = 2 o más fases."
    ]
  },
  "tema-niv-qui-estados": {
    "topicId": "tema-niv-qui-estados",
    "realWorldHook": "Cuando sacas un cubito de hielo del congelador y lo echas a tu refresco, se derrite (fusión). Cuando cocinas sopa de fideo, el agua líquida se convierte en vapor (vaporización). Y cuando ves humo blanco saliendo de un helado seco, ese es un caso especial: el hielo seco pasa directo de sólido a gas (sublimación).",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el hielo seco suelta ese humo blanco sin derretirse primero? ¿No debería volverse agua líquida como el hielo normal?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: pasamos de **Sólido (Hielo)** directamente a **Gas (Vapor)**. Eso se llama **Sublimación**. Es como si un cubito de hielo se saltara el paso de líquido y se fuera directo a gas. En el gráfico ves: $\\text{Sólido (Hielo)} \\longrightarrow \\text{Gas (Vapor)}$ con la etiqueta **Sublimación**. El hielo seco (dióxido de carbono sólido) hace exactamente eso: a presión normal, pasa de sólido a gas sin pasar por líquido.",
      "mateoAha": "¡Ah! Entonces la sublimación es cuando algo sólido se vuelve gas de una, sin derretirse primero. ¡Como el hielo seco!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=S%C3%B3lido+(Hielo)&products=Gas+(Vapor)&label=Sublimaci%C3%B3n",
    "visualDiagramCaption": "Cambio de estado: pasar directo de sólido a gas (como el hielo seco) se llama Sublimación.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Los tres estados",
        "title": "Sólido, líquido y gas: $\\text{H}_2\\text{O}$ en sus tres formas",
        "detail": "La materia se presenta en **tres estados**: sólido, líquido y gas.\nEn el **sólido**, las partículas están muy juntas y ordenadas (como los cubitos de hielo en el congelador).\nEn el **líquido**, las partículas están más sueltas y se deslizan (como el agua de tu refresco).\nEn el **gas**, las partículas vuelan libres (como el vapor de la sopa caliente).\nLa misma sustancia, por ejemplo el agua ($\\text{H}_2\\text{O}$), puede estar en los tres estados."
      },
      {
        "badge": "2️⃣ Cambios de estado",
        "title": "Fusión, vaporización, condensación, solidificación y sublimación",
        "detail": "Al **calentar** o **enfriar**, la materia cambia de estado sin dejar de ser la misma sustancia.\n**Fusión**: sólido → líquido (hielo derritiéndose).\n**Vaporización**: líquido → gas (agua hirviendo).\n**Condensación**: gas → líquido (vapor empañando un vidrio).\n**Solidificación**: líquido → sólido (agua congelándose en el congelador).\n**Sublimación**: sólido → gas directamente (hielo seco)."
      },
      {
        "badge": "3️⃣ Sublimación",
        "title": "Sólido → Gas directo: $\\text{Sólido} \\longrightarrow \\text{Gas} = \\text{Sublimación}$",
        "detail": "La **sublimación** es el paso directo de **sólido a gas** sin pasar por líquido.\nEjemplo: el **hielo seco** (dióxido de carbono sólido) a presión normal se convierte en gas sin derretirse.\nEn el gráfico: $\\text{Sólido (Hielo)} \\longrightarrow \\text{Gas (Vapor)}$ con la etiqueta **Sublimación**.\nEsto ocurre porque las partículas del sólido ganan energía suficiente para escapar directamente como gas."
      },
      {
        "badge": "4️⃣ No confundir",
        "title": "Evaporación (líquido → gas) vs. Sublimación (sólido → gas)",
        "detail": "**Evaporación** es un tipo de vaporización: pasa de **líquido a gas** (como el agua de la sopa que se evapora).\n**Sublimación** es de **sólido a gas** directamente (como el hielo seco).\nLa diferencia clave está en el estado inicial: si empieza en líquido, es evaporación; si empieza en sólido, es sublimación."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar el cambio de estado",
        "problemLatex": "Un cubito de hielo se derrite en tu refresco. ¿Qué cambio de estado ocurre?",
        "stepsLatex": [
          "El hielo es agua en estado **sólido**.",
          "Al derretirse se convierte en agua **líquida**.",
          "El paso de sólido a líquido se llama **fusión**."
        ],
        "finalAnswerLatex": "Fusión: $\\text{Sólido} \\longrightarrow \\text{Líquido}$"
      },
      {
        "level": "EXAMEN",
        "title": "Sublimación del hielo seco",
        "problemLatex": "El hielo seco (dióxido de carbono sólido) a presión normal pasa directamente a gas. ¿Cómo se llama este cambio de estado y cuál es su esquema?",
        "stepsLatex": [
          "El estado inicial es **sólido** (hielo seco).",
          "El estado final es **gas** (vapor de dióxido de carbono).",
          "El paso directo de sólido a gas se llama **sublimación**.",
          "Esquema: $\\text{Sólido (Hielo)} \\longrightarrow \\text{Gas (Vapor)}$"
        ],
        "finalAnswerLatex": "Sublimación: $\\text{Sólido} \\longrightarrow \\text{Gas}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir evaporación con sublimación",
      "wrongLatex": "Decir que el hielo seco \"se evapora\" porque pasa a gas.",
      "rightTitle": "Forma correcta: usar sublimación para sólido → gas",
      "rightLatex": "El hielo seco **sublima**: $\\text{Sólido} \\longrightarrow \\text{Gas}$ directamente.",
      "whyItHappens": "Es común porque ambos cambios producen gas. Pero la evaporación parte de un líquido y la sublimación parte de un sólido. Para no confundirte, pregúntate: ¿de qué estado partió? Si era sólido, es sublimación."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué cambio de estado ocurre cuando el vapor de agua se convierte en gotitas de agua en un vidrio frío?",
      "options": [
        "Condensación (gas → líquido)",
        "Sublimación (sólido → gas)",
        "Fusión (sólido → líquido)"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El vapor (gas) se enfría y se convierte en líquido: eso es condensación.",
      "retryFeedback": "Pista: el vapor es gas y las gotitas son líquido. ¿Qué nombre recibe pasar de gas a líquido?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estos es un ejemplo de sublimación?",
        "options": [
          "El agua de la sopa que se evapora",
          "El hielo seco que pasa directamente a gas",
          "El hielo que se derrite en el vaso"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El hielo seco pasa de sólido a gas sin líquido: sublimación.",
        "retryFeedback": "Recuerda: la sublimación va de sólido a gas directamente. ¿Cuál opción empieza en sólido y termina en gas?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los cambios de estado.",
      "¡Eso es! Sigue así, químico en acción.",
      "¡Perfecto! La materia no se confunde contigo."
    ],
    "funErrorMessages": [
      "Tranquilo, repasa el paso a paso y verás que es fácil.",
      "No pasa nada, vuelve a mirar el esquema y lo lograrás."
    ]
  },
  "tema-niv-qui-cambios": {
    "topicId": "tema-niv-qui-cambios",
    "realWorldHook": "¿Alguna vez herviste agua para un té y te preguntaste si eso es un cambio químico? O ¿viste cómo un clavo se oxida con el tiempo? En Bolivia, estos cambios están en todas partes: desde el hielo que se derrite en el altiplano hasta la madera que se quema en una fogata. Entender la diferencia entre cambio físico y químico te ayuda a comprender cómo funciona la materia.",
    "comic": {
      "mateoAsk": "Profe, cuando hiervo agua para el té, salen burbujas. ¿Eso significa que el agua se transformó en otra sustancia? ¿Es un cambio químico?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: cuando quemamos papel, obtenemos ceniza y humo. Esas son sustancias nuevas, diferentes al papel. Eso es un cambio químico. En cambio, al hervir agua, las burbujas son vapor de agua, que sigue siendo la misma sustancia: $\\text{H}_2\\text{O}$. Solo cambia de estado líquido a gaseoso. Por eso hervir agua es un cambio físico.",
      "mateoAha": "¡Ah! Entonces las burbujas del agua son solo vapor, no una sustancia nueva. ¡Qué clara la diferencia!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=Papel&products=Ceniza+%2B+Humo&label=Cambio+Qu%C3%ADmico",
    "visualDiagramCaption": "Cambio químico: quemar papel produce ceniza y humo (sustancias nuevas que no vuelven atrás).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Definición de cambio físico",
        "title": "Cambio físico: la sustancia sigue siendo la misma",
        "detail": "En un cambio físico, la materia cambia de forma, tamaño o estado, pero **no se transforma en otra sustancia**.\nEjemplos: derretir hielo (sigue siendo $\\text{H}_2\\text{O}$), cortar papel (sigue siendo papel), disolver azúcar en agua (sigue siendo azúcar y agua)."
      },
      {
        "badge": "2️⃣ Definición de cambio químico",
        "title": "Cambio químico: se forman sustancias nuevas",
        "detail": "En un cambio químico, **se rompen y forman enlaces químicos**, produciendo sustancias con propiedades diferentes.\nEjemplos: quemar madera (se forma ceniza y humo), oxidar un clavo (se forma óxido de hierro), cocinar un huevo (las proteínas cambian)."
      },
      {
        "badge": "3️⃣ Señales de cambio químico",
        "title": "¿Cómo reconocer un cambio químico?",
        "detail": "Busca estas pistas: **cambio de color** (como el clavo que se oxida), **formación de gas** (burbujas que no son vapor de agua), **formación de precipitado** (sólido que aparece), **cambio de temperatura** (libera o absorbe calor), **luz** (como al quemar magnesio).\nPero cuidado: las burbujas al hervir agua son solo vapor, no una reacción química."
      },
      {
        "badge": "4️⃣ Reversibilidad",
        "title": "¿Se puede volver atrás?",
        "detail": "Los cambios físicos suelen ser **reversibles**: el vapor de agua se condensa y vuelve a ser líquido.\nLos cambios químicos son **irreversibles** en su mayoría: la ceniza y el humo no se pueden convertir de nuevo en papel fácilmente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar cambio físico",
        "problemLatex": "Clasifica como cambio físico o químico: $\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{O}(g)$ (hervir agua).",
        "stepsLatex": [
          "La sustancia inicial es agua líquida ($\\text{H}_2\\text{O}$).",
          "La sustancia final es vapor de agua ($\\text{H}_2\\text{O}$).",
          "La sustancia no cambia, solo el estado de agregación."
        ],
        "finalAnswerLatex": "Es un **cambio físico**."
      },
      {
        "level": "EXAMEN",
        "title": "Identificar cambio químico con ecuación",
        "problemLatex": "Clasifica como cambio físico o químico: $\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$ (combustión de metano).",
        "stepsLatex": [
          "Los reactivos son metano ($\\text{CH}_4$) y oxígeno ($\\text{O}_2$).",
          "Los productos son dióxido de carbono ($\\text{CO}_2$) y agua ($\\text{H}_2\\text{O}$).",
          "Se forman sustancias nuevas con propiedades diferentes."
        ],
        "finalAnswerLatex": "Es un **cambio químico**."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Hervir agua es un cambio químico porque salen burbujas.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Hervir agua es un cambio físico: $\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{O}(g)$. Las burbujas son vapor de agua, la misma sustancia.",
      "whyItHappens": "Las burbujas parecen indicar una reacción, pero en realidad son solo cambio de estado. Para evitar el error, pregúntate: ¿se formó una sustancia nueva? Si la respuesta es no, es cambio físico."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de los siguientes es un cambio químico?",
      "options": [
        "Derretir hielo",
        "Quemar papel",
        "Disolver sal en agua"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Quemar papel produce ceniza y humo, sustancias nuevas. Es un cambio químico.",
      "retryFeedback": "Pista: en un cambio químico se forman sustancias nuevas. ¿Cuál de las opciones produce algo diferente a lo inicial?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ La oxidación de un clavo de hierro es un ejemplo de:",
        "options": [
          "Cambio físico",
          "Cambio químico",
          "Cambio de estado"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El hierro se combina con oxígeno y forma óxido de hierro, una sustancia nueva.",
        "retryFeedback": "Recuerda: si se forma una sustancia nueva como el óxido, es cambio químico."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya distingues los cambios como un experto.",
      "¡Genial! Sigue así, químico en acción.",
      "¡Perfecto! Ahora puedes explicar esto en tu casa."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la diferencia entre sustancia nueva y misma sustancia.",
      "Tranquilo, con práctica lo dominarás. Vuelve a mirar los ejemplos."
    ]
  },
  "tema-niv-quim-atomo": {
    "topicId": "tema-niv-quim-atomo",
    "realWorldHook": "Cuando compras una gaseosa o un antiácido en el mercado, estás usando átomos de carbono, oxígeno e hidrógeno. Saber cuántos protones y neutrones tiene un átomo te ayuda a entender por qué las sustancias reaccionan como lo hacen, desde el vinagre hasta el refresco.",
    "comic": {
      "mateoAsk": "Profe, si el carbono tiene número atómico 6 y masa atómica 12, ¿por qué no tiene 12 protones? ¿De dónde salen los otros 6?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico del átomo de carbono: $Z = 6$ y $A = 12$. El número atómico $Z$ es como el carnet de identidad: son los protones, que son 6. La masa atómica $A$ es el total de protones más neutrones. Entonces, si $A = 12$ y $Z = 6$, los neutrones son $N = A - Z = 12 - 6 = 6$. Así que el carbono tiene 6 protones, 6 electrones (2 en la capa 1 y 4 en la capa 2) y 6 neutrones. ¡Los otros 6 son neutrones, no protones!",
      "mateoAha": "¡Ah! Entonces $Z$ es el carnet y $A$ es el total de protones y neutrones. Restando obtengo los neutrones. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://bohr-atom?sym=C&z=6&shells=2,4",
    "visualDiagramCaption": "Átomo de Carbono (Z = 6, A = 12): tiene 6 protones, 6 electrones (2 en la capa 1 y 4 en la capa 2) y 6 neutrones.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Número atómico $Z$",
        "title": "El número atómico $Z$ indica los protones",
        "detail": "El número atómico $Z$ es el **carnet de identidad** del elemento: nunca cambia para un átomo de ese elemento.\nPor ejemplo, el carbono siempre tiene $Z = 6$, o sea **6 protones** en su núcleo.\nSi cambia el número de protones, ya no es carbono, es otro elemento."
      },
      {
        "badge": "2️⃣ Número de masa $A$",
        "title": "El número de masa $A$ es la suma de protones y neutrones",
        "detail": "La masa atómica $A$ es el **total de protones más neutrones** en el núcleo.\nSe escribe como $A = Z + N$.\nEn el carbono, $A = 12$, que es la suma de 6 protones y 6 neutrones."
      },
      {
        "badge": "3️⃣ Neutrones $N$",
        "title": "Los neutrones se calculan restando $A - Z$",
        "detail": "Para hallar los neutrones, despejamos $N$ de la fórmula $A = Z + N$:\n$$N = A - Z$$\nEn el carbono: $N = 12 - 6 = 6$ neutrones.\n**Nunca sumes** $A + Z$; siempre resta."
      },
      {
        "badge": "4️⃣ Electrones $e^-$",
        "title": "En un átomo neutro, electrones = protones",
        "detail": "Si el átomo no tiene carga (es neutro), el número de electrones es igual al número de protones: $e^- = Z$.\nPara el carbono: $e^- = 6$.\nEsos electrones se reparten en capas: 2 en la primera capa y 4 en la segunda, como muestra el gráfico."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Átomo de sodio",
        "problemLatex": "Un átomo de sodio tiene $Z = 11$ y $A = 23$. Calcula sus protones, electrones y neutrones.",
        "stepsLatex": [
          "Protones: $p^+ = Z = 11$",
          "Electrones (átomo neutro): $e^- = Z = 11$",
          "Neutrones: $N = A - Z = 23 - 11 = 12$"
        ],
        "finalAnswerLatex": "$p^+ = 11$, $e^- = 11$, $n^0 = 12$"
      },
      {
        "level": "EXAMEN",
        "title": "Identificar un átomo desconocido",
        "problemLatex": "Un átomo neutro tiene $A = 35$ y $N = 18$. ¿Cuál es su número atómico $Z$ y cuántos electrones tiene?",
        "stepsLatex": [
          "Usamos $A = Z + N$ y despejamos $Z$: $Z = A - N$",
          "Reemplazamos: $Z = 35 - 18 = 17$",
          "Como es neutro, electrones = $Z = 17$"
        ],
        "finalAnswerLatex": "$Z = 17$, $e^- = 17$ (es el cloro)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: sumar en vez de restar",
      "wrongLatex": "Para el carbono ($Z=6$, $A=12$), calcular $N = A + Z = 12 + 6 = 18$ neutrones. ¡Incorrecto!",
      "rightTitle": "Forma correcta: restar",
      "rightLatex": "Para el carbono, $N = A - Z = 12 - 6 = 6$ neutrones. ¡Correcto!",
      "whyItHappens": "A veces confundimos la fórmula y sumamos en lugar de restar. Recuerda: $A$ es el total, así que los neutrones son lo que sobra después de quitar los protones: $N = A - Z$."
    },
    "miniCheck": {
      "prompt": "⚡ Si un átomo tiene $Z = 8$ y $A = 16$, ¿cuántos neutrones tiene?",
      "options": [
        "8 neutrones",
        "24 neutrones",
        "16 neutrones"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! $N = A - Z = 16 - 8 = 8$ neutrones. Muy bien.",
      "retryFeedback": "Casi. Recuerda que los neutrones se obtienen restando $A - Z$, no sumando."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un átomo neutro tiene $Z = 19$ y $A = 39$. ¿Cuántos electrones tiene?",
        "options": [
          "19 electrones",
          "39 electrones",
          "20 electrones"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! En un átomo neutro, electrones = protones = $Z = 19$.",
        "retryFeedback": "Pista: en un átomo neutro, el número de electrones es igual al número de protones, que es $Z$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el número atómico y los neutrones.",
      "¡Eres un crack de la estructura atómica!",
      "¡Sigue así! Cada átomo que analizas te hace más experto."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula $N = A - Z$ y vuelve a intentarlo.",
      "Tranquilo, a veces confundimos suma y resta. ¡Tú puedes!"
    ]
  },
  "tema-niv-qui-tabla": {
    "topicId": "tema-niv-qui-tabla",
    "realWorldHook": "¿Sabías que la sal que usas en tus comidas es cloruro de sodio? El sodio (Na) es un metal que reacciona violentamente con el agua, pero en la sal está tranquilo. La Tabla Periódica te ayuda a entender por qué elementos como el sodio se comportan de manera especial. ¡Acompáñame a descubrir cómo se organizan los elementos!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el sodio (Na) está en el Grupo 1 y no en otro? ¿Y qué significa que sea un metal alcalino?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira la ficha del sodio: su número atómico es Z = 11, su masa atómica es 23 y su valencia es +1. En la Tabla Periódica, el sodio está en el Grupo 1, que es la primera columna vertical. Todos los elementos de esa columna tienen valencia +1 y se llaman metales alcalinos. Son muy reactivos, como el sodio que reacciona con el agua. La tabla es como un edificio: cada columna es una familia con el mismo comportamiento químico.",
      "mateoAha": "¡Ah! Entonces el Grupo 1 es como una familia donde todos tienen valencia +1, y el sodio es el más famoso. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://element-card?sym=Na&z=11&mass=23&name=Sodio&val=%2B1",
    "visualDiagramCaption": "Ficha de Sodio (Na): Z = 11, masa atómica = 23 y valencia +1 (Grupo 1: metal alcalino).",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es la Tabla Periódica?",
        "title": "La Tabla Periódica ordena los elementos por su número atómico $Z$",
        "detail": "La Tabla Periódica es como un mapa de todos los elementos químicos.\nCada elemento tiene un número atómico $Z$, que es la cantidad de protones en su núcleo.\nLos elementos se ordenan de menor a mayor $Z$, formando filas y columnas."
      },
      {
        "badge": "2️⃣ Periodos: las filas horizontales",
        "title": "Periodo = fila horizontal (nivel de energía o capa)",
        "detail": "Cada fila horizontal se llama **periodo**.\nLos elementos de un mismo periodo tienen el mismo número de capas electrónicas.\nPor ejemplo, el sodio (Na) está en el periodo 3, porque tiene 3 capas de electrones."
      },
      {
        "badge": "3️⃣ Grupos: las columnas verticales",
        "title": "Grupo = columna vertical (familia química)",
        "detail": "Cada columna vertical se llama **grupo**.\nLos elementos de un mismo grupo tienen la misma cantidad de electrones en su última capa (electrones de valencia) y por eso se comportan de manera similar.\nEl sodio (Na) está en el Grupo 1, llamado **metales alcalinos**."
      },
      {
        "badge": "4️⃣ Metales, no metales y metaloides",
        "title": "Los metales están a la izquierda y centro; los no metales a la derecha",
        "detail": "En la Tabla Periódica, los **metales** ocupan la mayor parte: son brillantes, conducen electricidad y son maleables.\nLos **no metales** están a la derecha: son malos conductores y algunos son gases.\nLos **metaloides** están en la frontera: tienen propiedades intermedias.\nEl sodio (Na) es un metal alcalino, muy reactivo."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar periodo y grupo del Sodio (Na)",
        "problemLatex": "El sodio tiene $Z = 11$. Su configuración electrónica es $1s^2 2s^2 2p^6 3s^1$. ¿En qué periodo y grupo está?",
        "stepsLatex": [
          "El número de capas electrónicas es 3 (porque el último nivel es $n=3$). Entonces, el sodio está en el **periodo 3**.",
          "El último electrón está en el orbital $3s^1$, así que hay 1 electrón de valencia. Los elementos con 1 electrón de valencia están en el **Grupo 1**.",
          "El Grupo 1 se llama **metales alcalinos**."
        ],
        "finalAnswerLatex": "El sodio (Na) está en el periodo 3 y en el Grupo 1 (metales alcalinos)."
      },
      {
        "level": "EXAMEN",
        "title": "Comparar propiedades según grupo y periodo",
        "problemLatex": "El potasio (K) tiene $Z = 19$ y el calcio (Ca) tiene $Z = 20$. ¿Cuál de ellos es más reactivo y por qué?",
        "stepsLatex": [
          "El potasio (K) está en el Grupo 1 (alcalino) y el calcio (Ca) en el Grupo 2 (alcalinotérreo).",
          "Los metales alcalinos (Grupo 1) son más reactivos que los alcalinotérreos (Grupo 2) porque tienen un solo electrón de valencia que pierden fácilmente.",
          "Además, dentro de un grupo, la reactividad aumenta hacia abajo: el potasio está más abajo que el sodio, pero aquí comparamos grupos distintos.",
          "Por lo tanto, el potasio es más reactivo que el calcio."
        ],
        "finalAnswerLatex": "El potasio (K) es más reactivo porque pertenece al Grupo 1 (alcalino) y pierde su único electrón de valencia con más facilidad."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir filas con columnas",
      "wrongLatex": "Decir que el sodio (Na) está en el Grupo 3 porque está en la tercera fila.",
      "rightTitle": "Forma correcta: identificar periodo y grupo",
      "rightLatex": "El sodio (Na) está en el periodo 3 (fila horizontal) y en el Grupo 1 (columna vertical).",
      "whyItHappens": "Es común confundir filas y columnas porque la tabla tiene muchas celdas. Para evitarlo, recuerda: **periodo = fila horizontal** (como los pisos de un edificio) y **grupo = columna vertical** (como las familias que viven en la misma columna)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué representa una columna vertical en la Tabla Periódica?",
      "options": [
        "Un periodo",
        "Un grupo o familia",
        "Un nivel de energía"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Las columnas verticales son los grupos o familias, y los elementos de un mismo grupo tienen propiedades químicas similares.",
      "retryFeedback": "Casi. Recuerda: las columnas verticales se llaman grupos. Las filas horizontales son periodos."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ El calcio (Ca) tiene $Z=20$ y su configuración termina en $4s^2$. ¿En qué grupo está?",
        "options": [
          "Grupo 1",
          "Grupo 2",
          "Grupo 4"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El calcio tiene 2 electrones de valencia, por eso está en el Grupo 2 (alcalinotérreos).",
        "retryFeedback": "Pista: el número de electrones en la última capa indica el grupo para los elementos representativos. El calcio tiene 2 electrones en $4s$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la diferencia entre periodo y grupo.",
      "¡Genial! La Tabla Periódica ya no tiene secretos para ti.",
      "¡Sigue así! Estás aprendiendo química como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, es normal confundirse al principio. Repasa la regla de oro: periodo = fila, grupo = columna.",
      "¡Ánimo! Vuelve a mirar el ejemplo del sodio y verás que todo tiene sentido."
    ]
  },
  "tema-niv-qui-octeto": {
    "topicId": "tema-niv-qui-octeto",
    "realWorldHook": "¿Por qué la sal de mesa (cloruro de sodio) se forma cuando juntas sodio y cloro? Todo está en los electrones de la última capa. En Bolivia, cuando compras sal en el mercado, estás comprando átomos que se unieron porque buscaban completar su octeto.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el cloro tiene 7 electrones en su última capa y no 8? ¿No debería ser como el neón?",
      "profeExplain": "Mira el gráfico: el cloro tiene $Z = 17$, con capas $2, 8, 7$. Esos $7$ electrones de valencia son como las figuritas de un álbum: le falta $1$ para completar las $8$. Por eso el cloro está desesperado por ganar un electrón, igual que tú cuando te falta la última figurita del álbum de Messi.",
      "mateoAha": "¡Ah! Entonces el cloro solo necesita $1$ electrón para ser feliz como el gas noble."
    },
    "visualDiagramUrl": "svg://bohr-atom?sym=Cl&z=17&shells=2,8,7",
    "visualDiagramCaption": "Regla del Octeto: el Cloro (Z = 17) tiene 7 electrones en su última capa; le falta 1 para completar 8.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Electrones de valencia",
        "title": "Los electrones de la última capa deciden todo",
        "detail": "Los electrones de valencia son los que están en el nivel más externo.\nEn el cloro ($Z=17$), la configuración es $2, 8, 7$.\nLos $7$ electrones de la última capa son los que participan en enlaces."
      },
      {
        "badge": "2️⃣ Regla del octeto",
        "title": "Meta: $8$ electrones en la capa externa",
        "detail": "Los átomos buscan tener $8$ electrones de valencia para ser estables, como los gases nobles (grupo 18).\nA esto se le llama **regla del octeto**.\nExcepción: el hidrógeno y el helio buscan $2$ electrones (dueto)."
      },
      {
        "badge": "3️⃣ ¿Cuántos faltan?",
        "title": "Faltan = $8 -$ electrones de valencia",
        "detail": "Para el cloro: $8 - 7 = 1$ electrón faltante.\nAsí, el cloro tiende a ganar $1$ electrón y formar el ion $\\text{Cl}^-$.\nEl sodio ($2,8,1$) tiene $1$ electrón de valencia y le sobran $1$ para llegar a $8$ (o pierde $1$)."
      },
      {
        "badge": "4️⃣ No confundas $Z$ con valencia",
        "title": "$Z$ es el total de electrones, no los de valencia",
        "detail": "El número atómico $Z$ indica los protones y, en átomo neutro, los electrones totales.\nPara el cloro, $Z=17$, pero solo $7$ están en la última capa.\nSiempre mira la configuración electrónica para saber los electrones de valencia."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Electrones de valencia del oxígeno",
        "problemLatex": "El oxígeno tiene $Z=8$ y configuración electrónica $2, 6$. ¿Cuántos electrones de valencia tiene y cuántos le faltan para completar el octeto?",
        "stepsLatex": [
          "Configuración: $2, 6$ → la última capa tiene $6$ electrones.",
          "Electrones de valencia = $6$.",
          "Faltan = $8 - 6 = 2$ electrones."
        ],
        "finalAnswerLatex": "Valencia = $6$; le faltan $2$ electrones para el octeto."
      },
      {
        "level": "EXAMEN",
        "title": "Comparación de dos átomos",
        "problemLatex": "El flúor ($Z=9$, configuración $2,7$) y el sodio ($Z=11$, configuración $2,8,1$). ¿Cuál gana electrones y cuál los pierde para alcanzar el octeto?",
        "stepsLatex": [
          "Flúor: $7$ electrones de valencia → le falta $1$ → gana $1$ electrón ($\\text{F}^-$).",
          "Sodio: $1$ electrón de valencia → le sobra $1$ → pierde $1$ electrón ($\\text{Na}^+$).",
          "Ambos alcanzan configuración de gas noble: $8$ electrones en su última capa."
        ],
        "finalAnswerLatex": "Flúor gana $1$ electrón; sodio pierde $1$ electrón."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir $Z$ con valencia",
      "wrongLatex": "Para el cloro ($Z=17$), decir que tiene $17$ electrones de valencia.",
      "rightTitle": "Forma correcta: usar la configuración electrónica",
      "rightLatex": "Cloro ($Z=17$): configuración $2,8,7$ → electrones de valencia = $7$.",
      "whyItHappens": "Es fácil pensar que el número atómico es igual a los electrones de valencia, pero $Z$ cuenta todos los electrones. Para saber la valencia, hay que ver la última capa en la configuración electrónica."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos electrones de valencia tiene el cloro ($Z=17$, configuración $2,8,7$)?",
      "options": [
        "$17$",
        "$7$",
        "$8$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Los electrones de valencia son los de la última capa: $7$.",
      "retryFeedback": "Pista: mira la última capa de la configuración electrónica, no el número atómico total."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un átomo tiene $6$ electrones de valencia, ¿cuántos electrones necesita ganar para completar el octeto?",
        "options": [
          "$6$",
          "$2$",
          "$8$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $8 - 6 = 2$ electrones faltantes.",
        "retryFeedback": "Recuerda: la meta es $8$, así que resta los que ya tiene."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los electrones de valencia.",
      "¡Eso es! El octeto ya no tiene secretos para ti.",
      "¡Perfecto! Sigue así, químico estrella."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la configuración electrónica y vuelve a intentar.",
      "Casi lo tienes, recuerda que la valencia son los electrones de la última capa."
    ]
  },
  "tema-niv-qui-enlaces": {
    "topicId": "tema-niv-qui-enlaces",
    "realWorldHook": "Cuando echas sal a tu sopa de fideo o cuando se forma la sal en las salineras de Uyuni, estás viendo enlaces iónicos. Y cuando tomas un vaso de agua o un refresco, estás viendo enlaces covalentes. ¡La química está en tu cocina y en tu mercado!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el sodio y el cloro se juntan para formar sal? ¿No que se pelean?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el Sodio (Na) es un metal y tiene 1 electrón que le sobra, mientras que el Cloro (Cl) es un no metal y necesita 1 electrón. El Sodio le regala su electrón al Cloro, como cuando compartes una moneda con un amigo. Así el Sodio queda con carga +1 (Na⁺) y el Cloro con carga −1 (Cl⁻). Se atraen como imanes y forman la sal común (NaCl).",
      "mateoAha": "¡Ah! Entonces el Sodio pierde un electrón y queda positivo, y el Cloro lo gana y queda negativo. ¡Por eso se atraen!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Enlace+I%C3%B3nico",
    "visualDiagramCaption": "Enlace Iónico: el Sodio (metal, +1) cede 1 electrón al Cloro (no metal, −1) formando sal común (NaCl).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: ¿Qué es un enlace químico?",
        "title": "Un enlace químico es la unión entre átomos para formar compuestos.",
        "detail": "Los átomos se unen para estar más estables, como amigos que se juntan para pasarla mejor.\n**Regla del octeto:** muchos átomos buscan tener 8 electrones en su última capa (como el gas noble neón).\nPara lograrlo, pueden **transferir** electrones (enlace iónico) o **compartir** electrones (enlace covalente)."
      },
      {
        "badge": "2️⃣ Paso clave: Enlace Iónico (transferir electrones)",
        "title": "Ocurre entre un **metal** y un **no metal**.",
        "detail": "El metal **pierde** electrones y se convierte en **catión** (carga positiva).\nEl no metal **gana** electrones y se convierte en **anión** (carga negativa).\nEjemplo: $\\text{Na}$ (metal) + $\\text{Cl}$ (no metal) $\\rightarrow$ $\\text{Na}^+$ + $\\text{Cl}^-$ $\\rightarrow$ $\\text{NaCl}$ (sal común)."
      },
      {
        "badge": "3️⃣ Paso clave: Enlace Covalente (compartir electrones)",
        "title": "Ocurre entre dos **no metales**.",
        "detail": "Los átomos **comparten** electrones para completar su octeto, como juntar dinero entre amigos para comprar una empanada.\nEjemplo: $\\text{H}_2\\text{O}$ (agua): el oxígeno comparte electrones con dos hidrógenos.\nNo se forman iones, sino moléculas."
      },
      {
        "badge": "4️⃣ Paso clave: Cationes y Aniones",
        "title": "Catión: pierde electrones $\\rightarrow$ carga positiva. Anión: gana electrones $\\rightarrow$ carga negativa.",
        "detail": "Los electrones tienen carga negativa. Si un átomo **pierde** electrones, queda con más protones que electrones $\\rightarrow$ carga **positiva** (catión).\nSi **gana** electrones, queda con más electrones que protones $\\rightarrow$ carga **negativa** (anión).\nEjemplo: $\\text{Na}$ pierde 1 $e^-$ $\\rightarrow$ $\\text{Na}^+$; $\\text{Cl}$ gana 1 $e^-$ $\\rightarrow$ $\\text{Cl}^-$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Enlace iónico entre sodio y cloro",
        "problemLatex": "El sodio ($\\text{Na}$) tiene 1 electrón de valencia y el cloro ($\\text{Cl}$) tiene 7. ¿Qué tipo de enlace forman y cuáles son sus cargas?",
        "stepsLatex": [
          "El $\\text{Na}$ es un metal y pierde su electrón de valencia: $\\text{Na} \\rightarrow \\text{Na}^+ + 1e^-$.",
          "El $\\text{Cl}$ es un no metal y gana ese electrón: $\\text{Cl} + 1e^- \\rightarrow \\text{Cl}^-$.",
          "Se atraen por cargas opuestas y forman el compuesto $\\text{NaCl}$ (enlace iónico)."
        ],
        "finalAnswerLatex": "Enlace iónico: $\\text{Na}^+$ (catión) y $\\text{Cl}^-$ (anión) forman $\\text{NaCl}$."
      },
      {
        "level": "EXAMEN",
        "title": "Enlace covalente en el agua",
        "problemLatex": "El oxígeno ($\\text{O}$) tiene 6 electrones de valencia y el hidrógeno ($\\text{H}$) tiene 1. ¿Qué tipo de enlace forman en la molécula de agua ($\\text{H}_2\\text{O}$)? Explica.",
        "stepsLatex": [
          "El $\\text{O}$ es un no metal y el $\\text{H}$ también es un no metal.",
          "Para completar su octeto, el $\\text{O}$ comparte 2 electrones con dos átomos de $\\text{H}$ (un enlace covalente simple con cada uno).",
          "No hay transferencia de electrones, sino compartición. Se forman dos enlaces covalentes $\\text{O-H}$."
        ],
        "finalAnswerLatex": "Enlace covalente: el $\\text{O}$ comparte electrones con dos $\\text{H}$ para formar $\\text{H}_2\\text{O}$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: creer que perder electrones da carga negativa",
      "wrongLatex": "Si el $\\text{Na}$ pierde un electrón, quedaría con carga negativa: $\\text{Na} \\rightarrow \\text{Na}^- + e^-$ (¡INCORRECTO!).",
      "rightTitle": "Forma correcta: perder electrones da carga positiva",
      "rightLatex": "El $\\text{Na}$ pierde un electrón (que es negativo) y queda con carga positiva: $\\text{Na} \\rightarrow \\text{Na}^+ + e^-$.",
      "whyItHappens": "Es común confundir porque los electrones son negativos. Si pierdes algo negativo, te quedas con más positivo. Piensa: si te quitan una deuda (algo negativo), tu saldo se vuelve más positivo. ¡Así que perder electrones da carga positiva!"
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué tipo de enlace se forma entre un metal y un no metal?",
      "options": [
        "Enlace covalente",
        "Enlace iónico",
        "Enlace metálico"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Los metales pierden electrones y los no metales los ganan, formando iones que se atraen: enlace iónico.",
      "retryFeedback": "Casi. Recuerda: metal + no metal = transferencia de electrones = enlace iónico. ¿Quieres intentarlo de nuevo?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un átomo de cloro ($\\text{Cl}$) gana un electrón, ¿qué carga adquiere?",
        "options": [
          "Carga positiva (+)",
          "Carga negativa (−)",
          "Carga neutra (0)"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Al ganar un electrón (negativo), el cloro queda con carga negativa: $\\text{Cl}^-$.",
        "retryFeedback": "Piensa: los electrones son negativos. Si ganas uno, te vuelves más negativo. Entonces la carga es negativa."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los enlaces iónicos y covalentes.",
      "¡Excelente! Estás como pez en el agua con los electrones.",
      "¡Sigue así! La química se te está haciendo fácil."
    ],
    "funErrorMessages": [
      "No te preocupes, los electrones son traviesos. Repasa el paso 4 y verás que todo tiene sentido.",
      "Tranquilo, es normal confundirse al inicio. Vuelve a mirar el ejemplo del sodio y el cloro."
    ]
  },
  "tema-niv-qui-oxidacion": {
    "topicId": "tema-niv-qui-oxidacion",
    "realWorldHook": "Cuando compras una gaseosa o un antiácido en la farmacia, estás usando sustancias con cargas que se equilibran. Por ejemplo, el ácido sulfúrico ($\text{H}_2\text{SO}_4$) se usa en las baterías de los autos, y saber la carga del azufre ayuda a entender cómo funcionan. En Bolivia, muchas industrias y laboratorios usan estas reglas para fabricar productos seguros.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el $\text{H}_2\text{SO}_4$ el azufre vale $+6$? ¿No debería ser $+2$ o algo así? Me confundo con los subíndices.",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que la fórmula es una cuenta bancaria en Bolivianos que debe cerrar en Bs. 0 exactos. Cada átomo aporta su carga: el hidrógeno casi siempre pone $+1$ y el oxígeno pone $-2$. En $\text{H}_2\text{SO}_4$ tenemos 2 hidrógenos, cada uno con $+1$, y 4 oxígenos, cada uno con $-2$. La suma debe ser cero: $2(+1) + x + 4(-2) = 0$. Resolviendo: $2 + x - 8 = 0$, entonces $x = +6$. ¡El azufre paga $+6$ para equilibrar la deuda!",
      "mateoAha": "¡Ah! Entonces el azufre tiene que valer $+6$ para que la cuenta quede en cero. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=2(%2B1)+%2B+x+%2B+4(-2)&right=0&hint=S+%3D+%2B6+en+H2SO4",
    "visualDiagramCaption": "Regla del Cero en H₂SO₄: 2(+1) + x + 4(−2) = 0, entonces el azufre vale x = +6.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Regla del cero",
        "title": "La suma de estados de oxidación en una molécula neutra es cero: $\\sum \\text{EO} = 0$",
        "detail": "En toda molécula sin carga, las cargas positivas y negativas se cancelan.\n**Ejemplo:** en el agua $\\text{H}_2\\text{O}$, el hidrógeno vale $+1$ y el oxígeno $-2$: $2(+1) + (-2) = 0$.\nEsto es como pagar una deuda: lo positivo y lo negativo deben igualarse."
      },
      {
        "badge": "2️⃣ Valores comunes",
        "title": "El hidrógeno casi siempre es $+1$ y el oxígeno casi siempre es $-2$",
        "detail": "**Hidrógeno (H):** en la mayoría de compuestos vale $+1$ (excepto en hidruros metálicos, donde es $-1$).\n**Oxígeno (O):** casi siempre vale $-2$ (excepto en peróxidos, donde es $-1$).\nEstos valores nos ayudan a calcular el estado de oxidación de otros elementos."
      },
      {
        "badge": "3️⃣ Multiplicar por subíndice",
        "title": "La carga total de un elemento es su estado de oxidación multiplicado por su subíndice",
        "detail": "Si hay varios átomos del mismo elemento, cada uno aporta su carga.\n**Ejemplo:** en $\\text{H}_2\\text{SO}_4$, hay 2 H, entonces su carga total es $2 \\times (+1) = +2$.\nHay 4 O, entonces su carga total es $4 \\times (-2) = -8$.\n**No olvides multiplicar**; es el error más común."
      },
      {
        "badge": "4️⃣ Despejar la incógnita",
        "title": "Plantea la ecuación y despeja el estado de oxidación desconocido",
        "detail": "Para $\\text{H}_2\\text{SO}_4$: $2(+1) + x + 4(-2) = 0$.\nSimplifica: $2 + x - 8 = 0$.\nSuma: $x - 6 = 0$.\nDespeja: $x = +6$.\n**El azufre (S) tiene estado de oxidación $+6$.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Estado de oxidación del carbono en $\\text{CO}_2$",
        "problemLatex": "Calcula el estado de oxidación del carbono en el dióxido de carbono $\\text{CO}_2$.",
        "stepsLatex": [
          "El oxígeno vale $-2$. Hay 2 oxígenos: carga total $= 2 \\times (-2) = -4$.",
          "La molécula es neutra, así que la suma de cargas es cero: $x + (-4) = 0$.",
          "Despejando: $x = +4$."
        ],
        "finalAnswerLatex": "El carbono en $\\text{CO}_2$ tiene estado de oxidación $+4$."
      },
      {
        "level": "EXAMEN",
        "title": "Estado de oxidación del manganeso en $\\text{KMnO}_4$",
        "problemLatex": "Determina el estado de oxidación del manganeso (Mn) en el permanganato de potasio $\\text{KMnO}_4$. (Datos: K = $+1$, O = $-2$).",
        "stepsLatex": [
          "Escribe la ecuación: $1(+1) + x + 4(-2) = 0$.",
          "Calcula las cargas conocidas: $+1 + x - 8 = 0$.",
          "Simplifica: $x - 7 = 0$.",
          "Despeja: $x = +7$."
        ],
        "finalAnswerLatex": "El manganeso en $\\text{KMnO}_4$ tiene estado de oxidación $+7$."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar multiplicar por el subíndice",
      "wrongLatex": "En $\\text{H}_2\\text{SO}_4$: $2(+1) + x + (-2) = 0 \\Rightarrow 2 + x - 2 = 0 \\Rightarrow x = 0$ (incorrecto).",
      "rightTitle": "Forma correcta: multiplicar cada valencia por su subíndice",
      "rightLatex": "En $\\text{H}_2\\text{SO}_4$: $2(+1) + x + 4(-2) = 0 \\Rightarrow 2 + x - 8 = 0 \\Rightarrow x = +6$.",
      "whyItHappens": "Es fácil olvidar que hay varios átomos del mismo elemento. Solo hay que multiplicar la valencia por el número de átomos (subíndice) para obtener la carga total. Revisa siempre la fórmula completa."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el estado de oxidación del azufre en $\\text{H}_2\\text{SO}_4$?",
      "options": [
        "$+2$",
        "$+4$",
        "$+6$"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! Aplicaste la regla del cero y multiplicaste por los subíndices: $2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$.",
      "retryFeedback": "Casi. Recuerda multiplicar la valencia del oxígeno por su subíndice 4: $4(-2) = -8$. Luego despeja $x$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En el agua oxigenada $\\text{H}_2\\text{O}_2$, el oxígeno tiene estado de oxidación $-1$. ¿Cuál es el estado de oxidación del hidrógeno?",
        "options": [
          "$+1$",
          "$-1$",
          "$0$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La suma debe ser cero: $2(+1) + 2(-1) = 0$. El hidrógeno mantiene su valor $+1$.",
        "retryFeedback": "Pista: en la mayoría de compuestos, el hidrógeno es $+1$. Comprueba que la suma con los oxígenos dé cero."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la regla del cero.",
      "¡Genial! Tus cálculos de estados de oxidación son correctos.",
      "¡Sigue así! La química se te da muy bien."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa los pasos y vuelve a intentarlo.",
      "Casi lo tienes, recuerda multiplicar por el subíndice."
    ]
  },
  "tema-niv-quim-nomenclatura": {
    "topicId": "tema-niv-quim-nomenclatura",
    "realWorldHook": "Cuando ves un clavo oxidado en la ferretería o una reja vieja en tu casa, estás viendo un óxido básico: el metal se unió con el oxígeno del aire. En Bolivia, hasta las monedas de Bs. se oscurecen por óxidos. ¡Aprende a nombrarlos como un químico!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el clavo se pone rojizo y cómo se llama eso que se forma?",
      "profeExplain": "Mira, Mateo: el hierro (Fe) se junta con el oxígeno (O₂) del aire y forman un óxido básico. En el gráfico vemos que el hierro con valencia +3 y el oxígeno con -2 se cruzan: queda Fe₂O₃, que se llama óxido férrico. Es como un matrimonio químico: el metal y el oxígeno se unen y forman una nueva sustancia.",
      "mateoAha": "¡Ah! Entonces el clavo oxidado es Fe₂O₃, óxido férrico. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=Fe+%2B+O%E2%82%82&products=Fe%E2%82%82O%E2%82%83&label=%C3%93xido+B%C3%A1sico",
    "visualDiagramCaption": "Óxido básico: Hierro (metal) unido con Oxígeno (−2) forma óxido férrico (Fe₂O₃).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar metal y oxígeno",
        "title": "Metal + Oxígeno = Óxido Básico",
        "detail": "El oxígeno siempre actúa con valencia $-2$ en los óxidos.\nEl metal aporta su valencia positiva (la que aparece en la tabla periódica o te dan como dato).\n**Ejemplo:** hierro con valencia $+3$ y oxígeno con $-2$."
      },
      {
        "badge": "2️⃣ Paso clave: cruzar valencias",
        "title": "Se cruzan las valencias para obtener subíndices",
        "detail": "La valencia del metal pasa como subíndice del oxígeno.\nLa valencia del oxígeno pasa como subíndice del metal.\nAsí: $\\text{Fe}^{+3}$ y $\\text{O}^{-2}$ → $\\text{Fe}_2\\text{O}_3$."
      },
      {
        "badge": "3️⃣ Paso clave: simplificar si es necesario",
        "title": "Si ambos subíndices son pares, se simplifican",
        "detail": "Cuando los dos subíndices tienen un divisor común (como 2), se dividen entre ese número.\n**Ejemplo:** $\\text{Ca}^{+2}$ y $\\text{O}^{-2}$ → $\\text{Ca}_2\\text{O}_2$ → simplificamos entre 2 → $\\text{CaO}$.\nEsto evita fórmulas innecesariamente grandes."
      },
      {
        "badge": "4️⃣ Paso clave: nombrar con -oso o -ico",
        "title": "Nomenclatura: menor valencia → -oso; mayor valencia → -ico",
        "detail": "Si el metal tiene una sola valencia, se usa la terminación -ico (ej. $\\text{CaO}$ = óxido cálcico).\nSi tiene dos valencias, la menor lleva -oso y la mayor -ico.\n**Ejemplo:** $\\text{Fe}^{+2}$ → óxido ferroso; $\\text{Fe}^{+3}$ → óxido férrico."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Óxido de calcio",
        "problemLatex": "Forma y nombra el óxido básico que se produce al unir calcio ($\\text{Ca}^{+2}$) con oxígeno ($\\text{O}^{-2}$).",
        "stepsLatex": [
          "Paso 1: Escribimos los símbolos: $\\text{Ca}$ y $\\text{O}$.",
          "Paso 2: Cruzamos valencias: $\\text{Ca}_2\\text{O}_2$.",
          "Paso 3: Simplificamos entre 2: $\\text{CaO}$.",
          "Paso 4: El calcio tiene una sola valencia, entonces se nombra con -ico: óxido cálcico."
        ],
        "finalAnswerLatex": "$\\text{CaO}$ = óxido cálcico"
      },
      {
        "level": "EXAMEN",
        "title": "Óxido de hierro (II) y (III)",
        "problemLatex": "El hierro puede actuar con valencia $+2$ o $+3$. Escribe y nombra los óxidos que forma con oxígeno ($-2$).",
        "stepsLatex": [
          "Para $\\text{Fe}^{+2}$: cruzamos $\\text{Fe}_2\\text{O}_2$, simplificamos a $\\text{FeO}$. Como es la valencia menor, se llama óxido ferroso.",
          "Para $\\text{Fe}^{+3}$: cruzamos $\\text{Fe}_2\\text{O}_3$, no se simplifica (2 y 3 no tienen divisor común). Como es la valencia mayor, se llama óxido férrico."
        ],
        "finalAnswerLatex": "$\\text{FeO}$ = óxido ferroso; $\\text{Fe}_2\\text{O}_3$ = óxido férrico"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: no simplificar",
      "wrongLatex": "$\\text{Ca}_2\\text{O}_2$ (fórmula incorrecta, se puede simplificar)",
      "rightTitle": "Forma correcta: simplificar",
      "rightLatex": "$\\text{CaO}$ (fórmula simplificada)",
      "whyItHappens": "A veces olvidamos que si ambos subíndices son pares, debemos dividirlos entre 2. Revisa siempre si hay un divisor común."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fórmula del óxido básico que forma el sodio ($\\text{Na}^{+1}$) con oxígeno ($\\text{O}^{-2}$)?",
      "options": [
        "$\\text{Na}_2\\text{O}$",
        "$\\text{NaO}$",
        "$\\text{Na}_2\\text{O}_2$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! Cruzamos valencias: $\\text{Na}_2\\text{O}_1$ → $\\text{Na}_2\\text{O}$. No se simplifica porque 2 y 1 no tienen divisor común.",
      "retryFeedback": "Casi: recuerda cruzar las valencias: la valencia del oxígeno (-2) pasa como subíndice del sodio, y la del sodio (+1) pasa como subíndice del oxígeno. Luego simplifica si es posible."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si el aluminio tiene valencia $+3$, ¿cómo se llama su óxido?",
        "options": [
          "Óxido aluminoso",
          "Óxido alumínico",
          "Óxido de aluminio (III)"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El aluminio solo tiene valencia +3, entonces se usa la terminación -ico: óxido alumínico.",
        "retryFeedback": "Recuerda: cuando el metal tiene una sola valencia, se nombra con -ico. El aluminio solo tiene +3."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los óxidos básicos.",
      "¡Eres un crack de la nomenclatura!",
      "¡Sigue así, químico experto!"
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el cruce de valencias y la simplificación.",
      "Tranquilo, revisa si ambos subíndices son pares para simplificar."
    ]
  },
  "tema-niv-qui-anhidridos": {
    "topicId": "tema-niv-qui-anhidridos",
    "realWorldHook": "Cuando tomas una gaseosa, las burbujas que suben son dióxido de carbono ($\text{CO}_2$), un anhídrido. También cuando quemas leña o carbón en la cocina, se forma este gas. En las ciudades, los autos y fábricas producen anhídridos que pueden contaminar el aire.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué al carbono con oxígeno se le llama anhídrido y no óxido básico? Si el oxígeno está en los dos...",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el carbono es un no metal y tiene valencia $+4$. El oxígeno siempre trabaja con $-2$. Para que las cargas se equilibren, necesitamos 1 carbono ($+4$) y 2 oxígenos ($-2$ cada uno). Así se forma $\text{CO}_2$. Como el carbono es no metal, el compuesto es un anhídrido (óxido ácido), no un óxido básico. Los óxidos básicos se forman con metales, como el hierro o el calcio.",
      "mateoAha": "¡Ah! Entonces si el que se une al oxígeno es un no metal, siempre es anhídrido. ¡Y el $\text{CO}_2$ de las gaseosas es un ejemplo!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=C%E2%81%B4%E2%81%BA+%2B+2O%C2%B2%E2%81%BB&products=CO%E2%82%82&label=Anh%C3%ADdrido",
    "visualDiagramCaption": "Anhídrido (óxido ácido): Carbono (no metal, +4) unido con Oxígeno (−2) forma CO₂.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica si es metal o no metal",
        "title": "No Metal + Oxígeno = Anhídrido",
        "detail": "Primero mira el elemento que se une al oxígeno.\n**Si es no metal** (carbono, azufre, nitrógeno, etc.), el compuesto será un **anhídrido** u **óxido ácido**.\n**Si es metal** (hierro, calcio, sodio, etc.), será un **óxido básico**.\nEjemplo: el carbono ($\text{C}$) es no metal, así que su óxido es anhídrido."
      },
      {
        "badge": "2️⃣ Escribe las valencias",
        "title": "Valencia del no metal y del oxígeno",
        "detail": "Cada elemento tiene una valencia (una especie de número de carga).\nEl **oxígeno** siempre actúa con **$-2$**.\nEl **no metal** puede tener varias valencias. En el gráfico, el carbono usa **$+4$**.\nEntonces: $\text{C}^{+4}$ y $\text{O}^{-2}$."
      },
      {
        "badge": "3️⃣ Intercambia valencias y simplifica",
        "title": "Fórmula: $\text{C}_2\text{O}_4 \to \text{CO}_2$",
        "detail": "Para que las cargas se neutralicen, intercambiamos las valencias (sin el signo) como subíndices:\nEl $+4$ del carbono pasa como subíndice del oxígeno: $\text{O}_4$.\nEl $-2$ del oxígeno pasa como subíndice del carbono: $\text{C}_2$.\nQueda $\text{C}_2\text{O}_4$.\nLuego simplificamos dividiendo entre 2: $\text{CO}_2$.\n**¡Ese es el dióxido de carbono!**"
      },
      {
        "badge": "4️⃣ Nombra el compuesto",
        "title": "Nomenclatura de anhídridos",
        "detail": "Los anhídridos se nombran con la palabra **anhídrido** o **óxido** seguida del nombre del no metal y su valencia.\nPara el $\text{CO}_2$: el carbono actúa con $+4$, que es su valencia mayor. Se llama **anhídrido carbónico** o **dióxido de carbono**.\nRecuerda: si el no metal tiene una sola valencia, se usa el sufijo **-ico**; si tiene dos, se usa **-oso** para la menor e **-ico** para la mayor."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Formar el anhídrido del azufre con valencia +4",
        "problemLatex": "Escribe la fórmula del anhídrido que se forma cuando el azufre ($\text{S}$) actúa con valencia $+4$ y se une al oxígeno ($-2$).",
        "stepsLatex": [
          "Identificamos: Azufre ($\text{S}$) es no metal, valencia $+4$. Oxígeno ($\text{O}$) valencia $-2$.",
          "Intercambiamos valencias: el $+4$ pasa al oxígeno como subíndice 4; el $-2$ pasa al azufre como subíndice 2.",
          "Fórmula inicial: $\text{S}_2\text{O}_4$.",
          "Simplificamos dividiendo entre 2: $\text{SO}_2$.",
          "El azufre con valencia $+4$ (menor) se nombra con sufijo **-oso**: **anhídrido sulfuroso**."
        ],
        "finalAnswerLatex": "$\\text{SO}_2$ (anhídrido sulfuroso)"
      },
      {
        "level": "EXAMEN",
        "title": "Anhídrido con valencia +6 del azufre",
        "problemLatex": "Un estudiante dice que el compuesto que se forma entre azufre ($\text{S}$) con valencia $+6$ y oxígeno ($-2$) es un óxido básico. ¿Tiene razón? Escribe la fórmula correcta y el nombre.",
        "stepsLatex": [
          "El azufre es un no metal, por lo tanto el compuesto será un anhídrido (óxido ácido), no un óxido básico. El estudiante está equivocado.",
          "Valencias: $\text{S}^{+6}$ y $\text{O}^{-2}$.",
          "Intercambiamos: el $+6$ pasa al oxígeno como subíndice 6; el $-2$ pasa al azufre como subíndice 2: $\text{S}_2\text{O}_6$.",
          "Simplificamos dividiendo entre 2: $\text{SO}_3$.",
          "El azufre con valencia $+6$ (mayor) se nombra con sufijo **-ico**: **anhídrido sulfúrico**."
        ],
        "finalAnswerLatex": "No tiene razón. La fórmula correcta es $\\text{SO}_3$ (anhídrido sulfúrico)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: llamar óxido básico a un anhídrido",
      "wrongLatex": "Decir que $\\text{CO}_2$ es un óxido básico porque contiene oxígeno.",
      "rightTitle": "Forma correcta: identificar el tipo de elemento",
      "rightLatex": "El carbono es no metal, entonces $\\text{CO}_2$ es un anhídrido (óxido ácido).",
      "whyItHappens": "A veces confundimos 'óxido' con 'básico', pero el término 'óxido' solo indica que hay oxígeno. Para saber si es básico o ácido, debemos fijarnos en el otro elemento: si es metal, es básico; si es no metal, es ácido (anhídrido)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de los siguientes compuestos es un anhídrido?",
      "options": [
        "$\\text{Na}_2\\text{O}$ (óxido de sodio)",
        "$\\text{CO}_2$ (dióxido de carbono)",
        "$\\text{CaO}$ (óxido de calcio)"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! El $\\text{CO}_2$ está formado por carbono (no metal) y oxígeno, por eso es un anhídrido. Los otros tienen metales (sodio y calcio), así que son óxidos básicos.",
      "retryFeedback": "Casi. Recuerda: los anhídridos se forman con no metales. Revisa qué elemento acompaña al oxígeno en cada opción."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si el azufre actúa con valencia $+4$ y se une al oxígeno ($-2$), ¿cuál es la fórmula del anhídrido?",
        "options": [
          "$\\text{SO}_3$",
          "$\\text{SO}_2$",
          "$\\text{S}_2\\text{O}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Intercambiaste valencias: $\\text{S}_2\\text{O}_4$ y simplificaste a $\\text{SO}_2$. Es el anhídrido sulfuroso.",
        "retryFeedback": "Intenta de nuevo: intercambia las valencias $+4$ y $-2$ como subíndices y luego simplifica."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los anhídridos.",
      "¡Genial! Ahora puedes identificar óxidos ácidos y básicos.",
      "¡Sigue así! La química se te está haciendo fácil."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla: no metal + oxígeno = anhídrido.",
      "Tranquilo, vuelve a mirar el gráfico y verás que es más sencillo de lo que parece."
    ]
  },
  "tema-niv-qui-hidroxidos": {
    "topicId": "tema-niv-qui-hidroxidos",
    "realWorldHook": "¿Sabías que el agua de cal que usan los albañiles en Bolivia para pintar paredes es un hidróxido? También el antiácido que tomas cuando te duele el estómago contiene hidróxido de magnesio o aluminio. Y en el mercado, la soda cáustica (hidróxido de sodio) se usa para destapar cañerías. ¡Los hidróxidos están por todas partes!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué a veces escriben CaOH₂ y otras veces Ca(OH)₂? ¡No entiendo cuándo va el paréntesis!",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el calcio es Ca²⁺ (valencia +2) y cada grupo oxidrilo es OH⁻¹ (carga -1). Como el calcio necesita dos cargas negativas para neutralizarse, necesitamos dos grupos OH. Pero si escribimos CaOH₂, parece que hay un solo OH y un H₂ suelto. Por eso usamos paréntesis: Ca(OH)₂. Así queda claro que hay dos grupos OH completos. Es como si el OH fuera el uniforme de las bases: donde veas OH al final junto a un metal, es un hidróxido. Y si el metal tiene valencia 2 o más, el uniforme va entre paréntesis para que se vea que se repite.",
      "mateoAha": "¡Ah! Entonces el paréntesis es como una bolsa que agrupa los OH. ¡Ca(OH)₂ significa dos grupos OH, no un OH y un H₂!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=Ca%C2%B2%E2%81%BA+%2B+2OH%E2%81%BB&products=Ca(OH)%E2%82%82&label=Hidr%C3%B3xido",
    "visualDiagramCaption": "Hidróxido: Calcio (+2) se une con dos grupos oxidrilo (OH)⁻¹ usando paréntesis: Ca(OH)₂.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: ¿Qué es un hidróxido?",
        "title": "Metal + grupo oxidrilo $(\\text{OH})^-$ = Hidróxido",
        "detail": "Un hidróxido es un compuesto que se forma cuando un metal se une con uno o más grupos oxidrilo, que tienen carga $-1$.\nEl grupo oxidrilo se escribe como $(\\text{OH})^-$ y es como el 'uniforme' de las bases: si ves $(\\text{OH})$ al final de una fórmula, es un hidróxido.\n**Regla de oro:** Metal$^+$ + $(\\text{OH})^-$ = Hidróxido."
      },
      {
        "badge": "2️⃣ Paso clave: Valencia del metal",
        "title": "La valencia del metal indica cuántos $(\\text{OH})^-$ necesitamos",
        "detail": "Cada metal tiene una valencia (su carga positiva). Por ejemplo, el calcio ($\\text{Ca}$) tiene valencia $+2$.\nEl grupo $(\\text{OH})^-$ tiene carga $-1$.\nPara que el compuesto sea neutro, el número de grupos $(\\text{OH})^-$ debe ser igual a la valencia del metal. Así, si el metal es $+2$, necesitamos dos $(\\text{OH})^-$."
      },
      {
        "badge": "3️⃣ Paso clave: Escribir la fórmula con paréntesis",
        "title": "Cuando hay más de un $(\\text{OH})$, usamos paréntesis: $\\text{Ca(OH)}_2$",
        "detail": "Si el metal tiene valencia $+2$ o más, se necesitan varios grupos $(\\text{OH})^-$. Para que no se confunda con otros átomos, escribimos el grupo entre paréntesis y colocamos un subíndice que indica cuántos grupos hay.\nEjemplo: Calcio ($+2$) con dos $(\\text{OH})^-$ se escribe $\\text{Ca(OH)}_2$.\n**Nunca** escribas $\\text{CaOH}_2$ porque parece que hay un solo $\\text{OH}$ y un $\\text{H}_2$ suelto."
      },
      {
        "badge": "4️⃣ Paso clave: Nombrar el hidróxido",
        "title": "Se nombra como 'hidróxido de [nombre del metal]'",
        "detail": "Para nombrar un hidróxido, simplemente decimos 'hidróxido de' seguido del nombre del metal.\nEjemplo: $\\text{Ca(OH)}_2$ se llama **hidróxido de calcio**.\nSi el metal tiene varias valencias, se especifica con números romanos, pero por ahora nos basta con los más comunes."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Formar hidróxido de sodio",
        "problemLatex": "Escribe la fórmula del hidróxido de sodio. El sodio ($\\text{Na}$) tiene valencia $+1$.",
        "stepsLatex": [
          "El metal es sodio ($\\text{Na}$) con valencia $+1$.",
          "El grupo oxidrilo es $(\\text{OH})^-$ con carga $-1$.",
          "Como las cargas $+1$ y $-1$ se neutralizan, necesitamos solo un grupo $(\\text{OH})^-$.",
          "La fórmula es $\\text{NaOH}$ (no lleva paréntesis porque solo hay un $\\text{OH}$)."
        ],
        "finalAnswerLatex": "$\\text{NaOH}$ = Hidróxido de sodio"
      },
      {
        "level": "EXAMEN",
        "title": "Hidróxido de calcio con paréntesis",
        "problemLatex": "Escribe la fórmula del hidróxido de calcio. El calcio ($\\text{Ca}$) tiene valencia $+2$. ¿Por qué se usa paréntesis?",
        "stepsLatex": [
          "El metal es calcio ($\\text{Ca}$) con valencia $+2$.",
          "El grupo oxidrilo es $(\\text{OH})^-$ con carga $-1$.",
          "Para neutralizar la carga $+2$ del calcio, necesitamos dos grupos $(\\text{OH})^-$.",
          "Escribimos el grupo entre paréntesis y colocamos el subíndice 2: $\\text{Ca(OH)}_2$.",
          "El paréntesis indica que hay dos grupos $\\text{OH}$ completos, no un $\\text{OH}$ y un $\\text{H}_2$ separado."
        ],
        "finalAnswerLatex": "$\\text{Ca(OH)}_2$ = Hidróxido de calcio"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el paréntesis",
      "wrongLatex": "$\\text{CaOH}_2$",
      "rightTitle": "Forma correcta: usar paréntesis",
      "rightLatex": "$\\text{Ca(OH)}_2$",
      "whyItHappens": "Este error ocurre porque pensamos que el subíndice 2 se aplica solo al hidrógeno, pero en realidad debe aplicarse a todo el grupo $\\text{OH}$. Para evitarlo, recuerda: si el metal tiene valencia 2 o más, el grupo $\\text{OH}$ va entre paréntesis y el subíndice se coloca fuera."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de las siguientes fórmulas representa un hidróxido?",
      "options": [
        "$\\text{H}_2\\text{O}$",
        "$\\text{NaOH}$",
        "$\\text{CO}_2$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $\\text{NaOH}$ es hidróxido de sodio porque termina en el grupo $\\text{OH}$ unido a un metal.",
      "retryFeedback": "Pista: busca una fórmula que tenga el grupo $\\text{OH}$ al final y un metal. $\\text{H}_2\\text{O}$ es agua y $\\text{CO}_2$ es dióxido de carbono."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la fórmula correcta del hidróxido de magnesio? El magnesio ($\\text{Mg}$) tiene valencia $+2$.",
        "options": [
          "$\\text{MgOH}$",
          "$\\text{Mg(OH)}_2$",
          "$\\text{MgOH}_2$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El magnesio necesita dos grupos $\\text{OH}$, y como son dos, se escribe $\\text{Mg(OH)}_2$ con paréntesis.",
        "retryFeedback": "Recuerda: si el metal tiene valencia $+2$, necesitas dos grupos $\\text{OH}$. Para agruparlos, usa paréntesis: $\\text{Mg(OH)}_2$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya reconoces los hidróxidos como un experto.",
      "¡Genial! El grupo $\\text{OH}$ ya no tiene secretos para ti.",
      "¡Muy bien! Sigue así, químico."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el paso del paréntesis y lo lograrás.",
      "Casi lo tienes, revisa la valencia del metal y cuántos $\\text{OH}$ necesitas."
    ]
  },
  "tema-niv-qui-hidracidos": {
    "topicId": "tema-niv-qui-hidracidos",
    "realWorldHook": "¿Sabías que tu estómago produce ácido clorhídrico ($\text{HCl}$) para digerir la comida? También el vinagre contiene un ácido parecido, y en el mercado de Bolivia puedes encontrar limones y antiácidos que reaccionan con estos ácidos. ¡Los ácidos hidrácidos están en tu cuerpo y en tu cocina!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el ácido del estómago se llama hidrácido? ¿No tiene oxígeno como otros ácidos?",
      "profeExplain": "¡Exacto, Mateo! Los hidrácidos solo tienen **hidrógeno** y un **no metal**, ¡nada de oxígeno! Mira el gráfico: $\\text{H}^{+1} + \\text{Cl}^{-1} \\to \\text{HCl}$. El hidrógeno con carga $+1$ se une al cloro con carga $-1$ para formar **ácido clorhídrico**, que es el que tenemos en el estómago. Es como mezclar dos piezas de rompecabezas que encajan perfecto.",
      "mateoAha": "¡Ah! Entonces el ácido del estómago es un hidrácido porque solo tiene H y Cl, sin oxígeno. ¡Qué simple!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=H%E2%81%BA+%2B+Cl%E2%81%BB&products=HCl&label=%C3%81cido+Hidr%C3%A1cido",
    "visualDiagramCaption": "Ácido hidrácido: Hidrógeno (+1) + Cloro (−1) sin oxígeno forman ácido clorhídrico (HCl).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: ¿Qué es un hidrácido?",
        "title": "Los hidrácidos son ácidos **sin oxígeno**",
        "detail": "Están formados por **hidrógeno** ($\text{H}$) y un **no metal** (como Cl, S, Br, I, F).\nEl hidrógeno siempre actúa con carga $+1$.\nEl no metal actúa con su carga negativa (la última de su valencia).\nSe nombran con la terminación **-hídrico**."
      },
      {
        "badge": "2️⃣ Paso clave: Formación del ácido",
        "title": "Unión del hidrógeno con el no metal",
        "detail": "El hidrógeno con carga $+1$ se une al no metal con carga negativa.\nLas cargas se intercambian como subíndices (si es necesario).\nPor ejemplo: $\\text{H}^{+1} + \\text{Cl}^{-1} \\to \\text{HCl}$.\nEl resultado es un ácido hidrácido."
      },
      {
        "badge": "3️⃣ Paso clave: Nomenclatura",
        "title": "Nombre del ácido: no metal + terminación -hídrico",
        "detail": "Se escribe la palabra **ácido** seguida del nombre del no metal con terminación **-hídrico**.\nPara el cloro: **ácido clorhídrico**.\nPara el azufre: **ácido sulfhídrico**.\nPara el flúor: **ácido fluorhídrico**."
      },
      {
        "badge": "4️⃣ Paso clave: Ejemplos comunes",
        "title": "Hidrácidos en la vida diaria",
        "detail": "**Ácido clorhídrico** ($\text{HCl}$): en el estómago y en la limpieza de metales.\n**Ácido sulfhídrico** ($\text{H}_2\text{S}$): huele a huevo podrido, presente en volcanes.\n**Ácido fluorhídrico** ($\text{HF}$): se usa para grabar vidrio."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Formar el ácido bromhídrico",
        "problemLatex": "Escribe la fórmula y el nombre del ácido que se forma con $\\text{H}^{+1}$ y $\\text{Br}^{-1}$.",
        "stepsLatex": [
          "El hidrógeno tiene carga $+1$ y el bromo tiene carga $-1$.",
          "Las cargas son iguales en valor absoluto, así que se combinan 1 a 1: $\\text{H}^{+1} + \\text{Br}^{-1} \\to \\text{HBr}$.",
          "El nombre del ácido es **ácido bromhídrico**."
        ],
        "finalAnswerLatex": "$\\text{HBr}$ (ácido bromhídrico)"
      },
      {
        "level": "EXAMEN",
        "title": "Diferenciar hidrácido de oxácido",
        "problemLatex": "¿Cuál de las siguientes fórmulas corresponde a un ácido hidrácido? Justifica: $\\text{HClO}_3$, $\\text{H}_2\\text{S}$, $\\text{HNO}_3$.",
        "stepsLatex": [
          "Un hidrácido solo contiene hidrógeno y un no metal, sin oxígeno.",
          "$\\text{HClO}_3$ tiene oxígeno, es un oxácido (ácido clórico).",
          "$\\text{HNO}_3$ tiene oxígeno, es un oxácido (ácido nítrico).",
          "$\\text{H}_2\\text{S}$ solo tiene hidrógeno y azufre, sin oxígeno, es un hidrácido (ácido sulfhídrico)."
        ],
        "finalAnswerLatex": "$\\text{H}_2\\text{S}$ es el ácido hidrácido (ácido sulfhídrico)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir con oxácidos",
      "wrongLatex": "Pensar que $\\text{HClO}_3$ es un hidrácido porque empieza con H.",
      "rightTitle": "Forma correcta: revisar si hay oxígeno",
      "rightLatex": "$\\text{HClO}_3$ contiene oxígeno, por lo tanto es un oxácido (ácido clórico). $\\text{HCl}$ no tiene oxígeno, es un hidrácido (ácido clorhídrico).",
      "whyItHappens": "A veces nos fijamos solo en el hidrógeno y olvidamos revisar si hay oxígeno. Para evitar el error, cuenta los átomos: si hay O, es oxácido; si no, es hidrácido."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estos compuestos es un ácido hidrácido?",
      "options": [
        "$\\text{H}_2\\text{SO}_4$",
        "$\\text{HF}$",
        "$\\text{H}_2\\text{CO}_3$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Muy bien! $\\text{HF}$ solo tiene hidrógeno y flúor, sin oxígeno, así que es un hidrácido (ácido fluorhídrico).",
      "retryFeedback": "Casi. Recuerda: los hidrácidos no tienen oxígeno. Revisa las fórmulas y busca la que no tenga O."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es el nombre del ácido formado por $\\text{H}^{+1}$ y $\\text{S}^{-2}$?",
        "options": [
          "Ácido sulfúrico",
          "Ácido sulfhídrico",
          "Ácido sulfuroso"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Correcto! El azufre actúa con carga -2, se necesitan dos hidrógenos: $\\text{H}_2\\text{S}$, y se llama ácido sulfhídrico.",
        "retryFeedback": "Pista: el azufre tiene carga -2, así que necesitas dos hidrógenos. El nombre termina en -hídrico."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los hidrácidos.",
      "¡Genial! Sigue así, químico experto.",
      "¡Perfecto! Los hidrácidos no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la diferencia entre hidrácidos y oxácidos.",
      "Tranquilo, vuelve a mirar el gráfico y verás que es más fácil de lo que parece."
    ]
  },
  "tema-niv-qui-acidos-sales": {
    "topicId": "tema-niv-qui-acidos-sales",
    "realWorldHook": "¿Sabías que el ácido de la batería de tu auto es un ácido oxácido? Se llama ácido sulfúrico ($\\text{H}_2\\text{SO}_4$) y está hecho de hidrógeno, azufre y oxígeno. También el ácido nítrico ($\\text{HNO}_3$) se usa en fertilizantes para los cultivos de papa en Bolivia. ¡Los ácidos oxácidos están en todas partes!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el ácido sulfúrico tiene tres elementos? ¿No que los ácidos solo tienen hidrógeno y otra cosa?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el ácido oxácido empieza con H, lleva un no metal en medio y termina en oxígeno. Por ejemplo, el $\\text{H}_2\\text{SO}_4$ tiene 2 hidrógenos, 1 azufre y 4 oxígenos. Es como si al anhídrido $\\text{SO}_3$ le echaras agua ($\\text{H}_2\\text{O}$): nace el ácido sulfúrico. La fórmula $\\text{H}_2\\text{SO}_4$ tiene masa 98 y número atómico 98, pero lo importante es el orden: H + No Metal + O.",
      "mateoAha": "¡Ah! Entonces los ácidos oxácidos siempre llevan oxígeno al final, como el $\\text{H}_2\\text{SO}_4$ y el $\\text{HNO}_3$. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://element-card?sym=H2SO4&z=98&mass=98&name=Ox%C3%A1cido&val=H%2BNM%2BO",
    "visualDiagramCaption": "Ácido oxácido: empieza con H, lleva un no metal en medio y termina en oxígeno (ej. H₂SO₄).",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es un ácido oxácido?",
        "title": "Fórmula general: $\\text{H} + \\text{No Metal} + \\text{O}$",
        "detail": "Un ácido oxácido es un compuesto ternario: tiene **tres elementos**.\nEl **hidrógeno (H)** va adelante, el **no metal** en el medio y el **oxígeno (O)** al final.\nEjemplos: $\\text{H}_2\\text{SO}_4$ (ácido sulfúrico) y $\\text{HNO}_3$ (ácido nítrico)."
      },
      {
        "badge": "2️⃣ ¿Cómo se forman?",
        "title": "Anhídrido + Agua → Ácido oxácido",
        "detail": "Se forman al **sumar un anhídrido con agua**.\nPor ejemplo: $\\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$.\nEl anhídrido aporta el no metal y el oxígeno; el agua aporta el hidrógeno y más oxígeno."
      },
      {
        "badge": "3️⃣ Terminaciones: -oso e -ico",
        "title": "Según la valencia del no metal",
        "detail": "Si el no metal usa su **valencia menor**, el ácido termina en **-oso** (ej. ácido sulfuroso).\nSi usa su **valencia mayor**, termina en **-ico** (ej. ácido sulfúrico).\nAsí: $\\text{H}_2\\text{SO}_3$ = ácido sulfuroso; $\\text{H}_2\\text{SO}_4$ = ácido sulfúrico."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "Siempre lleva oxígeno al final",
        "detail": "No olvides: **los ácidos oxácidos siempre tienen oxígeno**.\nSi no hay oxígeno, no es oxácido (sería un hidrácido, como $\\text{HCl}$).\nRevisa el orden: H adelante, no metal en medio, O al final."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Formar ácido sulfúrico",
        "problemLatex": "Escribe la fórmula del ácido sulfúrico sabiendo que se forma a partir del anhídrido sulfúrico ($\\text{SO}_3$) y agua ($\\text{H}_2\\text{O}$).",
        "stepsLatex": [
          "Paso 1: Escribir la reacción: $\\text{SO}_3 + \\text{H}_2\\text{O} \\to$ ?",
          "Paso 2: Sumar los átomos: $\\text{S} + \\text{O}_3 + \\text{H}_2 + \\text{O} = \\text{H}_2\\text{SO}_4$",
          "Paso 3: Verificar el orden: H adelante, S en medio, O al final. ¡Cumple!"
        ],
        "finalAnswerLatex": "$\\text{H}_2\\text{SO}_4$ (ácido sulfúrico)"
      },
      {
        "level": "EXAMEN",
        "title": "Identificar ácido oxácido",
        "problemLatex": "¿Cuál de las siguientes fórmulas corresponde a un ácido oxácido? Justifica: a) $\\text{HCl}$  b) $\\text{HNO}_3$  c) $\\text{NaOH}$",
        "stepsLatex": [
          "Paso 1: Revisar si tiene H adelante, no metal en medio y O al final.",
          "Paso 2: $\\text{HCl}$ no tiene oxígeno → no es oxácido (es hidrácido).",
          "Paso 3: $\\text{HNO}_3$ tiene H, N (no metal) y O → sí es oxácido (ácido nítrico).",
          "Paso 4: $\\text{NaOH}$ tiene Na (metal) → no es ácido oxácido (es hidróxido)."
        ],
        "finalAnswerLatex": "b) $\\text{HNO}_3$ es un ácido oxácido porque cumple H + No Metal + O."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el oxígeno",
      "wrongLatex": "Escribir $\\text{H}_2\\text{S}$ como ácido sulfúrico (¡falta el oxígeno!)",
      "rightTitle": "Forma correcta: incluir el oxígeno",
      "rightLatex": "$\\text{H}_2\\text{SO}_4$ es el ácido sulfúrico (lleva oxígeno al final).",
      "whyItHappens": "A veces confundimos con hidrácidos que no tienen oxígeno. Recuerda: si el nombre termina en -oso o -ico, es oxácido y debe llevar O."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas fórmulas es un ácido oxácido?",
      "options": [
        "$\\text{HCl}$",
        "$\\text{H}_2\\text{SO}_4$",
        "$\\text{NaCl}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\text{H}_2\\text{SO}_4$ tiene H, S (no metal) y O. Es un ácido oxácido.",
      "retryFeedback": "Pista: busca la fórmula que tenga hidrógeno, un no metal y oxígeno. $\\text{HCl}$ no tiene oxígeno; $\\text{NaCl}$ no tiene hidrógeno."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si al anhídrido $\\text{CO}_2$ le sumamos agua ($\\text{H}_2\\text{O}$), ¿qué ácido oxácido se forma?",
        "options": [
          "$\\text{H}_2\\text{CO}_3$",
          "$\\text{HCl}$",
          "$\\text{H}_2\\text{O}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $\\text{CO}_2 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{CO}_3$ (ácido carbónico).",
        "retryFeedback": "Recuerda: anhídrido + agua → ácido oxácido. Suma los átomos: C, O y H."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los ácidos oxácidos.",
      "¡Eres un crack de la química!",
      "¡Sigue así, lo estás logrando!"
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el orden H + No Metal + O.",
      "Tranquilo, revisa si la fórmula tiene oxígeno al final."
    ]
  },
  "tema-niv-qui-sales": {
    "topicId": "tema-niv-qui-sales",
    "realWorldHook": "Cuando echas sal a tu sopa de fideo o cuando ves la efervescencia de un antiácido en un vaso de agua, estás viendo sales en acción. La sal de mesa ($\\text{NaCl}$) y el mármol de las escaleras ($\\text{CaCO}_3$) son sales que se forman al neutralizar un ácido con una base. ¡Hoy descubriremos cómo nombrarlas sin confundirnos!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el cloruro de sodio se llama así y no clorato? ¿Y por qué el sulfato de sodio tiene oxígeno y el cloruro no?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el sodio (metal, carga +1) se une al cloro (no metal, carga −1) sin oxígeno y forman $\\text{NaCl}$. A las sales sin oxígeno les ponemos la terminación **-uro**, como clor**uro** de sodio. En cambio, si hay oxígeno en la fórmula, como en el sulfato ($\\text{Na}_2\\text{SO}_4$), usamos **-ato** o **-ito**. Es como comparar una empanada sin queso (sal binaria) con una empanada con queso (oxisal): ¡el queso es el oxígeno!",
      "mateoAha": "¡Ah! Entonces si veo oxígeno en la fórmula, ya sé que termina en -ato o -ito, y si no hay oxígeno, termina en -uro. ¡Fácil!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Sal+Binaria",
    "visualDiagramCaption": "Sal binaria: Sodio (metal, +1) + Cloro (no metal, −1) sin oxígeno forman NaCl.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: ¿Qué es una sal?",
        "title": "Sal = Metal + No Metal (con o sin oxígeno)",
        "detail": "Una sal se forma cuando un metal reemplaza al hidrógeno de un ácido.\n**Metal** es un elemento como el sodio ($\\text{Na}$) o el calcio ($\\text{Ca}$), que suele ser sólido y brillante.\n**No metal** es como el cloro ($\\text{Cl}$) o el azufre ($\\text{S}$), que no conduce bien la electricidad.\nSi la sal **no tiene oxígeno**, se llama **sal binaria** y termina en **-uro**.\nSi la sal **tiene oxígeno**, se llama **oxisal** y termina en **-ito** o **-ato**."
      },
      {
        "badge": "2️⃣ Paso clave: Sales binarias",
        "title": "Metal + No Metal → terminación -uro",
        "detail": "Ejemplo: $\\text{Na} + \\text{Cl} \\rightarrow \\text{NaCl}$.\nEl sodio ($\\text{Na}$) es metal y el cloro ($\\text{Cl}$) es no metal.\nNo hay oxígeno en la fórmula, así que es una **sal binaria**.\nSe nombra: **cloruro de sodio** (el no metal cambia a -uro).\nOtros ejemplos: $\\text{CaF}_2$ = fluoruro de calcio, $\\text{KBr}$ = bromuro de potasio."
      },
      {
        "badge": "3️⃣ Paso clave: Oxisales",
        "title": "Metal + No Metal + Oxígeno → terminación -ito/-ato",
        "detail": "Ejemplo: $\\text{Na}_2\\text{SO}_4$.\nEl sodio ($\\text{Na}$) es metal, el azufre ($\\text{S}$) es no metal y hay oxígeno ($\\text{O}$).\nPor tener oxígeno, es una **oxisal**.\nSe nombra: **sulfato de sodio** (el azufre con oxígeno forma el ion sulfato).\nOtro ejemplo: $\\text{CaCO}_3$ = carbonato de calcio (mármol)."
      },
      {
        "badge": "4️⃣ Paso clave: Regla de oro para no confundir",
        "title": "¿Hay oxígeno? → -ato/-ito. ¿No hay? → -uro",
        "detail": "Revisa siempre la fórmula química:\nSi **no ves la letra O** (oxígeno), la sal es binaria y termina en **-uro**.\nSi **ves la letra O**, la sal es oxisal y termina en **-ato** o **-ito**.\nEjemplo: $\\text{NaCl}$ no tiene O → cloruro de sodio.\n$\\text{Na}_2\\text{SO}_4$ tiene O → sulfato de sodio."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Nombrar una sal binaria",
        "problemLatex": "¿Cómo se llama la sal formada por $\\text{K}^+$ y $\\text{Br}^-$?",
        "stepsLatex": [
          "Paso 1: Identificar metal y no metal. El potasio ($\\text{K}$) es metal; el bromo ($\\text{Br}$) es no metal.",
          "Paso 2: Ver si hay oxígeno. La fórmula es $\\text{KBr}$; no hay oxígeno.",
          "Paso 3: Es sal binaria, el no metal termina en -uro: bromuro.",
          "Paso 4: Unir: bromuro de potasio."
        ],
        "finalAnswerLatex": "$\\text{KBr}$ = bromuro de potasio (sal binaria)"
      },
      {
        "level": "EXAMEN",
        "title": "Nombrar una oxisal con trampa",
        "problemLatex": "¿Cómo se llama la sal $\\text{CaCO}_3$? ¿Es binaria u oxisal?",
        "stepsLatex": [
          "Paso 1: Identificar elementos: calcio ($\\text{Ca}$, metal), carbono ($\\text{C}$, no metal) y oxígeno ($\\text{O}$).",
          "Paso 2: Como hay oxígeno, es una oxisal.",
          "Paso 3: El ion carbonato ($\\text{CO}_3^{2-}$) termina en -ato.",
          "Paso 4: Unir: carbonato de calcio."
        ],
        "finalAnswerLatex": "$\\text{CaCO}_3$ = carbonato de calcio (oxisal)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir -uro con -ato",
      "wrongLatex": "Llamar al $\\text{NaCl}$ \"clorato de sodio\" (incorrecto, porque no tiene oxígeno).",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\text{NaCl}$ = cloruro de sodio (sal binaria, sin oxígeno).",
      "whyItHappens": "Ocurre porque algunas palabras suenan parecido. Para evitarlo, revisa siempre si hay oxígeno en la fórmula: si no hay O, usa -uro; si hay O, usa -ato o -ito."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas sales es una oxisal?",
      "options": [
        "$\\text{NaCl}$",
        "$\\text{CaCO}_3$",
        "$\\text{KBr}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $\\text{CaCO}_3$ tiene oxígeno, por eso es una oxisal (carbonato de calcio).",
      "retryFeedback": "Pista: busca la fórmula que contiene la letra O (oxígeno)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cómo se llama la sal $\\text{Na}_2\\text{SO}_4$?",
        "options": [
          "Sulfuro de sodio",
          "Sulfato de sodio",
          "Sulfito de sodio"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\text{Na}_2\\text{SO}_4$ es sulfato de sodio, una oxisal.",
        "retryFeedback": "Recuerda: el ion $\\text{SO}_4^{2-}$ se llama sulfato, no sulfuro ni sulfito."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de las sales!",
      "¡Sigue así, químico experto!",
      "¡Lo lograste, sigue brillando!"
    ],
    "funErrorMessages": [
      "¡No te preocupes, revisa la fórmula y vuelve a intentar!",
      "Casi lo tienes, concéntrate en si hay oxígeno o no."
    ]
  },
  "tema-niv-qui-reacciones": {
    "topicId": "tema-niv-qui-reacciones",
    "realWorldHook": "Cuando cocinas, el gas de la cocina (propano) se quema con el oxígeno del aire y produce dióxido de carbono y agua. En una fábrica de refrescos, el agua y el dióxido de carbono se unen para formar ácido carbónico. Y en una fogata, la madera se descompone en cenizas, gases y calor. ¡Las reacciones químicas están en todas partes!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué cuando quemamos algo decimos que es combustión y no síntesis? Al fin y al cabo, también se usa oxígeno, ¿no?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira el gráfico: en la síntesis, dos sustancias se unen para formar una sola. Por ejemplo, $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$: el hidrógeno y el oxígeno se juntan y sale agua. En cambio, en la combustión, una sustancia (como el gas de cocina) reacciona con oxígeno y se rompe en varias cosas: $\\text{CO}_2$ y $\\text{H}_2\\text{O}$. Es como armar un sándwich (síntesis) versus desarmarlo y además agregarle algo (combustión).",
      "mateoAha": "¡Ah! Entonces en la síntesis se juntan cosas para hacer una, y en la combustión se rompe una con oxígeno y salen varias. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=S%C3%ADntesis",
    "visualDiagramCaption": "Reacción de Síntesis: dos sustancias (H₂ y O₂) se unen para formar un solo producto (H₂O).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: ¿Qué es una reacción de síntesis?",
        "title": "Síntesis: $A + B \\to AB$",
        "detail": "En una **reacción de síntesis**, dos o más sustancias se unen para formar **un solo producto**.\nEs como armar un sándwich: pan + queso $\\to$ sándwich de queso.\nEn química: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ (hidrógeno + oxígeno $\\to$ agua)."
      },
      {
        "badge": "2️⃣ Paso clave: ¿Qué es una reacción de descomposición?",
        "title": "Descomposición: $AB \\to A + B$",
        "detail": "En una **reacción de descomposición**, una sustancia se rompe en **dos o más productos**.\nEs como desarmar el sándwich: sándwich $\\to$ pan + queso.\nEn química: $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$ (agua $\\to$ hidrógeno + oxígeno)."
      },
      {
        "badge": "3️⃣ Paso clave: ¿Qué es una reacción de combustión completa?",
        "title": "Combustión: $+ \\text{O}_2 \\to \\text{CO}_2 + \\text{H}_2\\text{O}$",
        "detail": "En una **combustión completa**, una sustancia que contiene carbono e hidrógeno reacciona con oxígeno ($\\text{O}_2$) y produce **dióxido de carbono** ($\\text{CO}_2$) y **agua** ($\\text{H}_2\\text{O}$).\nEs como quemar gas de cocina: gas + oxígeno $\\to$ $\\text{CO}_2$ + $\\text{H}_2\\text{O}$ + calor.\nEjemplo: $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$."
      },
      {
        "badge": "4️⃣ Paso clave: ¡No confundas combustión con síntesis!",
        "title": "Diferencia clave: ¿cuántos productos?",
        "detail": "En la **síntesis**, los reactivos se unen y forman **un solo producto** (ejemplo: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$).\nEn la **combustión**, un reactivo (el combustible) reacciona con oxígeno y forma **dos productos** (al menos $\\text{CO}_2$ y $\\text{H}_2\\text{O}$).\nPor eso, aunque ambas usen oxígeno, son diferentes: ¡la combustión rompe y la síntesis une!"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejemplo básico: identificar síntesis",
        "problemLatex": "La reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿es de síntesis, descomposición o combustión?",
        "stepsLatex": [
          "Paso 1: Observamos los reactivos: $2\\text{H}_2$ y $\\text{O}_2$ (dos sustancias).",
          "Paso 2: Observamos el producto: $2\\text{H}_2\\text{O}$ (una sola sustancia).",
          "Paso 3: Dos reactivos se unen para formar un solo producto $\\Rightarrow$ es **síntesis**."
        ],
        "finalAnswerLatex": "Es una reacción de **síntesis**."
      },
      {
        "level": "EXAMEN",
        "title": "Ejemplo nivel examen: combustión completa",
        "problemLatex": "El gas metano ($\\text{CH}_4$) se quema en una estufa. Escribe la ecuación de combustión completa y explica por qué no es una síntesis.",
        "stepsLatex": [
          "Paso 1: La combustión completa de un hidrocarburo produce $\\text{CO}_2$ y $\\text{H}_2\\text{O}$.",
          "Paso 2: Escribimos la ecuación balanceada: $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$.",
          "Paso 3: En esta reacción, un reactivo ($\\text{CH}_4$) se rompe y reacciona con oxígeno para formar **dos productos** ($\\text{CO}_2$ y $\\text{H}_2\\text{O}$).",
          "Paso 4: En una síntesis, dos reactivos forman **un solo producto**. Aquí hay dos productos, por lo tanto no es síntesis."
        ],
        "finalAnswerLatex": "La ecuación es $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$. No es síntesis porque se forman dos productos y no uno solo."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir combustión con síntesis",
      "wrongLatex": "Pensar que $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$ es síntesis porque participa oxígeno.",
      "rightTitle": "Forma correcta: identificar por número de productos",
      "rightLatex": "La síntesis forma **un solo producto** (ej. $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$). La combustión forma **dos productos** ($\\text{CO}_2$ y $\\text{H}_2\\text{O}$).",
      "whyItHappens": "Porque ambas reacciones usan oxígeno, pero la diferencia está en que la síntesis une reactivos en un producto y la combustión rompe el combustible en varios productos. Para no confundirte, cuenta los productos: si hay más de uno, no es síntesis."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de estas reacciones es una reacción de síntesis?",
      "options": [
        "$2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$",
        "$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$",
        "$\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! En $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ dos reactivos se unen para formar un solo producto, el agua. Eso es síntesis.",
      "retryFeedback": "Casi. Recuerda: en la síntesis, dos o más sustancias se unen para formar **un solo producto**. ¿Cuál de las opciones tiene un solo producto? ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué tipo de reacción es $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$?",
        "options": [
          "Síntesis",
          "Descomposición",
          "Combustión"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El agua se rompe en hidrógeno y oxígeno, es una descomposición.",
        "retryFeedback": "Pista: aquí una sustancia se rompe en dos. ¿Qué nombre recibe eso? ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los tipos de reacciones.",
      "¡Genial! Sigue así, químico experto.",
      "¡Perfecto! Ahora puedes identificar reacciones como un profesional."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la diferencia entre síntesis y combustión. ¡Lo harás mejor la próxima!",
      "Tranquilo, es común confundirse. Vuelve a mirar los ejemplos y verás que es fácil."
    ]
  },
  "tema-niv-quim-balanceo": {
    "topicId": "tema-niv-quim-balanceo",
    "realWorldHook": "Cuando en el mercado compras ingredientes para hacer empanadas, no cambias la receta (la masa y el relleno), solo ajustas cuántas empanadas preparas. En química pasa lo mismo: al balancear una ecuación, cambias los coeficientes (cuántas moléculas) pero nunca los subíndices (la receta de cada molécula). Así, en la cocina y en el laboratorio, todo debe cuadrar.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué no puedo cambiar el subíndice del agua a H₂O₂ para que me den los oxígenos? Así sería más fácil, ¿no?",
      "profeExplain": "¡Buena pregunta, Mateo! Pero cambiar el subíndice es como cambiar la receta de la empanada: si le pones más harina, ya no es la misma empanada. En la ecuación $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, fíjate que a la izquierda hay 4 hidrógenos (2×2) y 2 oxígenos (en O₂), y a la derecha también hay 4 hidrógenos (2×2) y 2 oxígenos (2×1). ¡Todo cuadra! Solo cambiamos los coeficientes grandes (los 2 de adelante), no los subíndices.",
      "mateoAha": "¡Ah! Entonces los coeficientes son como el número de empanadas que preparo, y los subíndices son los ingredientes de cada una. ¡No se tocan!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=2H2+%2B+O2&right=2H2O&hint=4+H+y+2+O+en+ambos+lados",
    "visualDiagramCaption": "Balanceo por tanteo: 2H₂ + O₂ → 2H₂O logra exactamente 4 hidrógenos y 2 oxígenos en ambos lados.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: identificar reactivos y productos",
        "title": "Ecuación química: $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$",
        "detail": "Primero escribimos la ecuación sin balancear.\nA la izquierda están los **reactivos** (H₂ y O₂) y a la derecha el **producto** (H₂O).\nCada fórmula tiene **subíndices** que indican cuántos átomos de cada elemento hay en una molécula."
      },
      {
        "badge": "2️⃣ Paso clave: contar átomos en cada lado",
        "title": "Conteo inicial: izquierda vs. derecha",
        "detail": "Izquierda: H₂ tiene 2 H, O₂ tiene 2 O.\nDerecha: H₂O tiene 2 H y 1 O.\n**No está balanceada** porque hay 2 oxígenos a la izquierda y solo 1 a la derecha."
      },
      {
        "badge": "3️⃣ Paso clave: ajustar coeficientes (nunca subíndices)",
        "title": "Colocar coeficiente 2 delante de H₂O: $\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$",
        "detail": "Al poner un **2 grande** delante de H₂O, ahora hay 2×2=4 H y 2×1=2 O a la derecha.\nPero a la izquierda solo hay 2 H, así que falta ajustar el H₂.\nColocamos un **2** delante de H₂: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$."
      },
      {
        "badge": "4️⃣ Paso clave: verificar el balanceo",
        "title": "Conteo final: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$",
        "detail": "Izquierda: 2×2=4 H y 2 O.\nDerecha: 2×2=4 H y 2×1=2 O.\n**¡Balanceada!** Hay 4 hidrógenos y 2 oxígenos en ambos lados."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Balancear la formación de agua",
        "problemLatex": "Balancea por tanteo: $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$",
        "stepsLatex": [
          "Paso 1: Contar átomos. Izquierda: H=2, O=2. Derecha: H=2, O=1.",
          "Paso 2: Ajustar oxígenos. Poner coeficiente 2 delante de H₂O: $\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$. Ahora derecha: H=4, O=2.",
          "Paso 3: Ajustar hidrógenos. Poner coeficiente 2 delante de H₂: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$. Ahora izquierda: H=4, O=2.",
          "Paso 4: Verificar. Ambos lados tienen 4 H y 2 O. ¡Balanceada!"
        ],
        "finalAnswerLatex": "$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$"
      },
      {
        "level": "EXAMEN",
        "title": "Balanceo con metales y no metales",
        "problemLatex": "Balancea por tanteo: $\\text{Fe} + \\text{Cl}_2 \\to \\text{FeCl}_3$",
        "stepsLatex": [
          "Paso 1: Contar átomos. Izquierda: Fe=1, Cl=2. Derecha: Fe=1, Cl=3.",
          "Paso 2: Ajustar cloro. El mínimo común múltiplo entre 2 y 3 es 6. Poner coeficiente 3 delante de Cl₂ y 2 delante de FeCl₃: $\\text{Fe} + 3\\text{Cl}_2 \\to 2\\text{FeCl}_3$. Ahora izquierda: Cl=6; derecha: Cl=6.",
          "Paso 3: Ajustar hierro. Poner coeficiente 2 delante de Fe: $2\\text{Fe} + 3\\text{Cl}_2 \\to 2\\text{FeCl}_3$. Ahora izquierda: Fe=2; derecha: Fe=2.",
          "Paso 4: Verificar. Ambos lados tienen 2 Fe y 6 Cl. ¡Balanceada!"
        ],
        "finalAnswerLatex": "$2\\text{Fe} + 3\\text{Cl}_2 \\to 2\\text{FeCl}_3$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: cambiar el subíndice",
      "wrongLatex": "$\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}_2$ (¡mal!)",
      "rightTitle": "Forma correcta: ajustar coeficientes",
      "rightLatex": "$2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ (¡bien!)",
      "whyItHappens": "Es tentador cambiar el subíndice para igualar átomos rápidamente, pero eso cambia la sustancia química. Recuerda: los subíndices son parte de la receta y no se tocan; solo los coeficientes grandes se ajustan."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué se puede cambiar al balancear una ecuación química?",
      "options": [
        "Los subíndices de las fórmulas",
        "Los coeficientes delante de las fórmulas",
        "Los símbolos de los elementos"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Solo los coeficientes grandes se ajustan para igualar átomos.",
      "retryFeedback": "Casi. Recuerda la analogía de la empanada: no cambias la receta (subíndices), solo cuántas preparas (coeficientes)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En la ecuación $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿cuántos átomos de hidrógeno hay en total en cada lado?",
        "options": [
          "2 en cada lado",
          "4 en cada lado",
          "6 en cada lado"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 2×2=4 hidrógenos a la izquierda y 2×2=4 a la derecha.",
        "retryFeedback": "Fíjate: a la izquierda hay 2 moléculas de H₂, cada una con 2 H, entonces 2×2=4. A la derecha hay 2 moléculas de H₂O, cada una con 2 H, también 4."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack del balanceo!",
      "¡Sigue así, químico experto!",
      "¡Perfecto! Ya dominas el tanteo."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa los pasos y vuelve a intentar.",
      "Casi lo tienes, concéntrate en contar bien los átomos."
    ]
  },
  "tema-niv-qui-conservacion-masa": {
    "topicId": "tema-niv-qui-conservacion-masa",
    "realWorldHook": "Cuando horneas una empanada, la masa que entra al horno (harina, agua, relleno) no desaparece: se transforma en la empanada dorada y en vapor. Si pesaras todo lo que sale, obtendrías lo mismo que pusiste. En Bolivia, en las fábricas de refrescos o en la cocina de tu casa, la Ley de Lavoisier garantiza que no se pierde materia.",
    "comic": {
      "mateoAsk": "Profe, si quemo un papel, ¿desaparece? ¿A dónde va la masa?",
      "profeExplain": "¡Buena pregunta, Mateo! La masa no desaparece, solo se transforma. Mira el gráfico: $4\\text{ g}$ de $\\text{H}_2$ más $32\\text{ g}$ de $\\text{O}_2$ producen exactamente $36\\text{ g}$ de $\\text{H}_2\\text{O}$. Es como armar un robot con piezas de Lego: si tienes $20$ piezas que pesan $100\\text{ g}$, el robot armado sigue pesando $100\\text{ g}$. La materia no se crea ni se destruye, solo se reorganiza.",
      "mateoAha": "¡Ah! ¡Entonces la masa de los reactivos siempre es igual a la de los productos! ¡No se pierde nada!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=4g+%2B+32g&right=36g&hint=Ley+de+Lavoisier",
    "visualDiagramCaption": "Ley de Lavoisier: 4 g de H₂ + 32 g de O₂ producen exactamente 36 g de H₂O.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La ley de Lavoisier",
        "title": "$\\text{Masa de reactivos} = \\text{Masa de productos}$",
        "detail": "En una reacción química en un sistema cerrado, la masa total de los reactivos es igual a la masa total de los productos.\n**Nada se crea ni se destruye, solo se transforma.**\nEsto se conoce como la Ley de Conservación de la Masa."
      },
      {
        "badge": "2️⃣ Paso clave: Identificar reactivos y productos",
        "title": "Reactivos: los que reaccionan. Productos: los que se forman.",
        "detail": "En la ecuación química:\n$$\\text{Reactivos} \\rightarrow \\text{Productos}$$\nLos **reactivos** son las sustancias que se combinan (a la izquierda de la flecha).\nLos **productos** son las sustancias nuevas que se forman (a la derecha de la flecha)."
      },
      {
        "badge": "3️⃣ Paso clave: Sumar las masas",
        "title": "Suma las masas de todos los reactivos y de todos los productos.",
        "detail": "Para comprobar la ley, sumamos las masas de cada lado.\n**Ejemplo:** $4\\text{ g}$ de $\\text{H}_2$ + $32\\text{ g}$ de $\\text{O}_2$ = $36\\text{ g}$ de reactivos.\nEl producto es $36\\text{ g}$ de $\\text{H}_2\\text{O}$.\n¡Las masas coinciden!"
      },
      {
        "badge": "4️⃣ Paso clave: Verificar el balance",
        "title": "La masa total se conserva.",
        "detail": "Si las masas no coinciden, algo anda mal: puede que falte considerar un gas que escapa o que la reacción no esté completa.\n**En un sistema cerrado, siempre debe cumplirse:**\n$$\\sum m_{\\text{reactivos}} = \\sum m_{\\text{productos}}$$"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Verificando la ley con agua",
        "problemLatex": "Si $4\\text{ g}$ de hidrógeno reaccionan con $32\\text{ g}$ de oxígeno para formar agua, ¿cuál es la masa de agua producida?",
        "stepsLatex": [
          "Paso 1: Identificar reactivos: $\\text{H}_2$ ($4\\text{ g}$) y $\\text{O}_2$ ($32\\text{ g}$).",
          "Paso 2: Sumar masas de reactivos: $4\\text{ g} + 32\\text{ g} = 36\\text{ g}$.",
          "Paso 3: Por la Ley de Lavoisier, la masa de productos es igual: $36\\text{ g}$ de $\\text{H}_2\\text{O}$."
        ],
        "finalAnswerLatex": "$36\\text{ g}$ de $\\text{H}_2\\text{O}$"
      },
      {
        "level": "EXAMEN",
        "title": "Reacción con gas que escapa",
        "problemLatex": "En un recipiente abierto, $12\\text{ g}$ de carbono reaccionan con $32\\text{ g}$ de oxígeno para formar dióxido de carbono. Si después de la reacción se recogen $40\\text{ g}$ de producto gaseoso, ¿se cumple la Ley de Lavoisier? Explica.",
        "stepsLatex": [
          "Paso 1: Masa de reactivos: $12\\text{ g} + 32\\text{ g} = 44\\text{ g}$.",
          "Paso 2: Masa de productos recogidos: $40\\text{ g}$.",
          "Paso 3: La masa no coincide porque el recipiente está abierto y parte del $\\text{CO}_2$ escapó al aire. Si sumamos el gas escapado ($4\\text{ g}$), se cumple: $40\\text{ g} + 4\\text{ g} = 44\\text{ g}$."
        ],
        "finalAnswerLatex": "No se cumple en el recipiente abierto, pero la masa total del sistema (incluyendo el gas escapado) es $44\\text{ g}$, igual a la de los reactivos."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: restar en lugar de sumar",
      "wrongLatex": "$4\\text{ g} - 32\\text{ g} = -28\\text{ g}$ (¡imposible!)",
      "rightTitle": "Forma correcta: sumar las masas",
      "rightLatex": "$4\\text{ g} + 32\\text{ g} = 36\\text{ g}$",
      "whyItHappens": "A veces pensamos que en una reacción 'se quita' algo, pero en realidad los reactivos se combinan. La masa total siempre se suma. Para evitar el error, pregúntate: ¿estoy sumando todas las masas de cada lado?"
    },
    "miniCheck": {
      "prompt": "⚡ Si $10\\text{ g}$ de reactivo A reaccionan con $15\\text{ g}$ de reactivo B, ¿cuánto producto se forma?",
      "options": [
        "$5\\text{ g}$",
        "$25\\text{ g}$",
        "$150\\text{ g}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! La masa de productos es la suma: $10\\text{ g} + 15\\text{ g} = 25\\text{ g}$. La materia se conserva.",
      "retryFeedback": "Casi. Recuerda que en una reacción química las masas de los reactivos se suman, no se restan ni se multiplican."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En un sistema cerrado, $8\\text{ g}$ de metano reaccionan con $32\\text{ g}$ de oxígeno. ¿Cuál es la masa total de productos?",
        "options": [
          "$24\\text{ g}$",
          "$40\\text{ g}$",
          "$256\\text{ g}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $8\\text{ g} + 32\\text{ g} = 40\\text{ g}$. La Ley de Lavoisier se cumple.",
        "retryFeedback": "Piensa: la masa total de reactivos es $8 + 32$. Esa misma masa debe haber en los productos."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! La masa se conserva y tú también conservas el conocimiento.",
      "¡Excelente! Ya dominas la Ley de Lavoisier.",
      "¡Perfecto! Sigue así, científico."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la suma de masas. ¡Tú puedes!",
      "Casi lo tienes. Recuerda: reactivos y productos deben sumar lo mismo."
    ]
  },
  "tema-niv-quim-estequiometria": {
    "topicId": "tema-niv-quim-estequiometria",
    "realWorldHook": "Cuando compras un refresco o preparas una sopa, estás usando compuestos químicos. Saber cuánto pesa un mol de agua (18 g) o de sal (58.5 g) te ayuda a entender desde recetas de cocina hasta medicamentos en la farmacia.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el agua pesa 18 g/mol? ¿De dónde sale ese número?",
      "profeExplain": "¡Buena pregunta, Mateo! Es como calcular el costo de una canasta en el mercado: si compras 2 panes a Bs. 1 cada uno y 1 leche a Bs. 6, el total es 2×1 + 1×6 = Bs. 8. En el agua, H₂O, tienes 2 hidrógenos (masa atómica 1) y 1 oxígeno (masa atómica 16). Entonces: 2(1) + 1(16) = 18 g/mol. ¡Ese es el precio de un mol de agua!",
      "mateoAha": "¡Ah! Entonces solo multiplico la masa atómica por cuántos átomos hay y sumo. ¡Fácil!"
    },
    "visualDiagramUrl": "svg://element-card?sym=H2O&z=18&mass=18&name=Agua&val=2(1)%2B16",
    "visualDiagramCaption": "Masa molar del agua (H₂O): 2(1) + 1(16) = 18 g/mol.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Identifica los elementos y sus subíndices",
        "title": "Fórmula química: $\\text{H}_2\\text{O}$",
        "detail": "En la fórmula $\\text{H}_2\\text{O}$ vemos:\n- **H** (hidrógeno) con subíndice **2**\n- **O** (oxígeno) sin subíndice, que significa **1**\nCada subíndice indica cuántos átomos de ese elemento hay en una molécula."
      },
      {
        "badge": "2️⃣ Paso clave: Busca las masas atómicas",
        "title": "Masas atómicas: $\\text{H} = 1$, $\\text{O} = 16$",
        "detail": "La masa atómica es el peso de un átomo en unidades de masa atómica (uma).\nPara el hidrógeno: $1\\,\\text{uma}$.\nPara el oxígeno: $16\\,\\text{uma}$.\nEstos valores los encuentras en la tabla periódica."
      },
      {
        "badge": "3️⃣ Paso clave: Multiplica y suma",
        "title": "Regla de oro: $M = \\sum (\\text{subíndice} \\times \\text{masa atómica})$",
        "detail": "Para el agua:\n$M = 2 \\times 1 + 1 \\times 16$\n$M = 2 + 16$\n$M = 18\\,\\text{g/mol}$\n¡Listo! La masa molar del agua es $18\\,\\text{g/mol}$."
      },
      {
        "badge": "4️⃣ Paso clave: Verifica con otro compuesto",
        "title": "Ejemplo: dióxido de carbono $\\text{CO}_2$",
        "detail": "Fórmula: $\\text{CO}_2$ (1 carbono, 2 oxígenos).\nMasas atómicas: $\\text{C} = 12$, $\\text{O} = 16$.\n$M = 1 \\times 12 + 2 \\times 16 = 12 + 32 = 44\\,\\text{g/mol}$.\nAsí funciona para cualquier compuesto."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Masa molar del cloruro de sodio (sal de mesa)",
        "problemLatex": "Calcula la masa molar de $\\text{NaCl}$. Masas atómicas: $\\text{Na} = 23$, $\\text{Cl} = 35.5$.",
        "stepsLatex": [
          "Identificamos los elementos: Na (subíndice 1) y Cl (subíndice 1).",
          "Multiplicamos: $1 \\times 23 = 23$ y $1 \\times 35.5 = 35.5$.",
          "Sumamos: $23 + 35.5 = 58.5$."
        ],
        "finalAnswerLatex": "$M_{\\text{NaCl}} = 58.5\\,\\text{g/mol}$"
      },
      {
        "level": "EXAMEN",
        "title": "Masa molar del ácido sulfúrico",
        "problemLatex": "Calcula la masa molar de $\\text{H}_2\\text{SO}_4$. Masas atómicas: $\\text{H} = 1$, $\\text{S} = 32$, $\\text{O} = 16$.",
        "stepsLatex": [
          "Elementos y subíndices: H (2), S (1), O (4).",
          "Multiplicamos cada masa atómica por su subíndice: $2 \\times 1 = 2$, $1 \\times 32 = 32$, $4 \\times 16 = 64$.",
          "Sumamos los resultados: $2 + 32 + 64 = 98$."
        ],
        "finalAnswerLatex": "$M_{\\text{H}_2\\text{SO}_4} = 98\\,\\text{g/mol}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar multiplicar por el subíndice",
      "wrongLatex": "Para $\\text{H}_2\\text{O}$: $M = 1 + 16 = 17\\,\\text{g/mol}$ (incorrecto)",
      "rightTitle": "Forma correcta: multiplicar por el subíndice",
      "rightLatex": "Para $\\text{H}_2\\text{O}$: $M = 2(1) + 1(16) = 18\\,\\text{g/mol}$",
      "whyItHappens": "A veces se nos olvida que el subíndice indica la cantidad de átomos. Para evitarlo, siempre escribe el subíndice (aunque sea 1) antes de multiplicar."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la masa molar del amoníaco $\\text{NH}_3$? (Masas atómicas: $\\text{N} = 14$, $\\text{H} = 1$)",
      "options": [
        "$15\\,\\text{g/mol}$",
        "$17\\,\\text{g/mol}$",
        "$18\\,\\text{g/mol}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $M = 1(14) + 3(1) = 14 + 3 = 17\\,\\text{g/mol}$.",
      "retryFeedback": "Casi. Recuerda multiplicar el hidrógeno por 3: $3 \\times 1 = 3$. Luego suma $14 + 3$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la masa molar del ácido acético $\\text{CH}_3\\text{COOH}$? (Masas atómicas: $\\text{C} = 12$, $\\text{H} = 1$, $\\text{O} = 16$)",
        "options": [
          "$60\\,\\text{g/mol}$",
          "$58\\,\\text{g/mol}$",
          "$62\\,\\text{g/mol}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $M = 2(12) + 4(1) + 2(16) = 24 + 4 + 32 = 60\\,\\text{g/mol}$.",
        "retryFeedback": "Revisa los subíndices: hay 2 carbonos, 4 hidrógenos y 2 oxígenos. Multiplica y suma con calma."
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de la estequiometría!",
      "¡Masa molar dominada! Sigue así.",
      "¡Perfecto! Ahora puedes calcular cualquier masa molar."
    ],
    "funErrorMessages": [
      "Tranquilo, repasa los pasos y lo lograrás.",
      "No te preocupes, revisa los subíndices y vuelve a intentar."
    ]
  },
  "tema-niv-quim-moles": {
    "topicId": "tema-niv-quim-moles",
    "realWorldHook": "Cuando compras empanadas en el mercado, pides por docenas, no por gramos. En química, los científicos usan 'moles' como si fueran 'docenas' para contar partículas. Así, si sabes la masa en gramos de una sustancia, puedes calcular cuántos moles tienes, como cuando conviertes gramos de azúcar en cucharadas para una receta.",
    "comic": {
      "mateoAsk": "Profe, si tengo 36 gramos de agua, ¿cómo sé cuántos moles son? ¿Multiplico o divido?",
      "profeExplain": "Mateo, imagina que una docena de empanadas pesa 18 gramos. Si tienes 36 gramos, ¿cuántas docenas tienes? Divides: 36 ÷ 18 = 2 docenas. En química es igual: la masa molar del agua es 18 g/mol, así que 36 g ÷ 18 g/mol = 2 mol. ¡Exactamente como en el gráfico: 36 g ÷ 18 g/mol = 2 mol!",
      "mateoAha": "¡Ah! Entonces divido los gramos entre la masa molar para obtener moles. ¡Es como contar docenas!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=36+g+%C3%B7+18+g%2Fmol&right=2+mol&hint=n+%3D+m+%2F+M",
    "visualDiagramCaption": "De gramos a moles: 36 g de agua divididos entre 18 g/mol equivalen a 2 moles.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Entiende qué es un mol",
        "title": "El mol es como una docena, pero para partículas",
        "detail": "Así como una docena son 12 unidades, un mol son $6.022 \\times 10^{23}$ partículas (número de Avogadro).\nEn química, contamos partículas en moles para no usar números gigantes.\n**Un mol de cualquier sustancia tiene ese número de partículas.**"
      },
      {
        "badge": "2️⃣ Masa molar: el peso de un mol",
        "title": "La masa molar ($M$) es lo que pesa un mol en gramos",
        "detail": "La masa molar se mide en $\\text{g/mol}$.\nPor ejemplo, el agua ($\\text{H}_2\\text{O}$) tiene $M = 18\\,\\text{g/mol}$.\n**Esto significa que 1 mol de agua pesa 18 gramos.**"
      },
      {
        "badge": "3️⃣ Fórmula clave: $n = \\frac{m}{M}$",
        "title": "Para hallar moles, divide la masa entre la masa molar",
        "detail": "Donde $n$ = moles, $m$ = masa en gramos, $M$ = masa molar en g/mol.\n**La fórmula es $n = \\frac{m}{M}$.**\nSiempre divide, no multipliques."
      },
      {
        "badge": "4️⃣ Aplica la fórmula con el agua",
        "title": "Ejemplo: $36\\,\\text{g}$ de agua",
        "detail": "Datos: $m = 36\\,\\text{g}$, $M = 18\\,\\text{g/mol}$.\nSustituye: $n = \\frac{36}{18} = 2$.\n**Resultado: $2\\,\\text{mol}$ de agua.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Moles de agua a partir de gramos",
        "problemLatex": "¿Cuántos moles hay en $36\\,\\text{g}$ de agua ($M = 18\\,\\text{g/mol}$)?",
        "stepsLatex": [
          "Identifica la masa: $m = 36\\,\\text{g}$.",
          "Identifica la masa molar: $M = 18\\,\\text{g/mol}$.",
          "Aplica la fórmula: $n = \\frac{m}{M} = \\frac{36}{18} = 2$."
        ],
        "finalAnswerLatex": "$n = 2\\,\\text{mol}$"
      },
      {
        "level": "EXAMEN",
        "title": "Moles de sal de mesa",
        "problemLatex": "¿Cuántos moles hay en $117\\,\\text{g}$ de cloruro de sodio ($\\text{NaCl}$)? La masa molar del $\\text{NaCl}$ es $58.5\\,\\text{g/mol}$.",
        "stepsLatex": [
          "Datos: $m = 117\\,\\text{g}$, $M = 58.5\\,\\text{g/mol}$.",
          "Fórmula: $n = \\frac{m}{M}$.",
          "Sustituye: $n = \\frac{117}{58.5} = 2$."
        ],
        "finalAnswerLatex": "$n = 2\\,\\text{mol}$ de $\\text{NaCl}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar en vez de dividir",
      "wrongLatex": "$n = 36 \\times 18 = 648\\,\\text{mol}$ (¡incorrecto!)",
      "rightTitle": "Forma correcta: dividir masa entre masa molar",
      "rightLatex": "$n = \\frac{36}{18} = 2\\,\\text{mol}$",
      "whyItHappens": "A veces confundimos la operación porque pensamos que 'moles = gramos × algo'. Pero recuerda: la masa molar te dice cuántos gramos hay en un mol, así que para obtener moles debes dividir. Piensa en la analogía de las docenas: si una docena pesa 18 g, para saber cuántas docenas hay en 36 g, divides 36 ÷ 18, no multiplicas."
    },
    "miniCheck": {
      "prompt": "⚡ Si tienes $54\\,\\text{g}$ de agua ($M = 18\\,\\text{g/mol}$), ¿cuántos moles tienes?",
      "options": [
        "$3\\,\\text{mol}$",
        "$972\\,\\text{mol}$",
        "$0.33\\,\\text{mol}$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! $54 \\div 18 = 3$. Dividiste masa entre masa molar.",
      "retryFeedback": "Casi. Recuerda que debes dividir la masa entre la masa molar: $54 \\div 18$. ¿Cuánto es?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos moles hay en $90\\,\\text{g}$ de glucosa ($M = 180\\,\\text{g/mol}$)?",
        "options": [
          "$0.5\\,\\text{mol}$",
          "$2\\,\\text{mol}$",
          "$16200\\,\\text{mol}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $90 \\div 180 = 0.5$ mol.",
        "retryFeedback": "Pista: divide $90$ entre $180$. El resultado es menor que 1."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la conversión de gramos a moles.",
      "¡Genial! Ahora puedes contar partículas como un químico.",
      "¡Sigue así! Cada vez te sale mejor."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula: $n = m / M$.",
      "Tranquilo, vuelve a intentarlo. ¡Tú puedes!"
    ]
  },
  "tema-niv-qui-moles-a-gramos": {
    "topicId": "tema-niv-qui-moles-a-gramos",
    "realWorldHook": "Cuando compras en el mercado de Bolivia, muchas veces necesitas saber cuánto pesa una sustancia. Por ejemplo, si un vendedor te dice que tiene 3 moles de agua, ¿cuántos gramos debe pesarte en la balanza? Con la fórmula $m = n \\cdot M$ puedes calcularlo al instante y no te engañan.",
    "comic": {
      "mateoAsk": "Profe, si tengo 3 moles de agua, ¿cómo sé cuántos gramos pesar en la balanza? ¿Multiplico o divido?",
      "profeExplain": "¡Muy buena pregunta, Mateo! Mira, la masa molar ($M$) del agua es $18\\text{ g/mol}$, o sea que 1 mol de agua pesa 18 gramos. Si tienes 3 moles, entonces multiplicas: $3\\text{ mol} \\times 18\\text{ g/mol} = 54\\text{ g}$. Así de fácil: $m = n \\cdot M$. En el gráfico ves que 3 moles de agua multiplicados por 18 g/mol dan 54 g. ¡Siempre multiplicas, nunca divides!",
      "mateoAha": "¡Ah! Entonces 3 moles de agua pesan 54 gramos. ¡Multiplicar es la clave!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=3+mol+%C3%97+18+g%2Fmol&right=54+g&hint=m+%3D+n+%C2%B7+M",
    "visualDiagramCaption": "De moles a gramos: 3 moles de agua multiplicados por 18 g/mol pesan 54 g.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la fórmula",
        "title": "La regla de oro: $m = n \\cdot M$",
        "detail": "**m** es la masa en gramos (lo que pesa en la balanza).\n**n** es la cantidad de moles (cuántos moles tienes).\n**M** es la masa molar (gramos por cada mol).\nPara pasar de moles a gramos, **multiplicas** los moles por la masa molar."
      },
      {
        "badge": "2️⃣ Paso clave: Identificar los datos",
        "title": "¿Qué datos tengo?",
        "detail": "Del problema sacas **n** (moles) y **M** (masa molar).\nPor ejemplo, si te dan $3\\text{ mol}$ de agua y sabes que $M = 18\\text{ g/mol}$, ya tienes todo.\nSi no te dan la masa molar, la calculas sumando las masas atómicas de la fórmula."
      },
      {
        "badge": "3️⃣ Paso clave: Multiplicar",
        "title": "Aplicar la fórmula: $m = n \\cdot M$",
        "detail": "Coloca los valores: $m = 3\\text{ mol} \\times 18\\text{ g/mol}$.\nMultiplica: $3 \\times 18 = 54$.\nLas unidades mol se cancelan y queda gramos: $54\\text{ g}$."
      },
      {
        "badge": "4️⃣ Paso clave: Verificar unidades",
        "title": "Revisa que las unidades cuadren",
        "detail": "Siempre asegúrate de que los moles estén en mol y la masa molar en g/mol.\nAl multiplicar, mol × g/mol = g.\nAsí sabes que el resultado está en gramos, que es lo que quieres."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular gramos de agua",
        "problemLatex": "¿Cuánto pesan $3\\text{ mol}$ de $\\text{H}_2\\text{O}$? (Masa molar $M = 18\\text{ g/mol}$)",
        "stepsLatex": [
          "Datos: $n = 3\\text{ mol}$, $M = 18\\text{ g/mol}$",
          "Fórmula: $m = n \\cdot M$",
          "Sustituir: $m = 3 \\times 18$",
          "Multiplicar: $m = 54$"
        ],
        "finalAnswerLatex": "$m = 54\\text{ g}$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular gramos de dióxido de carbono",
        "problemLatex": "¿Cuántos gramos hay en $2.5\\text{ mol}$ de $\\text{CO}_2$? (Masas atómicas: C = 12, O = 16)",
        "stepsLatex": [
          "Calcular masa molar: $M = 12 + 2 \\times 16 = 12 + 32 = 44\\text{ g/mol}$",
          "Datos: $n = 2.5\\text{ mol}$, $M = 44\\text{ g/mol}$",
          "Fórmula: $m = n \\cdot M$",
          "Sustituir: $m = 2.5 \\times 44$",
          "Multiplicar: $m = 110$"
        ],
        "finalAnswerLatex": "$m = 110\\text{ g}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir en vez de multiplicar",
      "wrongLatex": "$m = \\frac{3}{18} = 0.1667\\text{ g}$ (¡Incorrecto!)",
      "rightTitle": "Forma correcta: multiplicar",
      "rightLatex": "$m = 3 \\times 18 = 54\\text{ g}$",
      "whyItHappens": "A veces confundimos la fórmula y pensamos que hay que dividir. Recuerda: para pasar de moles a gramos, siempre multiplicas por la masa molar. Si divides, obtienes un número muy pequeño y sin sentido."
    },
    "miniCheck": {
      "prompt": "⚡ Si tienes $2\\text{ mol}$ de agua ($M = 18\\text{ g/mol}$), ¿cuántos gramos pesan?",
      "options": [
        "$9\\text{ g}$",
        "$36\\text{ g}$",
        "$20\\text{ g}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $2 \\times 18 = 36\\text{ g}$. Multiplicaste correctamente.",
      "retryFeedback": "Casi. Recuerda que debes multiplicar los moles por la masa molar: $2 \\times 18$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos gramos hay en $0.5\\text{ mol}$ de $\\text{NaCl}$? (Masa molar $M = 58.5\\text{ g/mol}$)",
        "options": [
          "$29.25\\text{ g}$",
          "$117\\text{ g}$",
          "$58.5\\text{ g}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $0.5 \\times 58.5 = 29.25\\text{ g}$.",
        "retryFeedback": "Revisa: multiplica $0.5$ por $58.5$. El resultado es menor que $58.5$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la conversión de moles a gramos.",
      "¡Eres un crack de la química! Sigue así.",
      "¡Perfecto! Ahora puedes pesar sustancias como un experto."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la fórmula $m = n \\cdot M$ y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda multiplicar, no dividir."
    ]
  },
  "tema-niv-qui-avogadro": {
    "topicId": "tema-niv-qui-avogadro",
    "realWorldHook": "Cuando compras una docena de empanadas en el mercado, sabes que siempre recibes 12. En química, los científicos usan una 'docena gigante' llamada mol para contar partículas diminutas: ¡1 mol siempre tiene $6.02 \\times 10^{23}$ partículas! Así pueden saber cuántos átomos hay en una moneda de Bs. o cuántas moléculas de agua hay en un vaso.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué usamos un número tan raro como $6.02 \\times 10^{23}$? ¿No sería más fácil contar de uno en uno?",
      "profeExplain": "Mateo, imagina que quieres contar los granos de arroz de una bolsa gigante. Contar de uno en uno sería imposible. Los químicos usan el mol como una 'docena gigante': así como 1 docena siempre tiene 12 cosas, 1 mol siempre tiene $6.02 \\times 10^{23}$ partículas. En el gráfico ves que 1 mol = $6.02 \\times 10^{23}$ partículas, y si tienes 2 moles, multiplicas: $2 \\times 6.02 \\times 10^{23} = 1.204 \\times 10^{24}$ partículas. ¡Es como tener 2 docenas de empanadas: 24 empanadas!",
      "mateoAha": "¡Ah! Entonces el mol es como una docena pero para partículas diminutas, y siempre vale lo mismo sin importar el material."
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=2&label=1+mol+%3D+6.02%C3%9710%C2%B2%C2%B3",
    "visualDiagramCaption": "Número de Avogadro: 1 mol siempre contiene 6.02 × 10²³ partículas (2 moles = 1.204 × 10²⁴).",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es un mol?",
        "title": "El mol es una unidad de conteo, como la docena",
        "detail": "Así como **1 docena = 12 unidades**, en química **1 mol = $6.02 \\times 10^{23}$ partículas**.\nNo importa si son átomos, moléculas o iones: **siempre es el mismo número**.\nEs como decir: 1 mol de canicas, 1 mol de estrellas, 1 mol de átomos de hierro."
      },
      {
        "badge": "2️⃣ El número de Avogadro",
        "title": "$N_A = 6.02 \\times 10^{23}$ partículas por mol",
        "detail": "Este número gigante se llama **Número de Avogadro**, en honor al científico Amedeo Avogadro.\nSe escribe: $$N_A = 6.02 \\times 10^{23} \\frac{\\text{partículas}}{\\text{mol}}$$\nEs un valor **fijo**: no cambia según el elemento. Un mol de hierro y un mol de agua tienen el mismo número de partículas."
      },
      {
        "badge": "3️⃣ Convertir moles a partículas",
        "title": "Multiplica por $6.02 \\times 10^{23}$",
        "detail": "Para pasar de moles a partículas, usas la regla de oro:\n$$\\text{partículas} = \\text{moles} \\times 6.02 \\times 10^{23}$$\nPor ejemplo, si tienes **2 moles**:\n$$2 \\times 6.02 \\times 10^{23} = 1.204 \\times 10^{24}\\text{ partículas}$$\n¡Ojo! El resultado se escribe en notación científica para no poner tantos ceros."
      },
      {
        "badge": "4️⃣ Convertir partículas a moles",
        "title": "Divide entre $6.02 \\times 10^{23}$",
        "detail": "Si te dan el número de partículas y quieres moles, divides:\n$$\\text{moles} = \\frac{\\text{partículas}}{6.02 \\times 10^{23}}$$\nEjemplo: si tienes $1.204 \\times 10^{24}$ partículas, entonces:\n$$\\frac{1.204 \\times 10^{24}}{6.02 \\times 10^{23}} = 2\\text{ moles}$$\nEs la operación inversa."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Moles a partículas",
        "problemLatex": "¿Cuántas moléculas hay en $3\\text{ moles}$ de agua?",
        "stepsLatex": [
          "Usamos la regla de oro: $1\\text{ mol} = 6.02 \\times 10^{23}\\text{ moléculas}$.",
          "Multiplicamos: $3 \\times 6.02 \\times 10^{23}$.",
          "Calculamos: $3 \\times 6.02 = 18.06$, entonces $18.06 \\times 10^{23}$.",
          "Ajustamos a notación científica: $1.806 \\times 10^{24}\\text{ moléculas}$."
        ],
        "finalAnswerLatex": "$1.806 \\times 10^{24}\\text{ moléculas}$"
      },
      {
        "level": "EXAMEN",
        "title": "Partículas a moles (con trampa)",
        "problemLatex": "Un frasco contiene $3.01 \\times 10^{23}$ átomos de hierro. ¿Cuántos moles de hierro hay?",
        "stepsLatex": [
          "La regla de oro: $1\\text{ mol} = 6.02 \\times 10^{23}\\text{ átomos}$.",
          "Para convertir partículas a moles, dividimos: $\\text{moles} = \\frac{3.01 \\times 10^{23}}{6.02 \\times 10^{23}}$.",
          "Simplificamos: $\\frac{3.01}{6.02} = 0.5$.",
          "Entonces: $0.5\\text{ moles}$."
        ],
        "finalAnswerLatex": "$0.5\\text{ moles de Fe}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Creer que el número de Avogadro cambia según el elemento: $1\\text{ mol de Fe} = 6.02 \\times 10^{23}\\text{ átomos}$, pero $1\\text{ mol de agua} = 3.01 \\times 10^{23}\\text{ moléculas}$ (¡Falso!)",
      "rightTitle": "Forma correcta",
      "rightLatex": "$1\\text{ mol de Fe} = 6.02 \\times 10^{23}\\text{ átomos}$ y $1\\text{ mol de agua} = 6.02 \\times 10^{23}\\text{ moléculas}$. El número es siempre el mismo.",
      "whyItHappens": "A veces pensamos que los átomos más pesados 'ocupan más' y por eso hay menos partículas, pero el mol es una unidad de conteo, no de masa. El número de Avogadro es una constante universal. Para evitar el error, recuerda: **1 mol siempre tiene $6.02 \\times 10^{23}$ partículas**, sin importar la sustancia."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántas partículas hay en $1\\text{ mol}$ de cualquier sustancia?",
      "options": [
        "$6.02 \\times 10^{23}$ partículas",
        "$12$ partículas",
        "$1.204 \\times 10^{24}$ partículas"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! 1 mol siempre contiene $6.02 \\times 10^{23}$ partículas, sin importar el material.",
      "retryFeedback": "Casi. Recuerda que el mol es como una docena gigante: siempre el mismo número. Vuelve a intentarlo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes $2\\text{ moles}$ de helio, ¿cuántos átomos tienes?",
        "options": [
          "$6.02 \\times 10^{23}$ átomos",
          "$1.204 \\times 10^{24}$ átomos",
          "$12.04 \\times 10^{23}$ átomos"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! Multiplicaste $2 \\times 6.02 \\times 10^{23} = 1.204 \\times 10^{24}$ átomos.",
        "retryFeedback": "Pista: multiplica el número de moles por $6.02 \\times 10^{23}$. ¡Tú puedes!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el número de Avogadro.",
      "¡Eres un experto en moles!",
      "¡Sigue así, químico estrella!"
    ],
    "funErrorMessages": [
      "No te preocupes, los errores nos ayudan a aprender. Revisa la regla de oro.",
      "Casi lo tienes. Recuerda: 1 mol siempre tiene $6.02 \\times 10^{23}$ partículas."
    ]
  },
  "tema-niv-qui-mol-mol": {
    "topicId": "tema-niv-qui-mol-mol",
    "realWorldHook": "Cuando en el laboratorio o en una fábrica de refrescos necesitan producir una cantidad exacta de agua o de dióxido de carbono, usan las relaciones mol–mol para saber cuánto material poner. Por ejemplo, si quieren obtener 4 moles de agua, deben usar 4 moles de hidrógeno y 2 moles de oxígeno, ¡como en una receta de cocina!",
    "comic": {
      "mateoAsk": "Profe, en la ecuación $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿por qué si tengo 4 moles de $\\text{H}_2$ obtengo 4 moles de agua? ¿No debería ser 2 moles?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: la proporción es 2:1:2. Eso significa que por cada 2 moles de $\\text{H}_2$ que reaccionan, se producen 2 moles de $\\text{H}_2\\text{O}$. Entonces, si duplicas los moles de $\\text{H}_2$ a 4, también duplicas los moles de agua a 4. Es como una receta: si la receta dice 2 huevos para 1 torta, con 6 huevos haces 3 tortas. Aquí, con 4 moles de $\\text{H}_2$ haces 4 moles de $\\text{H}_2\\text{O}$.",
      "mateoAha": "¡Ah! Entonces la proporción se mantiene igual: si multiplico por 2 los moles de reactivo, también multiplico por 2 los moles de producto. ¡Es una regla de tres directa!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=Proporci%C3%B3n+2%3A1%3A2",
    "visualDiagramCaption": "Proporción mol–mol: en 2H₂ + O₂ → 2H₂O, 4 moles de H₂ producen 4 moles de H₂O.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Ecuación balanceada",
        "title": "Verifica que la ecuación esté balanceada",
        "detail": "Antes de usar coeficientes, asegúrate de que la ecuación esté balanceada.\nEn $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, contamos átomos: hay 4 H y 2 O en reactivos, y 4 H y 2 O en productos. ¡Está balanceada!\n**Los coeficientes (2, 1, 2) nos dan la proporción molar.**"
      },
      {
        "badge": "2️⃣ Paso clave: Proporción molar",
        "title": "Escribe la proporción mol–mol",
        "detail": "De la ecuación balanceada, la proporción es:\n$2\\text{ mol H}_2 : 1\\text{ mol O}_2 : 2\\text{ mol H}_2\\text{O}$.\nEsto significa que **2 moles de H₂ reaccionan con 1 mol de O₂ para producir 2 moles de H₂O**."
      },
      {
        "badge": "3️⃣ Paso clave: Regla de tres directa",
        "title": "Aplica regla de tres para encontrar moles desconocidos",
        "detail": "Si conoces los moles de una sustancia, usa la proporción para hallar los moles de otra.\nPor ejemplo, si tienes 4 moles de H₂, planteas:\n$2\\text{ mol H}_2 \\to 2\\text{ mol H}_2\\text{O}$\n$4\\text{ mol H}_2 \\to x$\nEntonces $x = \\frac{4 \\times 2}{2} = 4\\text{ mol H}_2\\text{O}$.\n**La regla de tres directa funciona porque la proporción es constante.**"
      },
      {
        "badge": "4️⃣ Paso clave: Verifica la trampa",
        "title": "No uses coeficientes sin balancear",
        "detail": "Un error común es usar los coeficientes de una ecuación sin balancear.\nPor ejemplo, en $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$ (sin balancear), los coeficientes son 1,1,1, lo que daría una proporción incorrecta.\n**Siempre balancea primero y luego usa los coeficientes.**"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Relación mol–mol en la formación de agua",
        "problemLatex": "En la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿cuántos moles de $\\text{H}_2\\text{O}$ se producen a partir de $6\\text{ mol}$ de $\\text{H}_2$?",
        "stepsLatex": [
          "La ecuación balanceada nos da la proporción: $2\\text{ mol H}_2 \\to 2\\text{ mol H}_2\\text{O}$.",
          "Planteamos regla de tres: $2\\text{ mol H}_2 \\to 2\\text{ mol H}_2\\text{O}$, entonces $6\\text{ mol H}_2 \\to x$.",
          "Resolvemos: $x = \\frac{6 \\times 2}{2} = 6\\text{ mol H}_2\\text{O}$."
        ],
        "finalAnswerLatex": "$6\\text{ mol de H}_2\\text{O}$"
      },
      {
        "level": "EXAMEN",
        "title": "Cálculo con reactivo limitante y proporción mol–mol",
        "problemLatex": "Para la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, si tienes $5\\text{ mol}$ de $\\text{H}_2$ y $2\\text{ mol}$ de $\\text{O}_2$, ¿cuántos moles de $\\text{H}_2\\text{O}$ se pueden formar? (Identifica el reactivo limitante).",
        "stepsLatex": [
          "Proporción: $2\\text{ mol H}_2$ reaccionan con $1\\text{ mol O}_2$ para dar $2\\text{ mol H}_2\\text{O}$.",
          "Para $5\\text{ mol H}_2$, se necesitan $\\frac{5}{2} = 2.5\\text{ mol O}_2$. Pero solo hay $2\\text{ mol O}_2$, así que el $\\text{O}_2$ es el reactivo limitante.",
          "Usamos el reactivo limitante: $1\\text{ mol O}_2 \\to 2\\text{ mol H}_2\\text{O}$, entonces $2\\text{ mol O}_2 \\to x$.",
          "$x = \\frac{2 \\times 2}{1} = 4\\text{ mol H}_2\\text{O}$."
        ],
        "finalAnswerLatex": "$4\\text{ mol de H}_2\\text{O}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Usar coeficientes de una ecuación sin balancear: en $\\text{H}_2 + \\text{O}_2 \\to \\text{H}_2\\text{O}$, si tengo $4\\text{ mol H}_2$, digo que producen $4\\text{ mol H}_2\\text{O}$ (coeficientes 1:1).",
      "rightTitle": "Forma correcta",
      "rightLatex": "Balancear primero: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$. Luego, con $4\\text{ mol H}_2$, la proporción $2:2$ da $4\\text{ mol H}_2\\text{O}$.",
      "whyItHappens": "Porque a veces olvidamos balancear y usamos los coeficientes tal como aparecen. Para evitarlo, **siempre verifica que la ecuación esté balanceada antes de usar los coeficientes**."
    },
    "miniCheck": {
      "prompt": "⚡ En la ecuación balanceada $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿cuántos moles de $\\text{O}_2$ se necesitan para reaccionar con $4\\text{ mol}$ de $\\text{H}_2$?",
      "options": [
        "1 mol",
        "2 mol",
        "4 mol"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! La proporción es $2\\text{ mol H}_2 : 1\\text{ mol O}_2$, entonces para $4\\text{ mol H}_2$ se necesitan $2\\text{ mol O}_2$.",
      "retryFeedback": "Casi. Revisa la proporción: por cada 2 moles de H₂ se usa 1 mol de O₂. Si duplicas H₂ a 4, también duplicas O₂ a 2."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si en la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ se producen $10\\text{ mol}$ de $\\text{H}_2\\text{O}$, ¿cuántos moles de $\\text{H}_2$ reaccionaron?",
        "options": [
          "5 mol",
          "10 mol",
          "20 mol"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! La proporción $2\\text{ mol H}_2 \\to 2\\text{ mol H}_2\\text{O}$ es 1:1, así que $10\\text{ mol H}_2\\text{O}$ provienen de $10\\text{ mol H}_2$.",
        "retryFeedback": "Piensa: la proporción entre H₂ y H₂O es 2:2, que es lo mismo que 1:1. Entonces si tienes 10 moles de agua, necesitas 10 moles de H₂."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la proporción mol–mol.",
      "¡Eso es! La regla de tres directa te salvó.",
      "¡Perfecto! Ahora puedes calcular como un químico."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la proporción y vuelve a intentar.",
      "Casi lo tienes, recuerda balancear primero y luego usar los coeficientes."
    ]
  },
  "tema-niv-qui-masa-masa": {
    "topicId": "tema-niv-qui-masa-masa",
    "realWorldHook": "Cuando en el laboratorio del colegio quieres saber cuántos gramos de agua se forman al reaccionar 4 gramos de hidrógeno con oxígeno, o cuando en una fábrica de refrescos necesitan calcular cuántos gramos de azúcar reaccionan con ácido cítrico para dar el sabor exacto, usas la estequiometría gramo–gramo. Es como seguir una receta de cocina: si sabes cuántos gramos de un ingrediente tienes, puedes calcular cuántos gramos del producto obtendrás.",
    "comic": {
      "mateoAsk": "Profe, si tengo 4 gramos de hidrógeno y la ecuación dice que se necesitan 2 moléculas de H₂ por cada 2 de H₂O, ¿puedo simplemente multiplicar 4 por 2 y decir que se forman 8 gramos de agua?",
      "profeExplain": "¡Cuidado, Mateo! No puedes comparar gramos directamente con los coeficientes. Los coeficientes de la ecuación (como el 2 delante de H₂ y el 2 delante de H₂O) son moles, no gramos. Primero convertimos los 4 g de H₂ a moles: como la masa molar del H₂ es 2 g/mol, tenemos 4 g ÷ 2 g/mol = 2 mol de H₂. Luego usamos la proporción de la ecuación: 2 mol de H₂ producen 2 mol de H₂O. Finalmente pasamos esos 2 mol de H₂O a gramos: la masa molar del agua es 18 g/mol, así que 2 mol × 18 g/mol = 36 g de H₂O. ¡Mira el gráfico: 4 g de H₂ (2 mol) producen 2 mol de H₂O = 36 g!",
      "mateoAha": "¡Ah! Entonces los gramos no se multiplican directo por los coeficientes, primero hay que pasar por moles. ¡Como cambiar dinero en Bolivia: primero pasas por una moneda puente!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=4g+H%E2%82%82+(2mol)&products=36g+H%E2%82%82O&label=Masa-Masa",
    "visualDiagramCaption": "Estequiometría masa–masa: 4 g de H₂ (2 mol) producen 2 mol de H₂O = 36 g.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: gramos a moles",
        "title": "Convertir gramos de A a moles de A usando la masa molar $M_A$",
        "detail": "La masa molar $M_A$ es la masa de 1 mol de sustancia A (en g/mol).\nSe calcula sumando las masas atómicas de los elementos en la fórmula.\nPara pasar de gramos a moles: $$n_A = \\frac{m_A}{M_A}$$\nEjemplo: 4 g de H₂ (M = 2 g/mol) → $n_A = \\frac{4}{2} = 2$ mol de H₂."
      },
      {
        "badge": "2️⃣ Paso clave: proporción mol–mol",
        "title": "Usar los coeficientes de la ecuación balanceada para relacionar moles de A y B",
        "detail": "En la ecuación balanceada, los coeficientes indican la proporción en moles.\nPara $aA + bB \\to cC + dD$, la relación es: $$\\frac{n_B}{n_A} = \\frac{\\text{coef}_B}{\\text{coef}_A}$$\nDespejando: $$n_B = n_A \\times \\frac{\\text{coef}_B}{\\text{coef}_A}$$\nEjemplo: $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, coef H₂=2, coef H₂O=2 → $n_{H_2O} = 2 \\times \\frac{2}{2} = 2$ mol de H₂O."
      },
      {
        "badge": "3️⃣ Paso clave: moles a gramos",
        "title": "Convertir moles de B a gramos de B usando la masa molar $M_B$",
        "detail": "La masa molar $M_B$ es la masa de 1 mol de sustancia B (en g/mol).\nPara pasar de moles a gramos: $$m_B = n_B \\times M_B$$\nEjemplo: 2 mol de H₂O (M = 18 g/mol) → $m_B = 2 \\times 18 = 36$ g de H₂O."
      },
      {
        "badge": "4️⃣ Regla de Oro",
        "title": "El puente completo: $\\text{g A} \\to \\text{mol A} \\to \\text{mol B} \\to \\text{g B}$",
        "detail": "Nunca compares gramos directamente con coeficientes.\nSigue siempre este orden vertical:\n1) $\\text{g A} \\div M_A = \\text{mol A}$\n2) $\\text{mol A} \\times \\frac{\\text{coef}_B}{\\text{coef}_A} = \\text{mol B}$\n3) $\\text{mol B} \\times M_B = \\text{g B}$\nEn una sola línea: $$\\text{g B} = \\text{g A} \\times \\frac{1}{M_A} \\times \\frac{\\text{coef}_B}{\\text{coef}_A} \\times M_B$$"
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "De gramos de hidrógeno a gramos de agua",
        "problemLatex": "En la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, ¿cuántos gramos de H₂O se producen a partir de 4 g de H₂? (Masas molares: H₂ = 2 g/mol, H₂O = 18 g/mol)",
        "stepsLatex": [
          "Paso 1: Convertir gramos de H₂ a moles de H₂: $n_{H_2} = \\frac{4\\,\\text{g}}{2\\,\\text{g/mol}} = 2\\,\\text{mol}$",
          "Paso 2: Usar la proporción mol–mol de la ecuación: $\\frac{n_{H_2O}}{n_{H_2}} = \\frac{2}{2} = 1$ → $n_{H_2O} = 2\\,\\text{mol}$",
          "Paso 3: Convertir moles de H₂O a gramos: $m_{H_2O} = 2\\,\\text{mol} \\times 18\\,\\text{g/mol} = 36\\,\\text{g}$"
        ],
        "finalAnswerLatex": "$36\\,\\text{g de H}_2\\text{O}$"
      },
      {
        "level": "EXAMEN",
        "title": "Cálculo con reactivo limitante y rendimiento",
        "problemLatex": "Para la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, si mezclamos 4 g de H₂ con 20 g de O₂, ¿cuántos gramos de H₂O se forman como máximo? (Masas molares: H₂=2 g/mol, O₂=32 g/mol, H₂O=18 g/mol). Además, si el rendimiento es del 90%, ¿cuántos gramos se obtienen realmente?",
        "stepsLatex": [
          "Paso 1: Convertir ambos reactivos a moles: $n_{H_2} = \\frac{4}{2} = 2\\,\\text{mol}$; $n_{O_2} = \\frac{20}{32} = 0.625\\,\\text{mol}$",
          "Paso 2: Determinar reactivo limitante. La ecuación pide 2 mol H₂ por cada 1 mol O₂. Para 2 mol H₂ se necesitan 1 mol O₂, pero solo hay 0.625 mol O₂ → O₂ es limitante.",
          "Paso 3: Calcular moles de H₂O producidos a partir del limitante: $n_{H_2O} = 0.625\\,\\text{mol O}_2 \\times \\frac{2\\,\\text{mol H}_2\\text{O}}{1\\,\\text{mol O}_2} = 1.25\\,\\text{mol H}_2\\text{O}$",
          "Paso 4: Convertir moles de H₂O a gramos: $m_{H_2O} = 1.25\\,\\text{mol} \\times 18\\,\\text{g/mol} = 22.5\\,\\text{g}$ (rendimiento teórico)",
          "Paso 5: Aplicar rendimiento del 90%: $m_{\\text{real}} = 22.5\\,\\text{g} \\times 0.90 = 20.25\\,\\text{g}$"
        ],
        "finalAnswerLatex": "$20.25\\,\\text{g de H}_2\\text{O}$ (rendimiento real)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: multiplicar gramos por coeficientes",
      "wrongLatex": "Para $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, con 4 g de H₂, incorrectamente: $4\\,\\text{g H}_2 \\times 2 = 8\\,\\text{g H}_2\\text{O}$ (¡mal!)",
      "rightTitle": "Forma correcta: pasar por moles",
      "rightLatex": "$4\\,\\text{g H}_2 \\div 2\\,\\text{g/mol} = 2\\,\\text{mol H}_2$; $2\\,\\text{mol H}_2 \\times \\frac{2}{2} = 2\\,\\text{mol H}_2\\text{O}$; $2\\,\\text{mol} \\times 18\\,\\text{g/mol} = 36\\,\\text{g H}_2\\text{O}$",
      "whyItHappens": "Es común pensar que los coeficientes de la ecuación se aplican directamente a los gramos, pero los coeficientes son moles. Para evitar el error, recuerda siempre la regla de oro: primero convierte gramos a moles, luego usa la proporción molar, y finalmente convierte moles a gramos."
    },
    "miniCheck": {
      "prompt": "⚡ En la reacción $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, si tienes 8 g de H₂ (M=2 g/mol), ¿cuántos moles de H₂O se forman?",
      "options": [
        "2 mol",
        "4 mol",
        "8 mol"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! 8 g de H₂ son 4 mol de H₂; la proporción 2:2 indica que se forman 4 mol de H₂O.",
      "retryFeedback": "Casi. Primero convierte 8 g de H₂ a moles dividiendo entre 2 g/mol. Luego usa la proporción de la ecuación: 2 mol H₂ producen 2 mol H₂O."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si en la misma reacción se producen 3 mol de H₂O, ¿cuántos gramos de H₂ se consumieron? (M H₂=2 g/mol)",
        "options": [
          "3 g",
          "6 g",
          "12 g"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! 3 mol de H₂O requieren 3 mol de H₂ (proporción 2:2), y 3 mol × 2 g/mol = 6 g de H₂.",
        "retryFeedback": "Revisa la proporción: por cada 2 mol de H₂O se consumen 2 mol de H₂. Luego convierte moles de H₂ a gramos."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el puente gramo–gramo.",
      "¡Muy bien! Ahora puedes calcular recetas químicas como un chef.",
      "¡Genial! La estequiometría ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "Tranquilo, repasa la regla de oro: gramos → moles → moles → gramos.",
      "No te preocupes, revisa los pasos y verás que es más fácil de lo que parece."
    ]
  },
  "tema-niv-qui-reactivo-limitante": {
    "topicId": "tema-niv-qui-reactivo-limitante",
    "realWorldHook": "Cuando preparas refresco de maracuyá en Bolivia, si tienes 10 cucharadas de azúcar y solo 3 de maracuyá, solo podrás hacer 3 vasos de refresco (el maracuyá se acaba primero). En química pasa lo mismo: en una reacción, el reactivo que se agota primero decide cuánto producto se forma. ¡Aprende a descubrir quién es el limitante!",
    "comic": {
      "mateoAsk": "Profe, si tengo 2 mol de H₂ y 5 mol de O₂, ¿por qué el H₂ es el limitante si hay menos moles de H₂? ¿No debería ser el que tiene menos cantidad?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: para formar agua necesitas 2 mol de H₂ por cada 1 mol de O₂. Con 2 mol de H₂ alcanza para 1 receta (2/2 = 1), mientras que con 5 mol de O₂ alcanzas para 5 recetas (5/1 = 5). El H₂ se acaba primero porque solo te da para 1 receta, aunque tenga menos moles. ¡Es como hacer hot dogs: si tienes 10 panes y 3 salchichas, solo haces 3 hot dogs y sobran 7 panes!",
      "mateoAha": "¡Ah! Entonces no importa solo la cantidad, sino para cuántas recetas alcanza cada uno. El que da menos recetas es el limitante."
    },
    "visualDiagramUrl": "svg://bar-chart?bars=H2(2/2):1,O2(5/1):5&title=RECETAS+POSIBLES",
    "visualDiagramCaption": "Reactivo limitante: 2 mol de H₂ alcanzan para 1 receta y 5 mol de O₂ para 5; H₂ se acaba primero.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la receta",
        "title": "La ecuación química es como una receta de cocina",
        "detail": "En una reacción química, los coeficientes te dicen en qué proporción se combinan los reactivos.\nPor ejemplo: $2\\text{H}_2 + 1\\text{O}_2 \\to 2\\text{H}_2\\text{O}$ significa que necesitas **2 mol de H₂** por cada **1 mol de O₂** para formar agua.\nEs como una receta: 2 panes + 1 salchicha → 1 hot dog."
      },
      {
        "badge": "2️⃣ Paso clave: Calcular recetas posibles",
        "title": "Divide los moles disponibles entre su coeficiente",
        "detail": "Para cada reactivo, calcula cuántas veces puedes hacer la receta:\n$\\text{Recetas con H}_2 = \\frac{2\\text{ mol H}_2}{2} = 1$\n$\\text{Recetas con O}_2 = \\frac{5\\text{ mol O}_2}{1} = 5$\nEl resultado menor te dice cuál reactivo se acaba primero."
      },
      {
        "badge": "3️⃣ Paso clave: Identificar el limitante",
        "title": "El reactivo limitante es el que da menos recetas",
        "detail": "Compara los resultados: 1 receta con H₂ y 5 recetas con O₂.\nEl menor es 1, que corresponde al **H₂**.\nPor lo tanto, el **H₂ es el reactivo limitante** y el O₂ está en exceso."
      },
      {
        "badge": "4️⃣ Paso clave: Calcular el producto",
        "title": "El limitante decide cuánto producto se forma",
        "detail": "Usa el reactivo limitante para calcular la cantidad de producto:\n$\\text{Moles de H}_2\\text{O} = 1\\text{ receta} \\times 2\\text{ mol H}_2\\text{O} = 2\\text{ mol H}_2\\text{O}$\nAunque sobre O₂, no se puede formar más agua porque el H₂ ya se agotó."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Hallar el reactivo limitante con moles y coeficientes",
        "problemLatex": "En $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$, tienes $2\\text{ mol}$ de $\\text{H}_2$ y $5\\text{ mol}$ de $\\text{O}_2$. ¿Cuál es el reactivo limitante?",
        "stepsLatex": [
          "Calculamos cuántas recetas alcanza para $\\text{H}_2$: $\\frac{2}{2} = 1\\text{ receta}$",
          "Calculamos cuántas recetas alcanza para $\\text{O}_2$: $\\frac{5}{1} = 5\\text{ recetas}$",
          "Comparamos: $1 < 5$, así que $\\text{H}_2$ se acaba primero."
        ],
        "finalAnswerLatex": "$\\text{H}_2$ es el reactivo limitante ($1\\text{ receta}$)"
      },
      {
        "level": "EXAMEN",
        "title": "Reactivo limitante y moles de producto formado",
        "problemLatex": "En $\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$, reaccionan $3\\text{ mol}$ de $\\text{N}_2$ con $6\\text{ mol}$ de $\\text{H}_2$. ¿Cuántos moles de $\\text{NH}_3$ se forman?",
        "stepsLatex": [
          "Recetas para $\\text{N}_2$: $\\frac{3}{1} = 3\\text{ recetas}$",
          "Recetas para $\\text{H}_2$: $\\frac{6}{3} = 2\\text{ recetas}$",
          "El menor es $2$, así que $\\text{H}_2$ es el reactivo limitante.",
          "Calculamos el producto con el limitante: $n_{\\text{NH}_3} = 6 \\times \\frac{2}{3} = 4\\text{ mol}$"
        ],
        "finalAnswerLatex": "$4\\text{ mol}$ de $\\text{NH}_3$ (limitante: $\\text{H}_2$)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: elegir el de menor número de moles sin dividir",
      "wrongLatex": "En $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ con $2\\text{ mol H}_2$ y $5\\text{ mol O}_2$, creer que el $\\text{H}_2$ es el limitante solo porque $2 < 5$.",
      "rightTitle": "Forma correcta: dividir entre el coeficiente",
      "rightLatex": "Calcular recetas: $\\text{H}_2: \\frac{2}{2}=1$; $\\text{O}_2: \\frac{5}{1}=5$. El menor es 1, entonces $\\text{H}_2$ es el limitante. (En este caso coincide, pero no siempre).",
      "whyItHappens": "Es fácil pensar que el que tiene menos moles se acaba primero, pero los coeficientes indican cuántos moles se necesitan por receta. Siempre divide entre el coeficiente para comparar correctamente."
    },
    "miniCheck": {
      "prompt": "⚡ En la reacción $\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$, si tienes $2\\text{ mol N}_2$ y $5\\text{ mol H}_2$, ¿cuál es el reactivo limitante?",
      "options": [
        "$\\text{N}_2$",
        "$\\text{H}_2$",
        "No se puede saber"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Dividiste: $\\text{N}_2: 2/1=2$; $\\text{H}_2: 5/3 \\approx 1.67$. El menor es 1.67, así que $\\text{H}_2$ es el limitante.",
      "retryFeedback": "Casi. Recuerda dividir los moles disponibles entre el coeficiente de la ecuación. Para $\\text{N}_2$: $2/1=2$; para $\\text{H}_2$: $5/3 \\approx 1.67$. El menor es el limitante."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En $2\\text{Al} + 3\\text{Cl}_2 \\to 2\\text{AlCl}_3$, si tienes $4\\text{ mol Al}$ y $9\\text{ mol Cl}_2$, ¿cuántas recetas se pueden hacer según el reactivo limitante?",
        "options": [
          "2 recetas",
          "3 recetas",
          "4 recetas"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Exacto! $\\text{Al}: 4/2=2$; $\\text{Cl}_2: 9/3=3$. El menor es $2$, así que el aluminio limita la reacción a $2$ recetas.",
        "retryFeedback": "Vuelve a calcular: $\\text{Al}: 4/2=2$; $\\text{Cl}_2: 9/3=3$. El limitante da 2 recetas. La respuesta correcta es 2 recetas."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas el reactivo limitante.",
      "¡Eres un crack de las recetas químicas!",
      "¡Perfecto! Ahora sabes quién se acaba primero."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el paso de dividir entre el coeficiente.",
      "¡Tú puedes! Recuerda: el limitante da menos recetas."
    ]
  },
  "tema-niv-qui-soluto-solvente": {
    "topicId": "tema-niv-qui-soluto-solvente",
    "realWorldHook": "Cuando preparas un refresco de sobre en casa, el azúcar y el saborizante son el soluto y el agua es el solvente. En las farmacias de Bolivia, las cremas y jarabes también son mezclas donde se calcula el porcentaje en masa para saber cuánto medicamento hay. ¡Aprender esto te ayuda a entender las etiquetas de los productos!",
    "comic": {
      "mateoAsk": "Profe, si mezclo 20 g de sal con 80 g de agua, ¿el porcentaje de sal es 20% o 80%? Me confundo con qué masa usar.",
      "profeExplain": "Mateo, mira el gráfico: tienes 20 g de sal (soluto) y 80 g de agua (solvente). La solución total pesa 100 g. El porcentaje en masa es la parte de sal entre el TOTAL, multiplicado por 100: $$\\%\\text{ m/m} = \\frac{20}{100} \\times 100 = 20\\%$$. ¡Así que hay 20% de sal!",
      "mateoAha": "¡Ah! Entonces siempre divido entre la masa total de la mezcla, no solo entre el agua. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://bar-chart?bars=Sal:20,Agua:80&title=SOLUCION+TOTAL+100g",
    "visualDiagramCaption": "Porcentaje en masa: 20 g de sal + 80 g de agua = 100 g de solución total (20 % m/m).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Identifica soluto y solvente",
        "title": "Soluto = lo que se disuelve (menor cantidad) y solvente = lo que disuelve (mayor cantidad)",
        "detail": "En una mezcla, el **soluto** es la sustancia que se disuelve y generalmente está en menor cantidad, como el azúcar o la sal.\nEl **solvente** es la sustancia que disuelve al soluto y suele estar en mayor cantidad, como el agua.\nPor ejemplo, en un té dulce, el azúcar es el soluto y el agua es el solvente."
      },
      {
        "badge": "2️⃣ Calcula la masa total de la solución",
        "title": "$m_{\\text{solución}} = m_{\\text{soluto}} + m_{\\text{solvente}}$",
        "detail": "La **masa de la solución** es la suma de la masa del soluto más la masa del solvente.\nSi tienes $20\\text{ g}$ de sal y $80\\text{ g}$ de agua, entonces:\n$$m_{\\text{solución}} = 20\\text{ g} + 80\\text{ g} = 100\\text{ g}$$"
      },
      {
        "badge": "3️⃣ Aplica la fórmula del porcentaje en masa",
        "title": "$\\%\\text{ m/m} = \\frac{m_{\\text{soluto}}}{m_{\\text{solución}}} \\times 100$",
        "detail": "El **porcentaje en masa** indica cuántos gramos de soluto hay en cada 100 gramos de solución.\nSe calcula dividiendo la masa del soluto entre la masa total de la solución y multiplicando por 100.\nPara nuestro ejemplo:\n$$\\%\\text{ m/m} = \\frac{20}{100} \\times 100 = 20\\%$$"
      },
      {
        "badge": "4️⃣ Interpreta el resultado",
        "title": "El resultado significa que hay $20\\text{ g}$ de soluto en cada $100\\text{ g}$ de solución",
        "detail": "Un porcentaje en masa de $20\\%$ quiere decir que si tomas $100\\text{ g}$ de la mezcla, $20\\text{ g}$ son de sal y $80\\text{ g}$ son de agua.\nEs como decir que de cada 100 partes de mezcla, 20 son de soluto."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular % m/m con azúcar y agua",
        "problemLatex": "Se disuelven $15\\text{ g}$ de azúcar en $85\\text{ g}$ de agua. ¿Cuál es el porcentaje en masa de azúcar?",
        "stepsLatex": [
          "Paso 1: Identificar soluto y solvente. Soluto = azúcar ($15\\text{ g}$), solvente = agua ($85\\text{ g}$).",
          "Paso 2: Calcular masa total de la solución: $m_{\\text{solución}} = 15\\text{ g} + 85\\text{ g} = 100\\text{ g}$.",
          "Paso 3: Aplicar la fórmula: $\\%\\text{ m/m} = \\frac{15}{100} \\times 100 = 15\\%$."
        ],
        "finalAnswerLatex": "$\\%\\text{ m/m} = 15\\%$"
      },
      {
        "level": "EXAMEN",
        "title": "Porcentaje en masa con solución ya preparada",
        "problemLatex": "Una solución de sal en agua tiene una masa total de $250\\text{ g}$ y contiene $50\\text{ g}$ de sal. ¿Cuál es el porcentaje en masa de sal?",
        "stepsLatex": [
          "Paso 1: Reconocer que la masa total de la solución es $250\\text{ g}$ y la masa del soluto (sal) es $50\\text{ g}$.",
          "Paso 2: Aplicar la fórmula directamente: $\\%\\text{ m/m} = \\frac{50}{250} \\times 100$.",
          "Paso 3: Calcular: $\\frac{50}{250} = 0.2$, entonces $0.2 \\times 100 = 20\\%$."
        ],
        "finalAnswerLatex": "$\\%\\text{ m/m} = 20\\%$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: dividir entre la masa del solvente",
      "wrongLatex": "Si tienes $20\\text{ g}$ de sal y $80\\text{ g}$ de agua, calcular $\\frac{20}{80} \\times 100 = 25\\%$ (incorrecto).",
      "rightTitle": "Forma correcta: dividir entre la masa total de la solución",
      "rightLatex": "La masa total es $20\\text{ g} + 80\\text{ g} = 100\\text{ g}$, entonces $\\frac{20}{100} \\times 100 = 20\\%$.",
      "whyItHappens": "Es común confundir la masa del solvente con la masa total. Recuerda que el porcentaje en masa se refiere a la solución completa, no solo al solvente. Siempre suma soluto y solvente para obtener la masa total."
    },
    "miniCheck": {
      "prompt": "⚡ Si disuelves $10\\text{ g}$ de sal en $90\\text{ g}$ de agua, ¿cuál es el porcentaje en masa de sal?",
      "options": [
        "$10\\%$",
        "$11.1\\%$",
        "$90\\%$"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Correcto! La masa total es $10 + 90 = 100\\text{ g}$, entonces $\\frac{10}{100} \\times 100 = 10\\%$.",
      "retryFeedback": "Casi. Recuerda que debes dividir entre la masa total de la solución, que es $10\\text{ g} + 90\\text{ g} = 100\\text{ g}$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Una solución tiene $30\\text{ g}$ de soluto y $120\\text{ g}$ de solvente. ¿Cuál es el porcentaje en masa del soluto?",
        "options": [
          "$20\\%$",
          "$25\\%$",
          "$30\\%$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La masa total es $30 + 120 = 150\\text{ g}$, entonces $\\frac{30}{150} \\times 100 = 20\\%$.",
        "retryFeedback": "Pista: primero suma $30\\text{ g} + 120\\text{ g} = 150\\text{ g}$ de solución total, luego divide $30/150$ y multiplica por 100."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas el porcentaje en masa.",
      "¡Genial! Ahora puedes calcular mezclas como un químico.",
      "¡Muy bien! Sigue así, la química es divertida."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentarlo.",
      "Tranquilo, es común confundirse. Recuerda usar la masa total de la solución."
    ]
  },
  "tema-niv-quim-soluciones": {
    "topicId": "tema-niv-quim-soluciones",
    "realWorldHook": "Cuando preparas un refresco con jugo en polvo, si echas más cucharadas en el mismo vaso de agua, queda más dulce y concentrado. En Bolivia, los químicos y estudiantes usan la molaridad para saber exactamente cuánto soluto hay en una solución, por ejemplo al preparar suero oral o al analizar la acidez de un refresco.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el examen me piden convertir los mililitros a litros? Si tengo 500 mL, ¿no puedo usar ese número directamente en la fórmula?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira, la molaridad mide cuántos moles de soluto hay en cada litro de solución. Es como medir cuántas cucharadas de café hay en una taza de agua: si la taza es de 0.5 L, no puedes decir que tienes 500 cucharadas por litro. En el gráfico vemos: 2 moles disueltos en 500 mL, que son 0.5 L. Entonces M = 2 ÷ 0.5 = 4 M. ¡Eso significa 4 moles por cada litro!",
      "mateoAha": "¡Ah! Entonces primero convierto los mL a L y luego divido. ¡Así de fácil!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=density&a=2+mol&b=0.5+L&c=M+%3D+4+M",
    "visualDiagramCaption": "Molaridad: 2 moles disueltos en 500 mL (0.5 L) dan una concentración M = 2 ÷ 0.5 = 4 M.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la fórmula",
        "title": "Molaridad = moles de soluto / volumen de solución en litros",
        "detail": "La fórmula es: $$M = \\frac{n}{V(\\text{L})}$$\n**n** son los moles de soluto (la sustancia que se disuelve).\n**V** es el volumen de la solución en litros (L).\n**M** es la molaridad, se lee 'molar' y se escribe con una M mayúscula."
      },
      {
        "badge": "2️⃣ Paso clave: Convertir mL a L",
        "title": "Si el volumen está en mililitros, divide entre 1000",
        "detail": "Para pasar de mL a L usamos: $$1\\text{ L} = 1000\\text{ mL}$$\nEntonces, si tienes 500 mL, divides: $$500 \\div 1000 = 0.5\\text{ L}$$\n**Siempre** usa litros en la fórmula."
      },
      {
        "badge": "3️⃣ Paso clave: Calcular la molaridad",
        "title": "Divide los moles entre los litros",
        "detail": "Con los datos listos, aplica la fórmula:\n$$M = \\frac{n}{V(\\text{L})}$$\nPor ejemplo, si tienes 2 mol en 0.5 L:\n$$M = \\frac{2}{0.5} = 4\\text{ M}$$\nEl resultado se lee '4 molar'."
      },
      {
        "badge": "4️⃣ Paso clave: Interpretar el resultado",
        "title": "¿Qué significa 4 M?",
        "detail": "Significa que hay **4 moles de soluto** disueltos en **cada litro de solución**.\nSi tuvieras 2 litros, habría 8 moles; si tuvieras medio litro, habría 2 moles.\nLa molaridad nos dice qué tan 'cargada' está la solución."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular molaridad con volumen en litros",
        "problemLatex": "Se disuelven $3\\text{ mol}$ de sal en $2\\text{ L}$ de solución. ¿Cuál es la molaridad?",
        "stepsLatex": [
          "Identificar datos: $n = 3\\text{ mol}$, $V = 2\\text{ L}$.",
          "Aplicar la fórmula: $M = \\frac{n}{V} = \\frac{3}{2}$.",
          "Calcular: $M = 1.5\\text{ M}$."
        ],
        "finalAnswerLatex": "$M = 1.5\\text{ M}$"
      },
      {
        "level": "EXAMEN",
        "title": "Molaridad con volumen en mL y conversión",
        "problemLatex": "Se disuelven $0.5\\text{ mol}$ de glucosa en $250\\text{ mL}$ de solución. Calcula la molaridad.",
        "stepsLatex": [
          "Convertir volumen: $250\\text{ mL} = 250 \\div 1000 = 0.25\\text{ L}$.",
          "Aplicar la fórmula: $M = \\frac{0.5}{0.25}$.",
          "Calcular: $M = 2\\text{ M}$."
        ],
        "finalAnswerLatex": "$M = 2\\text{ M}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar mL sin convertir",
      "wrongLatex": "$M = \\frac{2}{500} = 0.004\\text{ M}$ (incorrecto)",
      "rightTitle": "Forma correcta: convertir a L primero",
      "rightLatex": "$500\\text{ mL} = 0.5\\text{ L}$; $M = \\frac{2}{0.5} = 4\\text{ M}$",
      "whyItHappens": "Es común olvidar que la fórmula requiere litros. Para evitarlo, siempre revisa las unidades: si el volumen está en mL, conviértelo a L antes de dividir."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la molaridad si tienes $1\\text{ mol}$ de soluto en $500\\text{ mL}$ de solución?",
      "options": [
        "$0.5\\text{ M}$",
        "$2\\text{ M}$",
        "$500\\text{ M}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! Convertiste $500\\text{ mL}$ a $0.5\\text{ L}$ y dividiste $1 \\div 0.5 = 2\\text{ M}$.",
      "retryFeedback": "Pista: primero convierte $500\\text{ mL}$ a litros. Luego divide $1\\text{ mol}$ entre ese volumen en litros."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si tienes $0.25\\text{ mol}$ en $100\\text{ mL}$, ¿cuál es la molaridad?",
        "options": [
          "$0.25\\text{ M}$",
          "$2.5\\text{ M}$",
          "$25\\text{ M}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $100\\text{ mL} = 0.1\\text{ L}$, entonces $M = 0.25 \\div 0.1 = 2.5\\text{ M}$.",
        "retryFeedback": "Recuerda: $100\\text{ mL}$ son $0.1\\text{ L}$. Divide $0.25$ entre $0.1$."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la molaridad.",
      "¡Eres un crack de las soluciones!",
      "¡Sigue así, químico experto!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la conversión de mL a L.",
      "Tranquilo, vuelve a intentarlo con calma."
    ]
  },
  "tema-niv-qui-diluciones": {
    "topicId": "tema-niv-qui-diluciones",
    "realWorldHook": "Cuando preparas un refresco de sobre en Bolivia, si le agregas más agua de la que pide el sobre, el sabor se vuelve más suave. Lo mismo pasa en el laboratorio cuando diluyes un ácido fuerte o cuando mezclas un jugo concentrado con agua: la cantidad de soluto no cambia, solo el volumen.",
    "comic": {
      "mateoAsk": "Profe, si agrego agua a una solución, ¿la concentración sube o baja? Yo pensaba que al agregar más líquido había más sustancia.",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que tienes un refresco concentrado: si le agregas agua, el sabor se hace más suave, ¿verdad? Eso es porque la misma cantidad de azúcar (soluto) ahora está repartida en más volumen. En química, la cantidad de soluto no cambia al agregar agua, solo aumenta el volumen total. Por eso la concentración baja. En el gráfico ves que 2 L de solución 6 M se diluyen hasta 4 L, y la concentración final es C₂ = 3 M. La regla es C₁ · V₁ = C₂ · V₂, donde C es concentración y V es volumen. Así que al duplicar el volumen, la concentración se reduce a la mitad.",
      "mateoAha": "¡Ah! Entonces si duplico el volumen, la concentración se hace la mitad. ¡Tiene sentido!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=6M+%C2%B7+2L&right=C2+%C2%B7+4L&hint=C2+%3D+3+M",
    "visualDiagramCaption": "Dilución: 2 L de solución 6 M diluidos con agua hasta 4 L bajan su concentración a C₂ = 3 M.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender qué es diluir",
        "title": "Diluir es agregar solvente (agua) sin agregar más soluto",
        "detail": "Cuando diluyes, la cantidad de soluto (como azúcar o sal) se mantiene igual.\nLo que cambia es el volumen total de la solución: ahora hay más líquido.\nPor eso la concentración (soluto por volumen) baja."
      },
      {
        "badge": "2️⃣ Paso clave: La regla de oro",
        "title": "$C_1 \\cdot V_1 = C_2 \\cdot V_2$",
        "detail": "Esta fórmula dice que la cantidad de soluto antes y después es la misma.\n$C_1$ y $V_1$ son la concentración y volumen iniciales.\n$C_2$ y $V_2$ son la concentración y volumen finales.\nSolo sirve para diluciones (agregar solvente)."
      },
      {
        "badge": "3️⃣ Paso clave: Despejar la incógnita",
        "title": "Si buscas $C_2$, despeja: $C_2 = \\frac{C_1 \\cdot V_1}{V_2}$",
        "detail": "Multiplica concentración inicial por volumen inicial.\nDivide ese resultado entre el volumen final.\nAsí obtienes la nueva concentración."
      },
      {
        "badge": "4️⃣ Paso clave: Verificar unidades",
        "title": "Las unidades de volumen deben ser iguales",
        "detail": "Si $V_1$ está en litros, $V_2$ también debe estar en litros.\nSi no, convierte antes de usar la fórmula.\nLa concentración puede estar en M (molar) o en otras unidades, pero debe ser consistente."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular la nueva concentración al agregar agua",
        "problemLatex": "Tienes $2\\text{ L}$ de solución $6\\text{ M}$ y agregas agua hasta llegar a $4\\text{ L}$. ¿Cuál es la nueva concentración $C_2$?",
        "stepsLatex": [
          "Anotamos los datos: $C_1 = 6\\text{ M}$, $V_1 = 2\\text{ L}$, $V_2 = 4\\text{ L}$",
          "Aplicamos $C_1 \\cdot V_1 = C_2 \\cdot V_2 \\implies 6 \\cdot 2 = C_2 \\cdot 4$",
          "Despejamos $C_2$: $C_2 = \\frac{12}{4} = 3\\text{ M}$"
        ],
        "finalAnswerLatex": "$C_2 = 3\\text{ M}$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular el volumen final necesario para diluir",
        "problemLatex": "¿A qué volumen final ($V_2$) debes diluir $200\\text{ mL}$ de solución $5\\text{ M}$ para obtener una solución $2\\text{ M}$?",
        "stepsLatex": [
          "Anotamos los datos: $C_1 = 5\\text{ M}$, $V_1 = 200\\text{ mL}$, $C_2 = 2\\text{ M}$",
          "Despejamos $V_2 = \\frac{C_1 \\cdot V_1}{C_2}$",
          "Calculamos: $V_2 = \\frac{5 \\cdot 200}{2} = \\frac{1000}{2} = 500\\text{ mL}$"
        ],
        "finalAnswerLatex": "$V_2 = 500\\text{ mL}$ (se agregaron $300\\text{ mL}$ de agua)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: pensar que la concentración sube al agregar agua",
      "wrongLatex": "Si a $2\\text{ L}$ de $6\\text{ M}$ le agregas agua hasta $4\\text{ L}$, creer que $C_2 = 12\\text{ M}$ (multiplicar en vez de dividir).",
      "rightTitle": "Forma correcta: usar la fórmula y despejar",
      "rightLatex": "$C_2 = \\frac{C_1 \\cdot V_1}{V_2} = \\frac{6 \\cdot 2}{4} = 3\\text{ M}$",
      "whyItHappens": "A veces confundimos que más volumen significa más concentración, pero en realidad al agregar agua el soluto se reparte en más líquido, así que la concentración baja. Siempre usa la fórmula y verifica que el resultado sea menor que la concentración inicial si agregaste agua."
    },
    "miniCheck": {
      "prompt": "⚡ Si tienes $1\\text{ L}$ de solución $2\\text{ M}$ y agregas agua hasta $2\\text{ L}$, ¿qué pasa con la concentración?",
      "options": [
        "Aumenta al doble",
        "Se mantiene igual",
        "Disminuye a la mitad"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! Al duplicar el volumen, la concentración se reduce a la mitad: $C_2 = 1\\text{ M}$.",
      "retryFeedback": "Pista: la cantidad de soluto no cambia, pero el volumen aumenta, así que la concentración baja. Usa $C_1 V_1 = C_2 V_2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál es la concentración final si diluyes $100\\text{ mL}$ de solución $5\\text{ M}$ a $500\\text{ mL}$?",
        "options": [
          "$1\\text{ M}$",
          "$0.5\\text{ M}$",
          "$25\\text{ M}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $C_2 = \\frac{5 \\cdot 100}{500} = 1\\text{ M}$.",
        "retryFeedback": "Recuerda: $C_2 = \\frac{C_1 V_1}{V_2}$. Sustituye $C_1=5$, $V_1=100$, $V_2=500$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas las diluciones.",
      "¡Eres un experto diluyendo soluciones!",
      "¡Perfecto! La concentración ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la fórmula y vuelve a intentarlo.",
      "Casi lo tienes, recuerda que al agregar agua la concentración baja."
    ]
  },
  "tema-niv-qui-boyle": {
    "topicId": "tema-niv-qui-boyle",
    "realWorldHook": "Cuando inflas una llanta de bicicleta con la bomba, estás comprimiendo aire y aumentando su presión. También cuando respiras: tu diafragma baja, aumenta el volumen de tus pulmones y el aire entra solito. ¡La Ley de Boyle está en tu cuerpo y en tu bici!",
    "comic": {
      "mateoAsk": "Profe, si comprimo un gas, ¿por qué la presión sube en vez de bajar? Yo pensaba que al apretar, todo se hacía más pequeño y la presión disminuía...",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina una jeringa tapada como en la analogía Mashal: mientras más empujas el émbolo, el aire tiene menos espacio y choca más fuerte contra las paredes. En el gráfico vemos: $P_1 = 2\\text{ atm}$ y $V_1 = 6\\text{ L}$ se comprime a $V_2 = 3\\text{ L}$. Aplicamos $P_1 \\cdot V_1 = P_2 \\cdot V_2$: $2 \\times 6 = P_2 \\times 3$, entonces $P_2 = \\frac{12}{3} = 4\\text{ atm}$. ¡La presión se duplicó!",
      "mateoAha": "¡Ah! Entonces al reducir el volumen a la mitad, la presión se duplica. ¡Es una relación inversa!"
    },
    "visualDiagramUrl": "svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm",
    "visualDiagramCaption": "Ley de Boyle: comprimir un gas de 6 L a 3 L duplica su presión de 2 atm a 4 atm.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La regla de oro",
        "title": "Ley de Boyle: $P_1 \\cdot V_1 = P_2 \\cdot V_2$ (a temperatura constante)",
        "detail": "Esta fórmula dice que el producto de presión por volumen siempre es el mismo si la temperatura no cambia.\n**Presión** es la fuerza que ejerce el gas sobre las paredes (se mide en atmósferas, atm).\n**Volumen** es el espacio que ocupa el gas (se mide en litros, L).\nSi multiplicas $P_1$ por $V_1$, obtienes una constante que también debe ser igual a $P_2$ por $V_2$."
      },
      {
        "badge": "2️⃣ Paso clave: Relación inversa",
        "title": "Si el volumen baja, la presión sube (y viceversa)",
        "detail": "Porque $P \\cdot V = \\text{constante}$, si una magnitud se reduce a la mitad, la otra se duplica.\nEjemplo: si $V$ pasa de $6\\text{ L}$ a $3\\text{ L}$ (se divide entre 2), entonces $P$ se multiplica por 2.\nEsto solo ocurre si la temperatura se mantiene fija."
      },
      {
        "badge": "3️⃣ Paso clave: Despejar la incógnita",
        "title": "Para encontrar $P_2$: $P_2 = \\frac{P_1 \\cdot V_1}{V_2}$",
        "detail": "Si conoces $P_1$, $V_1$ y $V_2$, despejas $P_2$ dividiendo ambos lados entre $V_2$.\nSustituye los valores y calcula.\nSiempre verifica que las unidades sean compatibles (por ejemplo, ambas presiones en atm y volúmenes en L)."
      },
      {
        "badge": "4️⃣ Paso clave: Unidades y trampas",
        "title": "¡Cuidado con las unidades y la regla de tres directa!",
        "detail": "La Ley de Boyle usa presión absoluta (atm, Pa, etc.) y volumen en litros o metros cúbicos.\nNo uses regla de tres directa: si comprimes, la presión sube, no baja.\nEjemplo correcto: $2\\text{ atm} \\times 6\\text{ L} = 12$; luego $12 / 3\\text{ L} = 4\\text{ atm}$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Compresión sencilla",
        "problemLatex": "Un gas ocupa $4\\text{ L}$ a $1\\text{ atm}$. Si se comprime a $2\\text{ L}$ manteniendo la temperatura, ¿cuál es la nueva presión?",
        "stepsLatex": [
          "Datos: $P_1 = 1\\text{ atm}$, $V_1 = 4\\text{ L}$, $V_2 = 2\\text{ L}$.",
          "Fórmula: $P_1 \\cdot V_1 = P_2 \\cdot V_2$.",
          "Despejar: $P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{1 \\times 4}{2}$.",
          "Calcular: $P_2 = \\frac{4}{2} = 2\\text{ atm}$."
        ],
        "finalAnswerLatex": "$P_2 = 2\\text{ atm}$"
      },
      {
        "level": "EXAMEN",
        "title": "Problema con trampa: expansión",
        "problemLatex": "Un globo contiene $3\\text{ L}$ de aire a $2\\text{ atm}$. Si el volumen aumenta a $6\\text{ L}$ sin cambiar la temperatura, ¿qué presión tendrá?",
        "stepsLatex": [
          "Datos: $P_1 = 2\\text{ atm}$, $V_1 = 3\\text{ L}$, $V_2 = 6\\text{ L}$.",
          "Fórmula: $P_1 \\cdot V_1 = P_2 \\cdot V_2$.",
          "Despejar: $P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{2 \\times 3}{6}$.",
          "Calcular: $P_2 = \\frac{6}{6} = 1\\text{ atm}$.",
          "Verificar: al duplicar el volumen, la presión se reduce a la mitad. ¡Correcto!"
        ],
        "finalAnswerLatex": "$P_2 = 1\\text{ atm}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: regla de tres directa",
      "wrongLatex": "Si $V$ baja de $6\\text{ L}$ a $3\\text{ L}$, la presión también baja: $P_2 = 2 \\times \\frac{3}{6} = 1\\text{ atm}$ (¡INCORRECTO!)",
      "rightTitle": "Forma correcta: relación inversa",
      "rightLatex": "$P_2 = \\frac{P_1 \\cdot V_1}{V_2} = \\frac{2 \\times 6}{3} = 4\\text{ atm}$",
      "whyItHappens": "Es fácil pensar que si el volumen disminuye, la presión también lo hace, como en una regla de tres directa. Pero en los gases, al reducir el espacio, las partículas chocan más seguido y con más fuerza, aumentando la presión. Para evitarlo, recuerda: $P$ y $V$ son inversamente proporcionales a temperatura constante."
    },
    "miniCheck": {
      "prompt": "⚡ Si comprimes un gas a la mitad de su volumen (temperatura constante), ¿qué pasa con su presión?",
      "options": [
        "Se duplica",
        "Se reduce a la mitad",
        "No cambia"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! Al reducir el volumen a la mitad, la presión se duplica porque $P \\cdot V$ se mantiene constante.",
      "retryFeedback": "Pista: recuerda la relación inversa: si una baja, la otra sube. Piensa en la jeringa tapada."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un gas a $3\\text{ atm}$ y $2\\text{ L}$ se expande a $4\\text{ L}$. ¿Cuál es la nueva presión?",
        "options": [
          "$1.5\\text{ atm}$",
          "$6\\text{ atm}$",
          "$2\\text{ atm}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! $P_2 = \\frac{3 \\times 2}{4} = 1.5\\text{ atm}$. La presión baja porque el volumen aumenta.",
        "retryFeedback": "Usa la fórmula: $P_2 = \\frac{P_1 \\cdot V_1}{V_2}$. Sustituye $3 \\times 2$ y divide entre $4$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la Ley de Boyle.",
      "¡Eres un experto en gases!",
      "¡Sigue así, la química es tu aliada!"
    ],
    "funErrorMessages": [
      "No te preocupes, revisa la relación inversa y vuelve a intentarlo.",
      "Casi lo tienes, recuerda que al comprimir, la presión sube."
    ]
  },
  "tema-niv-qui-charles": {
    "topicId": "tema-niv-qui-charles",
    "realWorldHook": "¿Alguna vez has visto que un globo se hace más grande cuando lo dejas al sol en el patio de tu casa? ¡Eso es la Ley de Charles en acción! También la usan los panaderos cuando el pan crece en el horno y los ingenieros que diseñan globos aerostáticos en Bolivia.",
    "comic": {
      "mateoAsk": "Profe, si caliento un globo, ¿por qué se hace más grande? ¿No debería encogerse?",
      "profeExplain": "¡Buena pregunta, Mateo! Imagina que las moléculas del gas son como niños jugando en un recreo. Cuando hace frío (temperatura baja), se mueven despacio y ocupan poco espacio. Pero cuando las calientas, como si les dieras un refresco con mucha azúcar, se ponen hyperactivas y empiezan a chocar más fuerte contra las paredes del globo, pidiendo más espacio. Por eso el volumen aumenta. En nuestro gráfico, si tenemos un gas a 300 K con volumen de 4 L y lo calentamos a 600 K (el doble), el volumen también se duplica a 8 L. ¡La proporción es directa!",
      "mateoAha": "¡Ah! Entonces al calentar, las moléculas se mueven más rápido y necesitan más espacio, por eso el globo se infla más. ¡Y si duplico la temperatura en Kelvin, duplico el volumen!"
    },
    "visualDiagramUrl": "svg://physics-thermal?mode=scales&c=4+L+(300K)&k=8+L+(600K)",
    "visualDiagramCaption": "Ley de Charles: al duplicar la temperatura de 300 K a 600 K, el volumen sube de 4 L a 8 L.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Entender la relación",
        "title": "A presión constante, volumen y temperatura (en Kelvin) son directamente proporcionales: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$",
        "detail": "Esto significa que si la temperatura en Kelvin aumenta, el volumen aumenta en la misma proporción.\n**Ejemplo:** Si $T$ se duplica, $V$ se duplica.\nPero cuidado: la temperatura debe estar en **Kelvin**, no en grados Celsius."
      },
      {
        "badge": "2️⃣ Paso clave: Convertir a Kelvin",
        "title": "Para usar la fórmula, convierte la temperatura a Kelvin: $T(\\text{K}) = T(^\\circ\\text{C}) + 273$",
        "detail": "Si te dan la temperatura en grados Celsius, súmale 273 para obtener Kelvin.\n**Ejemplo:** $27^\\circ\\text{C} + 273 = 300\\text{ K}$.\nSiempre usa Kelvin en la Ley de Charles."
      },
      {
        "badge": "3️⃣ Paso clave: Aplicar la fórmula",
        "title": "Despeja la incógnita y reemplaza los valores: $V_2 = \\frac{V_1 \\times T_2}{T_1}$",
        "detail": "Multiplica el volumen inicial por la temperatura final y divide entre la temperatura inicial.\n**Ejemplo:** $V_1 = 4\\text{ L}$, $T_1 = 300\\text{ K}$, $T_2 = 600\\text{ K}$.\n$V_2 = \\frac{4 \\times 600}{300} = 8\\text{ L}$."
      },
      {
        "badge": "4️⃣ Paso clave: Verificar la proporción",
        "title": "Comprueba que si la temperatura aumenta, el volumen también aumenta en la misma factor.",
        "detail": "En el ejemplo, la temperatura se duplicó (de 300 K a 600 K) y el volumen también se duplicó (de 4 L a 8 L).\n**Regla:** Si $T$ sube, $V$ sube; si $T$ baja, $V$ baja."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Ejercicio básico: Calcular volumen final",
        "problemLatex": "Un gas ocupa un volumen de $2\\text{ L}$ a $300\\text{ K}$. Si se calienta a $450\\text{ K}$ a presión constante, ¿cuál será su nuevo volumen?",
        "stepsLatex": [
          "Paso 1: Identificar datos: $V_1 = 2\\text{ L}$, $T_1 = 300\\text{ K}$, $T_2 = 450\\text{ K}$.",
          "Paso 2: Usar la fórmula: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.",
          "Paso 3: Despejar $V_2$: $V_2 = \\frac{V_1 \\times T_2}{T_1} = \\frac{2 \\times 450}{300}$.",
          "Paso 4: Calcular: $V_2 = \\frac{900}{300} = 3\\text{ L}$."
        ],
        "finalAnswerLatex": "$V_2 = 3\\text{ L}$"
      },
      {
        "level": "EXAMEN",
        "title": "Ejercicio nivel examen: Con conversión de temperatura",
        "problemLatex": "Un globo contiene $5\\text{ L}$ de aire a $27^\\circ\\text{C}$. Si se calienta a $127^\\circ\\text{C}$ a presión constante, ¿cuál será su volumen final?",
        "stepsLatex": [
          "Paso 1: Convertir temperaturas a Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 127 + 273 = 400\\text{ K}$.",
          "Paso 2: Identificar datos: $V_1 = 5\\text{ L}$, $T_1 = 300\\text{ K}$, $T_2 = 400\\text{ K}$.",
          "Paso 3: Aplicar la fórmula: $V_2 = \\frac{V_1 \\times T_2}{T_1} = \\frac{5 \\times 400}{300}$.",
          "Paso 4: Calcular: $V_2 = \\frac{2000}{300} \\approx 6.67\\text{ L}$."
        ],
        "finalAnswerLatex": "$V_2 \\approx 6.67\\text{ L}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: Usar grados Celsius directamente",
      "wrongLatex": "Si $V_1 = 4\\text{ L}$ a $T_1 = 27^\\circ\\text{C}$ y $T_2 = 327^\\circ\\text{C}$, calcular $V_2 = \\frac{4 \\times 327}{27} \\approx 48.44\\text{ L}$ (¡Incorrecto!)",
      "rightTitle": "Forma correcta: Convertir a Kelvin primero",
      "rightLatex": "$T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = 327 + 273 = 600\\text{ K}$. Entonces $V_2 = \\frac{4 \\times 600}{300} = 8\\text{ L}$.",
      "whyItHappens": "Es común olvidar convertir a Kelvin porque estamos acostumbrados a usar Celsius en la vida diaria. Pero la Ley de Charles solo funciona con temperatura absoluta (Kelvin). Siempre suma 273 a los grados Celsius antes de usar la fórmula."
    },
    "miniCheck": {
      "prompt": "⚡ Si un gas a $300\\text{ K}$ ocupa $4\\text{ L}$ y se calienta a $600\\text{ K}$, ¿qué volumen ocupará?",
      "options": [
        "$2\\text{ L}$",
        "$4\\text{ L}$",
        "$8\\text{ L}$"
      ],
      "correctIndex": 2,
      "successFeedback": "¡Exacto! Al duplicar la temperatura en Kelvin, el volumen también se duplica: $4\\text{ L} \\times 2 = 8\\text{ L}$.",
      "retryFeedback": "Recuerda: la temperatura se duplicó (de 300 K a 600 K), así que el volumen también debe duplicarse. ¿Cuánto es $4 \\times 2$?"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Un gas ocupa $3\\text{ L}$ a $300\\text{ K}$. Si la temperatura baja a $150\\text{ K}$, ¿qué volumen tendrá?",
        "options": [
          "$1.5\\text{ L}$",
          "$3\\text{ L}$",
          "$6\\text{ L}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! Al reducir la temperatura a la mitad, el volumen también se reduce a la mitad: $3\\text{ L} / 2 = 1.5\\text{ L}$.",
        "retryFeedback": "Pista: la temperatura se redujo a la mitad (de 300 K a 150 K). Entonces el volumen también debe reducirse a la mitad. ¿Cuánto es $3 / 2$?"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la Ley de Charles como un experto.",
      "¡Excelente trabajo! Ahora puedes predecir cómo cambia el volumen de un gas al calentarlo.",
      "¡Fantástico! Sigue así, la química es divertida."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Revisa si convertiste la temperatura a Kelvin. ¡Tú puedes!",
      "Casi lo tienes. Recuerda que la temperatura debe estar en Kelvin. ¡Inténtalo de nuevo!"
    ]
  },
  "tema-niv-quim-gases": {
    "topicId": "tema-niv-quim-gases",
    "realWorldHook": "¿Alguna vez inflaste un globo y viste que se hace más grande cuando lo calientas? O ¿por qué una olla a presión cocina más rápido? En Bolivia, desde las garrafas de gas en tu casa hasta el aire en las llantas de tu bicicleta, la ecuación de gases ideales $PV = nRT$ explica cómo se relacionan la presión, el volumen, la cantidad de gas y la temperatura.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué tengo que sumar 273 a los grados Celsius? ¿No puedo usar directamente los °C en la fórmula?",
      "profeExplain": "¡Buena pregunta, Mateo! La ecuación $PV = nRT$ usa la temperatura absoluta en Kelvin, porque los gases necesitan una escala que empiece en el cero absoluto, donde las moléculas dejan de moverse. Si tienes $T = 27^\\circ\\text{C}$, primero sumas $273$: $T = 27 + 273 = 300\\text{ K}$. Luego, con $n = 2\\text{ mol}$, $V = 24.6\\text{ L}$ y $R = 0.082$, calculas: $$P = \\frac{n \\cdot R \\cdot T}{V} = \\frac{2 \\times 0.082 \\times 300}{24.6} = 2\\text{ atm}$$ ¡Así de fácil!",
      "mateoAha": "¡Ah! Entonces siempre debo convertir a Kelvin antes de usar la fórmula. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://equation-balance?left=P+%C2%B7+V&right=n+%C2%B7+R+%C2%B7+T&hint=T+en+Kelvin",
    "visualDiagramCaption": "Gases ideales (PV = nRT): con n = 2 mol, T = 300 K y V = 24.6 L, resulta P = 2 atm.",
    "detailedSteps": [
      {
        "badge": "1️⃣ La fórmula maestra",
        "title": "Ecuación general de los gases ideales: $PV = nRT$",
        "detail": "Esta ecuación une cuatro propiedades de un gas:\n- **Presión ($P$)**: fuerza que ejerce el gas sobre las paredes (en atmósferas, atm).\n- **Volumen ($V$)**: espacio que ocupa (en litros, L).\n- **Moles ($n$)**: cantidad de gas (en mol).\n- **Temperatura ($T$)**: en Kelvin (K).\nLa constante $R$ vale $0.082\\ \\frac{\\text{atm}\\cdot\\text{L}}{\\text{mol}\\cdot\\text{K}}$."
      },
      {
        "badge": "2️⃣ Temperatura en Kelvin",
        "title": "Convertir de Celsius a Kelvin: $T(\\text{K}) = ^\\circ\\text{C} + 273$",
        "detail": "La temperatura debe estar en Kelvin para que la fórmula funcione.\nSi te dan $27^\\circ\\text{C}$, sumas $273$: $T = 27 + 273 = 300\\text{ K}$.\n**Nunca** uses directamente los grados Celsius en $PV = nRT$."
      },
      {
        "badge": "3️⃣ Despejar la incógnita",
        "title": "Despejar la variable que buscas",
        "detail": "Si buscas presión: $P = \\frac{nRT}{V}$.\nSi buscas volumen: $V = \\frac{nRT}{P}$.\nSi buscas moles: $n = \\frac{PV}{RT}$.\nSi buscas temperatura: $T = \\frac{PV}{nR}$.\nSiempre sustituye los valores con sus unidades correctas."
      },
      {
        "badge": "4️⃣ Ejemplo base",
        "title": "Calcular presión con $n = 2\\text{ mol}$, $T = 300\\text{ K}$, $V = 24.6\\text{ L}$",
        "detail": "Usamos $R = 0.082$.\n$$P = \\frac{n \\cdot R \\cdot T}{V} = \\frac{2 \\times 0.082 \\times 300}{24.6}$$\nPrimero multiplica: $2 \\times 0.082 = 0.164$.\nLuego $0.164 \\times 300 = 49.2$.\nFinalmente divide: $49.2 / 24.6 = 2$.\n**Resultado: $P = 2\\text{ atm}$**."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular volumen con $PV = nRT$",
        "problemLatex": "Un gas tiene $n = 1\\text{ mol}$, $P = 1\\text{ atm}$ y $T = 273\\text{ K}$. ¿Cuál es su volumen? (Usa $R = 0.082$).",
        "stepsLatex": [
          "Despejamos $V$: $V = \\frac{nRT}{P}$.",
          "Sustituimos: $V = \\frac{1 \\times 0.082 \\times 273}{1}$.",
          "Calculamos: $0.082 \\times 273 = 22.386$.",
          "Redondeamos: $V \\approx 22.4\\text{ L}$."
        ],
        "finalAnswerLatex": "$V \\approx 22.4\\text{ L}$"
      },
      {
        "level": "EXAMEN",
        "title": "Temperatura en Celsius y presión",
        "problemLatex": "Un gas ocupa $V = 10\\text{ L}$ a $P = 2\\text{ atm}$ y $27^\\circ\\text{C}$. Si $n = 0.8\\text{ mol}$, ¿cuál es la presión real? (Usa $R = 0.082$).",
        "stepsLatex": [
          "Convertimos temperatura: $T = 27 + 273 = 300\\text{ K}$.",
          "Despejamos $P$: $P = \\frac{nRT}{V}$.",
          "Sustituimos: $P = \\frac{0.8 \\times 0.082 \\times 300}{10}$.",
          "Calculamos: $0.8 \\times 0.082 = 0.0656$; $0.0656 \\times 300 = 19.68$; $19.68 / 10 = 1.968\\text{ atm}$.",
          "Redondeamos: $P \\approx 1.97\\text{ atm}$."
        ],
        "finalAnswerLatex": "$P \\approx 1.97\\text{ atm}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar grados Celsius directamente",
      "wrongLatex": "Si $T = 27^\\circ\\text{C}$ y usas $T = 27$ en $PV = nRT$, obtienes un resultado incorrecto porque la fórmula exige Kelvin.",
      "rightTitle": "Forma correcta: convertir a Kelvin",
      "rightLatex": "Primero suma $273$: $T = 27 + 273 = 300\\text{ K}$. Luego usa $T = 300\\text{ K}$ en la ecuación.",
      "whyItHappens": "Es común olvidar que la escala Kelvin empieza en el cero absoluto. Para evitar el error, siempre que veas grados Celsius, conviértelos a Kelvin antes de usar la fórmula."
    },
    "miniCheck": {
      "prompt": "⚡ Si un gas está a $25^\\circ\\text{C}$, ¿cuál es su temperatura en Kelvin?",
      "options": [
        "$25\\text{ K}$",
        "$298\\text{ K}$",
        "$273\\text{ K}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! $25 + 273 = 298\\text{ K}$. Siempre suma 273 a los grados Celsius.",
      "retryFeedback": "Casi. Recuerda: $T(\\text{K}) = ^\\circ\\text{C} + 273$. Intenta de nuevo."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ En la ecuación $PV = nRT$, si duplicas la temperatura (en Kelvin) manteniendo $n$ y $V$ constantes, ¿qué pasa con la presión?",
        "options": [
          "Se duplica",
          "Se reduce a la mitad",
          "No cambia"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! La presión es directamente proporcional a la temperatura en Kelvin.",
        "retryFeedback": "Piensa: $P$ y $T$ están en lados opuestos de la ecuación, pero si $V$ y $n$ son constantes, $P$ es proporcional a $T$. Si $T$ se duplica, $P$ también."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la ecuación de gases ideales.",
      "¡Excelente trabajo! Ahora puedes resolver problemas de gases como un experto.",
      "¡Felicidades! Has entendido la importancia de la temperatura en Kelvin."
    ],
    "funErrorMessages": [
      "No te preocupes, es común olvidar convertir a Kelvin. ¡Sigue practicando!",
      "Casi lo tienes. Revisa la conversión de temperatura y vuelve a intentarlo."
    ]
  },
  "tema-niv-quim-acidos-bases": {
    "topicId": "tema-niv-quim-acidos-bases",
    "realWorldHook": "¿Alguna vez te ha picado la lengua con limón o has sentido resbaloso el jabón? Esos son ácidos y bases. En Bolivia, el pH está en tu cocina: el té con limón es ácido, el agua pura es neutra y el jabón de lavar es base. ¡Aprende a medir la acidez con la escala de pH!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el limón pica y el jabón resbala? ¿Y qué tiene que ver el número 7?",
      "profeExplain": "Mira, Mateo, la escala de pH va de 0 a 14. El 7 es el punto medio, como una balanza. Si el pH es menor que 7, es ácido, como el limón que tiene pH = 2. Si es exactamente 7, es neutro, como el agua pura. Y si es mayor que 7, es base, como el jabón que tiene pH = 12. ¡Así de fácil!",
      "mateoAha": "¡Ah! Entonces el limón con pH 2 es ácido porque está abajo del 7, y el jabón con pH 12 es base porque está arriba. ¡El 7 es el equilibrio!"
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=7&label=0-6+%C3%81cido+%7C+7+Neutro+%7C+8-14+Base",
    "visualDiagramCaption": "Escala de pH: menor que 7 es ácido (limón pH = 2), 7 es neutro (agua) y mayor que 7 es base (jabón pH = 12).",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es el pH?",
        "title": "El pH mide la acidez o basicidad de una sustancia",
        "detail": "El pH es un número que nos dice qué tan ácida o básica es una sustancia.\nVa de 0 a 14, como una regla especial.\n**Menor que 7** → ácido (ejemplo: limón, pH = 2).\n**Igual a 7** → neutro (ejemplo: agua pura).\n**Mayor que 7** → base o alcalino (ejemplo: jabón, pH = 12)."
      },
      {
        "badge": "2️⃣ La regla de oro",
        "title": "$\\text{pH} < 7 = \\text{Ácido}$ · $\\text{pH} = 7 = \\text{Neutro}$ · $\\text{pH} > 7 = \\text{Base}$",
        "detail": "Esta regla es como un semáforo:\n**Rojo (ácido)** si el pH es menor que 7.\n**Amarillo (neutro)** si el pH es exactamente 7.\n**Verde (base)** si el pH es mayor que 7.\n¡Siempre recuerda: el 7 es el centro!"
      },
      {
        "badge": "3️⃣ Ejemplos de la vida diaria",
        "title": "Sustancias comunes y su pH",
        "detail": "Jugo de limón: $\\text{pH} = 2$ → **ácido** (pica).\nAgua pura: $\\text{pH} = 7$ → **neutro** (no pica ni resbala).\nLavandina: $\\text{pH} = 12$ → **base** (resbala y es corrosiva).\nVinagre: $\\text{pH} \\approx 3$ → **ácido**.\nBicarbonato de sodio: $\\text{pH} \\approx 9$ → **base**."
      },
      {
        "badge": "4️⃣ Cuidado con la trampa",
        "title": "Mayor pH NO significa más ácido",
        "detail": "A veces pensamos que un número más grande es 'más' de lo mismo, pero en pH es al revés:\n**pH bajo (0-6)** → más ácido.\n**pH alto (8-14)** → más base.\nPor eso, el limón (pH 2) es más ácido que el vinagre (pH 3).\nY la lavandina (pH 12) es más base que el bicarbonato (pH 9)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Clasifica sustancias según su pH",
        "problemLatex": "Indica si cada sustancia es ácida, neutra o básica según su pH:\n1. Leche con pH = 6.5\n2. Agua destilada pH = 7\n3. Pastilla de jabón pH = 10",
        "stepsLatex": [
          "Para la leche: $\\text{pH} = 6.5$. Como $6.5 < 7$, es **ácida**.",
          "Para el agua destilada: $\\text{pH} = 7$. Es exactamente 7, entonces es **neutra**.",
          "Para el jabón: $\\text{pH} = 10$. Como $10 > 7$, es **básica**."
        ],
        "finalAnswerLatex": "Leche: ácida; agua destilada: neutra; jabón: básico."
      },
      {
        "level": "EXAMEN",
        "title": "Compara acidez y basicidad",
        "problemLatex": "Ordena de más ácido a más básico: sangre (pH 7.4), café (pH 5), jugo de naranja (pH 3.5), amoníaco (pH 11).",
        "stepsLatex": [
          "Recordemos: menor pH = más ácido; mayor pH = más básico.",
          "Los pH son: naranja 3.5, café 5, sangre 7.4, amoníaco 11.",
          "Ordenando de menor a mayor pH: naranja (3.5) < café (5) < sangre (7.4) < amoníaco (11).",
          "Por lo tanto, de más ácido a más básico: jugo de naranja, café, sangre, amoníaco."
        ],
        "finalAnswerLatex": "De más ácido a más básico: jugo de naranja (pH 3.5), café (pH 5), sangre (pH 7.4), amoníaco (pH 11)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: creer que pH 12 es más ácido que pH 2",
      "wrongLatex": "Decir: 'La lavandina (pH 12) es más ácida que el limón (pH 2)'.",
      "rightTitle": "Forma correcta: menor pH es más ácido",
      "rightLatex": "El limón (pH 2) es ácido y la lavandina (pH 12) es base. Por lo tanto, el limón es más ácido que la lavandina.",
      "whyItHappens": "Porque estamos acostumbrados a que un número mayor significa 'más'. Pero en pH, la escala es inversa para la acidez: mientras más bajo el número, más ácido. Para no confundirte, recuerda: **pH < 7 ácido, pH > 7 base**."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué sustancia es ácida si su pH es 4?",
      "options": [
        "Agua pura",
        "Jugo de limón",
        "Leche"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! El pH 4 es menor que 7, así que es ácido. El jugo de limón tiene pH 2, aún más ácido.",
      "retryFeedback": "Casi. Recuerda: si el pH es menor que 7, es ácido. El agua pura es neutra (pH 7)."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una sustancia tiene pH = 9, ¿es ácida, neutra o básica?",
        "options": [
          "Ácida",
          "Neutra",
          "Básica"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! pH 9 es mayor que 7, por lo tanto es básica.",
        "retryFeedback": "Piensa: 9 está arriba de 7 en la escala, entonces es base. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la escala de pH.",
      "¡Genial! Ahora puedes identificar ácidos y bases como un químico.",
      "¡Bravo! El 7 ya no tiene secretos para ti."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla de oro: pH < 7 ácido, pH = 7 neutro, pH > 7 base.",
      "Tranquilo, la práctica hace al maestro. Vuelve a mirar los ejemplos y lo lograrás."
    ]
  },
  "tema-niv-qui-poh": {
    "topicId": "tema-niv-qui-poh",
    "realWorldHook": "¿Alguna vez te has preguntado por qué el jugo de limón es tan ácido y el jabón es resbaloso? En Bolivia, cuando preparamos api con limón o usamos antiácido para el estómago, el pH está en acción. Entender el pH y el pOH te ayuda a comprender la acidez de las cosas cotidianas, desde el refresco hasta el suelo de nuestros cultivos.",
    "comic": {
      "mateoAsk": "Profe, si el pH del jugo de limón es 3, ¿cuánto vale el pOH? ¿Es 7 menos 3?",
      "profeExplain": "¡Buena pregunta, Mateo! La clave es que pH y pOH siempre suman 14. Imagina que tienes Bs. 14 en total entre dos bolsillos. Si en uno hay Bs. 3 (pH = 3), en el otro bolsillo hay exactamente Bs. 11 (pOH = 11). Entonces, si pH = 3, pOH = 14 − 3 = 11. ¡Así de simple!",
      "mateoAha": "¡Ah! Entonces pH + pOH = 14, y si pH = 3, pOH = 11. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://number-line?start=0&jump=3&label=pH(3)+%2B+pOH(11)+%3D+14",
    "visualDiagramCaption": "Regla del 14: si pH = 3, entonces pOH = 14 − 3 = 11.",
    "detailedSteps": [
      {
        "badge": "1️⃣ ¿Qué es el pH?",
        "title": "El pH mide la acidez: $\\text{pH} = -\\log[\\text{H}^+]$",
        "detail": "El pH es un número que nos dice qué tan ácida es una sustancia.\nSe calcula con el logaritmo de la concentración de iones hidrógeno.\n**A menor pH, más ácida es la sustancia** (ej. limón pH≈2)."
      },
      {
        "badge": "2️⃣ ¿Y el pOH?",
        "title": "El pOH mide la basicidad: $\\text{pOH} = -\\log[\\text{OH}^-]$",
        "detail": "El pOH es similar, pero mide la concentración de iones hidróxido.\n**A menor pOH, más básica es la sustancia** (ej. lejía pOH≈1).\nEl pOH también se relaciona con el pH."
      },
      {
        "badge": "3️⃣ La regla de oro",
        "title": "$\\text{pH} + \\text{pOH} = 14$",
        "detail": "En cualquier solución acuosa a 25°C, la suma de pH y pOH siempre es 14.\nEsta relación viene del producto iónico del agua: $[\\text{H}^+][\\text{OH}^-] = 10^{-14}$.\n**Si conoces uno, puedes calcular el otro** con una simple resta."
      },
      {
        "badge": "4️⃣ Cálculo directo",
        "title": "Si $\\text{pH} = 3$, entonces $\\text{pOH} = 14 - 3 = 11$",
        "detail": "Usamos la regla de oro: $\\text{pOH} = 14 - \\text{pH}$.\nReemplazamos: $\\text{pOH} = 14 - 3 = 11$.\n**Así de fácil**: si el pH es 3, el pOH es 11."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Calcular pOH a partir del pH",
        "problemLatex": "Si una solución tiene $\\text{pH} = 5$, ¿cuál es su $\\text{pOH}$?",
        "stepsLatex": [
          "Usamos la regla de oro: $\\text{pH} + \\text{pOH} = 14$.",
          "Despejamos: $\\text{pOH} = 14 - \\text{pH}$.",
          "Reemplazamos: $\\text{pOH} = 14 - 5 = 9$."
        ],
        "finalAnswerLatex": "$\\text{pOH} = 9$"
      },
      {
        "level": "EXAMEN",
        "title": "Calcular pH a partir del pOH",
        "problemLatex": "El pOH de una solución es 2. ¿Cuál es su pH?",
        "stepsLatex": [
          "Partimos de: $\\text{pH} + \\text{pOH} = 14$.",
          "Despejamos: $\\text{pH} = 14 - \\text{pOH}$.",
          "Reemplazamos: $\\text{pH} = 14 - 2 = 12$."
        ],
        "finalAnswerLatex": "$\\text{pH} = 12$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: restar de 7",
      "wrongLatex": "Si $\\text{pH} = 3$, calcular $\\text{pOH} = 7 - 3 = 4$ (incorrecto).",
      "rightTitle": "Forma correcta: restar de 14",
      "rightLatex": "Si $\\text{pH} = 3$, $\\text{pOH} = 14 - 3 = 11$.",
      "whyItHappens": "A veces confundimos la regla del 14 con el pH neutro (7). Recuerda: pH + pOH = 14, no 7. Para evitar el error, escribe siempre la fórmula antes de calcular."
    },
    "miniCheck": {
      "prompt": "⚡ Si el pH de una solución es 4, ¿cuál es su pOH?",
      "options": [
        "7",
        "10",
        "14"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! pH + pOH = 14, entonces pOH = 14 - 4 = 10.",
      "retryFeedback": "Casi. Recuerda que pH + pOH = 14. Resta 4 de 14."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si el pOH de una solución es 6, ¿cuál es su pH?",
        "options": [
          "8",
          "7",
          "14"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! pH = 14 - 6 = 8.",
        "retryFeedback": "Pista: usa pH = 14 - pOH. Resta 6 de 14."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas la regla del 14.",
      "¡Genial! pH y pOH no tienen secretos para ti.",
      "¡Sigue así! Cada vez te sale mejor."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla de oro: pH + pOH = 14.",
      "Tranquilo, vuelve a intentarlo. La práctica te hará experto."
    ]
  },
  "tema-niv-qui-neutralizacion": {
    "topicId": "tema-niv-qui-neutralizacion",
    "realWorldHook": "Cuando te arde el estómago y tomas un antiácido, estás haciendo química: el antiácido (una base) neutraliza el ácido del estómago. También cuando preparas una sopa y le echas un poquito de bicarbonato para cortar la acidez del tomate, ocurre una neutralización.",
    "comic": {
      "mateoAsk": "Profe, si mezclo un ácido con una base, ¿no explota o sale un gas? ¿Por qué a veces se calma la acidez?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: tenemos $\\text{HCl}$ (ácido clorhídrico) + $\\text{NaOH}$ (hidróxido de sodio, una base). Cuando se juntan, el ácido y la base se neutralizan y forman $\\text{NaCl}$ (sal de mesa) + $\\text{H}_2\\text{O}$ (agua). Es como cuando te arde el estómago y tomas un antiácido: el antiácido es una base que calma al ácido. No sale gas, solo sal y agua.",
      "mateoAha": "¡Ah! Entonces ácido + base siempre da sal + agua, como en el gráfico: $\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$."
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=HCl+%2B+NaOH&products=NaCl+%2B+H%E2%82%82O&label=Neutralizaci%C3%B3n",
    "visualDiagramCaption": "Neutralización: Ácido (HCl) + Base (NaOH) → Sal (NaCl) + Agua (H₂O).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Reconoce ácido y base",
        "title": "¿Qué es un ácido y qué es una base?",
        "detail": "Un **ácido** es una sustancia que suelta iones $\\text{H}^+$ en agua (como el limón o el vinagre).\nUna **base** es una sustancia que suelta iones $\\text{OH}^-$ en agua (como el bicarbonato o el antiácido).\nEn el gráfico: $\\text{HCl}$ es ácido y $\\text{NaOH}$ es base."
      },
      {
        "badge": "2️⃣ La regla de oro",
        "title": "Ácido + Base → Sal + Agua",
        "detail": "Siempre que un ácido reacciona con una base se forma una **sal** y **agua**.\nLa ecuación general es:\n$$\\text{Ácido} + \\text{Base} \\longrightarrow \\text{Sal} + \\text{Agua}$$\nEn el ejemplo: $\\text{HCl} + \\text{NaOH} \\longrightarrow \\text{NaCl} + \\text{H}_2\\text{O}$."
      },
      {
        "badge": "3️⃣ ¿Cómo se forma la sal?",
        "title": "Intercambio de compañeros",
        "detail": "El ácido $\\text{HCl}$ tiene $\\text{H}^+$ y $\\text{Cl}^-$.\nLa base $\\text{NaOH}$ tiene $\\text{Na}^+$ y $\\text{OH}^-$.\nEl $\\text{H}^+$ del ácido se une con el $\\text{OH}^-$ de la base para formar agua: $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$.\nEl $\\text{Na}^+$ de la base se une con el $\\text{Cl}^-$ del ácido para formar la sal: $\\text{Na}^+ + \\text{Cl}^- \\to \\text{NaCl}$."
      },
      {
        "badge": "4️⃣ ¿Por qué se neutralizan?",
        "title": "Se cancelan los efectos",
        "detail": "El ácido tiene sabor agrio y puede irritar; la base es resbalosa y amarga.\nAl mezclarlos, sus propiedades se cancelan: el $\\text{H}^+$ y el $\\text{OH}^-$ se juntan y ya no queda ni ácido ni base libre.\nPor eso decimos que se **neutralizan** y el resultado es sal + agua, como en el gráfico."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Neutralización simple",
        "problemLatex": "Completa la reacción: $\\text{HCl} + \\text{KOH} \\longrightarrow \\text{?} + \\text{?}$",
        "stepsLatex": [
          "Identificamos: $\\text{HCl}$ es ácido y $\\text{KOH}$ es base.",
          "El $\\text{H}^+$ del ácido se une con el $\\text{OH}^-$ de la base para formar agua: $\\text{H}_2\\text{O}$.",
          "El $\\text{K}^+$ de la base se une con el $\\text{Cl}^-$ del ácido para formar la sal: $\\text{KCl}$."
        ],
        "finalAnswerLatex": "$\\text{HCl} + \\text{KOH} \\longrightarrow \\text{KCl} + \\text{H}_2\\text{O}$"
      },
      {
        "level": "EXAMEN",
        "title": "Neutralización con ácido sulfúrico",
        "problemLatex": "Completa y balancea: $\\text{H}_2\\text{SO}_4 + \\text{NaOH} \\longrightarrow \\text{?} + \\text{?}$",
        "stepsLatex": [
          "El ácido sulfúrico $\\text{H}_2\\text{SO}_4$ tiene 2 $\\text{H}^+$ y el ion sulfato $\\text{SO}_4^{2-}$.",
          "El hidróxido de sodio $\\text{NaOH}$ tiene 1 $\\text{Na}^+$ y 1 $\\text{OH}^-$.",
          "Para neutralizar los 2 $\\text{H}^+$ necesitamos 2 $\\text{OH}^-$, así que usamos 2 $\\text{NaOH}$.",
          "Formamos 2 $\\text{H}_2\\text{O}$ y la sal $\\text{Na}_2\\text{SO}_4$.",
          "Ecuación balanceada: $\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\longrightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$."
        ],
        "finalAnswerLatex": "$\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\longrightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "$\\text{HCl} + \\text{NaOH} \\longrightarrow \\text{NaCl} + \\text{CO}_2 + \\text{H}_2\\text{O}$",
      "rightTitle": "Forma correcta",
      "rightLatex": "$\\text{HCl} + \\text{NaOH} \\longrightarrow \\text{NaCl} + \\text{H}_2\\text{O}$",
      "whyItHappens": "A veces pensamos que todas las reacciones ácido-base producen gas, pero en la neutralización simple solo se forma sal y agua. El $\\text{CO}_2$ aparece cuando reacciona un ácido con un carbonato, no con un hidróxido como $\\text{NaOH}$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué se forma siempre en una reacción de neutralización entre un ácido y una base?",
      "options": [
        "Sal y agua",
        "Gas y agua",
        "Solo sal"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! En toda neutralización se forma una sal y agua, como en $\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$.",
      "retryFeedback": "Casi. Recuerda la regla de oro: ácido + base → sal + agua. No se produce gas en este caso."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si mezclas $\\text{HNO}_3$ con $\\text{KOH}$, ¿cuál es la sal que se forma?",
        "options": [
          "$\\text{KNO}_3$",
          "$\\text{K}_2\\text{NO}_3$",
          "$\\text{H}_2\\text{O}$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Muy bien! El $\\text{K}^+$ de la base se une con el $\\text{NO}_3^-$ del ácido y forma $\\text{KNO}_3$ (nitrato de potasio).",
        "retryFeedback": "Pista: el catión de la base ($\\text{K}^+$) se une con el anión del ácido ($\\text{NO}_3^-$)."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la neutralización.",
      "¡Eres un crack de la química!",
      "¡Sigue así, lo estás haciendo perfecto!"
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla de oro y vuelve a intentarlo.",
      "Casi lo tienes, revisa el ejemplo del gráfico y verás que es fácil."
    ]
  },
  "tema-niv-qui-carbono": {
    "topicId": "tema-niv-qui-carbono",
    "realWorldHook": "¿Sabías que el gas de la cocina (propano) y el plástico de tu mochila están hechos de carbono? El carbono es como un Lego químico que se conecta de 4 en 4, y gracias a eso existen miles de materiales que usamos todos los días en Bolivia.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el carbono siempre hace 4 enlaces? ¿Y por qué el propano se llama así?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el Carbono tiene número atómico Z = 6 y siempre forma 4 enlaces, como una pieza de Lego con 4 brazos. Por eso, cuando hay 3 carbonos unidos, usamos el prefijo Prop- (como en el propano). Es como contar piezas: 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent.",
      "mateoAha": "¡Ah! Entonces el propano tiene 3 carbonos porque 'Prop' significa 3. ¡Y el carbono siempre se conecta con 4 brazos!"
    },
    "visualDiagramUrl": "svg://element-card?sym=C&z=6&mass=12&name=Carbono&val=4+enlaces",
    "visualDiagramCaption": "El Carbono (Z = 6) siempre forma 4 enlaces; el prefijo Prop- indica 3 carbonos.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Tetravalencia",
        "title": "El carbono siempre forma 4 enlaces",
        "detail": "El carbono tiene 4 electrones en su última capa y necesita 4 más para estar feliz (regla del octeto).\nPor eso forma **exactamente 4 enlaces** (tetravalencia).\nEjemplo: en el metano, $\\text{CH}_4$, el carbono se une a 4 hidrógenos."
      },
      {
        "badge": "2️⃣ Prefijos IUPAC",
        "title": "Prefijos según el número de carbonos",
        "detail": "Para nombrar compuestos, contamos los carbonos de la cadena principal:\n1 carbono → **Met-**\n2 carbonos → **Et-**\n3 carbonos → **Prop-**\n4 carbonos → **But-**\n5 carbonos → **Pent-**"
      },
      {
        "badge": "3️⃣ Ejemplo base",
        "title": "Propano: 3 carbonos",
        "detail": "El propano tiene la fórmula $\\text{C}_3\\text{H}_8$.\nEl prefijo **Prop-** indica 3 carbonos.\nCada carbono forma 4 enlaces: entre ellos y con hidrógenos."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "Carbono = 4 enlaces · 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent",
        "detail": "Memoriza esta regla de oro:\n**Carbono = 4 enlaces**\n**1=Met, 2=Et, 3=Prop, 4=But, 5=Pent**\nAsí nunca fallarás al nombrar cadenas sencillas."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar el prefijo IUPAC según la cantidad de carbonos",
        "problemLatex": "¿Qué prefijo IUPAC corresponde a una cadena de $3$ carbonos y cuántos enlaces forma cada carbono?",
        "stepsLatex": [
          "Recordamos la lista: $1=\\text{Met}$, $2=\\text{Et}$, $3=\\text{Prop}$, $4=\\text{But}$",
          "Para $3$ carbonos el prefijo es $\\text{Prop-}$",
          "Por tetravalencia, cada átomo de carbono forma exactamente $4$ enlaces."
        ],
        "finalAnswerLatex": "Prefijo $\\text{Prop-}$ y $4$ enlaces por carbono"
      },
      {
        "level": "EXAMEN",
        "title": "Completar hidrógenos faltantes alrededor de un carbono",
        "problemLatex": "Si un carbono está unido a otro carbono por un enlace simple y a un oxígeno por un enlace doble, ¿cuántos hidrógenos le faltan para completar sus $4$ enlaces?",
        "stepsLatex": [
          "Contamos los enlaces ocupados: $1$ (con carbono) $+ 2$ (con oxígeno) $= 3$ enlaces",
          "Restamos de $4$: $4 - 3 = 1$ enlace libre",
          "Ese enlace libre se completa con $1$ hidrógeno."
        ],
        "finalAnswerLatex": "$1$ hidrógeno"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Confundir el orden: decir que **But-** es 3 carbonos y **Prop-** es 4 carbonos.",
      "rightTitle": "Forma correcta",
      "rightLatex": "**Prop-** = 3 carbonos, **But-** = 4 carbonos.",
      "whyItHappens": "A veces se mezclan los prefijos porque suenan parecido. Para evitarlo, repite en voz alta: Met(1), Et(2), Prop(3), But(4), Pent(5)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuántos enlaces forma siempre el carbono?",
      "options": [
        "2 enlaces",
        "4 enlaces",
        "6 enlaces"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El carbono es tetravalente: siempre forma 4 enlaces.",
      "retryFeedback": "Casi. Recuerda la analogía del Lego: el carbono tiene 4 brazos para conectarse."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si una cadena tiene 2 carbonos, ¿qué prefijo usa?",
        "options": [
          "Met-",
          "Et-",
          "Prop-"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! 2 carbonos = Et-.",
        "retryFeedback": "Piensa: 1 es Met, 2 es Et, 3 es Prop. Entonces 2 carbonos es Et-."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas la tetravalencia del carbono.",
      "¡Sigue así! Los prefijos IUPAC son pan comido.",
      "¡Perfecto! Ahora puedes nombrar cadenas de carbonos."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla de oro: Carbono = 4 enlaces.",
      "Tranquilo, vuelve a mirar la lista de prefijos: 1=Met, 2=Et, 3=Prop, 4=But, 5=Pent."
    ]
  },
  "tema-niv-quim-organica": {
    "topicId": "tema-niv-quim-organica",
    "realWorldHook": "Cuando compras un encendedor en el mercado de La Paz, el gas que contiene es butano (C₄H₁₀), un alcano. También el gas de cocina (GLP) es una mezcla de propano y butano. ¡Los alcanos están en tu casa todos los días!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el propano tiene 8 hidrógenos y no 6? Si multiplico 3 por 2 me da 6, pero me dijeron que son 8. ¿De dónde salen los otros 2?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: para el propano, n = 3. La fórmula es H = 2n + 2. Primero multiplicamos 2 por 3 y nos da 6. Luego sumamos 2, y obtenemos 8. Esos 2 hidrógenos extra están en los extremos de la cadena, como las puntas de un palito. Por eso el propano es C₃H₈.",
      "mateoAha": "¡Ah! Entonces siempre hay que sumar 2 al final, como las puntas de un chupete. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%88&label=Alcano+(2n%2B2)",
    "visualDiagramCaption": "Alcanos (CₙH₂ₙ₊₂): para n = 3 (Propano), H = 2(3) + 2 = 8 → C₃H₈.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Fórmula general",
        "title": "Alcanos: $\\text{C}_n\\text{H}_{2n+2}$",
        "detail": "Los alcanos son hidrocarburos **saturados**: solo tienen enlaces simples entre carbonos.\nSu fórmula general es $\\text{C}_n\\text{H}_{2n+2}$, donde $n$ es el número de carbonos.\nEl subíndice $2n+2$ nos dice cuántos hidrógenos hay."
      },
      {
        "badge": "2️⃣ Paso clave: Calcular H",
        "title": "Para $n$ carbonos: $\\text{H} = 2n + 2$",
        "detail": "Multiplica el número de carbonos ($n$) por 2.\nLuego suma 2 al resultado.\nEse total es la cantidad de hidrógenos."
      },
      {
        "badge": "3️⃣ Paso clave: Nombres y terminación",
        "title": "Terminación '-ano'",
        "detail": "Todos los alcanos terminan en **-ano**.\nPor ejemplo: metano (1C), etano (2C), propano (3C), butano (4C).\nLa raíz indica el número de carbonos: met- (1), et- (2), prop- (3), but- (4), etc."
      },
      {
        "badge": "4️⃣ Paso clave: Verificar con ejemplo",
        "title": "Propano: $n=3$",
        "detail": "Aplicamos la fórmula: $\\text{H} = 2(3) + 2 = 6 + 2 = 8$.\nEntonces el propano es $\\text{C}_3\\text{H}_8$.\n¡Ocho hidrógenos! Como muestra el gráfico."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Hallar la fórmula del propano ($n = 3$)",
        "problemLatex": "Usa la fórmula general de los alcanos ($\\text{C}_n\\text{H}_{2n+2}$) para escribir la fórmula del propano ($n = 3$).",
        "stepsLatex": [
          "Identificamos el número de carbonos: $n = 3$",
          "Calculamos los hidrógenos: $\\text{H} = 2(3) + 2 = 6 + 2 = 8$",
          "Escribimos la fórmula molecular: $\\text{C}_3\\text{H}_8$"
        ],
        "finalAnswerLatex": "$\\text{C}_3\\text{H}_8$"
      },
      {
        "level": "EXAMEN",
        "title": "Identificar un alcano a partir de su cantidad de hidrógenos",
        "problemLatex": "Un alcano tiene $14$ átomos de hidrógeno. ¿Cuántos carbonos tiene y cuál es su nombre?",
        "stepsLatex": [
          "Igualamos los hidrógenos a $2n + 2$: $2n + 2 = 14$",
          "Restamos $2$: $2n = 12$",
          "Dividimos entre $2$: $n = 6$ carbonos (prefijo $\\text{Hex-}$)"
        ],
        "finalAnswerLatex": "$6$ carbonos — Hexano ($\\text{C}_6\\text{H}_{14}$)"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: olvidar el +2",
      "wrongLatex": "Para propano ($n=3$): $\\text{H} = 2(3) = 6 \\Rightarrow \\text{C}_3\\text{H}_6$ (incorrecto)",
      "rightTitle": "Forma correcta: incluir el +2",
      "rightLatex": "Para propano ($n=3$): $\\text{H} = 2(3) + 2 = 8 \\Rightarrow \\text{C}_3\\text{H}_8$ (correcto)",
      "whyItHappens": "Es fácil olvidar el $+2$ porque solo pensamos en multiplicar por 2. Pero los alcanos tienen dos hidrógenos extra en los extremos de la cadena. Siempre recuerda: $2n+2$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fórmula del etano ($n=2$)?",
      "options": [
        "$\\text{C}_2\\text{H}_4$",
        "$\\text{C}_2\\text{H}_6$",
        "$\\text{C}_2\\text{H}_8$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $\\text{H} = 2(2)+2 = 6$, entonces $\\text{C}_2\\text{H}_6$.",
      "retryFeedback": "Casi. Recuerda: multiplica $n$ por 2 y suma 2. Para $n=2$: $2(2)+2=6$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuántos hidrógenos tiene un alcano con 5 carbonos?",
        "options": [
          "10",
          "12",
          "14"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Exacto! $\\text{H} = 2(5)+2 = 12$. Es el pentano, $\\text{C}_5\\text{H}_{12}$.",
        "retryFeedback": "Revisa: $2 \\times 5 = 10$, más 2 = 12. ¡Inténtalo de nuevo!"
      }
    ],
    "funSuccessMessages": [
      "¡Eres un crack de los alcanos!",
      "¡Sigue así, cada vez más cerca de dominar la química!",
      "¡Perfecto! Los alcanos ya no tienen secretos para ti."
    ],
    "funErrorMessages": [
      "¡No te preocupes! Los errores son parte del aprendizaje. Revisa el paso a paso y vuelve a intentarlo.",
      "Casi lo tienes. Recuerda siempre sumar el +2 al final. ¡Tú puedes!"
    ]
  },
  "tema-niv-qui-alquenos-alquinos": {
    "topicId": "tema-niv-qui-alquenos-alquinos",
    "realWorldHook": "Cuando usas un globo de helio o enciendes la cocina con gas, estás usando alquenos y alquinos. El gas de cocina (propano) y el gas de los globos (helio) no, pero el etileno (alqueno) madura las frutas y el acetileno (alquino) se usa en soldadoras. ¡Están en tu casa y en el mercado!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el propeno tiene 6 hidrógenos y el propino solo 4? ¡Si los dos tienen 3 carbonos!",
      "profeExplain": "Mira, Mateo, es como una fila de amigos tomados de la mano. En el **propeno** (alqueno) dos carbonos se agarran con **doble enlace** (se dan dos manos), y en el **propino** (alquino) se agarran con **triple enlace** (tres manos). Cada mano extra entre carbonos les quita un hidrógeno a cada uno. Por eso el propeno es $\\text{C}_3\\text{H}_6$ (fórmula $2n$) y el propino es $\\text{C}_3\\text{H}_4$ (fórmula $2n-2$). ¡Exactamente como dice el gráfico: Alqueno (2n) = Propeno C₃H₆; Alquino (2n−2) = Propino C₃H₄!",
      "mateoAha": "¡Ah! ¡Cada enlace extra es un hidrógeno menos por carbono! ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%86+%2F+C%E2%82%83H%E2%82%84&label=Alqueno+%2F+Alquino",
    "visualDiagramCaption": "Alqueno (2n) = Propeno C₃H₆; Alquino (2n−2) = Propino C₃H₄.",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: Alquenos",
        "title": "Alquenos: enlace doble y fórmula $\\text{C}_n\\text{H}_{2n}$",
        "detail": "Los alquenos tienen al menos un **doble enlace** entre carbonos.\nSu fórmula general es $\\text{C}_n\\text{H}_{2n}$.\nEjemplo: si $n=3$, entonces $\\text{H}=2\\times3=6$, o sea $\\text{C}_3\\text{H}_6$ (propeno)."
      },
      {
        "badge": "2️⃣ Paso clave: Alquinos",
        "title": "Alquinos: enlace triple y fórmula $\\text{C}_n\\text{H}_{2n-2}$",
        "detail": "Los alquinos tienen al menos un **triple enlace** entre carbonos.\nSu fórmula general es $\\text{C}_n\\text{H}_{2n-2}$.\nEjemplo: si $n=3$, entonces $\\text{H}=2\\times3-2=4$, o sea $\\text{C}_3\\text{H}_4$ (propino)."
      },
      {
        "badge": "3️⃣ Paso clave: La regla de oro",
        "title": "Regla de oro: $\\text{C}_n\\text{H}_{2n}$ vs $\\text{C}_n\\text{H}_{2n-2}$",
        "detail": "**Alqueno** (-eno) = $\\text{C}_n\\text{H}_{2n}$.\n**Alquino** (-ino) = $\\text{C}_n\\text{H}_{2n-2}$.\nSolo cambia el final: **eno** usa $2n$, **ino** usa $2n-2$."
      },
      {
        "badge": "4️⃣ Paso clave: Analogía Mashal",
        "title": "Cada enlace extra quita 2 hidrógenos",
        "detail": "Alcano (solo enlaces simples) = $\\text{C}_n\\text{H}_{2n+2}$.\nAlqueno (un doble enlace) = $\\text{C}_n\\text{H}_{2n}$ (2 hidrógenos menos).\nAlquino (un triple enlace) = $\\text{C}_n\\text{H}_{2n-2}$ (otros 2 hidrógenos menos).\nAsí: Alc**a**no ($+2$) $\\to$ Alqu**e**no ($0$) $\\to$ Alqu**i**no ($-2$)."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Fórmula del buteno",
        "problemLatex": "Escribe la fórmula molecular del **buteno**, un alqueno con $n=4$.",
        "stepsLatex": [
          "Es alqueno, así que uso $\\text{C}_n\\text{H}_{2n}$.",
          "Reemplazo $n=4$: $\\text{H}=2\\times4=8$.",
          "Entonces la fórmula es $\\text{C}_4\\text{H}_8$."
        ],
        "finalAnswerLatex": "$\\text{C}_4\\text{H}_8$"
      },
      {
        "level": "EXAMEN",
        "title": "Fórmula del butino y comparación",
        "problemLatex": "Escribe la fórmula del **butino** (alquino con $n=4$) y compárala con la del buteno.",
        "stepsLatex": [
          "Butino es alquino, uso $\\text{C}_n\\text{H}_{2n-2}$.",
          "Reemplazo $n=4$: $\\text{H}=2\\times4-2=8-2=6$.",
          "Fórmula del butino: $\\text{C}_4\\text{H}_6$.",
          "El buteno (alqueno) es $\\text{C}_4\\text{H}_8$; el butino tiene 2 hidrógenos menos."
        ],
        "finalAnswerLatex": "Butino: $\\text{C}_4\\text{H}_6$; Buteno: $\\text{C}_4\\text{H}_8$"
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: usar $2n$ para alquinos",
      "wrongLatex": "Para el propino ($n=3$), calcular $\\text{H}=2\\times3=6$ y escribir $\\text{C}_3\\text{H}_6$ (¡eso es propeno!).",
      "rightTitle": "Forma correcta: usar $2n-2$ para alquinos",
      "rightLatex": "Para el propino ($n=3$), calcular $\\text{H}=2\\times3-2=4$ y escribir $\\text{C}_3\\text{H}_4$.",
      "whyItHappens": "Es fácil confundir porque ambos empiezan con 'alqu'. Solo recuerda: **eno** termina en 'eno' como 'n' de $2n$; **ino** tiene 'i' de 'menos', así que $2n-2$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es la fórmula general de los alquenos?",
      "options": [
        "$\\text{C}_n\\text{H}_{2n+2}$",
        "$\\text{C}_n\\text{H}_{2n}$",
        "$\\text{C}_n\\text{H}_{2n-2}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Los alquenos tienen doble enlace y usan $\\text{C}_n\\text{H}_{2n}$.",
      "retryFeedback": "Casi. Recuerda: alqueno (-eno) usa $2n$; alquino (-ino) usa $2n-2$."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un alquino tiene 5 carbonos ($n=5$), ¿cuántos hidrógenos tiene?",
        "options": [
          "10",
          "8",
          "12"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $2n-2 = 2\\times5-2 = 8$ hidrógenos.",
        "retryFeedback": "Pista: para alquinos usa $2n-2$. Si $n=5$, $2\\times5-2=8$."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas alquenos y alquinos.",
      "¡Eres un crack de la química orgánica!",
      "¡Sigue así, cada enlace extra ya no es misterio para ti!"
    ],
    "funErrorMessages": [
      "Tranquilo, repasa la regla de oro: alqueno $2n$, alquino $2n-2$.",
      "No pasa nada, vuelve a mirar la analogía Mashal y lo recordarás."
    ]
  },
  "tema-niv-qui-isomeria": {
    "topicId": "tema-niv-qui-isomeria",
    "realWorldHook": "¿Sabías que el gas de cocina (GLP) y el gas natural están formados por cadenas de carbono? En Bolivia, muchas familias cocinan con gas licuado, y entender cómo se enlazan los carbonos ayuda a comprender por qué estos gases arden y cuánta energía dan. Además, cuando compras un refresco, el gas carbónico también tiene carbono unido a oxígeno. ¡Aprender a contar enlaces es como aprender a leer las etiquetas de los productos!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué en el etano escribimos CH₃−CH₃ y no CH₃−CH₂−CH₃? ¿No que cada carbono tiene 4 enlaces?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: en el etano, CH₃−CH₃, cada carbono está unido al otro por un guion (un enlace) y tiene 3 hidrógenos pegados. Entonces, enlaces de C + hidrógenos = 1 + 3 = 4. ¡Exacto! Si en el medio pusiéramos CH₃, ese carbono tendría 2 enlaces con los vecinos más 3 hidrógenos = 5 enlaces, ¡imposible! Por eso en el medio va CH₂: 2 enlaces + 2 hidrógenos = 4. Es como una fila de amigos tomados de la mano: los de las puntas solo tienen un vecino, así que les quedan 3 manos libres para los hidrógenos (CH₃); los del medio tienen dos vecinos, así que solo les quedan 2 manos para hidrógenos (CH₂).",
      "mateoAha": "¡Ah! Entonces los carbonos de las puntas son CH₃ y los del medio CH₂, porque cada uno completa sus 4 enlaces. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%83&products=C%E2%82%82H%E2%82%86&label=4+enlaces+por+C",
    "visualDiagramCaption": "Fórmula semidesarrollada CH₃−CH₃ (Etano): cada carbono completa exactamente 4 enlaces (C₂H₆).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: La regla de los 4 enlaces",
        "title": "Cada carbono siempre forma $4$ enlaces",
        "detail": "El carbono tiene $4$ electrones de valencia y necesita compartir $4$ para ser feliz (regla del octeto).\nEn una fórmula semidesarrollada, cada guion ($-$) representa un enlace entre carbonos.\nLos hidrógenos pegados ($\text{H}$) también cuentan como enlaces.\n**Regla de oro:** $\\text{enlaces C} + \\text{hidrógenos pegados} = 4$."
      },
      {
        "badge": "2️⃣ Paso clave: Carbonos en las puntas vs. en el medio",
        "title": "Puntas: $\text{CH}_3$; medio: $\text{CH}_2$",
        "detail": "Un carbono en el **extremo** de la cadena solo tiene $1$ vecino carbono, así que le quedan $3$ enlaces para hidrógenos: se escribe $\text{CH}_3$.\nUn carbono en el **medio** tiene $2$ vecinos carbono, así que le quedan $2$ enlaces para hidrógenos: se escribe $\text{CH}_2$.\nSi un carbono tuviera $3$ vecinos carbonos, sería $\text{CH}$; y con $4$ vecinos, sería $\text{C}$ sin hidrógenos."
      },
      {
        "badge": "3️⃣ Paso clave: Ejemplo base: etano",
        "title": "Etano: $\text{CH}_3-\text{CH}_3$",
        "detail": "El etano tiene $2$ carbonos unidos por un enlace simple.\nCada carbono está en una punta, así que lleva $3$ hidrógenos.\nFórmula semidesarrollada: $\\text{CH}_3-\\text{CH}_3$.\nFórmula molecular: $\\text{C}_2\\text{H}_6$ (2 carbonos y 6 hidrógenos).\n**Verificación:** Cada C tiene $1$ enlace C–C + $3$ enlaces C–H = $4$ enlaces."
      },
      {
        "badge": "4️⃣ Paso clave: Evitar la trampa",
        "title": "No pongas $\text{CH}_3$ en el medio",
        "detail": "Si en una cadena simple escribes $\text{CH}_3$ en el medio, ese carbono tendría $2$ enlaces con vecinos + $3$ hidrógenos = $5$ enlaces.\n¡Eso es imposible! El carbono solo puede tener $4$ enlaces.\nPor eso, en el medio siempre va $\text{CH}_2$ (si tiene $2$ vecinos).\n**Truco:** Cuenta los guiones que rodean al carbono y súmale los H; debe dar $4$."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Escribir la fórmula semidesarrollada del propano",
        "problemLatex": "El propano tiene $3$ carbonos en cadena. Escribe su fórmula semidesarrollada y su fórmula molecular.",
        "stepsLatex": [
          "Paso 1: Colocamos los $3$ carbonos en fila: $\\text{C}-\\text{C}-\\text{C}$.",
          "Paso 2: Los carbonos de las puntas tienen $1$ vecino, así que llevan $3$ H: $\\text{CH}_3$.",
          "Paso 3: El carbono del medio tiene $2$ vecinos, así que lleva $2$ H: $\\text{CH}_2$.",
          "Paso 4: Unimos todo: $\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$.",
          "Paso 5: Contamos átomos: $3$ carbonos y $3+2+3=8$ hidrógenos. Fórmula molecular: $\\text{C}_3\\text{H}_8$."
        ],
        "finalAnswerLatex": "$\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$ ; fórmula molecular $\\text{C}_3\\text{H}_8$"
      },
      {
        "level": "EXAMEN",
        "title": "Detectar un error en una fórmula semidesarrollada",
        "problemLatex": "Un estudiante escribió $\\text{CH}_3-\\text{CH}_3-\\text{CH}_3$ para el propano. ¿Es correcta? Si no, corrígela y explica por qué.",
        "stepsLatex": [
          "Paso 1: Revisamos el carbono del medio: está escrito como $\\text{CH}_3$.",
          "Paso 2: Ese carbono tiene $2$ enlaces con los carbonos vecinos (los dos guiones) más $3$ hidrógenos = $5$ enlaces. ¡Incorrecto!",
          "Paso 3: Para que tenga $4$ enlaces, debe llevar solo $2$ hidrógenos: $\\text{CH}_2$.",
          "Paso 4: La fórmula correcta es $\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$.",
          "Paso 5: Verificamos: C de las puntas: $1+3=4$; C del medio: $2+2=4$. ¡Todo bien!"
        ],
        "finalAnswerLatex": "No es correcta. La fórmula correcta es $\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$ (propano, $\\text{C}_3\\text{H}_8$)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: poner CH₃ en el medio",
      "wrongLatex": "$\\text{CH}_3-\\text{CH}_3-\\text{CH}_3$ (el carbono central tendría $5$ enlaces: $2$ C–C + $3$ C–H)",
      "rightTitle": "Forma correcta: CH₂ en el medio",
      "rightLatex": "$\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$ (el carbono central tiene $4$ enlaces: $2$ C–C + $2$ C–H)",
      "whyItHappens": "Es común pensar que todos los carbonos llevan $3$ hidrógenos, pero olvidamos que los enlaces entre carbonos también cuentan. Para evitarlo, cuenta siempre los guiones que rodean al carbono y súmale los hidrógenos: debe dar exactamente $4$."
    },
    "miniCheck": {
      "prompt": "⚡ En la fórmula $\\text{CH}_3-\\text{CH}_2-\\text{CH}_3$, ¿cuántos enlaces tiene el carbono del medio?",
      "options": [
        "2 enlaces con carbonos y 2 con hidrógenos, total 4",
        "1 enlace con carbono y 3 con hidrógenos, total 4",
        "3 enlaces con carbonos y 1 con hidrógeno, total 4"
      ],
      "correctIndex": 0,
      "successFeedback": "¡Exacto! El carbono del medio está unido a dos carbonos (los guiones a izquierda y derecha) y a dos hidrógenos. 2+2=4. ¡Muy bien!",
      "retryFeedback": "Casi. Fíjate en los guiones que rodean al carbono central: hay dos guiones (enlaces C–C) y dos H pegados. Entonces 2+2=4. ¡Inténtalo de nuevo!"
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál sería la fórmula semidesarrollada del butano (4 carbonos en cadena)?",
        "options": [
          "$\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3$",
          "$\\text{CH}_3-\\text{CH}_3-\\text{CH}_3-\\text{CH}_3$",
          "$\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2$"
        ],
        "correctIndex": 0,
        "successFeedback": "¡Correcto! En el butano, los extremos son CH₃ y los dos carbonos del medio son CH₂. Cada uno completa sus 4 enlaces.",
        "retryFeedback": "Revisa: los extremos llevan 3 H (CH₃) y los del medio llevan 2 H (CH₂). La opción con CH₃ en el medio daría 5 enlaces. ¡Prueba otra vez!"
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya sabes contar los 4 enlaces como un experto.",
      "¡Excelente! Cada carbono está feliz con sus 4 enlaces.",
      "¡Muy bien! Ahora puedes escribir fórmulas semidesarrolladas sin errores."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse. Recuerda: enlaces C + H = 4.",
      "¡Tú puedes! Vuelve a contar los guiones y los hidrógenos, verás que sale."
    ]
  },
  "tema-niv-qui-grupos": {
    "topicId": "tema-niv-qui-grupos",
    "realWorldHook": "¿Alguna vez te has puesto alcohol en una herida o has olido el aroma del vinagre? El alcohol medicinal que usamos en Bolivia es etanol, un alcohol. Y el éter, aunque menos común, se usa en algunos productos de limpieza. ¡Hoy aprenderás a reconocer estas familias por su grupo oxigenado!",
    "comic": {
      "mateoAsk": "Profe, ¿cómo distingo un alcohol de un éter? Ambos tienen oxígeno, ¿no?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el alcohol tiene el grupo $-\text{OH}$ pegado a una cadena de carbonos, como en $\text{CH}_3-\text{CH}_2-\text{OH}$, que es el etanol. En cambio, el éter tiene un oxígeno en medio de dos cadenas: $\text{R}-\text{O}-\text{R}$. Es como si el oxígeno fuera un puente entre dos carbonos. En el alcohol, el $-\text{OH}$ está en la punta, como un banderín.",
      "mateoAha": "¡Ah! Entonces el $-\text{OH}$ es como una bandera en el extremo de la cadena, y el éter es como un puente de oxígeno entre dos cadenas."
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%82-OH&products=Etanol&label=Alcohol+(-OH)",
    "visualDiagramCaption": "Grupo −OH unido a cadena de carbonos: CH₃−CH₂−OH es Etanol (Alcohol).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Reconoce el grupo $-\text{OH}$",
        "title": "Los alcoholes tienen el grupo $-\text{OH}$ unido a un carbono",
        "detail": "El grupo $-\text{OH}$ se llama **hidroxilo** y está formado por un átomo de oxígeno y uno de hidrógeno.\nEn un alcohol, este grupo se une **directamente a un carbono** de la cadena.\nPor ejemplo, en el etanol: $\text{CH}_3-\text{CH}_2-\text{OH}$.\nLa terminación del nombre es **-ol** (etanol, metanol, propanol)."
      },
      {
        "badge": "2️⃣ Identifica el oxígeno puente",
        "title": "Los éteres tienen un oxígeno entre dos cadenas de carbono: $\text{R}-\text{O}-\text{R}$",
        "detail": "En un éter, el oxígeno está **en medio** de dos grupos carbonados.\nNo hay $-\text{OH}$ en la punta; el oxígeno está unido a dos carbonos.\nEjemplo: $\text{CH}_3-\text{O}-\text{CH}_3$ (dimetil éter).\nSu nombre termina en **-éter** o se nombra como “alcoxi alcano”."
      },
      {
        "badge": "3️⃣ No confundas alcohol con hidróxido",
        "title": "Alcohol orgánico vs. hidróxido inorgánico",
        "detail": "Un alcohol como $\text{CH}_3\text{OH}$ tiene el $-\text{OH}$ unido a **carbono**.\nUn hidróxido como $\text{NaOH}$ tiene el $-\text{OH}$ unido a un **metal** (sodio).\nEl alcohol es orgánico y covalente; el hidróxido es inorgánico y iónico.\n¡No son lo mismo!"
      },
      {
        "badge": "4️⃣ Practica con la fórmula",
        "title": "Dada una estructura, identifica la familia",
        "detail": "Si ves $-\text{OH}$ en la punta de una cadena de carbonos → **alcohol**.\nSi ves $-\text{O}-$ entre dos carbonos → **éter**.\nSi ves $-\text{OH}$ unido a un metal → **hidróxido** (base).\nRecuerda: $-\text{OH}$ = alcohol (-ol) · $\text{R}-\text{O}-\text{R}$ = éter."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar alcohol o éter",
        "problemLatex": "Clasifica la siguiente molécula: $\\text{CH}_3-\\text{CH}_2-\\text{OH}$",
        "stepsLatex": [
          "Paso 1: Observar el grupo funcional. Hay un grupo $-\\text{OH}$ unido a un carbono.",
          "Paso 2: El $-\\text{OH}$ está en el extremo de la cadena, no entre dos carbonos.",
          "Paso 3: Por lo tanto, es un alcohol. Su nombre termina en -ol: etanol."
        ],
        "finalAnswerLatex": "Es un **alcohol** (etanol)."
      },
      {
        "level": "EXAMEN",
        "title": "Distinguir alcohol de hidróxido",
        "problemLatex": "¿Cuál de las siguientes sustancias es un alcohol? Justifica: $\\text{NaOH}$, $\\text{CH}_3\\text{OH}$, $\\text{CH}_3-\\text{O}-\\text{CH}_3$",
        "stepsLatex": [
          "Paso 1: $\\text{NaOH}$ tiene el grupo $-\\text{OH}$ unido a un metal (sodio). Es un hidróxido inorgánico, no un alcohol.",
          "Paso 2: $\\text{CH}_3\\text{OH}$ tiene el grupo $-\\text{OH}$ unido a un carbono. Es un alcohol (metanol).",
          "Paso 3: $\\text{CH}_3-\\text{O}-\\text{CH}_3$ tiene un oxígeno entre dos carbonos. Es un éter (dimetil éter).",
          "Paso 4: Por lo tanto, el alcohol es $\\text{CH}_3\\text{OH}$."
        ],
        "finalAnswerLatex": "El alcohol es $\\text{CH}_3\\text{OH}$ (metanol)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir alcohol con hidróxido",
      "wrongLatex": "Pensar que $\\text{NaOH}$ es un alcohol porque tiene $-\\text{OH}$.",
      "rightTitle": "Forma correcta: verificar a qué está unido el $-\\text{OH}$",
      "rightLatex": "En $\\text{NaOH}$, el $-\\text{OH}$ está unido a un metal (Na). Es un hidróxido. En $\\text{CH}_3\\text{OH}$, el $-\\text{OH}$ está unido a un carbono. Es un alcohol.",
      "whyItHappens": "Ambos tienen el grupo $-\\text{OH}$, pero en los alcoholes el $-\\text{OH}$ se une a carbono, mientras que en los hidróxidos se une a un metal. Para evitar el error, fíjate en el átomo vecino al $-\\text{OH}$."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué grupo funcional caracteriza a un alcohol?",
      "options": [
        "Un oxígeno entre dos carbonos ($-\\text{O}-$)",
        "Un grupo $-\\text{OH}$ unido a un carbono",
        "Un grupo $-\\text{OH}$ unido a un metal"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! En los alcoholes, el grupo $-\\text{OH}$ está unido directamente a un carbono de la cadena.",
      "retryFeedback": "Casi. Recuerda: el alcohol tiene $-\\text{OH}$ en un carbono, no entre carbonos ni unido a metal."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Cuál de estas moléculas es un éter?",
        "options": [
          "$\\text{CH}_3-\\text{CH}_2-\\text{OH}$",
          "$\\text{CH}_3-\\text{O}-\\text{CH}_3$",
          "$\\text{KOH}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! $\\text{CH}_3-\\text{O}-\\text{CH}_3$ tiene un oxígeno puente entre dos carbonos, es un éter.",
        "retryFeedback": "Revisa: el éter tiene un oxígeno entre dos carbonos. Las otras opciones son alcohol e hidróxido."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya reconoces alcoholes y éteres como un experto.",
      "¡Sigue así! Cada grupo funcional es como una pieza de rompecabezas.",
      "¡Perfecto! Ahora puedes identificar estas familias en cualquier molécula."
    ],
    "funErrorMessages": [
      "No te preocupes, es común confundirse al inicio. Vuelve a mirar el grupo funcional con calma.",
      "Recuerda: el alcohol tiene $-\\text{OH}$ en un carbono, el éter tiene $-\\text{O}-$ entre carbonos. ¡Tú puedes!"
    ]
  },
  "tema-niv-qui-carbonilo": {
    "topicId": "tema-niv-qui-carbonilo",
    "realWorldHook": "¿Alguna vez has olido el quitaesmalte de uñas? ¡Ese olor es de la acetona, una cetona! También los aldehídos están en el aroma de la canela o en el formaldehído que se usa para conservar muestras. En Bolivia, la acetona se vende en las farmacias y ferreterías para limpiar pintura o uñas.",
    "comic": {
      "mateoAsk": "Profe, ¿por qué la acetona se llama propanona y no propanal? ¿No que el grupo carbonilo es el mismo?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el grupo carbonilo $-\text{CO}-$ está en medio de la cadena, entre dos carbonos: $\text{CH}_3-\text{CO}-\text{CH}_3$. Eso es una cetona, y su nombre es propanona (acetona). Si el $-\text{CHO}$ estuviera en la punta, sería un aldehído, como el propanal. La diferencia está en la posición: punta = aldehído (-al), medio = cetona (-ona).",
      "mateoAha": "¡Ah! Entonces la acetona es cetona porque el $-\text{CO}-$ está en el medio, como un puente entre dos carbonos."
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=CH%E2%82%83-CO-CH%E2%82%83&products=Acetona&label=Cetona+(-CO-)",
    "visualDiagramCaption": "Grupo carbonilo −CO− en medio de la cadena: CH₃−CO−CH₃ es la Propanona (Acetona).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Grupo carbonilo",
        "title": "El grupo carbonilo es $\text{C}=\text{O}$",
        "detail": "El carbono se une con doble enlace al oxígeno: $\text{C}=\text{O}$.\nEste grupo puede estar en la **punta** de la cadena o en el **medio**.\nSi está en la punta, es **aldehído**; si está en el medio, es **cetona**."
      },
      {
        "badge": "2️⃣ Aldehídos",
        "title": "Aldehído: $-\text{CHO}$ en la punta",
        "detail": "El grupo $-\text{CHO}$ siempre va al final de la cadena.\nSe nombra con la terminación **-al**.\nEjemplo: $\text{CH}_3-\text{CHO}$ es **etanal** (acetaldehído)."
      },
      {
        "badge": "3️⃣ Cetonas",
        "title": "Cetona: $-\text{CO}-$ en el medio",
        "detail": "El grupo $-\text{CO}-$ está entre dos carbonos.\nSe nombra con la terminación **-ona**.\nEjemplo: $\text{CH}_3-\text{CO}-\text{CH}_3$ es **propanona** (acetona)."
      },
      {
        "badge": "4️⃣ Regla de oro",
        "title": "Diferencia clave: $-\text{CHO}$ vs $-\text{CO}-$",
        "detail": "**Aldehído**: $-\text{CHO}$ en la punta → sufijo **-al**.\n**Cetona**: $-\text{CO}-$ en el medio → sufijo **-ona**.\nAsí de simple: punta = aldehído, medio = cetona."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar aldehído o cetona",
        "problemLatex": "Clasifica la molécula $\\text{CH}_3-\\text{CO}-\\text{CH}_3$ como aldehído o cetona.",
        "stepsLatex": [
          "Paso 1: Localizar el grupo carbonilo $\\text{C}=\\text{O}$.",
          "Paso 2: Ver si está en la punta o en el medio. Aquí está entre dos carbonos: $\\text{CH}_3-\\text{CO}-\\text{CH}_3$.",
          "Paso 3: Como está en el medio, es una **cetona**."
        ],
        "finalAnswerLatex": "Es una **cetona** (propanona o acetona)."
      },
      {
        "level": "EXAMEN",
        "title": "Nombrar correctamente",
        "problemLatex": "¿Cuál es el nombre correcto de $\\text{CH}_3-\\text{CHO}$?",
        "stepsLatex": [
          "Paso 1: El grupo $\\text{CHO}$ está en la punta, entonces es un **aldehído**.",
          "Paso 2: La cadena tiene 2 carbonos: etano → etanal.",
          "Paso 3: El sufijo para aldehído es **-al**."
        ],
        "finalAnswerLatex": "El nombre es **etanal** (acetaldehído)."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico",
      "wrongLatex": "Llamar a $\\text{CH}_3-\\text{CO}-\\text{CH}_3$ 'propanal' porque tiene 3 carbonos.",
      "rightTitle": "Forma correcta",
      "rightLatex": "Como el $\\text{CO}$ está en el medio, es **propanona** (cetona).",
      "whyItHappens": "A veces confundimos el sufijo -al con -ona. Recuerda: si el carbonilo está en la punta, es aldehído (-al); si está en el medio, es cetona (-ona)."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Qué grupo funcional tiene un aldehído?",
      "options": [
        "$-\text{CO}-$ en el medio",
        "$-\text{CHO}$ en la punta",
        "$-\text{OH}$ en la punta"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! El aldehído tiene $-\text{CHO}$ en la punta y termina en -al.",
      "retryFeedback": "Casi. Recuerda: aldehído = $-\text{CHO}$ en la punta. Cetona = $-\text{CO}-$ en el medio."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ La molécula $\\text{CH}_3-\\text{CO}-\\text{CH}_3$ es:",
        "options": [
          "Un aldehído",
          "Una cetona",
          "Un alcohol"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El $-\text{CO}-$ está en el medio, así que es cetona (propanona).",
        "retryFeedback": "Fíjate que el $-\text{CO}-$ está entre dos carbonos, no en la punta. Entonces es cetona."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas aldehídos y cetonas.",
      "¡Eso es! La acetona no tiene secretos para ti.",
      "¡Perfecto! Sigue así, químico experto."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la diferencia entre punta y medio.",
      "Casi lo tienes, vuelve a mirar el grupo carbonilo."
    ]
  },
  "tema-niv-qui-acidos-carboxilicos": {
    "topicId": "tema-niv-qui-acidos-carboxilicos",
    "realWorldHook": "¿Alguna vez has probado el vinagre y sentiste ese sabor agrio? ¡Eso es un ácido carboxílico! Y cuando hueles una piña o una manzana, esos aromas dulces son ésteres. En Bolivia, el vinagre se usa en las ensaladas y los aromas frutales están en los refrescos y dulces. ¡La química está en tu cocina!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué el vinagre es agrio y las frutas huelen rico? ¿Qué tienen que ver esos grupos raros -COOH y -COO-?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: el grupo −COOH está en el CH₃−COOH, que es el Ácido etanoico o ácido acético, el del vinagre. Ese grupo −COOH tiene dos oxígenos y es el que da el sabor agrio. En cambio, cuando un ácido carboxílico reacciona con un alcohol, se forma un éster con el grupo −COO−, que tiene un oxígeno entre dos carbonos y da olores frutales, como el de la piña. ¡Es como un intercambio de piezas!",
      "mateoAha": "¡Ah! Entonces el −COOH es el agrio del vinagre y el −COO− es el aroma de las frutas. ¡Ya entendí!"
    },
    "visualDiagramUrl": "svg://chem-reaction?reactants=CH%E2%82%83-COOH&products=%C3%81cido+Ac%C3%A9tico&label=%C3%81cido+(-COOH)",
    "visualDiagramCaption": "Grupo −COOH: CH₃−COOH es el Ácido etanoico o ácido acético (el del vinagre).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Paso clave: El grupo −COOH",
        "title": "El grupo funcional de los ácidos carboxílicos es $-\text{COOH}$",
        "detail": "Los ácidos carboxílicos tienen un carbono unido a un oxígeno con doble enlace y a un grupo $-\text{OH}$.\nSe escribe como $-\text{COOH}$ y se llama **grupo carboxilo**.\nEjemplo: el ácido acético del vinagre es $\text{CH}_3-\text{COOH}$."
      },
      {
        "badge": "2️⃣ Paso clave: Nomenclatura -oico",
        "title": "Se nombran con la terminación **-oico**",
        "detail": "Para nombrar un ácido carboxílico, se toma el nombre del alcano con el mismo número de carbonos y se cambia la terminación **-ano** por **-oico**.\nEjemplo: $\text{CH}_3-\text{COOH}$ tiene 2 carbonos, proviene del etano, entonces se llama **ácido etanoico** (o acético).\nEl ácido fórmico ($\text{H}-\text{COOH}$) tiene 1 carbono y se llama **ácido metanoico**."
      },
      {
        "badge": "3️⃣ Paso clave: Formación de ésteres",
        "title": "Ácido carboxílico + alcohol → éster + agua",
        "detail": "Cuando un ácido carboxílico reacciona con un alcohol, se forma un **éster** y se libera agua.\nLa ecuación general es: $$\text{R}-\text{COOH} + \text{R'}-\text{OH} \rightarrow \text{R}-\text{COO}-\text{R'} + \text{H}_2\text{O}$$\nEl grupo $-\text{COO}-$ es el **grupo éster**, que da olores frutales."
      },
      {
        "badge": "4️⃣ Paso clave: Nomenclatura de ésteres",
        "title": "Los ésteres se nombran como **-oato de -ilo**",
        "detail": "El nombre del éster se forma con el ácido carboxílico (cambiando -oico por -oato) y el alcohol (cambiando -ol por -ilo).\nEjemplo: ácido etanoico + etanol → etanoato de etilo.\nEste éster tiene olor a piña."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Reconocer ácido carboxílico",
        "problemLatex": "Identifica si la molécula $\\text{CH}_3-\\text{COOH}$ es un ácido carboxílico o un éster. Nómbrala.",
        "stepsLatex": [
          "La molécula tiene el grupo $-\\text{COOH}$ al final.",
          "El grupo $-\\text{COOH}$ es característico de los ácidos carboxílicos.",
          "Tiene 2 carbonos, por lo que se nombra como **ácido etanoico**."
        ],
        "finalAnswerLatex": "Es un ácido carboxílico: **ácido etanoico** (o ácido acético)."
      },
      {
        "level": "EXAMEN",
        "title": "Formación de éster y su nombre",
        "problemLatex": "Escribe la reacción entre el ácido metanoico ($\\text{H}-\\text{COOH}$) y el etanol ($\\text{CH}_3-\\text{CH}_2-\\text{OH}$). Nombra el éster formado.",
        "stepsLatex": [
          "La reacción general es: ácido carboxílico + alcohol → éster + agua.",
          "El ácido metanoico aporta el grupo $-\\text{COO}-$ y el etanol aporta el grupo etilo ($-\\text{CH}_2-\\text{CH}_3$).",
          "El éster formado es $\\text{H}-\\text{COO}-\\text{CH}_2-\\text{CH}_3$.",
          "El nombre del ácido es metanoico → metanoato; el alcohol es etanol → etilo. Por tanto, el éster se llama **metanoato de etilo**."
        ],
        "finalAnswerLatex": "Reacción: $$\\text{H}-\\text{COOH} + \\text{CH}_3-\\text{CH}_2-\\text{OH} \\rightarrow \\text{H}-\\text{COO}-\\text{CH}_2-\\text{CH}_3 + \\text{H}_2\\text{O}$$ El éster es **metanoato de etilo**."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir −COOH con −CHO",
      "wrongLatex": "Pensar que $\\text{CH}_3-\\text{CHO}$ es un ácido carboxílico porque tiene un grupo con oxígeno.",
      "rightTitle": "Forma correcta: −COOH tiene dos oxígenos",
      "rightLatex": "El ácido acético es $\\text{CH}_3-\\text{COOH}$ (dos oxígenos). $\\text{CH}_3-\\text{CHO}$ es un aldehído (etanal) y solo tiene un oxígeno.",
      "whyItHappens": "A veces se confunde la escritura porque ambos grupos tienen un carbono unido a oxígeno. Pero el grupo carboxilo $-\text{COOH}$ siempre tiene **dos oxígenos** (uno con doble enlace y otro en el $-\text{OH}$), mientras que el grupo aldehído $-\text{CHO}$ tiene **un solo oxígeno**. Para no equivocarte, cuenta los oxígenos: si hay dos, es ácido carboxílico; si hay uno, es aldehído."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál de las siguientes moléculas es un ácido carboxílico?",
      "options": [
        "$\\text{CH}_3-\\text{COO}-\\text{CH}_3$",
        "$\\text{CH}_3-\\text{COOH}$",
        "$\\text{CH}_3-\\text{CHO}$"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Correcto! $\\text{CH}_3-\\text{COOH}$ tiene el grupo $-\\text{COOH}$, que es el grupo carboxilo. Es el ácido acético del vinagre.",
      "retryFeedback": "Casi. Recuerda: el ácido carboxílico debe tener el grupo $-\\text{COOH}$ (con dos oxígenos). Revisa las opciones."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ ¿Qué grupo funcional está presente en un éster?",
        "options": [
          "$-\\text{COOH}$",
          "$-\\text{COO}-$",
          "$-\\text{OH}$"
        ],
        "correctIndex": 1,
        "successFeedback": "¡Muy bien! El grupo $-\\text{COO}-$ es el grupo éster, que da los aromas frutales.",
        "retryFeedback": "Inténtalo de nuevo. El éster se forma al reaccionar un ácido carboxílico con un alcohol, y su grupo característico tiene un oxígeno entre dos carbonos."
      }
    ],
    "funSuccessMessages": [
      "¡Excelente! Ya dominas los ácidos carboxílicos y ésteres.",
      "¡Genial! Ahora puedes identificar el grupo −COOH y −COO− como un experto.",
      "¡Muy bien! Sigue así, la química orgánica es divertida."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa el grupo −COOH y verás que es fácil.",
      "Casi lo tienes, solo cuenta los oxígenos para no confundirte."
    ]
  },
  "tema-niv-qui-biomoleculas": {
    "topicId": "tema-niv-qui-biomoleculas",
    "realWorldHook": "Cuando desayunas una empanada con té dulce, tu cuerpo usa los glúcidos del pan para energía rápida. Si luego almuerzas un plato de fideo con carne, los lípidos de la carne y las proteínas del huevo se guardan o forman tus músculos. ¡Todo lo que comes son biomoléculas orgánicas!",
    "comic": {
      "mateoAsk": "Profe, ¿por qué decimos que las proteínas están hechas de aminoácidos y los glúcidos de monosacáridos? ¿No son todos iguales?",
      "profeExplain": "¡Buena pregunta, Mateo! Mira el gráfico: hay 1 tipo de glúcido (energía rápida), 2 de lípidos (reserva) y 3 de proteínas (hechas de aminoácidos). Es como un collar Mashal: las proteínas son collares de perlas llamadas aminoácidos. Los glúcidos son como el azúcar del té, que se descompone en monosacáridos para darte energía al toque. Los lípidos son como la reserva de Bs. que guardas para después.",
      "mateoAha": "¡Ah! Entonces el aminoácido es la perla del collar de proteína, y el monosacárido es el ladrillo del glúcido. ¡Ya no los confundo!"
    },
    "visualDiagramUrl": "svg://bar-chart?bars=Gl%C3%BAcidos:1,L%C3%ADpidos:2,Prote%C3%ADnas:3&title=BIOMOLECULAS",
    "visualDiagramCaption": "Biomoléculas: Glúcidos (energía rápida), Lípidos (reserva) y Proteínas (hechas de aminoácidos).",
    "detailedSteps": [
      {
        "badge": "1️⃣ Glúcidos: energía rápida",
        "title": "Los glúcidos son como el azúcar del té: $\\text{C}_6\\text{H}_{12}\\text{O}_6$ (glucosa)",
        "detail": "Los glúcidos o carbohidratos están formados por **monosacáridos** (azúcares simples).\nLa **glucosa** es el monosacárido más importante; tu cuerpo la usa para obtener energía inmediata.\nEjemplo cotidiano: el pan, el arroz y la papa se convierten en glucosa al digerirlos."
      },
      {
        "badge": "2️⃣ Lípidos: reserva de energía",
        "title": "Los lípidos son como una alcancía de Bs.: $\\text{ácidos grasos} + \\text{glicerol}$",
        "detail": "Los lípidos están formados por **ácidos grasos** y **glicerol** (un tipo de alcohol).\nSirven para almacenar energía a largo plazo en el tejido adiposo.\nEjemplo: la manteca, el aceite y la grasa de la carne son lípidos que tu cuerpo guarda para cuando necesites energía."
      },
      {
        "badge": "3️⃣ Proteínas: collares de aminoácidos",
        "title": "Las proteínas son collares Mashal: $\\text{aminoácido} \\to \\text{proteína}$",
        "detail": "Los **aminoácidos** son las unidades (monómeros) que se unen como perlas para formar proteínas.\nCada proteína tiene una secuencia específica de aminoácidos que determina su función.\nEjemplo: el huevo, la carne y las lentejas contienen proteínas que tu cuerpo descompone en aminoácidos para formar músculos y enzimas."
      },
      {
        "badge": "4️⃣ Regla de oro: cada biomolécula tiene su monómero",
        "title": "Monómero de glúcido = monosacárido; de proteína = aminoácido; de ADN = nucleótido",
        "detail": "**Glúcidos** $\\to$ monosacáridos (ej. glucosa).\n**Proteínas** $\\to$ aminoácidos.\n**ADN** $\\to$ nucleótidos.\nAsí como cada collar tiene sus propias perlas, cada biomolécula tiene su monómero específico."
      }
    ],
    "progressiveExamples": [
      {
        "level": "BASICO",
        "title": "Identificar el monómero de una proteína",
        "problemLatex": "¿Cuál es la unidad básica (monómero) de una proteína?",
        "stepsLatex": [
          "Las proteínas son polímeros formados por unidades llamadas aminoácidos.",
          "Los aminoácidos se unen mediante enlaces peptídicos, como perlas en un collar.",
          "Por lo tanto, el monómero de la proteína es el aminoácido."
        ],
        "finalAnswerLatex": "El monómero de una proteína es el **aminoácido**."
      },
      {
        "level": "EXAMEN",
        "title": "Distinguir entre glúcidos y proteínas",
        "problemLatex": "Un estudiante dice: 'La glucosa es el monómero de las proteínas'. ¿Es correcto? Justifica.",
        "stepsLatex": [
          "La glucosa es un monosacárido, que es el monómero de los glúcidos (carbohidratos).",
          "Las proteínas están formadas por aminoácidos, no por glucosa.",
          "Por lo tanto, la afirmación es incorrecta: la glucosa es monómero de glúcidos, no de proteínas."
        ],
        "finalAnswerLatex": "**Incorrecto**. La glucosa es monómero de glúcidos; el monómero de proteínas es el aminoácido."
      }
    ],
    "trapComparison": {
      "wrongTitle": "Error típico: confundir aminoácidos con monosacáridos",
      "wrongLatex": "Decir: 'El monómero de las proteínas es el monosacárido'",
      "rightTitle": "Forma correcta: cada biomolécula tiene su monómero",
      "rightLatex": "Proteínas $\\to$ aminoácidos; Glúcidos $\\to$ monosacáridos",
      "whyItHappens": "Es común confundir los términos porque ambos son monómeros, pero pertenecen a biomoléculas distintas. Para no equivocarte, recuerda la regla de oro: glúcidos con monosacáridos, proteínas con aminoácidos."
    },
    "miniCheck": {
      "prompt": "⚡ ¿Cuál es el monómero de los glúcidos?",
      "options": [
        "Aminoácido",
        "Monosacárido",
        "Nucleótido"
      ],
      "correctIndex": 1,
      "successFeedback": "¡Exacto! Los glúcidos están formados por monosacáridos, como la glucosa.",
      "retryFeedback": "Casi. Recuerda: los glúcidos son como el azúcar del té, su unidad es el monosacárido."
    },
    "extraMiniChecks": [
      {
        "prompt": "⚡ Si un collar de perlas representa una proteína, ¿qué representan las perlas?",
        "options": [
          "Monosacáridos",
          "Ácidos grasos",
          "Aminoácidos"
        ],
        "correctIndex": 2,
        "successFeedback": "¡Muy bien! Las perlas son los aminoácidos que forman la proteína.",
        "retryFeedback": "Piensa: las proteínas son collares de aminoácidos. Las perlas son los aminoácidos."
      }
    ],
    "funSuccessMessages": [
      "¡Genial! Ya dominas los monómeros de las biomoléculas.",
      "¡Excelente! Ahora puedes diferenciar glúcidos, lípidos y proteínas.",
      "¡Lo lograste! Sigue así, químico estrella."
    ],
    "funErrorMessages": [
      "No te preocupes, repasa la regla de oro y vuelve a intentarlo.",
      "Tranquilo, es común confundirse. Recuerda: cada biomolécula tiene su propio monómero."
    ]
  }
};
