# Currícula Maestra de Parashá (5 Libros · 54 Porciones) — Andamiaje Socrático Mesiánico SELAH (2026)

> **Enfoque Editorial:** Historias divertidas y edificantes para niños y jóvenes en Bolivia (`Bs.` / `Bs`), inspiradas en **Messianic Torah (mesianictorah.com)**, **Lumbrera en el Camino / Lumbrera Kids** y **Jazak Ve’ematz**, conectando la Torá, la Haftará, el Brit Hadashá y **Yeshúa HaMashíaj**.
> **Cierre Bíblico Gozoso:** Cada Parashá, laboratorio y examen cierra con una frase bíblica alegre y mesiánica (`joyfulBiblicalClosingService.ts`).

## Arquitectura General
- **Libros / Campamentos:** 5 (`camp-parasha-bereshit`, `camp-parasha-shemot`, `camp-parasha-vayikra`, `camp-parasha-bamidbar`, `camp-parasha-devarim`)
- **Total de Parashot:** 54 lecciones ricas (`src/data/richLessons/campParasha.ts`)
- **Laboratorios con Criterio Observable:** 5 (`lab-parasha-*-sprint`)
- **Tutor Azriel (`$0` tokens):** 15 FAQs curadas (`src/data/parashaCampAzrielFaqs.ts`)
- **Gráficos Vectoriales:** 54 tarjetas `svg://visual-card?...theme=parasha` resueltas dinámicamente en `svgDiagramResolver.ts`.

---

## Libro: Bereshit (Génesis) (`camp-parasha-bereshit`)

| # | ID | Parashá | Significado | Torá | Haftará | Brit Hadashá | Conexión Mesiánica |
|---:|---|---|---|---|---|---|---|
| 1 | `parasha-01-bereshit` | **Bereshit** (בְּרֵאשִׁית) | En el principio | Génesis 1:1–6:8 | Isaías 42:5–43:10 | Juan 1:1–17; Hebreos 11:1–7 | Yeshúa es el Verbo (Davar) en el principio (Jn 1:1) y la simiente prometida que vence a la serpiente. |
| 2 | `parasha-02-noaj` | **Noaj** (נֹחַ) | Descanso / Consuelo | Génesis 6:9–11:32 | Isaías 54:1–55:5 | Mateo 24:36–44; 1 Pedro 3:18–22 | Así como el arca salvó a Noé y su familia de las aguas del juicio, el Mesías es el arca de salvación eterna. |
| 3 | `parasha-03-lej-leja` | **Lej Lejá** (לֶךְ־לְךָ) | Vete para ti | Génesis 12:1–17:27 | Isaías 40:27–41:16 | Romanos 4:1–25; Hebreos 7:1–19 | Abraham creyó y le fue contado por justicia (Gn 15:6); el Mesías es Sumo Sacerdote según el orden de Melquisedec. |
| 4 | `parasha-04-vayera` | **Vayerá** (וַיֵּרָא) | Y apareció | Génesis 18:1–22:24 | 2 Reyes 4:1–37 | Lucas 17:28–37; Hebreos 11:17–19 | En el monte Moriah Abraham declaró "El Eterno proveerá el cordero" (Gn 22:8), sombra profética del sacrificio del Mesías. |
| 5 | `parasha-05-jayei-sara` | **Jayei Sará** (חַיֵּי שָׂרָה) | Vida de Sara | Génesis 23:1–25:18 | 1 Reyes 1:1–31 | Juan 4:3–14; Efesios 5:25–32 | El siervo busca una novia dispuesta para el hijo amado (Isaac), cuadro del Espíritu preparando la Novia del Mesías. |
| 6 | `parasha-06-toldot` | **Toldot** (תּוֹלְדֹת) | Generaciones | Génesis 25:19–28:9 | Malaquías 1:1–2:7 | Romanos 9:6–16; Hebreos 12:14–17 | Valorar la primogenitura espiritual por encima de los deseos inmediatos (Heb 12:16). |
| 7 | `parasha-07-vayetzei` | **Vayetzei** (וַיֵּצֵא) | Y salió | Génesis 28:10–32:2 | Oseas 12:13–14:10 | Juan 1:43–51 | Yeshúa se identifica con la escalera de Jacob por donde suben y bajan los ángeles (Jn 1:51). |
| 8 | `parasha-08-vayishlaj` | **Vayishlaj** (וַיִּשְׁלַח) | Y envió | Génesis 32:3–36:43 | Abdías 1:1–21 | Mateo 26:36–46; Hebreos 11:20–21 | La transformación de Jacob en Israel (el que prevalece con Dios) mediante la oración perseverante. |
| 9 | `parasha-09-vayeshev` | **Vayeshev** (וַיֵּשֶׁב) | Y habitó | Génesis 37:1–40:23 | Amós 2:6–3:8 | Hechos 7:9–16; Mateo 1:1–6 | José (Yosef), amado del padre y vendido por plata por sus hermanos, es el tipo clásico del Mesías sufriente. |
| 10 | `parasha-10-miketz` | **Miketz** (מִקֵּץ) | Al cabo de | Génesis 41:1–44:17 | 1 Reyes 3:15–4:1 | Lucas 24:13–35 | José es exaltado de la prisión al trono para dar pan de vida a las naciones. |
| 11 | `parasha-11-vayigash` | **Vayigash** (וַיִּגַּשׁ) | Y se acercó | Génesis 44:18–47:27 | Ezequiel 37:15–28 | Hechos 7:13–15; Efesios 2:11–22 | Reunión de las dos casas (Judá y José en Ez 37) y revelación misericordiosa del hermano rechazado. |
| 12 | `parasha-12-vayeji` | **Vayejí** (וַיְחִי) | Y vivió | Génesis 47:28–50:26 | 1 Reyes 2:1–12 | Apocalipsis 5:1–10; Hebreos 11:21–22 | La profecía de Gn 49:10 anuncia que el cetro no se apartará de Judá hasta que venga Shiló (el León de Judá). |
---

## Libro: Shemot (Éxodo) (`camp-parasha-shemot`)

| # | ID | Parashá | Significado | Torá | Haftará | Brit Hadashá | Conexión Mesiánica |
|---:|---|---|---|---|---|---|---|
| 13 | `parasha-13-shemot` | **Shemot** (שְׁמוֹת) | Nombres | Éxodo 1:1–6:1 | Isaías 27:6–28:13; 29:22–23 | Hechos 7:17–36; Lucas 20:37–38 | El Eterno escucha el clamor de su pueblo y envía a un libertador; Yeshúa declara "Antes que Abraham fuese, Yo Soy". |
| 14 | `parasha-14-vaera` | **Vaerá** (וָאֵרָא) | Y me aparecí | Éxodo 6:2–9:35 | Ezequiel 28:25–29:21 | Romanos 9:14–18; 2 Corintios 6:14–7:1 | Las 4 copas de Pésaj reflejan las 4 promesas de liberación culminadas en la redención del Mesías. |
| 15 | `parasha-15-bo` | **Bo** (בֹּא) | Ven / Entra | Éxodo 10:1–13:16 | Jeremías 46:13–28 | Juan 19:31–37; 1 Corintios 5:7–8 | Yeshúa es nuestro Cordero de Pésaj sin defecto ni hueso quebrado (1 Co 5:7; Jn 19:36). |
| 16 | `parasha-16-beshalaj` | **Beshalaj** (בְּשַׁלַּח) | Cuando dejó ir | Éxodo 13:17–17:16 | Jueces 4:4–5:31 | Juan 6:26–35; 1 Corintios 10:1–5 | Yeshúa es el Pan vivo descendido del cielo (Jn 6) y la Roca espiritual que los seguía (1 Co 10:4). |
| 17 | `parasha-17-yitro` | **Yitró** (יִתְרוֹ) | Jetro (abundancia) | Éxodo 18:1–20:26 | Isaías 6:1–7:6; 9:5–6 | Mateo 5:17–28; 1 Pedro 2:9–10 | Yeshúa vino a dar plenitud a la Torá (Mt 5:17) y nos hace reino de sacerdotes y nación santa (1 P 2:9). |
| 18 | `parasha-18-mishpatim` | **Mishpatim** (מִשְׁפָּטִים) | Juicios / Ordenanzas | Éxodo 21:1–24:18 | Jeremías 34:8–22; 33:25–26 | Mateo 5:38–48; Hebreos 9:18–22 | La sangre del pacto en Ex 24:8 prefigura la copa del Nuevo Pacto ratificada por el Mesías (Mt 26:28). |
| 19 | `parasha-19-teruma` | **Terumá** (תְּרוּמָה) | Ofrenda elevada | Éxodo 25:1–27:19 | 1 Reyes 5:26–6:13 | Hebreos 8:1–6; 9:1–11 | "Hagan un santuario para que yo habite en medio de ellos" (Ex 25:8); el Verbo hizo tabernáculo entre nosotros (Jn 1:14). |
| 20 | `parasha-20-tetzave` | **Tetzavé** (תְּצַוֶּה) | Y mandarás | Éxodo 27:20–30:10 | Ezequiel 43:10–27 | Hebreos 7:23–28; Filipenses 4:10–20 | Nuestro Sumo Sacerdote lleva los nombres de las tribus sobre su corazón continuamente ante el Padre. |
| 21 | `parasha-21-ki-tisa` | **Ki Tisá** (כִּי תִשָּׂא) | Cuando tomes cuenta | Éxodo 30:11–34:35 | 1 Reyes 18:1–39 | 2 Corintios 3:7–18; Lucas 11:14–20 | Moisés intercede ofreciendo su vida por el pueblo, reflejo del Mediador que intercede por nosotros. |
| 22 | `parasha-22-vayakhel` | **Vayakhel** (וַיַּקְהֵל) | Y congregó | Éxodo 35:1–38:20 | 1 Reyes 7:40–50 | 2 Corintios 9:6–15; Hebreos 9:1–11 | La generosidad voluntaria y los dones del Espíritu edifican la morada de Dios. |
| 23 | `parasha-23-pekudei` | **Pekudei** (פְקוּדֵי) | Cuentas / Registros | Éxodo 38:21–40:38 | 1 Reyes 7:51–8:21 | Apocalipsis 15:5–8; Juan 1:14 | Al concluir la obra según el diseño divino, la presencia del Eterno llena el santuario. |
---

## Libro: Vayikrá (Levítico) (`camp-parasha-vayikra`)

| # | ID | Parashá | Significado | Torá | Haftará | Brit Hadashá | Conexión Mesiánica |
|---:|---|---|---|---|---|---|---|
| 24 | `parasha-24-vayikra` | **Vayikrá** (וַיִּקְרָא) | Y llamó | Levítico 1:1–5:26 | Isaías 43:21–44:23 | Hebreos 10:1–14; Romanos 12:1–2 | Korban viene de "acercarse"; cada ofrenda apunta a un aspecto distinto de la entrega perfecta del Mesías. |
| 25 | `parasha-25-tzav` | **Tzav** (צַו) | Ordena | Levítico 6:1–8:36 | Jeremías 7:21–8:3; 9:22–23 | Marcos 12:28–34; Hebreos 9:11–14 | "El fuego arderá continuamente sobre el altar" (Lv 6:13): llamado a mantener viva nuestra devoción diaria. |
| 26 | `parasha-26-shemini` | **Sheminí** (שְּׁמִינִי) | Octavo | Levítico 9:1–11:47 | 2 Samuel 6:1–7:17 | 1 Pedro 1:14–16; Hechos 10:9–16 | "Sean santos, porque Yo soy santo" (Lv 11:44; 1 P 1:16): discernir entre lo santo y lo profano. |
| 27 | `parasha-27-tazria` | **Tazría** (תַזְרִיעַ) | Cuando conciba | Levítico 12:1–13:59 | 2 Reyes 4:42–5:19 | Lucas 2:21–24; Mateo 8:1–4 | Yeshúa toca y limpia al leproso enviándolo al sacerdote conforme a la Torá (Mt 8:4). |
| 28 | `parasha-28-metzora` | **Metzorá** (מְּצֹרָע) | El afectado (de tzaraat) | Levítico 14:1–15:33 | 2 Reyes 7:3–20 | Marcos 5:25–34; Lucas 17:11–19 | Sanidad de la mujer con flujo de sangre y de los diez leprosos manifestando restauración completa. |
| 29 | `parasha-29-ajarei-mot` | **Ajarei Mot** (אַחֲרֵי מוֹת) | Después de la muerte | Levítico 16:1–18:30 | Ezequiel 22:1–19 | Hebreos 9:11–28; Romanos 10:4–10 | El Mesías entró una vez para siempre en el Lugar Santísimo celestial logrando redención eterna (Heb 9:12). |
| 30 | `parasha-30-kedoshim` | **Kedoshim** (קְדֹשִׁים) | Santos / Consagrados | Levítico 19:1–20:27 | Amós 9:7–15 | Mateo 22:34–40; Santiago 2:8–13 | Yeshúa cita Lv 19:18 como el segundo gran mandamiento que resume toda la ética hacia el prójimo. |
| 31 | `parasha-31-emor` | **Emor** (אֱמֹר) | Habla / Di | Levítico 21:1–24:23 | Ezequiel 44:15–31 | Colosenses 2:16–17; 1 Corintios 15:20–23 | Las fiestas son "citas proféticas" (Moadim): Pésaj (muerte), Primicias (resurrección), Shavuot (Espíritu) y fiestas de otoño (retorno). |
| 32 | `parasha-32-behar` | **Behar** (בְּהַר) | En el monte | Levítico 25:1–26:2 | Jeremías 32:6–27 | Lucas 4:16–21; Gálatas 6:1–10 | Yeshúa proclama en Nazaret el año agradable del Eterno (el Jubileo de libertad espiritual, Lc 4:19). |
| 33 | `parasha-33-bejukotai` | **Bejukotai** (בְּחֻקֹּתַי) | En mis estatutos | Levítico 26:3–27:34 | Jeremías 16:19–17:14 | Juan 14:15–23; 2 Corintios 6:16 | "Andaré entre ustedes y seré su Dios" (Lv 26:12; 2 Co 6:16). |
---

## Libro: Bamidbar (Números) (`camp-parasha-bamidbar`)

| # | ID | Parashá | Significado | Torá | Haftará | Brit Hadashá | Conexión Mesiánica |
|---:|---|---|---|---|---|---|---|
| 34 | `parasha-34-bamidbar` | **Bamidbar** (בְּמִדְבַּר) | En el desierto | Números 1:1–4:20 | Oseas 2:1–22 | 1 Corintios 12:12–27; Apocalipsis 7:1–8 | Cada tribu tiene un lugar y propósito único alrededor de la presencia de Dios, como los miembros del Cuerpo. |
| 35 | `parasha-35-naso` | **Nasó** (נָשֹׂא) | Eleva / Toma cuenta | Números 4:21–7:89 | Jueces 13:2–25 | Hechos 21:23–26; Lucas 1:11–17 | La Bendición Sacerdotal invoca la luz del rostro del Eterno y su Shalom sobre el pueblo. |
| 36 | `parasha-36-behaaloteja` | **Behaalotejá** (בְּהַעֲלֹתְךָ) | Cuando enciendas | Números 8:1–12:16 | Zacarías 2:14–4:7 | Juan 8:12; Hebreos 3:1–6 | Pésaj Shení revela la gracia de una segunda oportunidad; Yeshúa es la Luz del mundo (Menorá). |
| 37 | `parasha-37-shelaj` | **Shelaj** (שְׁלַח) | Envía | Números 13:1–15:41 | Josué 2:1–24 | Hebreos 3:7–4:2; Mateo 9:20–22 | Caminar por fe y no por temor; la mujer enferma tocó el borde (Tzitzit) del manto de Yeshúa y sanó. |
| 38 | `parasha-38-koraj` | **Koraj** (קֹרַח) | Coré | Números 16:1–18:32 | 1 Samuel 11:14–12:22 | Judas 1:11; Hebreos 9:4 | La vara seca que vuelve a florecer y dar fruto es señal de resurrección y sacerdocio aprobado por Dios. |
| 39 | `parasha-39-jukat` | **Jukat** (חֻקַּת) | Estatuto / Decreto | Números 19:1–22:1 | Jueces 11:1–33 | Juan 3:14–16; Hebreos 9:13–14 | Yeshúa explica directamente en Jn 3:14 que así como Moisés levantó la serpiente, el Hijo del Hombre sería levantado para dar vida. |
| 40 | `parasha-40-balak` | **Balak** (בָּלָק) | Balac (devastador) | Números 22:2–25:9 | Miqueas 5:6–6:8 | Mateo 2:1–12; 2 Pedro 2:15–16 | La profecía de la "Estrella de Jacob" (Nm 24:17) guió a los sabios de oriente en busca del Mesías rey. |
| 41 | `parasha-41-pinjas` | **Pinjás** (פִּינְחָס) | Finees | Números 25:10–30:1 | 1 Reyes 18:46–19:21 | Juan 2:13–17; Marcos 6:34 | Moisés ora por un pastor que guíe a la congregación (Nm 27:17), cumplido plenamente en Yeshúa el Buen Pastor. |
| 42 | `parasha-42-matot` | **Matot** (מַּטּוֹת) | Tribus / Varas | Números 30:2–32:42 | Jeremías 1:1–2:3 | Mateo 5:33–37; Santiago 5:12 | Que nuestro "sí" sea sí y nuestro "no" sea no: el peso sagrado de la palabra empeñada. |
| 43 | `parasha-43-masei` | **Masei** (מַסְעֵי) | Jornadas / Etapas | Números 33:1–36:13 | Jeremías 2:4–28; 3:4 | Hebreos 6:18–20; Santiago 4:1–12 | El Mesías es nuestra Ciudad de Refugio segura donde hallamos protección y libertad tras el sacrificio del Sumo Sacerdote. |
---

## Libro: Devarim (Deuteronomio) (`camp-parasha-devarim`)

| # | ID | Parashá | Significado | Torá | Haftará | Brit Hadashá | Conexión Mesiánica |
|---:|---|---|---|---|---|---|---|
| 44 | `parasha-44-devarim` | **Devarim** (דְּבָרִים) | Palabras | Deuteronomio 1:1–3:22 | Isaías 1:1–27 | Hechos 7:51–60; Juan 15:1–8 | Recordar la fidelidad pasada de Dios fortalece la fe para conquistar las promesas venideras. |
| 45 | `parasha-45-vaetjanan` | **Vaetjanán** (וָאֶתְחַנַּן) | Y supliqué | Deuteronomio 3:23–7:11 | Isaías 40:1–26 | Marcos 12:28–34; Mateo 4:1–11 | Yeshúa declara que el Shemá (Dt 6:4–5) es el primer y más grande mandamiento de todos. |
| 46 | `parasha-46-ekev` | **Ekev** (עֵקֶב) | Por cuanto / Talón | Deuteronomio 7:12–11:25 | Isaías 49:14–51:3 | Mateo 4:4; Romanos 2:28–29 | Yeshúa cita Dt 8:3 en el desierto: la Palabra de Dios es el sustento verdadero de nuestra vida. |
| 47 | `parasha-47-ree` | **Reé** (רְאֵה) | Mira / Observa | Deuteronomio 11:26–16:17 | Isaías 54:11–55:5 | Juan 7:37–52; 1 Juan 4:1–6 | Abrir la mano al hermano necesitado y probar toda enseñanza a la luz fiel de la Escritura. |
| 48 | `parasha-48-shoftim` | **Shoftim** (שֹׁפְטִים) | Jueces | Deuteronomio 16:18–21:9 | Isaías 51:12–52:12 | Hechos 3:22–26; Juan 1:19–27 | Pedro aplica Dt 18:15 directamente a Yeshúa como el Profeta prometido a quien debemos escuchar. |
| 49 | `parasha-49-ki-tetze` | **Ki Tetzé** (כִּי־תֵצֵא) | Cuando salgas | Deuteronomio 21:10–25:19 | Isaías 54:1–10 | Gálatas 3:10–14; Mateo 5:31–32 | Pablo cita Dt 21:23 en Gálatas 3:13 mostrando cómo el Mesías llevó sobre sí nuestra maldición. |
| 50 | `parasha-50-ki-tavo` | **Ki Tavó** (כִּי־תָבוֹא) | Cuando entres | Deuteronomio 26:1–29:8 | Isaías 60:1–22 | Lucas 24:44–53; Romanos 11:16 | Servir al Eterno con alegría y buen corazón por la abundancia de todas las cosas (Dt 28:47). |
| 51 | `parasha-51-nitzavim` | **Nitzavim** (נִצָּבִים) | Están firmes (de pie) | Deuteronomio 29:9–30:20 | Isaías 61:10–63:9 | Romanos 10:6–13; Hebreos 12:15 | Pablo cita Dt 30:12–14 en Romanos 10: la Palabra está muy cerca de ti, en tu boca y en tu corazón. |
| 52 | `parasha-52-vayelej` | **Vayelej** (וַיֵּלֶךְ) | Y fue / Caminó | Deuteronomio 31:1–31:30 | Oseas 14:2–10; Miqueas 7:18–20 | Hebreos 13:5–8 | "No te dejaré ni te desampararé" (Dt 31:6; Heb 13:5): promesa eterna de compañía divina. |
| 53 | `parasha-53-haazinu` | **Haazinu** (הַאֲזִינוּ) | Escuchen (presten oído) | Deuteronomio 32:1–32:52 | 2 Samuel 22:1–51 | Romanos 10:19; Apocalipsis 15:2–4 | En Apocalipsis 15:3 los redimidos cantan el Cántico de Moisés y el Cántico del Cordero. |
| 54 | `parasha-54-vezot-haberaja` | **Vezot HaBerajá** (וְזֹאת הַבְּרָכָה) | Y esta es la bendición | Deuteronomio 33:1–34:12 | Josué 1:1–18 | Mateo 17:1–9; Judas 1:9 | Moisés y Elías aparecen con Yeshúa en la transfiguración (Mt 17), uniendo la Torá y los Profetas en el Mesías. |
