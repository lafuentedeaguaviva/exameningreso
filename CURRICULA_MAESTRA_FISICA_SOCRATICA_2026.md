# ⚡ Currícula Maestra de Física — Enfoque Socrático + Cero Saltos (2026)

> **Documento Maestro** de la **Escuela de Física** (Plataforma SELAH, Bolivia).
> Organizada en **14 campamentos cortos y ultra-específicos (50 temas completos)** para niños y jóvenes, sin mezclar dos ideas en una misma lección:
> - Longitud (`km ↔ m`) separada de (`m ↔ cm ↔ mm`).
> - Tiempo (`min ↔ s`) separado de (`h ↔ s` en `3600`).
> - Masa (`kg ↔ g`) separada de Toneladas (`t ↔ kg`).
> - Volumen cotidiano (`L ↔ mL ↔ cm³`) separado de Tanques (`m³ ↔ L`).
> - Notación Científica positiva (`10⁺ⁿ`) separada de negativa (`10⁻ⁿ`).
> - MRU (`d = v·t`), MRU (`v` y `t`), MRU (`3.6`), MRUV (`a`), MRUV (`vf`), MRUV (`½at²`), MRUV (`frenado`), Caída Libre, Tiro Vertical (`ts` y `t_vuelo`), Tiro Vertical (`h máx`), Tiro Horizontal y Tiro Oblicuo, cada uno en su propio tema dedicado.
> Incluye micro-lecciones de 3 tarjetas con cómic (Mateo y Profe Selah), gráficos `svg://...`, **14 laboratorios con criterio observable**, generadores a `$0` tokens y **42 dudas frecuentes curadas para Azriel (3 por campamento, `$0` tokens)**.

---

## 🏕️ Campamento 1: Medidas de Longitud y Tiempo (`camp-fis-magnitudes`)
- **Laboratorio (`lab-fis-magnitudes-sprint`):** *4/4 aciertos en < 90 s diferenciando base 100/1000 (longitud) de base 60/3600 (tiempo).*
- **Temas (4):**
  1. **Longitud: Kilómetros y Metros (`1 km = 1000 m`)** (`tema-niv-fis-magnitudes`) → `svg://metric-stairs?from=km&to=m&family=length`
  2. **Longitud Pequeña: Metros, Centímetros y Milímetros** (`tema-niv-fis-longitud-cm`) → `svg://metric-stairs?from=m&to=cm&family=length`
  3. **Tiempo: Minutos y Segundos (`1 min = 60 s`)** (`tema-niv-fis-tiempo`) → `svg://number-line?start=0&jump=180&label=3+min+%C3%97+60+%3D+180+s`
  4. **Tiempo: Horas a Segundos (`1 h = 3600 s`)** (`tema-niv-fis-tiempo-horas`) → `svg://number-line?start=0&jump=7200&label=2+h+%C3%97+3600+%3D+7200+s`
- **Azriel (`$0` tokens):** (1) Por qué km→m usa 1000 y m→cm usa 100; (2) Por qué 1 hora son 3600 s; (3) Cuándo multiplicar vs. dividir.

## 🏕️ Campamento 2: Medidas de Masa y Volumen (`camp-fis-masa-volumen`)
- **Laboratorio (`lab-fis-masa-volumen-sprint`):** *4/4 aciertos en < 90 s diferenciando `1 L = 1000 mL` de `1 m³ = 1000 L`.*
- **Temas (4):**
  1. **Masa: Kilogramos y Gramos (`1 kg = 1000 g`)** (`tema-niv-fis-masa`) → `svg://metric-stairs?from=kg&to=g&family=mass`
  2. **Masa Grande: Toneladas (`1 t = 1000 kg`)** (`tema-niv-fis-masa-tonelada`) → `svg://metric-stairs?from=t&to=kg&family=mass`
  3. **Volumen Cotidiano: Litros y Mililitros (`1 L = 1000 mL`)** (`tema-niv-fis-masa-volumen`) → `svg://physics-fluid?mode=density&a=2+L&b=2000+mL&c=1+L+%3D+1000+mL`
  4. **Volumen Grande: Metros Cúbicos y Litros (`1 m³ = 1000 L`)** (`tema-niv-fis-volumen-m3`) → `svg://physics-fluid?mode=density&a=3+m%C2%B3&b=3000+L&c=1+m%C2%B3+%3D+1000+L`
- **Azriel (`$0` tokens):** (1) Diferencia entre kg y Litro; (2) Cuántos Litros caben en 1 m³; (3) Cuántos kg tiene 1 tonelada.

## 🏕️ Campamento 3: Masa vs. Peso, Notación y Despejes (`camp-fis-despejes-notacion`)
- **Laboratorio (`lab-fis-despejes-sprint`):** *4/4 aciertos en < 90 s despejando variables del denominador sin invertirlas.*
- **Temas (4):**
  1. **Masa vs. Peso: Tierra y Luna (`W = m · g`)** (`tema-niv-fis-masa-vs-peso`) → `svg://physics-free-body?m=40+kg&w=W+%3D+400+N&up=Tierra+g%3D10&mu=Luna%3A+m%3D40kg`
  2. **Notación Científica: Números Gigantes (`10⁺ⁿ`)** (`tema-niv-fis-notacion-cientifica`) → `svg://number-line?start=0&jump=3&label=3+%C3%97+10%E2%81%B5+%3D+300+000`
  3. **Notación Científica: Números Diminutos (`10⁻ⁿ`)** (`tema-niv-fis-notacion-negativa`) → `svg://number-line?start=0&jump=4&label=4+%C3%97+10%E2%81%BB%C2%B3+%3D+0.004`
  4. **Despeje de Fórmulas Paso a Paso** (`tema-niv-fis-notacion-despeje`) → `svg://equation-balance?left=v+%C2%B7+t&right=d&hint=Despeja+t+%3D+d+%2F+v`
- **Azriel (`$0` tokens):** (1) Masa en la Luna; (2) Exponente positivo vs. negativo; (3) Despejar del denominador.

## 🏕️ Campamento 4: Vectores desde Cero (`camp-fis-vectores`)
- **Laboratorio (`lab-fis-vectores-sprint`):** *4/4 aciertos en < 90 s sin confundir seno y coseno ni olvidar la raíz en Pitágoras.*
- **Temas (4):**
  1. **Escalares vs. Vectores y Suma en 1D** (`tema-niv-fis-vec-1d`) → `svg://physics-forces-1d?f1=18+N&f2=7+N&res=11+N+der`
  2. **Vectores Perpendiculares (Pitágoras 2D)** (`tema-niv-fis-vectores`) → `svg://vector-2d?fx=3&fy=4&label=R%3D5+N`
  3. **Descomposición Rectangular ($F_x$ y $F_y$)** (`tema-niv-fis-vec-comp`) → `svg://vector-2d?fx=10&fy=17.3&label=F%3D20+N+(60%C2%B0)`
  4. **Suma de Vectores por Componentes** (`tema-niv-fis-vec-suma-analitica`) → `svg://vector-2d?fx=6&fy=8&label=R%3D10+N`
- **Azriel (`$0` tokens):** (1) Escalar vs. vector; (2) Pitágoras vs. cos/sen; (3) No mezclar $F_x$ con $F_y$.

## 🏕️ Campamento 5: Cinemática I — MRU (`camp-fis-cinematica`)
- **Laboratorio (`lab-fis-cinematica-sprint`):** *4/4 aciertos en < 90 s aplicando el triángulo $d-v-t$ y el factor $3.6$.*
- **Temas (4):**
  1. **Posición, Distancia vs. Desplazamiento** (`tema-niv-fis-dist-desp`) → `svg://number-line?start=0&jump=50&label=50m+ida+-+20m+vuelta+%3D+30m`
  2. **MRU: Calcular la Distancia ($d = v \cdot t$)** (`tema-niv-fis-mru-basico`) → `svg://physics-motion?mode=mru&v=15+m%2Fs&t=4+s&d=60+m`
  3. **MRU: Calcular Velocidad ($v = d/t$) y Tiempo ($t = d/v$)** (`tema-niv-fis-mru-velocidad-tiempo`) → `svg://physics-motion?mode=mru&v=20+m%2Fs&t=6+s&d=120+m`
  4. **MRU con Conversión ($\text{km/h} \leftrightarrow \text{m/s}$)** (`tema-niv-fis-cinematica`) → `svg://physics-motion?mode=mru&v=20+m%2Fs&t=5+s&d=100+m`
- **Azriel (`$0` tokens):** (1) Desplazamiento cero; (2) Triángulo $d-v-t$; (3) Factor $3.6$.

## 🏕️ Campamento 6: Cinemática II — MRUV (`camp-fis-mruv`)
- **Laboratorio (`lab-fis-mruv-sprint`):** *4/4 aciertos en < 90 s usando $\frac{1}{2}at^2$ sin olvidar el cuadrado del tiempo.*
- **Temas (4):**
  1. **¿Qué es la Aceleración? ($a = \Delta v / t$)** (`tema-niv-fis-acel-concepto`) → `svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2`
  2. **MRUV: Velocidad Final ($v_f = v_0 + a\cdot t$)** (`tema-niv-fis-mruv`) → `svg://physics-motion?mode=mruv&v=0+%E2%86%92+12+m%2Fs&t=3+s&d=4+m%2Fs%C2%B2`
  3. **MRUV: Distancia Acelerada ($d = v_0 t + \frac{1}{2}at^2$)** (`tema-niv-fis-mruv-distancia`) → `svg://physics-motion?mode=mruv&v=a+%3D+4+m%2Fs%C2%B2&t=3+s&d=18+m`
  4. **MRUV: Frenado y Desaceleración ($v_f = 0$)** (`tema-niv-fis-mruv-frenado`) → `svg://physics-motion?mode=mruv&v=20+%E2%86%92+0+m%2Fs&t=4+s&d=-5+m%2Fs%C2%B2`
- **Azriel (`$0` tokens):** (1) Qué significa $4\text{ m/s}^2$; (2) Por qué $\frac{1}{2}at^2$; (3) Qué cambia al frenar.

## 🏕️ Campamento 7: Cinemática III — Caída Libre y Tiro Vertical (`camp-fis-parabolico`)
- **Laboratorio (`lab-fis-parabolico-sprint`):** *4/4 aciertos en < 90 s diferenciando tiempo de subida vs. tiempo de vuelo.*
- **Temas (3):**
  1. **Caída Libre ($g = 10\text{ m/s}^2$)** (`tema-niv-fis-caida-libre`) → `svg://physics-motion?mode=fall&v=10+m%2Fs%C2%B2&t=3+s&d=45+m`
  2. **Tiro Vertical: Tiempo de Subida y Vuelo** (`tema-niv-fis-tiro-vert`) → `svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=6+s+vuelo`
  3. **Tiro Vertical: Altura Máxima ($h_{\max} = v_0^2 / 2g$)** (`tema-niv-fis-tiro-altura`) → `svg://physics-motion?mode=up&v=30+m%2Fs&t=3+s&d=45+m`
- **Azriel (`$0` tokens):** (1) Por qué $h = 5t^2$; (2) Velocidad en la cima ($v = 0$); (3) Por qué $2g = 20$.

## 🏕️ Campamento 8: Cinemática IV — Movimiento Parabólico (`camp-fis-tiro-parabolico`)
- **Laboratorio (`lab-fis-tiro-parabolico-sprint`):** *4/4 aciertos en < 90 s sin meter gravedad en el eje horizontal $X$.*
- **Temas (2):**
  1. **Tiro Horizontal (Mesa o Avión)** (`tema-niv-fis-parabolico`) → `svg://projectile-motion?v0=15+m%2Fs&angle=0&h=30+m`
  2. **Tiro Parabólico Oblicuo (Con Ángulo $\theta$)** (`tema-niv-fis-parabolico-oblicuo`) → `svg://projectile-motion?v0=20+m%2Fs&angle=30&h=h_max`
- **Azriel (`$0` tokens):** (1) Gravedad solo en eje $Y$; (2) Coseno vs. seno en $v_x$ y $v_y$; (3) $v_{0y} = 0$ en tiro horizontal.

## 🏕️ Campamento 9: Estática, Leyes de Newton y Plano Inclinado (`camp-fis-dinamica`)
- **Laboratorio (`lab-fis-dinamica-sprint`):** *4/4 aciertos en < 90 s usando $W = m\cdot g$ y $\sin(\theta)$ en plano inclinado.*
- **Temas (4):**
  1. **Estática, Peso y Equilibrio ($\sum F = 0$)** (`tema-niv-fis-estatica`) → `svg://physics-free-body?m=6+kg&w=W+%3D+60+N&up=T+%3D+60+N`
  2. **Segunda Ley de Newton ($F = m\cdot a$)** (`tema-niv-fis-dinamica`) → `svg://physics-free-body?m=4+kg&w=40+N&up=F+%3D+24+N&mu=a+%3D+6+m%2Fs%C2%B2`
  3. **Fuerza de Rozamiento ($f_r = \mu N$)** (`tema-niv-fis-rozamiento`) → `svg://physics-free-body?m=5+kg&w=N+%3D+50+N&up=fr+%3D+15+N&mu=%CE%BC+%3D+0.3`
  4. **Plano Inclinado** (`tema-niv-fis-plano-inclinado`) → `svg://inclined-plane?angle=30&mass=4+kg&f=Wx+%3D+20+N`
- **Azriel (`$0` tokens):** (1) Equilibrio $\sum F = 0$; (2) Fricción $\mu \cdot N$; (3) Seno en rampa.

## 🏕️ Campamento 10: Trabajo, Potencia y Energía (`camp-fis-energia`)
- **Laboratorio (`lab-fis-energia-sprint`):** *4/4 aciertos en < 90 s sin olvidar elevar $v^2$ ni sacar $\sqrt{2gh}$.*
- **Temas (4):**
  1. **Trabajo Mecánico ($W = F \cdot d$ en Joules)** (`tema-niv-fis-trabajo-pot`) → `svg://physics-free-body?m=F+%3D+30+N&w=W+%3D+120+J&up=d+%3D+4+m`
  2. **Potencia Mecánica ($P = W / t$ en Watts)** (`tema-niv-fis-potencia-mec`) → `svg://physics-free-body?m=W+%3D+120+J&w=t+%3D+4+s&up=P+%3D+30+W`
  3. **Energía Cinética y Potencial ($E_c$ y $E_p$)** (`tema-niv-fis-energia`) → `svg://physics-energy?mode=ec-ep&m=2+kg&v=6+m%2Fs&ec=36+J`
  4. **Conservación de la Energía Mecánica** (`tema-niv-fis-conservacion`) → `svg://physics-energy?mode=cons&m=20+m&v=20+m%2Fs&ec=Ep+%3D+Ec`
- **Azriel (`$0` tokens):** (1) Trabajo (J) vs. Potencia (W); (2) $v^2$ en $E_c$; (3) Cancelación de masa en $\sqrt{2gh}$.

## 🏕️ Campamento 11: Fluidos — Densidad, Presión y Pascal (`camp-fis-fluidos-termo`)
- **Laboratorio (`lab-fis-fluidos-termo-sprint`):** *4/4 aciertos en < 90 s convirtiendo Pa ↔ kPa y usando $A_2/A_1$.*
- **Temas (4):**
  1. **Densidad ($\rho = m/V$)** (`tema-niv-fis-dens-pres`) → `svg://physics-fluid?mode=density&a=m+%3D+20+g&b=V+%3D+4+cm%C2%B3&c=%CF%81+%3D+5+g%2Fcm%C2%B3`
  2. **Presión en Sólidos ($P = F/A$)** (`tema-niv-fis-presion-solida`) → `svg://physics-free-body?m=A+%3D+2+m%C2%B2&w=F+%3D+100+N&up=P+%3D+50+Pa`
  3. **Presión Hidrostática ($P = \rho gh$)** (`tema-niv-fis-fluidos`) → `svg://physics-fluid?mode=hydro&a=h+%3D+4+m&b=P+%3D+40+kPa&c=Agua+1000`
  4. **Pascal y Arquímedes** (`tema-niv-fis-pascal`) → `svg://physics-fluid?mode=pascal&a=20+N&b=2+cm%C2%B2&c=100+N&d=10+cm%C2%B2`
- **Azriel (`$0` tokens):** (1) Flotación; (2) Pa vs. kPa; (3) Prensa hidráulica.

## 🏕️ Campamento 12: Calor, Temperatura y Gases (`camp-fis-termodinamica`)
- **Laboratorio (`lab-fis-termodinamica-sprint`):** *4/4 aciertos en < 90 s sumando 273 para Kelvin y usando $\Delta T$.*
- **Temas (3):**
  1. **Escalas Térmicas (°C ↔ K)** (`tema-niv-fis-termodinamica`) → `svg://physics-thermal?mode=scales&c=27+%C2%B0C&k=300+K`
  2. **Calor Sensible ($Q = mc\Delta T$)** (`tema-niv-fis-calor-sens`) → `svg://physics-thermal?mode=heat&c=100+g&k=30+%C2%B0C&q=3000+cal`
  3. **Leyes de los Gases Ideales** (`tema-niv-fis-gases-ideales`) → `svg://physics-fluid?mode=boyle&a=2+atm+%C2%B7+6+L&b=V%E2%82%82+%3D+3+L&c=P%E2%82%82+%3D+4+atm`
- **Azriel (`$0` tokens):** (1) Sumar 273; (2) $\Delta T$ vs. $T_f$; (3) Ley de Boyle.

## 🏕️ Campamento 13: Electricidad y Circuitos en Casa (`camp-fis-fluidos-elec`)
- **Laboratorio (`lab-fis-fluidos-elec-sprint`):** *4/4 aciertos en < 90 s diferenciando serie vs. paralelo.*
- **Temas (4):**
  1. **Carga Eléctrica y Ley de Coulomb** (`tema-niv-fis-coulomb`) → `svg://physics-circuits?mode=coulomb&r1=F+%3D+20+N&r2=2r&req=5+N`
  2. **Ley de Ohm ($V = I \cdot R$)** (`tema-niv-fis-electricidad`) → `svg://ohm-circuit?v=12+V&r=4+%CE%A9&i=3+A`
  3. **Circuitos en Serie y Paralelo** (`tema-niv-fis-circuitos`) → `svg://physics-circuits?mode=parallel&r1=6+%CE%A9&r2=3+%CE%A9&req=2+%CE%A9`
  4. **Potencia Eléctrica y Consumo en Bs.** (`tema-niv-fis-pot-opt`) → `svg://ohm-circuit?v=220+V&r=I+%3D+2+A&i=P+%3D+440+W`
- **Azriel (`$0` tokens):** (1) Paralelo $R_{\text{eq}}$ menor; (2) Factura de luz en Bs.; (3) Ley inversa $1/r^2$.

## 🏕️ Campamento 14: Ondas, Sonido y Óptica (`camp-fis-ondas-optica`)
- **Laboratorio (`lab-fis-ondas-optica-sprint`):** *4/4 aciertos en < 90 s midiendo ángulos desde la Normal.*
- **Temas (2):**
  1. **Ondas y Sonido ($v = \lambda \cdot f$)** (`tema-niv-fis-ondas`) → `svg://physics-optic-wave?mode=wave&lambda=2+m&freq=5+Hz`
  2. **Óptica Geométrica: Espejos y Reflexión** (`tema-niv-fis-ondas-optica`) → `svg://physics-optic-wave?mode=mirror&angle=35&lambda=2+m&freq=5+Hz`
- **Azriel (`$0` tokens):** (1) Frecuencia en Hz; (2) Ángulos desde la Normal; (3) Complemento $90^\circ - \theta$.
