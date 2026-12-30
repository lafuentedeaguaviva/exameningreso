# Currícula Maestra de Química — Andamiaje Socrático SELAH (2026)

> **Estándar Pedagógico:** Lenguaje cercano, divertido y sin saltos conceptuales para estudiantes de colegio en Bolivia (`Bs.` / `Bs`, nunca dólares).  
> **Formato Vertical:** Todas las fórmulas, reacciones y despejes se presentan paso a paso hacia abajo (`\n`, `$$...$$`).  
> **Cero Jerga Interna:** Los códigos internos de diseño no se muestran al estudiante en las tarjetas ni en las prácticas.  
> **Coherencia Visual:** El ejemplo de Profe Selah en la Viñeta 2 coincide exactamente con el gráfico `svg://` y su pie de figura.

---

## Arquitectura General de la Escuela de Química

- **Total de Campamentos:** 12 campamentos progresivos y separados por función/cálculo
- **Total de Temas:** 43 temas con micro-lección de 3 tarjetas + práctica socrática parametrizada (`$0` tokens)
- **Laboratorios con Criterio Observable:** 12 laboratorios (`1` por campamento en [campGameLabCatalog.ts](file:///d:/exameningreso/src/domain/services/campGameLabCatalog.ts))
- **Tutor Azriel (`$0` tokens):** 36 dudas frecuentes curadas (`3` por campamento en [chemistryCampAzrielFaqs.ts](file:///d:/exameningreso/src/data/chemistryCampAzrielFaqs.ts))
- **Seguridad y Generación:** Generación 100% cliente en [chemistryLevelingGeneratorService.ts](file:///d:/exameningreso/src/domain/services/chemistryLevelingGeneratorService.ts); Supabase con RLS solo guarda progreso, accesos/cupones y buzón docente.

---

## Campamentos, Temas, Gráficos SVG y Criterios Observables

### 1. Materia, Mezclas y Cambios de Estado (`camp-qui-atomo`)
- **Laboratorio:** `lab-qui-atomo-sprint` — *Meta observable: 4/4 aciertos en < 90 s sin confundir cambios de estado con reacciones químicas.*
- **Temas (3):**
  1. `tema-niv-qui-materia` — **Materia, Sustancias Puras y Mezclas**
     - `svg://bar-chart?bars=Homog%C3%A9nea:1,Heterog%C3%A9nea:2&title=FASES+VISIBLES+EN+MEZCLAS`
  2. `tema-niv-qui-estados` — **Estados de la Materia y Cambios de Estado**
     - `svg://chem-reaction?reactants=S%C3%B3lido+(Hielo)&products=Gas+(Vapor)&label=Sublimaci%C3%B3n`
  3. `tema-niv-qui-cambios` — **Cambios Físicos vs. Cambios Químicos**
     - `svg://chem-reaction?reactants=Papel&products=Ceniza+%2B+Humo&label=Cambio+Qu%C3%ADmico`
- **FAQs de Azriel (3):**
  1. *¿Cómo distingo una mezcla homogénea de una heterogénea?* (1 capa uniforme vs. 2 o más capas)
  2. *¿Por qué hervir agua NO es un cambio químico?* (El vapor sigue siendo $\text{H}_2\text{O}$)
  3. *¿Cuál es la diferencia entre evaporación y sublimación?* (Líquido→Gas vs. Sólido→Gas directo)

---

### 2. El Átomo, Tabla Periódica y Enlaces (`camp-qui-estructura-tabla`)
- **Laboratorio:** `lab-qui-estructura-sprint` — *Meta observable: 4/4 aciertos en < 90 s restando A − Z y diferenciando enlace iónico vs. covalente.*
- **Temas (4):**
  1. `tema-niv-quim-atomo` — **El Átomo: Protones, Neutrones y Electrones (Z y A)**
     - `svg://bohr-atom?sym=C&z=6&shells=2,4`
  2. `tema-niv-qui-tabla` — **La Tabla Periódica: Grupos, Periodos y Familias**
     - `svg://element-card?sym=Na&z=11&mass=23&name=Sodio&val=%2B1`
  3. `tema-niv-qui-octeto` — **Regla del Octeto y Electrones de Valencia**
     - `svg://bohr-atom?sym=Cl&z=17&shells=2,8,7`
  4. `tema-niv-qui-enlaces` — **Enlaces Químicos: Iónico vs. Covalente**
     - `svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Enlace+I%C3%B3nico`
- **Ejemplo vertical clave ($Z$ y $A$):**
  $$N = A - Z$$
  $$N = 12 - 6 = 6\text{ neutrones}$$
- **FAQs de Azriel (3):**
  1. *¿Cómo calculo los neutrones con Z y A?* ($N = A - Z$)
  2. *¿Por qué un átomo busca tener 8 electrones en su última capa?* (Regla del Octeto)
  3. *¿Cuándo es enlace iónico y cuándo es covalente?* (Metal + No Metal vs. No Metal + No Metal)

---

### 3. Nomenclatura I: Valencias, Óxidos y Bases (`camp-qui-inorganica`)
- **Laboratorio:** `lab-qui-inorganica-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando Metal+O (básico) de No Metal+O (anhídrido).*
- **Temas (4):**
  1. `tema-niv-qui-oxidacion` — **Números de Oxidación (Valencia) y Regla del Cero**
     - `svg://equation-balance?left=2(%2B1)+%2B+x+%2B+4(-2)&right=0&hint=S+%3D+%2B6+en+H2SO4`
  2. `tema-niv-quim-nomenclatura` — **Óxidos Básicos (Metal + Oxígeno)**
     - `svg://chem-reaction?reactants=Fe+%2B+O%E2%82%82&products=Fe%E2%82%82O%E2%82%83&label=%C3%93xido+B%C3%A1sico`
  3. `tema-niv-qui-anhidridos` — **Anhídridos u Óxidos Ácidos (No Metal + Oxígeno)**
     - `svg://chem-reaction?reactants=C%E2%81%B4%E2%81%BA+%2B+2O%C2%B2%E2%81%BB&products=CO%E2%82%82&label=Anh%C3%ADdrido`
  4. `tema-niv-qui-hidroxidos` — **Hidróxidos o Bases (Metal + OH)**
     - `svg://chem-reaction?reactants=Ca%C2%B2%E2%81%BA+%2B+2OH%E2%81%BB&products=Ca(OH)%E2%82%82&label=Hidr%C3%B3xido`
- **Ejemplo vertical clave (Regla del Cero en $\text{H}_2\text{SO}_4$):**
  $$2(+1) + x + 4(-2) = 0$$
  $$2 + x - 8 = 0$$
  $$x = +6$$
- **FAQs de Azriel (3):**
  1. *¿Cómo hallo la valencia de un elemento en una fórmula?* (Regla del Cero)
  2. *¿Cuál es la diferencia entre Óxido Básico y Anhídrido?* (Metal + O vs. No Metal + O)
  3. *¿Por qué el hidróxido de calcio lleva paréntesis $\text{Ca(OH)}_2$?* (El 2 multiplica a todo el grupo OH)

---

### 4. Nomenclatura II: Ácidos Hidrácidos, Oxácidos y Sales (`camp-qui-acidos-sales`)
- **Laboratorio:** `lab-qui-acidos-sales-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando terminaciones -hídrico, -ico, -uro y -ato.*
- **Temas (3):**
  1. `tema-niv-qui-hidracidos` — **Ácidos Hidrácidos (H + No Metal, Sin Oxígeno)**
     - `svg://chem-reaction?reactants=H%E2%81%BA+%2B+Cl%E2%81%BB&products=HCl&label=%C3%81cido+Hidr%C3%A1cido`
  2. `tema-niv-qui-acidos-sales` — **Ácidos Oxácidos (H + No Metal + Oxígeno)**
     - `svg://element-card?sym=H2SO4&z=98&mass=98&name=Ox%C3%A1cido&val=H%2BNM%2BO`
  3. `tema-niv-qui-sales` — **Sales Binarias (-uro) y Oxisales (-ato / -ito)**
     - `svg://chem-reaction?reactants=Na%E2%81%BA+%2B+Cl%E2%81%BB&products=NaCl&label=Sal+Binaria`
- **FAQs de Azriel (3):**
  1. *¿Cómo diferencio un Ácido Hidrácido de un Oxácido?* (Sin oxígeno vs. con oxígeno)
  2. *¿Cómo sé si una sal es Binaria (-uro) o una Oxisal (-ato/-ito)?* (2 elementos vs. 3 elementos con O)
  3. *¿De dónde salen los ácidos oxácidos?* (Anhídrido + Agua)

---

### 5. Reacciones y Balanceo Químico (`camp-qui-reacciones`)
- **Laboratorio:** `lab-qui-reacciones-sprint` — *Meta observable: 4/4 aciertos en < 90 s ajustando solo coeficientes (sin tocar subíndices).*
- **Temas (3):**
  1. `tema-niv-qui-reacciones` — **Tipos de Reacciones: Síntesis, Descomposición y Combustión**
     - `svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=S%C3%ADntesis`
  2. `tema-niv-quim-balanceo` — **Balanceo de Ecuaciones por Tanteo**
     - `svg://equation-balance?left=2H2+%2B+O2&right=2H2O&hint=4+H+y+2+O+en+ambos+lados`
  3. `tema-niv-qui-conservacion-masa` — **Ley de Lavoisier (Conservación de la Masa)**
     - `svg://equation-balance?left=4g+%2B+32g&right=36g&hint=Ley+de+Lavoisier`
- **FAQs de Azriel (3):**
  1. *¿Cuál es la diferencia entre síntesis y combustión?*
  2. *¿Por qué no puedo cambiar los números chiquitos (subíndices) al balancear?*
  3. *¿Qué dice la Ley de Lavoisier (Conservación de la Masa)?*

---

### 6. Estequiometría I: Masa Molar, Moles y Avogadro (`camp-qui-estequiometria`)
- **Laboratorio:** `lab-qui-estequiometria-sprint` — *Meta observable: 4/4 aciertos en < 90 s aplicando $n = m/M$ y $m = n \cdot M$ sin invertirlos.*
- **Temas (4):**
  1. `tema-niv-quim-estequiometria` — **Masa Molar ($M$ en g/mol)**
     - `svg://element-card?sym=H2O&z=18&mass=18&name=Agua&val=2(1)%2B16`
  2. `tema-niv-quim-moles` — **Conversión de Gramos a Moles ($n = m / M$)**
     - `svg://equation-balance?left=36+g+%C3%B7+18+g%2Fmol&right=2+mol&hint=n+%3D+m+%2F+M`
  3. `tema-niv-qui-moles-a-gramos` — **Conversión de Moles a Gramos ($m = n \cdot M$)**
     - `svg://equation-balance?left=3+mol+%C3%97+18+g%2Fmol&right=54+g&hint=m+%3D+n+%C2%B7+M`
  4. `tema-niv-qui-avogadro` — **El Mol y el Número de Avogadro ($6.02 \times 10^{23}$)**
     - `svg://number-line?start=0&jump=2&label=1+mol+%3D+6.02%C3%9710%C2%B2%C2%B3`
- **FAQs de Azriel (3):**
  1. *¿Cómo calculo la Masa Molar de un compuesto como $\text{H}_2\text{O}$?*
  2. *¿Cuándo divido y cuándo multiplico para pasar gramos ↔ moles?*
  3. *¿Qué es el Número de Avogadro ($6.02 \times 10^{23}$)?*

---

### 7. Estequiometría II: Mol–Mol, Masa–Masa y Limitante (`camp-qui-estequiometria-reacciones`)
- **Laboratorio:** `lab-qui-estequiometria-reacciones-sprint` — *Meta observable: 4/4 aciertos en < 90 s pasando por moles antes de comparar masas.*
- **Temas (3):**
  1. `tema-niv-qui-mol-mol` — **Proporción Mol–Mol en Ecuaciones Balanceadas**
     - `svg://chem-reaction?reactants=2H%E2%82%82+%2B+O%E2%82%82&products=2H%E2%82%82O&label=Proporci%C3%B3n+2%3A1%3A2`
  2. `tema-niv-qui-masa-masa` — **Estequiometría Masa–Masa ($\text{g A} \to \text{mol A} \to \text{mol B} \to \text{g B}$)**
     - `svg://chem-reaction?reactants=4g+H%E2%82%82+(2mol)&products=36g+H%E2%82%82O&label=Masa-Masa`
  3. `tema-niv-qui-reactivo-limitante` — **Reactivo Limitante y Reactivo en Exceso**
     - `svg://bar-chart?bars=H2(2/2):1,O2(5/1):5&title=RECETAS+POSIBLES`
  4. `tema-niv-qui-volumen-molar` — **Volumen Molar de Gases en CNPT (22.4 L/mol)**
     - `svg://equation-balance?left=2+mol+%C3%97+22.4+L%2Fmol&right=44.8+L&hint=Gases+en+CNPT`
  5. `tema-niv-qui-rendimiento-pureza` — **Rendimiento Porcentual y Pureza de Reactivos**
     - `svg://equation-balance?left=(16+g+%C3%B7+20+g)+%C3%97+100&right=80%25&hint=Rendimiento+porcentual`
- **FAQs de Azriel (3):**
  1. *En estequiometría masa–masa, ¿por qué no puedo usar gramos directo con los coeficientes?*
  2. *¿Cómo encuentro el Reactivo Limitante en 10 segundos?*
  3. *¿Qué pasa con el reactivo que sobra al terminar la reacción?*

---

### 8. Soluciones, Porcentaje y Molaridad (`camp-qui-soluciones`)
- **Laboratorio:** `lab-qui-soluciones-sprint` — *Meta observable: 4/4 aciertos en < 90 s convirtiendo mL a Litros y sumando masa total.*
- **Temas (3):**
  1. `tema-niv-qui-soluto-solvente` — **Soluto, Solvente y Porcentaje en Masa (% m/m)**
     - `svg://bar-chart?bars=Sal:20,Agua:80&title=SOLUCION+TOTAL+100g`
  2. `tema-niv-quim-soluciones` — **Concentración Molar ($M = n / V$)**
     - `svg://physics-fluid?mode=density&a=2+mol&b=0.5+L&c=M+%3D+4+M`
  3. `tema-niv-qui-diluciones` — **Diluciones ($C_1 V_1 = C_2 V_2$)**
     - `svg://equation-balance?left=6M+%C2%B7+2L&right=C2+%C2%B7+4L&hint=C2+%3D+3+M`
- **FAQs de Azriel (3):**
  1. *En % m/m, ¿divido entre el agua o entre el total de la mezcla?*
  2. *¿Por qué debo pasar los mililitros (mL) a Litros (L) en Molaridad?*
  3. *En diluciones ($C_1V_1 = C_2V_2$), ¿qué pasa al agregar agua?*

---

### 9. Leyes de los Gases Ideales (`camp-qui-gases-ph`)
- **Laboratorio:** `lab-qui-gases-ph-sprint` — *Meta observable: 4/4 aciertos en < 90 s convirtiendo °C a Kelvin antes de operar.*
- **Temas (3):**
  1. `tema-niv-qui-boyle` — **Ley de Boyle ($P_1 V_1 = P_2 V_2$)**
     - `svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm`
  2. `tema-niv-qui-charles` — **Ley de Charles ($V_1 / T_1 = V_2 / T_2$) y Escala Kelvin**
     - `svg://physics-thermal?mode=scales&c=4+L+(300K)&k=8+L+(600K)`
  3. `tema-niv-quim-gases` — **Ecuación Universal de Gases Ideales ($PV = nRT$)**
     - `svg://equation-balance?left=P+%C2%B7+V&right=n+%C2%B7+R+%C2%B7+T&hint=T+en+Kelvin`
- **FAQs de Azriel (3):**
  1. *¿Por qué en la Ley de Boyle si baja el volumen sube la presión?*
  2. *¿Por qué debo pasar °C a Kelvin en Ley de Charles y $PV = nRT$?*
  3. *¿Cuánto vale la constante $R$ en $PV = nRT$?*

---

### 10. Ácidos, Bases, pH y Neutralización (`camp-qui-acidos-ph`)
- **Laboratorio:** `lab-qui-acidos-ph-sprint` — *Meta observable: 4/4 aciertos en < 90 s usando $\text{pH} + \text{pOH} = 14$ sin confundir pH alto con ácido.*
- **Temas (3):**
  1. `tema-niv-quim-acidos-bases` — **Escala de pH (0–14): Ácidos, Neutros y Bases**
     - `svg://number-line?start=0&jump=7&label=0-6+%C3%81cido+%7C+7+Neutro+%7C+8-14+Base`
  2. `tema-niv-qui-poh` — **Relación $\text{pH} + \text{pOH} = 14$**
     - `svg://number-line?start=0&jump=3&label=pH(3)+%2B+pOH(11)+%3D+14`
  3. `tema-niv-qui-neutralizacion` — **Neutralización: Ácido + Base → Sal + Agua**
     - `svg://chem-reaction?reactants=HCl+%2B+NaOH&products=NaCl+%2B+H%E2%82%82O&label=Neutralizaci%C3%B3n`
- **FAQs de Azriel (3):**
  1. *¿Un pH de 12 es más ácido o más básico?*
  2. *¿Cómo hallo el pOH si conozco el pH?*
  3. *¿Qué se produce siempre en una neutralización ácido–base?*

---

### 11. Química Orgánica: Carbono e Hidrocarburos (`camp-qui-organica-fisico`)
- **Laboratorio:** `lab-qui-organica-ph-sprint` — *Meta observable: 4/4 aciertos en < 90 s aplicando $2n+2$, $2n$ y $2n-2$ correctamente.*
- **Temas (4):**
  1. `tema-niv-qui-carbono` — **El Carbono (4 enlaces) y Prefijos IUPAC (Met–Dec)**
     - `svg://element-card?sym=C&z=6&mass=12&name=Carbono&val=4+enlaces`
  2. `tema-niv-quim-organica` — **Alcanos (Enlaces Simples, $\text{C}_n\text{H}_{2n+2}$)**
     - `svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%88&label=Alcano+(2n%2B2)`
  3. `tema-niv-qui-alquenos-alquinos` — **Alquenos ($\text{C}_n\text{H}_{2n}$) y Alquinos ($\text{C}_n\text{H}_{2n-2}$)**
     - `svg://chem-reaction?reactants=C%E2%82%83&products=C%E2%82%83H%E2%82%86+%2F+C%E2%82%83H%E2%82%84&label=Alqueno+%2F+Alquino`
  4. `tema-niv-qui-isomeria` — **Fórmula Semidesarrollada e Isomería**
     - `svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%83&products=C%E2%82%82H%E2%82%86&label=4+enlaces+por+C`
- **FAQs de Azriel (3):**
  1. *¿Cómo recuerdo los primeros 4 prefijos (Met, Et, Prop, But)?*
  2. *¿Cómo diferencio Alcanos, Alquenos y Alquinos?*
  3. *¿Por qué los carbonos del medio llevan $\text{CH}_2$ y los de la punta $\text{CH}_3$?*

---

### 12. Grupos Funcionales y Biomoléculas (`camp-qui-grupos-bio`)
- **Laboratorio:** `lab-qui-grupos-bio-sprint` — *Meta observable: 4/4 aciertos en < 90 s diferenciando alcohol ($-\text{OH}$) de ácido ($-\text{COOH}$).*
- **Temas (4):**
  1. `tema-niv-qui-grupos` — **Alcoholes ($-\text{OH}$) y Éteres ($-\text{O}-$)**
     - `svg://chem-reaction?reactants=CH%E2%82%83-CH%E2%82%82-OH&products=Etanol&label=Alcohol+(-OH)`
  2. `tema-niv-qui-carbonilo` — **Aldehídos ($-\text{CHO}$) y Cetonas ($-\text{CO}-$)**
     - `svg://chem-reaction?reactants=CH%E2%82%83-CO-CH%E2%82%83&products=Acetona&label=Cetona+(-CO-)`
  3. `tema-niv-qui-acidos-carboxilicos` — **Ácidos Carboxílicos ($-\text{COOH}$) y Ésteres ($-\text{COO}-$)**
     - `svg://chem-reaction?reactants=CH%E2%82%83-COOH&products=%C3%81cido+Ac%C3%A9tico&label=%C3%81cido+(-COOH)`
  4. `tema-niv-qui-biomoleculas` — **Biomoléculas: Glúcidos, Lípidos, Proteínas y ADN**
     - `svg://bar-chart?bars=Gl%C3%BAcidos:1,L%C3%ADpidos:2,Prote%C3%ADnas:3&title=BIOMOLECULAS`
- **FAQs de Azriel (3):**
  1. *¿Cómo diferencio un alcohol orgánico ($-\text{OH}$) de un hidróxido ($\text{NaOH}$)?*
  2. *¿Cómo reconozco Aldehído ($-\text{CHO}$) vs. Ácido ($-\text{COOH}$)?*
  3. *¿De qué están hechas las proteínas, los glúcidos y los lípidos?*
