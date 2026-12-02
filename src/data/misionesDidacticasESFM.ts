/**
 * CATALOGO OFICIAL DE 30 MISIONES DIDACTICAS ESFM
 * Metodologia: "Método Mashal" (Principio con analogía cotidiana + El Truco de Examen + Pizarra de trampas tachadas + Tu Turno con salvavidas).
 * Organizado en 5 Niveles Progresivos de 6 Misiones cada uno.
 */

export const MISIONES_DIDACTICAS_ESFM = [
  // ==========================================
  // NIVEL 1: FUNDAMENTOS Y DESARME DE TRAMPAS (Misiones 1 a 6)
  // ==========================================
  {
    dia: 1,
    nivel: 1,
    titulo: 'Misión 1: La Regla del Detective',
    subtituloDidactico: 'Aprende a responder solo con lo que dice el texto sin inventar suposiciones',
    areaFoco: 'Comprensión Lectora',
    duracion: '12 min',
    badgeColor: '#dc2626',
    badgeBg: '#fef2f2',
    principioClave: {
      titulo: 'No inventes lo que el texto no afirma',
      analogia: 'Si un testigo en un juicio dice: "Vi un auto rojo pasar a las 3:00", el juez no puede inventar que el chofer era un ladrón. En el examen es igual: la opción correcta solo dice lo que está escrito, no lo que tú supones.',
      truco: 'Tacha de inmediato opciones que usen palabras absolutas como: "SIEMPRE", "NUNCA", "TODOS" o "EXCLUSIVAMENTE". Suelen ser trampas.',
      porQueFunciona: 'Los evaluadores ponen opciones que suenan lógicas en la vida real, pero que el texto jamás mencionó.'
    },
    ejemploPizarra: {
      enunciado: 'El texto señala que el 20% de los bosques andinos se perdió entre 1900 y 1960. ¿Qué se deduce con certeza?',
      analisisOpciones: [
        { letra: 'A', texto: 'Se perdió la quinta parte de la cobertura forestal analizada.', esTrampa: false, explicacion: '✔️ Correcto: 20% es exactamente 1/5. Dice lo mismo con otras palabras.' },
        { letra: 'B', texto: 'Todos los campesinos talaron árboles de forma clandestina.', esTrampa: true, explicacion: '❌ Trampa de generalización: "Todos" y "clandestina" no están en el texto.' },
        { letra: 'C', texto: 'A partir de 1961 nunca más se volvió a cortar un árbol.', esTrampa: true, explicacion: '❌ Trampa de absolutismo: "nunca más" no está garantizado.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Texto: "El estudio demostró que los estudiantes que duermen 8 horas diarias rinden un 25% más en pruebas de retención que los que duermen 5 horas". ¿Qué es necesariamente cierto?',
      salvavidas: 'Busca la opción que compare el descanso adecuado con el rendimiento sin exagerar.',
      opciones: [
        { id: 'A', texto: 'Dormir 5 horas provoca reprobación automática en cualquier examen universitario.' },
        { id: 'B', texto: 'El descanso nocturno de 8 horas favoreció un mayor porcentaje de retención en la muestra analizada.' },
        { id: 'C', texto: 'Todos los alumnos con insomnio tienen coeficiente intelectual bajo.' },
        { id: 'D', texto: 'Nunca se debe estudiar después de las 9 de la noche.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La opción B resume fielmente los datos del estudio sin agregar dramatismo ni palabras exageradas.'
    }
  },
  {
    dia: 2,
    nivel: 1,
    titulo: 'Misión 2: La Fila del Cine (Ordenamiento Lineal)',
    subtituloDidactico: 'El truco de dibujar una línea para no marearte con los datos de posición',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Dibuja siempre tu borrador visual',
      analogia: 'Si te dicen: "Ana llegó antes que Beto, y Carlos al medio de ambos", dibuja en tu papel: [Ana ➔ Carlos ➔ Beto]. Nunca intentes retener 4 posiciones solo en la mente.',
      truco: 'Busca el "ancla fija": el dato con posición segura (ejemplo: "el arte es después del almuerzo").',
      porQueFunciona: 'Libera la memoria de trabajo y la respuesta salta a la vista en segundos.'
    },
    ejemploPizarra: {
      enunciado: 'Ciencias es antes del almuerzo. Arte es después del almuerzo. Matemática va entre Ciencias y Arte. ¿Qué es seguro?',
      analisisOpciones: [
        { letra: 'A', texto: 'Matemática se imparte entre Ciencias y Arte al centro del horario.', esTrampa: false, explicacion: '✔️ Correcto: calza exactamente en el medio de la línea temporal.' },
        { letra: 'B', texto: 'Arte es a primera hora de la mañana.', esTrampa: true, explicacion: '❌ Falso: el dato explícito dice que Arte es después del almuerzo.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'En una competencia: Lucía llegó antes que Marcos. Marcos llegó antes que Rosa. Valeria llegó antes que Lucía. ¿Quién llegó en último lugar?',
      salvavidas: 'Escribe la fila: Valeria ➔ Lucía ➔ Marcos ➔ Rosa. Mira quién quedó al final.',
      opciones: [
        { id: 'A', texto: 'Valeria' },
        { id: 'B', texto: 'Lucía' },
        { id: 'C', texto: 'Marcos' },
        { id: 'D', texto: 'Rosa' }
      ],
      correcta: 'D',
      explicacionFinal: 'El orden de llegada de primero a último es Valeria ➔ Lucía ➔ Marcos ➔ Rosa. La última es Rosa.'
    }
  },
  {
    dia: 3,
    nivel: 1,
    titulo: 'Misión 3: Ser, Saber, Hacer, Decidir',
    subtituloDidactico: 'Las 4 Dimensiones de la Ley 070 explicadas para no confundirlas nunca',
    areaFoco: 'Conocimientos Generales',
    duracion: '12 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Las 4 Dimensiones Humanas del Modelo',
      analogia: 'Ser = Tus valores y ética (corazón). Saber = La teoría y conceptos (mente). Hacer = Aplicar con las manos y técnica (cuerpo). Decidir = Impacto político y liderazgo comunitario (comunidad).',
      truco: 'Si la pregunta habla de "liderazgo, transformación de la comunidad o postura política", la respuesta SIEMPRE es DECIDIR.',
      porQueFunciona: 'El Ministerio formula preguntas clasificando acciones escolares en estas cuatro cajas.'
    },
    ejemploPizarra: {
      enunciado: '¿A qué dimensión corresponde cuando un curso organiza un proyecto de huerto escolar para abastecer el comedor comunal?',
      analisisOpciones: [
        { letra: 'A', texto: 'Dimensión del Decidir y Hacer.', esTrampa: false, explicacion: '✔️ Correcto: hay aplicación práctica (Hacer) con impacto organizativo comunitario (Decidir).' },
        { letra: 'B', texto: 'Exclusivamente la dimensión del Saber pasivo.', esTrampa: true, explicacion: '❌ Falso: no es un examen teórico de memoria, es acción colectiva.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'En la evaluación sociocomunitaria, cuando un docente califica los valores de respeto, solidaridad y reciprocidad (ayni) del estudiante, ¿qué dimensión evalúa?',
      salvavidas: 'Recuerda: principios y valores personales pertenecen al SER.',
      opciones: [
        { id: 'A', texto: 'Dimensión del Saber' },
        { id: 'B', texto: 'Dimensión del Ser' },
        { id: 'C', texto: 'Dimensión del Decidir' },
        { id: 'D', texto: 'Dimensión del Conocer' }
      ],
      correcta: 'B',
      explicacionFinal: 'Los principios, valores espirituales, respeto y solidaridad corresponden a la dimensión del Ser.'
    }
  },
  {
    dia: 4,
    nivel: 1,
    titulo: 'Misión 4: La Hamburguesa de Lectura',
    subtituloDidactico: 'Cómo hallar la idea central de un artículo largo leyendo el pan de arriba y de abajo',
    areaFoco: 'Comprensión Lectora',
    duracion: '15 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'El pan de arriba y el pan de abajo',
      analogia: 'Un artículo académico es como una hamburguesa: el pan superior (introducción/resumen) y el pan inferior (conclusión) concentran la idea matriz. La carne y lechuga del medio son solo ejemplos y datos.',
      truco: 'Lee primero las preguntas, luego el primer y último párrafo. Te ahorrarás 10 minutos por artículo.',
      porQueFunciona: 'Las preguntas oficiales de la ESFM casi siempre preguntan por el propósito global del texto.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál es la función del párrafo de conclusiones en un texto sobre cambio climático?',
      analisisOpciones: [
        { letra: 'A', texto: 'Sintetizar los hallazgos principales y plantear opciones viables de mitigación comunitaria.', esTrampa: false, explicacion: '✔️ Correcto: cierra el círculo de la introducción.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Un texto dedica 3 páginas a estadísticas de sequía y en el último párrafo concluye: "Por tanto, recuperar las zanjas de infiltración ancestrales es la alternativa más costo-eficiente para el altiplano". ¿Cuál es la tesis central?',
      salvavidas: 'La palabra "Por tanto" marca la conclusión definitiva del autor.',
      opciones: [
        { id: 'A', texto: 'Que las estadísticas de sequía están mal calculadas.' },
        { id: 'B', texto: 'Que las zanjas de infiltración ancestrales son la solución viable y eficiente propuesta para mitigar la sequía.' },
        { id: 'C', texto: 'Que el altiplano debe ser abandonado por falta de agua.' },
        { id: 'D', texto: 'Que la tecnología moderna reemplazó por completo a la agricultura.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La tesis se ubica en el cierre: la recuperación de técnicas ancestrales como solución práctica sustentada.'
    }
  },
  {
    dia: 5,
    nivel: 1,
    titulo: 'Misión 5: Silogismos sin Fórmulas Raras',
    subtituloDidactico: 'Deducciones lógicas cotidianas: si todos los A son B, y X es A...',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Los Círculos que se encierran (Diagramas de Venn simples)',
      analogia: 'Si todos los paceños son bolivianos, el círculo de "paceños" está dentro del círculo de "bolivianos". Si Juan es paceño, obligatoriamente está dentro de Bolivia.',
      truco: 'Cuidado con el sentido contrario: que todos los paceños sean bolivianos NO significa que todos los bolivianos sean paceños.',
      porQueFunciona: 'Evita la trampa de la deducción inversa que los exámenes siempre usan para confundir.'
    },
    ejemploPizarra: {
      enunciado: 'Premisa 1: Todas las maestras de la escuela tienen título. Premisa 2: Sonia trabaja como maestra en esa escuela. ¿Qué se deduce?',
      analisisOpciones: [
        { letra: 'A', texto: 'Sonia tiene título profesional.', esTrampa: false, explicacion: '✔️ Correcto: entra en el grupo universal.' },
        { letra: 'B', texto: 'Sonia es la directora de la escuela.', esTrampa: true, explicacion: '❌ Trampa de invención: el dato jamás se mencionó.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Premisa 1: Ningún ave marina tiene branquias. Premisa 2: El pelícano es un ave marina. ¿Cuál afirmación es necesariamente verdadera?',
      salvavidas: 'Si ningún miembro del grupo tiene esa característica, el pelícano tampoco puede tenerla.',
      opciones: [
        { id: 'A', texto: 'El pelícano no tiene branquias.' },
        { id: 'B', texto: 'El pelícano puede respirar bajo el agua en verano.' },
        { id: 'C', texto: 'Todas las aves marinas vuelan de noche.' },
        { id: 'D', texto: 'Algunos pelícanos tienen branquias pequeñas.' }
      ],
      correcta: 'A',
      explicacionFinal: 'Por deducción directa: al ser un ave marina y ninguna tener branquias, el pelícano no tiene branquias.'
    }
  },
  {
    dia: 6,
    nivel: 1,
    titulo: 'Misión 6: Control del Reloj y Hoja Óptica',
    subtituloDidactico: 'La técnica de las 3 pasadas para resolver 50 preguntas en 90 minutos',
    areaFoco: 'Todas las Áreas',
    duracion: '20 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'La Regla de las 3 Pasadas',
      analogia: 'En una cosecha de manzanas, primero recoges las que están a mano baja (fáciles). Luego buscas la escalera para las medianas. Al final intentas las más altas. Si te quedas 15 minutos en una sola manzana alta, se te acaba el día.',
      truco: 'Usa el botón "Bandera de Revisión". Si una pregunta te toma más de 1 minuto, márcala y sigue adelante.',
      porQueFunciona: 'Aseguras 35 puntos fáciles garantizados antes de que la presión del tiempo te gane.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál es el peor error táctico en el examen por computadora de la ESFM?',
      analisisOpciones: [
        { letra: 'A', texto: 'Quedarse estancado 10 minutos resolviendo un ejercicio difícil y dejar preguntas fáciles sin contestar al final.', esTrampa: false, explicacion: '✔️ Correcto: todas las preguntas valen igual; perder tiempo en una cuesta puntos al final.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Si estás en la pregunta 15 y no estás seguro de la respuesta pero ya pasaron 2 minutos, ¿qué debes hacer según la estrategia?',
      salvavidas: 'Marca tu mejor descarte, ponle la bandera de revisión y avanza a la siguiente.',
      opciones: [
        { id: 'A', texto: 'Cerrar el sistema y rendirse.' },
        { id: 'B', texto: 'Seleccionar tu mejor deducción, marcar la bandera de revisión y avanzar a las siguientes para asegurar tiempo.' },
        { id: 'C', texto: 'Esperar 15 minutos hasta que se te ocurra la fórmula exacta.' },
        { id: 'D', texto: 'Dejar el examen a la mitad.' }
      ],
      correcta: 'B',
      explicacionFinal: 'Aseguras un intento y continuas sumando en las preguntas que sí dominas sin arriesgar el reloj.'
    }
  },

  // ==========================================
  // NIVEL 2: PROFUNDIZACION EN COMPRENSION Y ARTICULOS (Misiones 7 a 12)
  // ==========================================
  {
    dia: 7,
    nivel: 2,
    titulo: 'Misión 7: Descifrar Porcentajes y Proporciones en Textos',
    subtituloDidactico: 'Traduce porcentajes a fracciones sencillas (20% = 1/5, 25% = 1/4, 50% = la mitad)',
    areaFoco: 'Comprensión Lectora',
    duracion: '15 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'Equivalencias Numéricas Rápidas',
      analogia: 'Un pastel de 4 pedazos: comer 1 pedazo es el 25% (un cuarto). Comer 2 es el 50% (la mitad). Comer 1 de 5 es el 20% (un quinto).',
      truco: 'Los exámenes suelen cambiar los números del texto por palabras: si el texto dice "75%", la clave dirá "tres cuartas partes".',
      porQueFunciona: 'Mide si de verdad comprendiste la magnitud o si solo buscas el símbolo % con la vista.'
    },
    ejemploPizarra: {
      enunciado: 'El texto indica que 3 de cada 4 escuelas rurales tienen huertos escolares. ¿Cuál es el porcentaje equivalente?',
      analisisOpciones: [
        { letra: 'A', texto: 'El 75% de las escuelas rurales cuenta con huerto escolar.', esTrampa: false, explicacion: '✔️ Correcto: 3/4 equivale al 75%.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Texto: "La investigación reveló que la mitad de los postulantes no leyó la convocatoria oficial y una cuarta parte no presentó certificados a tiempo". ¿Qué porcentaje en conjunto representa esto?',
      salvavidas: 'Mitad = 50%. Cuarta parte = 25%. Súmalos.',
      opciones: [
        { id: 'A', texto: '90%' },
        { id: 'B', texto: '75%' },
        { id: 'C', texto: '50%' },
        { id: 'D', texto: '25%' }
      ],
      correcta: 'B',
      explicacionFinal: '50% (la mitad) + 25% (un cuarto) = 75% del universo analizado.'
    }
  },
  {
    dia: 8,
    nivel: 2,
    titulo: 'Misión 8: Analogías Verbales en Parejas',
    subtituloDidactico: 'La relación entre palabras: A es a B como C es a D',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Haz una oración puente entre las dos palabras',
      analogia: 'Si te dan [Pincel : Pintor], haz la oración: "El pincel es la herramienta del pintor". Luego prueba esa misma oración con las opciones.',
      truco: 'Mantén siempre el mismo orden: objeto a persona, causa a efecto, parte al todo.',
      porQueFunciona: 'La mente elimina instantáneamente 3 opciones que no cumplen la relación gramatical exacta.'
    },
    ejemploPizarra: {
      enunciado: 'Tiza es a Pizarra como...',
      analisisOpciones: [
        { letra: 'A', texto: 'Marcador es a Papelógrafo.', esTrampa: false, explicacion: '✔️ Correcto: instrumento de escritura sobre superficie vertical educativa.' },
        { letra: 'B', texto: 'Libro es a Mochila.', esTrampa: true, explicacion: '❌ Relación distinta: contenedor y contenido, no escritura.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Microscopio : Biólogo como...',
      salvavidas: 'Oración puente: "El microscopio es la herramienta óptica fundamental del biólogo". ¿Cuál par cumple exactamente esa relación?',
      opciones: [
        { id: 'A', texto: 'Telescopio : Astrónomo' },
        { id: 'B', texto: 'Hospital : Médico' },
        { id: 'C', texto: 'Pintura : Museo' },
        { id: 'D', texto: 'Auto : Conductor' }
      ],
      correcta: 'A',
      explicacionFinal: 'El telescopio es el instrumento óptico característico del astrónomo, idéntico a microscopio para biólogo.'
    }
  },
  {
    dia: 9,
    nivel: 2,
    titulo: 'Misión 9: La Constitución Política y la Educación',
    subtituloDidactico: 'Artículos 77 al 90: Educación única, intercultural, descolonizadora y gratuita',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'La Educación es la Función Suprema del Estado',
      analogia: 'Así como el corazón es el órgano vital indispensable para el cuerpo, la Constitución establece que la educación es la primera responsabilidad financiera y social del Estado boliviano.',
      truco: 'El sistema educativo es: Unitario, Público, Universal, Democrático, Participativo, Comunitario, Descolonizador y de Calidad.',
      porQueFunciona: 'Los reactivos de la CPE confrontan estos adjetivos contra modelos privatizadores o elitistas.'
    },
    ejemploPizarra: {
      enunciado: 'Según el Artículo 77 de la CPE, la educación constituye:',
      analisisOpciones: [
        { letra: 'A', texto: 'Una función suprema y primera responsabilidad financiera del Estado.', esTrampa: false, explicacion: '✔️ Literal constitucional del Art. 77.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Cuál de los siguientes principios define al Sistema Educativo Plurinacional según la Constitución?',
      salvavidas: 'Recuerda que el modelo valora la diversidad de naciones originarias y la gratuidad.',
      opciones: [
        { id: 'A', texto: 'Educación arancelada y selectiva por estrato social.' },
        { id: 'B', texto: 'Educación intracultural, intercultural y plurilingüe en todo el sistema.' },
        { id: 'C', texto: 'Enseñanza exclusivamente en lengua extranjera obligatoria.' },
        { id: 'D', texto: 'Administración delegada a empresas multinacionales.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La CPE y Ley 070 establecen la educación intracultural, intercultural y plurilingüe en todo el territorio.'
    }
  },
  {
    dia: 10,
    nivel: 2,
    titulo: 'Misión 10: Conectores de Oposición y Causa',
    subtituloDidactico: 'Palabras mágicas: "Sin embargo", "Por tanto", "En cambio", "Debido a"',
    areaFoco: 'Comprensión Lectora',
    duracion: '12 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'Los semáforos del texto',
      analogia: 'Un conector es una señal de tránsito. "Sin embargo" es una curva cerrada (cambio de idea). "Por tanto" es la meta (conclusión). "Porque" es el motor (la causa).',
      truco: 'Cuando veas "Sin embargo" o "No obstante", lo que el autor realmente defiende viene INMEDIATAMENTE DESPUÉS.',
      porQueFunciona: 'Muchas preguntas intentan hacerte elegir la idea que estaba antes del "sin embargo", que era solo una concesión.'
    },
    ejemploPizarra: {
      enunciado: '"Se invirtieron millones en tecnología; sin embargo, los hábitos de lectura no mejoraron". ¿Qué se concluye?',
      analisisOpciones: [
        { letra: 'A', texto: 'La inversión tecnológica por sí sola no garantizó la mejora en los hábitos lectores.', esTrampa: false, explicacion: '✔️ Correcto: el "sin embargo" marca el resultado real.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Texto: "El clima fue desfavorable durante la siembra; no obstante, la aplicación de abono orgánico tradicional permitió una cosecha récord". ¿Cuál fue el factor determinante del éxito?',
      salvavidas: 'Mira lo que viene después de "no obstante".',
      opciones: [
        { id: 'A', texto: 'El clima desfavorable.' },
        { id: 'B', texto: 'La aplicación de abono orgánico tradicional.' },
        { id: 'C', texto: 'La importación de semillas químicas.' },
        { id: 'D', texto: 'La suspensión de la cosecha.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El conector "no obstante" rescata la acción eficaz que superó la dificultad climática.'
    }
  },
  {
    dia: 11,
    nivel: 2,
    titulo: 'Misión 11: Secuencias Numéricas y Patrones Ocultos',
    subtituloDidactico: 'El truco de mirar las diferencias entre números vecinos (+2, +4, +8 o ×2)',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Escribe las diferencias debajo de la serie',
      analogia: 'Es como subir escalones: si el primer paso sube 2, el siguiente 4, y el siguiente 6... estás subiendo de 2 en 2 cada vez.',
      truco: 'Resta cada número con su anterior. Si la diferencia no es constante, fíjate si se duplica o si son números primos.',
      porQueFunciona: 'El 90% de las secuencias de las ESFM son de diferencias crecientes o alternadas.'
    },
    ejemploPizarra: {
      enunciado: '¿Qué número sigue en la serie: 3, 6, 12, 24, ...?',
      analisisOpciones: [
        { letra: 'A', texto: '48 (cada número se multiplica por 2).', esTrampa: false, explicacion: '✔️ Correcto: 24 × 2 = 48.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Qué número continúa la secuencia: 2, 5, 10, 17, 26, ...?',
      salvavidas: 'Calcula las diferencias: 5-2=3, 10-5=5, 17-10=7, 26-17=9. Las diferencias van +3, +5, +7, +9... ¿Cuál toca sumar ahora?',
      opciones: [
        { id: 'A', texto: '35' },
        { id: 'B', texto: '37' },
        { id: 'C', texto: '39' },
        { id: 'D', texto: '41' }
      ],
      correcta: 'B',
      explicacionFinal: 'Las diferencias son números impares (+3, +5, +7, +9, +11). Sumamos 26 + 11 = 37.'
    }
  },
  {
    dia: 12,
    nivel: 2,
    titulo: 'Misión 12: Historia de la Educación: Warisata',
    subtituloDidactico: 'Elizardo Pérez y Avelino Siñani (1931): La Escuela Ayllu productiva',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Warisata: Escuela de Trabajo y Libertad',
      analogia: 'Warisata no era un aula con pupitres cerrados; era una comunidad donde se aprendía haciendo tejas, cultivando la tierra y gobernando con el Parlamento de Amautas.',
      truco: 'Si te preguntan por los fundadores de la educación comunitaria indígena en 1931: Avelino Siñani (sabio comunario) y Elizardo Pérez (maestro).',
      porQueFunciona: 'La Ley 070 lleva sus nombres precisamente porque retoma la filosofía de Warisata.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál era el pilar pedagógico fundamental de la Escuela Ayllu de Warisata?',
      analisisOpciones: [
        { letra: 'A', texto: 'La vinculación del estudio con el trabajo productivo y la organización comunitaria.', esTrampa: false, explicacion: '✔️ Correcto: aprender produciendo para la comunidad.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'En la experiencia de Warisata fundada en 1931, ¿qué rol cumplía el Parlamento de Amautas?',
      salvavidas: 'Eran las autoridades tradicionales indígenas que co-gobernaban la escuela junto a los maestros.',
      opciones: [
        { id: 'A', texto: 'Era un tribunal que sancionaba a los maestros con multas de dinero.' },
        { id: 'B', texto: 'Era el órgano de gobierno comunitario y sabios que orientaba y administraba la escuela en asamblea.' },
        { id: 'C', texto: 'Una delegación extranjera enviada desde Europa.' },
        { id: 'D', texto: 'Un grupo de estudiantes de primaria que no asistía a clases.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El Parlamento de Amautas garantizaba que la comunidad y los ancianos sabios administraran su propia educación.'
    }
  },

  // ==========================================
  // NIVEL 3: AGILIDAD LÓGICA Y RESOLUCIÓN AVANZADA (Misiones 13 a 18)
  // ==========================================
  {
    dia: 13,
    nivel: 3,
    titulo: 'Misión 13: Conjuntos y el "Al Menos Uno"',
    subtituloDidactico: 'Problemas de personas que estudian Música, Danza o ambas cosas',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Resta siempre la intersección',
      analogia: 'Si tienes 10 personas con gorra y 10 con bufanda, no necesariamente son 20 personas. Si 5 llevan ambas prendas, el total real es 10 + 10 - 5 = 15 personas.',
      truco: 'Para no contar dos veces a los mismos: Total = Grupo A + Grupo B - Los que hacen ambos.',
      porQueFunciona: 'Es el error número uno en los reactivos de conjuntos de admisión universitaria.'
    },
    ejemploPizarra: {
      enunciado: 'De 30 postulantes, 18 postulan a Lenguaje y 16 a Matemática. Si 6 postulan a ambas, ¿cuántos postulan al menos a una?',
      analisisOpciones: [
        { letra: 'A', texto: '28 postulantes (18 + 16 - 6 = 28).', esTrampa: false, explicacion: '✔️ Correcto: se restan los 6 repetidos.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'En un aula de 40 alumnos: 25 practican fútbol y 20 practican voleibol. Si 10 practican ambos deportes, ¿cuántos alumnos practican al menos uno de los dos deportes?',
      salvavidas: 'Aplica la regla: 25 + 20 - 10.',
      opciones: [
        { id: 'A', texto: '45' },
        { id: 'B', texto: '35' },
        { id: 'C', texto: '30' },
        { id: 'D', texto: '25' }
      ],
      correcta: 'B',
      explicacionFinal: '25 (fútbol) + 20 (voleibol) - 10 (ambos) = 35 alumnos en total.'
    }
  },
  {
    dia: 14,
    nivel: 3,
    titulo: 'Misión 14: Distinguir Hecho vs. Opinión',
    subtituloDidactico: 'Un hecho se puede comprobar con datos; una opinión es un juicio personal subjetivo',
    areaFoco: 'Comprensión Lectora',
    duracion: '12 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'La prueba de la cámara de video',
      analogia: 'Una cámara puede registrar: "El termómetro marca 5 °C" (Hecho). La cámara NO puede registrar: "Este frío es insoportable y deprimente" (Opinión).',
      truco: 'Si la frase usa adjetivos como "maravilloso", "terrible", "el mejor", "injusto"... es una OPINIÓN, no un hecho comprobable.',
      porQueFunciona: 'El examen mide si el futuro maestro sabe separar datos verificables de sesgos personales.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál de los siguientes enunciados es un HECHO comprobable y no una opinión?',
      analisisOpciones: [
        { letra: 'A', texto: 'Bolivia cuenta con 36 nacionalidades reconocidas en la Constitución.', esTrampa: false, explicacion: '✔️ Correcto: hecho normativo verificable en el texto constitucional.' },
        { letra: 'B', texto: 'La geografía andina es la más hermosa de todo el continente.', esTrampa: true, explicacion: '❌ Opinión: "la más hermosa" es un juicio estético subjetivo.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Identifica cuál de las siguientes opciones expresa un hecho objetivo:',
      salvavidas: 'Busca la opción que registre un dato numérico o evento medible sin adjetivos emocionales.',
      opciones: [
        { id: 'A', texto: 'La novela leída por el curso es la más aburrida del año.' },
        { id: 'B', texto: 'El examen de admisión se llevará a cabo el 24 de enero según la resolución ministerial.' },
        { id: 'C', texto: 'Todos los evaluadores son personas sumamente estrictas.' },
        { id: 'D', texto: 'Es injusto que las clases comiencen tan temprano.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La fecha y la resolución ministerial son datos verificables y objetivos (hecho).'
    }
  },
  {
    dia: 15,
    nivel: 3,
    titulo: 'Misión 15: Estructura del Estado Plurinacional',
    subtituloDidactico: 'Los 4 Órganos de Poder: Ejecutivo, Legislativo, Judicial y Electoral',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Ya no son "poderes", son 4 ÓRGANOS',
      analogia: 'El cuerpo humano tiene órganos con funciones separadas pero coordinadas: el corazón bombea sangre, el cerebro coordina. En Bolivia ningún órgano está por encima del otro; se coordinan con independencia.',
      truco: 'Recuerda el cuarto órgano: el ÓRGANO ELECTORAL PLURINACIONAL (TSE y tribunales departamentales) tiene el mismo rango que el Ejecutivo o Legislativo.',
      porQueFunciona: 'Muchas preguntas intentan hacerte olvidar al Órgano Electoral o mezclar atribuciones de jueces con ministros.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuáles son los cuatro órganos que componen el poder público del Estado boliviano?',
      analisisOpciones: [
        { letra: 'A', texto: 'Órgano Ejecutivo, Órgano Legislativo, Órgano Judicial y Órgano Electoral.', esTrampa: false, explicacion: '✔️ Correcto: los 4 órganos constitucionales.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Qué órgano del Estado tiene la atribución constitucional de aprobar leyes y ejercer fiscalización nacional?',
      salvavidas: 'La Asamblea Legislativa Plurinacional (diputados y senadores).',
      opciones: [
        { id: 'A', texto: 'Órgano Judicial' },
        { id: 'B', texto: 'Órgano Legislativo' },
        { id: 'C', texto: 'Órgano Electoral' },
        { id: 'D', texto: 'Órgano Ministerial' }
      ],
      correcta: 'B',
      explicacionFinal: 'El Órgano Legislativo Plurinacional es el encargado de dictar, abrogar y modificar leyes.'
    }
  },
  {
    dia: 16,
    nivel: 3,
    titulo: 'Misión 16: Razones y Proporciones Rápidas',
    subtituloDidactico: 'La regla de tres simple aplicada a recetas y mezclas de aula',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'Si uno sube, el otro sube (Directa) vs. Si uno sube, el otro baja (Inversa)',
      analogia: 'Más alumnos = más libros necesarios (Directa: multiplicas cruzado). Más albañiles trabajando = menos días para terminar el muro (Inversa: multiplicas recto).',
      truco: 'Pregúntate siempre primero: ¿Al aumentar la cantidad de personas tardaremos MÁS o MENOS tiempo?',
      porQueFunciona: 'Confundir una proporción directa con una inversa es el distractor típico en exámenes matemáticos.'
    },
    ejemploPizarra: {
      enunciado: 'Si 4 impresoras imprimen 200 folletos en 1 hora, ¿cuántos folletos imprimirán 8 impresoras en el mismo tiempo?',
      analisisOpciones: [
        { letra: 'A', texto: '400 folletos (el doble de impresoras imprime el doble).', esTrampa: false, explicacion: '✔️ Correcto: relación directamente proporcional.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Si 6 pintores tardan 8 días en pintar una unidad educativa, ¿cuántos días tardarán 12 pintores trabajando al mismo ritmo?',
      salvavidas: 'Atención: con el doble de pintores, ¿tardarán más días o la mitad de días?',
      opciones: [
        { id: 'A', texto: '16 días' },
        { id: 'B', texto: '12 días' },
        { id: 'C', texto: '4 días' },
        { id: 'D', texto: '2 días' }
      ],
      correcta: 'C',
      explicacionFinal: 'Proporción inversa: duplicar los pintores (de 6 a 12) reduce el tiempo a la mitad (de 8 a 4 días).'
    }
  },
  {
    dia: 17,
    nivel: 3,
    titulo: 'Misión 17: Vocabulario en Contexto',
    subtituloDidactico: 'Cómo deducir el significado de una palabra desconocida sin diccionario',
    areaFoco: 'Comprensión Lectora',
    duracion: '12 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'El método del espacio en blanco',
      analogia: 'Si lees: "El suelo estaba tan árido que las plantas murieron por falta de agua", borra la palabra "árido" y pon un hueco [____]. ¿Qué palabra calza ahí? Seco, desértico.',
      truco: 'Nunca te bloquees con una palabra rara; el resto de la oración siempre te da la pista de su significado.',
      porQueFunciona: 'Las preguntas oficiales eligen palabras técnicas pero colocan la pista en el mismo párrafo.'
    },
    ejemploPizarra: {
      enunciado: 'En la frase: "La tala indiscriminada causó la mella del ecosistema hídrico", ¿qué significa "mella"?',
      analisisOpciones: [
        { letra: 'A', texto: 'Deterioro o disminución.', esTrampa: false, explicacion: '✔️ Correcto: calza con el daño causado por la tala.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'En el texto: "Las comunidades mantuvieron una postura resiliente, adaptando sus cultivos ancestrales a la escasez de lluvia sin abandonar sus tierras", ¿qué significa "resiliente"?',
      salvavidas: 'Fíjate que se adaptaron a la dificultad y salieron adelante sin rendirse.',
      opciones: [
        { id: 'A', texto: 'Incapaz de cambiar o responder.' },
        { id: 'B', texto: 'Con capacidad de sobreponerse a situaciones adversas y adaptarse.' },
        { id: 'C', texto: 'Que rechaza cualquier forma de ayuda.' },
        { id: 'D', texto: 'Agresiva y destructiva.' }
      ],
      correcta: 'B',
      explicacionFinal: 'Resiliente describe la habilidad de resistir la adversidad y adaptarse positivamente.'
    }
  },
  {
    dia: 18,
    nivel: 3,
    titulo: 'Misión 18: Lenguas Oficiales y Plurilingüismo',
    subtituloDidactico: 'El uso y rescate de las lenguas originarias según la Ley 070',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Castellano + Lengua Originaria + Lengua Extranjera',
      analogia: 'Una mesa de tres patas: para que la educación sea estable en Bolivia, el maestro enseña en castellano, domina la lengua originaria de su región (quechua, aymara, guaraní u otra) e incorpora una extranjera con fines comunicativos.',
      truco: 'La enseñanza en lengua originaria no es una materia aislada; es una lengua de enseñanza instrumental en el aula.',
      porQueFunciona: 'En las ESFM es obligatorio el dominio de la lengua originaria según el contexto geográfico.'
    },
    ejemploPizarra: {
      enunciado: '¿Cómo debe desarrollarse la enseñanza lingüística en el Sistema Educativo Plurinacional?',
      analisisOpciones: [
        { letra: 'A', texto: 'De forma obligatoria en la lengua materna, una segunda lengua originaria y una lengua extranjera.', esTrampa: false, explicacion: '✔️ Principio explícito del currículo base plurinacional.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Según la normativa educativa boliviana, ¿cuál es el objetivo central del plurilingüismo en las aulas?',
      salvavidas: 'Busca la opción orientada a revalorizar las identidades culturales y la comunicación intercultural.',
      opciones: [
        { id: 'A', texto: 'Eliminar el idioma castellano de todas las instituciones públicas.' },
        { id: 'B', texto: 'Recuperar, desarrollar y jerarquizar las lenguas de las naciones y pueblos indígena originarios junto al castellano.' },
        { id: 'C', texto: 'Obligar a todos los bolivianos a hablar exclusivamente inglés.' },
        { id: 'D', texto: 'Impedir la comunicación entre regiones del país.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El plurilingüismo busca la jerarquización y recuperación de las lenguas originarias en complementariedad.'
    }
  },

  // ==========================================
  // NIVEL 4: HABILIDADES SOCIOEMOCIONALES Y ETICA DOCENTE (Misiones 19 a 24)
  // ==========================================
  {
    dia: 19,
    nivel: 4,
    titulo: 'Misión 19: Resolución Pacífica de Conflictos en Aula',
    subtituloDidactico: 'El diálogo y la escucha activa antes que la sanción punitiva',
    areaFoco: 'Habilidades Socioemocionales',
    duracion: '12 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'Primero comprender, luego resolver',
      analogia: 'Si dos niños se pelean por una pelota, quitarles la pelota y castigarlos a ambos en silencio no les enseña a compartir. Sentarlos a explicar cómo se sienten y acordar turnos resuelve el problema de raíz.',
      truco: 'En preguntas socioemocionales de la ESFM: descarta de inmediato opciones punitivas ("expulsar", "gritar", "amonestar sin escuchar"). Elige siempre el diálogo reflexivo.',
      porQueFunciona: 'El perfil del maestro boliviano es un orientador y mediador de paz, no un vigilante autoritario.'
    },
    ejemploPizarra: {
      enunciado: 'Dos estudiantes se agreden verbalmente durante el recreo. ¿Cuál es la primera acción pedagógica adecuada del maestro?',
      analisisOpciones: [
        { letra: 'A', texto: 'Separar con calma a ambos, restablecer la seguridad y abrir un espacio de diálogo donde cada uno exprese su punto de vista respetuosamente.', esTrampa: false, explicacion: '✔️ Correcto: intervención mediadora con escucha activa.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Un alumno interrumpe constantemente la clase con comentarios burlones hacia sus compañeros. ¿Cómo debe proceder el docente con enfoque socioemocional?',
      salvavidas: 'Evita la humillación pública y busca entender la causa en privado.',
      opciones: [
        { id: 'A', texto: 'Burlarse del estudiante frente a todo el curso para que sienta vergüenza.' },
        { id: 'B', texto: 'Conversar en privado al terminar la sesión para escuchar sus inquietudes, establecer acuerdos claros de respeto y acompañarlo.' },
        { id: 'C', texto: 'Expulsarlo definitivamente del colegio en ese mismo instante sin informe previo.' },
        { id: 'D', texto: 'Ignorarlo y dejar que continúe interrumpiendo a los demás.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El abordaje privado y reflexivo permite establecer límites claros sin vulnerar la dignidad del estudiante.'
    }
  },
  {
    dia: 20,
    nivel: 4,
    titulo: 'Misión 20: Empatía y Escucha Activa Comunitaria',
    subtituloDidactico: 'Ponerse en los zapatos de la familia y el contexto sociocultural',
    areaFoco: 'Habilidades Socioemocionales',
    duracion: '12 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'No juzgues sin conocer la realidad',
      analogia: 'Si un niño llega tarde y con sueño, un mal maestro le pone falta y le grita. Un maestro empático averigua si el niño camina 2 horas desde su comunidad o si tuvo que ayudar a regar la siembra de su familia.',
      truco: 'La educación comunitaria exige comprender el contexto socioeconómico antes de emitir un juicio de valor.',
      porQueFunciona: 'La empatía docente es uno de los criterios clave evaluados en la prueba socioemocional.'
    },
    ejemploPizarra: {
      enunciado: 'Una madre de familia no asiste a las reuniones de aula porque trabaja vendiendo en el mercado de noche. La actitud docente adecuada es:',
      analisisOpciones: [
        { letra: 'A', texto: 'Buscar canales alternativos y horarios flexibles de comunicación para mantenerla informada del avance de su hijo.', esTrampa: false, explicacion: '✔️ Correcto: empatía y corresponsabilidad educativa.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Qué actitud demuestra una verdadera escucha activa por parte de un educador?',
      salvavidas: 'Escuchar para comprender, no para interrumpir o dar respuestas mecánicas.',
      opciones: [
        { id: 'A', texto: 'Mirar el celular mientras el padre de familia habla.' },
        { id: 'B', texto: 'Prestar atención total, mantener contacto visual respetuoso y parafrasear lo dicho para asegurar la comprensión.' },
        { id: 'C', texto: 'Interrumpir cada dos palabras para imponer su criterio.' },
        { id: 'D', texto: 'Pedir que todo reclamo sea enviado por carta notariada.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La escucha activa combina atención genuina, respeto corporal y confirmación del mensaje sin prejuicios.'
    }
  },
  {
    dia: 21,
    nivel: 4,
    titulo: 'Misión 21: Inclusión Educativa y No Discriminación',
    subtituloDidactico: 'Ley 045 contra el Racismo y Toda Forma de Discriminación en las aulas',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Todos los seres humanos nacen libres e iguales',
      analogia: 'Un jardín hermoso tiene flores rojas, amarillas y violetas de diferentes tamaños; ninguna es superior a la otra. La escuela debe florecer acogiendo a todos sin distinción de origen, lengua, religión o capacidad.',
      truco: 'En Bolivia la discriminación en el ámbito educativo constituye falta gravísima y delito según la Ley 045.',
      porQueFunciona: 'Las preguntas oficiales plantean casos de discriminación velada para evaluar si el postulante reconoce la vulneración.'
    },
    ejemploPizarra: {
      enunciado: 'Un director niega la inscripción a una niña por llevar vestimenta típica originaria. Esta conducta califica como:',
      analisisOpciones: [
        { letra: 'A', texto: 'Acto de discriminación sancionado por la Ley 045 y la Constitución.', esTrampa: false, explicacion: '✔️ Correcto: vulnera el derecho al acceso a la educación sin discriminación.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Cuál es la responsabilidad principal del maestro al detectar comentarios de burla por el acento lingüístico de un estudiante migrante?',
      salvavidas: 'Intervenir inmediatamente con fines formativos para revalorizar la diversidad lingüística.',
      opciones: [
        { id: 'A', texto: 'Reírse junto al grupo para no crear tensión.' },
        { id: 'B', texto: 'Intervenir de inmediato, generar una reflexión colectiva sobre la riqueza plurilingüe del país y frenar cualquier acto de discriminación.' },
        { id: 'C', texto: 'Aconsejarle al estudiante que no vuelva a hablar en clase.' },
        { id: 'D', texto: 'Hacer como si nada hubiera ocurrido.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El docente es garante de derechos y debe convertir el incidente en una oportunidad pedagógica antirracista.'
    }
  },
  {
    dia: 22,
    nivel: 4,
    titulo: 'Misión 22: Trabajo Colaborativo y Ayni Pedagógico',
    subtituloDidactico: 'Solidaridad y complementariedad en el aprendizaje colectivo',
    areaFoco: 'Habilidades Socioemocionales',
    duracion: '12 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'El Ayni: Hoy por ti, mañana por mí',
      analogia: 'Para techar una casa comunal en el campo se juntan todos los vecinos. El trabajo pesado se vuelve liviano y al final comen juntos. En el aula, el trabajo colaborativo permite que el que domina un tema apoye a quien tiene dificultades.',
      truco: 'El modelo sociocomunitario prioriza la COOPERACIÓN sobre la COMPETICIÓN egoísta por una nota.',
      porQueFunciona: 'Los reactivos de ética docente valoran metodologías donde los estudiantes aprenden en equipo.'
    },
    ejemploPizarra: {
      enunciado: 'Al organizar una feria pedagógica, la mejor estrategia para fomentar la complementariedad es:',
      analisisOpciones: [
        { letra: 'A', texto: 'Asignar roles variados según las fortalezas individuales (investigación, arte, oratoria) donde el éxito dependa del equipo.', esTrampa: false, explicacion: '✔️ Correcto: complementariedad comunitaria.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Qué valor ancestral sustenta la práctica comunitaria de ayudarse mutuamente en las actividades educativas?',
      salvavidas: 'Es el principio andino de reciprocidad y solidaridad.',
      opciones: [
        { id: 'A', texto: 'Individualismo meritocrático' },
        { id: 'B', texto: 'Ayni y reciprocidad comunitaria' },
        { id: 'C', texto: 'Monopolio del conocimiento' },
        { id: 'D', texto: 'Competencia mercantil' }
      ],
      correcta: 'B',
      explicacionFinal: 'El Ayni representa la reciprocidad y solidaridad comunitaria viva en las culturas originarias.'
    }
  },
  {
    dia: 23,
    nivel: 4,
    titulo: 'Misión 23: Inteligencia Emocional y Manejo del Estrés',
    subtituloDidactico: 'Técnicas de respiración y calma mental para el día del examen',
    areaFoco: 'Habilidades Socioemocionales',
    duracion: '12 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'El cerebro con miedo no puede pensar con claridad',
      analogia: 'Si el motor de un auto se calienta a 120 grados, se bloquea. Cuando sientes ansiedad y tu corazón late fuerte, respira hondo 4 segundos por la nariz y suelta en 6 segundos. Tu cerebro recibe oxígeno y vuelve a razonar con nitidez.',
      truco: 'No tomes energizantes en exceso el día del examen; aumentan la taquicardia y la confusión mental.',
      porQueFunciona: 'El rendimiento en pruebas de admisión depende un 40% del conocimiento y un 60% del autocontrol emocional.'
    },
    ejemploPizarra: {
      enunciado: 'Si durante la prueba sientes que la mente se pone en blanco en una pregunta difícil:',
      analisisOpciones: [
        { letra: 'A', texto: 'Cerrar los ojos 10 segundos, respirar hondo, pasar a otra pregunta fácil y regresar después con la mente despejada.', esTrampa: false, explicacion: '✔️ Correcto: reinicia el circuito de razonamiento calmo.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Cuál es la conducta más adecuada para mantener el autocontrol emocional ante una pregunta que parece confusa?',
      salvavidas: 'Calma mental, respiración y descarte metódico.',
      opciones: [
        { id: 'A', texto: 'Entrar en pánico y marcar al azar todas las preguntas restantes.' },
        { id: 'B', texto: 'Mantener la calma, respirar profundamente, desglosar el enunciado en datos clave y descartar las opciones ilógicas.' },
        { id: 'C', texto: 'Ponerse a llorar en el laboratorio de cómputo.' },
        { id: 'D', texto: 'Culpar al docente evaluador en voz alta.' }
      ],
      correcta: 'B',
      explicacionFinal: 'El autocontrol y el desglose analítico permiten resolver la duda con serenidad.'
    }
  },
  {
    dia: 24,
    nivel: 4,
    titulo: 'Misión 24: Ética Docente y Vocación de Servicio',
    subtituloDidactico: 'El maestro como ejemplo de honestidad, puntualidad y compromiso social',
    areaFoco: 'Habilidades Socioemocionales',
    duracion: '12 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'Ama Suwa, Ama Llulla, Ama Q’illa',
      analogia: 'No seas ladrón, no seas mentiroso, no seas flojo. Estos tres preceptos milenarios de la Constitución son la brújula moral con la que debe actuar todo educador en la comunidad.',
      truco: 'Cualquier pregunta que insinúe aceptar sobornos, alterar notas o llegar tarde sistemáticamente atenta contra la ética profesional.',
      porQueFunciona: 'Las preguntas vocacionales verifican el compromiso ético innegociable con los estudiantes.'
    },
    ejemploPizarra: {
      enunciado: 'Un padre ofrece un regalo costoso al maestro para que suba la nota de su hijo. La respuesta ética correcta es:',
      analisisOpciones: [
        { letra: 'A', texto: 'Rechazar cortésmente el regalo, explicar con transparencia los criterios de evaluación y ofrecer apoyo pedagógico al alumno.', esTrampa: false, explicacion: '✔️ Correcto: integridad y vocación pedagógica.' }
      ]
    },
    ejercicioPractica: {
      enunciado: '¿Cuál es el valor ético supremo que debe caracterizar la vocación docente en el marco del Estado Plurinacional?',
      salvavidas: 'Honestidad, servicio desinteresado y amor a la enseñanza comunitaria.',
      opciones: [
        { id: 'A', texto: 'Buscar únicamente el beneficio económico personal a cualquier costo.' },
        { id: 'B', texto: 'El compromiso ético, la justicia social y la entrega vocacional al desarrollo integral de la comunidad.' },
        { id: 'C', texto: 'Hacer el menor esfuerzo posible durante las horas laborales.' },
        { id: 'D', texto: 'Favorecer a familiares en las calificaciones escolares.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La vocación docente es un servicio a la comunidad fundamentado en la justicia, respeto y honestidad.'
    }
  },

  // ==========================================
  // NIVEL 5: MAESTRÍA DE ADMISIÓN Y SIMULACROS INTEGRALES (Misiones 25 a 30)
  // ==========================================
  {
    dia: 25,
    nivel: 5,
    titulo: 'Misión 25: Desafío de Comprensión Científica',
    subtituloDidactico: 'Lectura de tablas climáticas y deducción de relaciones causa-efecto',
    areaFoco: 'Comprensión Lectora',
    duracion: '18 min',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    principioClave: {
      titulo: 'Causa ➔ Efecto directo',
      analogia: 'Si el texto dice: "La disminución de la transpiración vegetal elevó la temperatura del suelo en 0,6 °C", la causa es la pérdida de bosque y el efecto es el alza térmica. No confundas quién causa a quién.',
      truco: 'Pregúntate: ¿Qué ocurrió primero? La causa siempre precede al efecto.',
      porQueFunciona: 'Muchos distractores invierten el orden temporal para confundir al postulante.'
    },
    ejemploPizarra: {
      enunciado: '¿Por qué la deforestación aumenta los periodos de sequía según los estudios andinos?',
      analisisOpciones: [
        { letra: 'A', texto: 'Porque el suelo sin cobertura vegetal pierde su capacidad para retener agua y regular el flujo hídrico.', esTrampa: false, explicacion: '✔️ Correcto: mecanismo ecológico demostrado.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Según los modelos climáticos, ¿cuál es el efecto de la pérdida de albedo por la tala de bosques?',
      salvavidas: 'Menor reflectancia de la superficie hace que se absorba más calor solar.',
      opciones: [
        { id: 'A', texto: 'Disminución inmediata de la luz solar en todo el planeta.' },
        { id: 'B', texto: 'Aumento en la absorción de calor en el suelo elevando la temperatura local.' },
        { id: 'C', texto: 'Congelamiento permanente de los ríos de montaña.' },
        { id: 'D', texto: 'Generación espontánea de nevadas en verano.' }
      ],
      correcta: 'B',
      explicacionFinal: 'La reducción del albedo incrementa el calor sensible acumulado en la superficie terrestre.'
    }
  },
  {
    dia: 26,
    nivel: 5,
    titulo: 'Misión 26: Desafío de Lógica Condicional (Si P entonces Q)',
    subtituloDidactico: 'Modus Ponens y Modus Tollens explicados con luces de tránsito',
    areaFoco: 'Razonamiento Lógico',
    duracion: '18 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'La Regla del Interruptor',
      analogia: 'Si llueve (P), el patio se moja (Q). Si sabemos que llovió, el patio seguro está mojado. Pero si el patio está mojado, NO significa obligatoriamente que llovió (alguien pudo regar con manguera). En cambio, si el patio está seco, es SEGURO que no llovió.',
      truco: 'La única deducción inversa 100% segura es la negación del resultado: Si no ocurrió Q, jamás ocurrió P.',
      porQueFunciona: 'Es la regla lógica más evaluada en las normales superiores.'
    },
    ejemploPizarra: {
      enunciado: 'Condición: Si el postulante aprueba el examen con más de 75 puntos, ingresa a la ESFM. Pedro ingresó a la ESFM. ¿Qué se concluye?',
      analisisOpciones: [
        { letra: 'A', texto: 'Que Pedro obtuvo al menos la nota requerida de aprobación.', esTrampa: false, explicacion: '✔️ Correcto: condición cumplida.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Regla: "Si una persona tiene fiebre, el termómetro marca más de 38 °C". Constatación: "El termómetro de Carlos marca 36,5 °C (no marca más de 38 °C)". ¿Qué se deduce necesariamente?',
      salvavidas: 'Si el resultado esperado no ocurrió, la causa no se produjo.',
      opciones: [
        { id: 'A', texto: 'Carlos tiene fiebre muy alta.' },
        { id: 'B', texto: 'Carlos no tiene fiebre.' },
        { id: 'C', texto: 'Carlos está en el hospital.' },
        { id: 'D', texto: 'El termómetro está roto.' }
      ],
      correcta: 'B',
      explicacionFinal: 'Por negación del consecuente (Modus Tollens): al no superar los 38 °C, se deduce que Carlos no tiene fiebre.'
    }
  },
  {
    dia: 27,
    nivel: 5,
    titulo: 'Misión 27: El Modelo Educativo Sociocomunitario Productivo (MESCP)',
    subtituloDidactico: 'Enfoque descolonizador, integral, holístico y productivo',
    areaFoco: 'Conocimientos Generales',
    duracion: '15 min',
    badgeColor: '#b45309',
    badgeBg: '#fffbeb',
    principioClave: {
      titulo: 'Aprender de la Realidad y para la Vida',
      analogia: 'En el pasado, la educación te enseñaba a memorizar nombres de ríos europeos que jamás ibas a ver. El MESCP te enseña a estudiar el río de tu comunidad, analizar si está contaminado y producir soluciones para cuidarlo.',
      truco: 'Los 4 momentos metodológicos: PRÁCTICA, TEORÍA, VALORACIÓN, PRODUCCIÓN. Siempre en ese orden exacto.',
      porQueFunciona: 'Casi todas las preguntas sobre metodología de clase siguen los 4 momentos.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál es el orden secuencial correcto de los momentos metodológicos en la Ley 070?',
      analisisOpciones: [
        { letra: 'A', texto: 'Práctica ➔ Teoría ➔ Valoración ➔ Producción.', esTrampa: false, explicacion: '✔️ Correcto: se parte de la práctica y experiencia viva.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Cuando un docente inicia su clase llevando a los estudiantes al huerto a tocar y observar diferentes tipos de hojas antes de explicar el concepto biológico de fotosíntesis, ¿en qué momento metodológico se encuentra?',
      salvavidas: 'Parte de la experiencia y el contacto directo con la realidad.',
      opciones: [
        { id: 'A', texto: 'Momento de la Teoría memorística' },
        { id: 'B', texto: 'Momento de la Práctica (experimentación y vivencia)' },
        { id: 'C', texto: 'Momento de la Evaluación final' },
        { id: 'D', texto: 'Momento de la Clausura' }
      ],
      correcta: 'B',
      explicacionFinal: 'Partir de la experiencia, el contacto directo con la realidad y la experimentación constituye la Práctica.'
    }
  },
  {
    dia: 28,
    nivel: 5,
    titulo: 'Misión 28: Silogismos Disyuntivos (O esto o aquello)',
    subtituloDidactico: 'Si tienes opción A o B, y se descarta A... ¡queda obligatoriamente B!',
    areaFoco: 'Razonamiento Lógico',
    duracion: '15 min',
    badgeColor: '#7c3aed',
    badgeBg: '#faf5ff',
    principioClave: {
      titulo: 'El Descarte de Puertas',
      analogia: 'Tienes dos puertas frente a ti: la puerta del proyecto o la puerta del examen final. Si te confirman que la puerta del proyecto está cerrada con candado, obligatoriamente tienes que salir por la del examen final.',
      truco: 'Identifica las dos alternativas. Apenas el enunciado te confirme que una NO ocurrió, la otra es la respuesta correcta de inmediato.',
      porQueFunciona: 'Aparece en las preguntas lógicas más complejas del repositorio oficial.'
    },
    ejemploPizarra: {
      enunciado: 'La clase tiene proyecto o tiene examen final. Se confirmó que no hay proyecto. ¿Qué se deduce?',
      analisisOpciones: [
        { letra: 'A', texto: 'La clase tiene examen final.', esTrampa: false, explicacion: '✔️ Correcto: silogismo disyuntivo directo.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Premisa 1: La reunión comunal se realizará en la plaza o en la sede sindical. Premisa 2: Las intensas lluvias imposibilitaron usar la plaza al aire libre. ¿Qué afirmación es necesariamente verdadera?',
      salvavidas: 'Al quedar descartada la plaza, ¿dónde debe ser la reunión?',
      opciones: [
        { id: 'A', texto: 'La reunión se suspende por 5 años.' },
        { id: 'B', texto: 'La reunión comunal se realizará en la sede sindical.' },
        { id: 'C', texto: 'Nadie asistirá a la reunión.' },
        { id: 'D', texto: 'La reunión se hará en otra ciudad.' }
      ],
      correcta: 'B',
      explicacionFinal: 'Por descarte de la disyunción: al no poder usarse la plaza, se concluye necesariamente que se realizará en la sede sindical.'
    }
  },
  {
    dia: 29,
    nivel: 5,
    titulo: 'Misión 29: El Decálogo del Postulante Exitoso',
    subtituloDidactico: 'Los 10 mandamientos para no fallar el día de la prueba en laboratorio',
    areaFoco: 'Todas las Áreas',
    duracion: '15 min',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    principioClave: {
      titulo: 'Estrategia, Disciplina y Confianza',
      analogia: 'Un maratonista entrena meses no solo corriendo rápido, sino aprendiendo a dosificar su respiración y no tropezar con los cordones. El día del examen, saber administrar el tiempo y leer con calma vale más que la memoria apresurada.',
      truco: 'Lee siempre la pregunta antes del texto largo para saber exactamente qué dato rastrear con tu vista.',
      porQueFunciona: 'Te da una ventaja competitiva de más de 15 puntos frente al postulante promedio.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál es la mejor forma de revisar una pregunta dudosa antes de entregar el examen digital?',
      analisisOpciones: [
        { letra: 'A', texto: 'Verificar si tu respuesta no contradice ninguna de las premisas explícitas del texto o de la lógica.', esTrampa: false, explicacion: '✔️ Correcto: verificación de coherencia.' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Al finalizar los 90 minutos de prueba, ¿cuál debe ser la última comprobación indispensable?',
      salvavidas: 'Verifica tu hoja de respuestas digital para que no quede ninguna en blanco.',
      opciones: [
        { id: 'A', texto: 'Apagar la computadora de golpe.' },
        { id: 'B', texto: 'Verificar que el 100% de las burbujas de la hoja óptica estén marcadas y que las banderitas dudosas hayan sido resueltas.' },
        { id: 'C', texto: 'Borrar todas las respuestas para empezar de nuevo.' },
        { id: 'D', texto: 'Mirar la pantalla del vecino.' }
      ],
      correcta: 'B',
      explicacionFinal: 'Asegurar que ninguna pregunta quede sin respuesta maximiza la puntuación final.'
    }
  },
  {
    dia: 30,
    nivel: 5,
    titulo: 'Misión 30: Gran Simulacro de Graduación y Admisión',
    subtituloDidactico: 'El reto supremo: simulación de 50 preguntas reales con cronómetro oficial',
    areaFoco: 'Todas las Áreas',
    duracion: 'Simulacro Final (90 min)',
    badgeColor: '#dc2626',
    badgeBg: '#fef2f2',
    principioClave: {
      titulo: 'Tu Pase a la Normal Superior de Maestros',
      analogia: 'Has completado los 5 niveles: desde desmontar trampas de lectura hasta silogismos complejos y la Ley 070. Ahora es momento de poner a prueba tu velocidad real con las 50 preguntas oficiales en el sistema de cómputo.',
      truco: 'Aplica todo lo aprendido: el detective, la hamburguesa de lectura, la fila del cine y las 3 pasadas del reloj.',
      porQueFunciona: 'Quien entrena bajo condiciones reales llega al examen oficial sin nervios y con ventaja absoluta.'
    },
    ejemploPizarra: {
      enunciado: '¿Cuál es el objetivo final de haber completado las 30 misiones didácticas?',
      analisisOpciones: [
        { letra: 'A', texto: 'Ingresar con el puntaje más alto a la Especialidad Docente de tu elección en la ESFM.', esTrampa: false, explicacion: '✔️ ¡Éxito garantizado con preparación metódica y disciplina!' }
      ]
    },
    ejercicioPractica: {
      enunciado: 'Si aplicas la "Regla del Detective" y la "Estrategia de las 3 Pasadas" en tu examen oficial, ¿cuál será tu mayor fortaleza?',
      salvavidas: 'Deducción segura, cero caídas en trampas y control total del tiempo.',
      opciones: [
        { id: 'A', texto: 'Adivinar todas las respuestas al azar sin leer.' },
        { id: 'B', texto: 'Seguridad en la deducción, descarte metódico de trampas y administración eficiente de los 90 minutos.' },
        { id: 'C', texto: 'Tardar 20 minutos en la primera pregunta.' },
        { id: 'D', texto: 'Dejar la mitad de las preguntas sin contestar.' }
      ],
      correcta: 'B',
      explicacionFinal: '¡Exacto! Esa combinación de técnica, calma y descarte es la fórmula probada del postulante que aprueba.'
    }
  }
];
