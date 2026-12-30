# MORFOFUNCIÓN — Temario y Fuentes de Bancos de Preguntas

## Bibliografía Base
* **Obra:** *Anatomía y Fisiología: La unidad entre la forma y la función*
* **Autor:** Kenneth S. Saladin
* **Edición:** Sexta Edición
* **Editorial:** McGraw-Hill Interamericana Editores

---

## Temario (20 Capítulos)

| # | Capítulo | Tema |
| :---: | :---: | :--- |
| 1 | Capítulo 1 | Temas principales de Anatomía y Fisiología |
| 2 | Capítulo 5 | Histología |
| 3 | Capítulo 6 | El sistema tegumentario |
| 4 | Capítulo 8 | El Sistema Óseo |
| 5 | Capítulo 9 | Articulaciones |
| 6 | Capítulo 10 | El Sistema Muscular |
| 7 | Capítulo 13 | Médula espinal, nervios raquídeos y reflejos somáticos |
| 8 | Capítulo 14 | El Encéfalo y los pares craneales |
| 9 | Capítulo 15 | El Sistema Nervioso Autónomo y los reflejos viscerales |
| 10 | Capítulo 16 | Órganos de los sentidos |
| 11 | Capítulo 17 | Sistema Endocrino |
| 12 | Capítulo 18 | El Aparato Circulatorio: Sangre |
| 13 | Capítulo 19 | El Aparato Circulatorio: Corazón |
| 14 | Capítulo 20 | El Aparato Circulatorio: Vasos sanguíneos y circulación |
| 15 | Capítulo 21 | Los sistemas linfático e inmunitario |
| 16 | Capítulo 22 | El Aparato Respiratorio |
| 17 | Capítulo 23 | El Aparato Urinario |
| 18 | Capítulo 25 | El Aparato Digestivo |
| 19 | Capítulo 27 | Aparato Reproductor Masculino |
| 20 | Capítulo 28 | Aparato Reproductor Femenino |

---

## ¿Existen repositorios en GitHub u otras fuentes?

En **GitHub no existe un repositorio público** con el banco de preguntas oficial del libro de Kenneth S. Saladin (6ta edición), debido a restricciones de derechos de autor de McGraw-Hill (este tipo de bancos editoriales suelen ser retirados por DMCA).

Sin embargo, existen dos vías principales según el objetivo (estudio o ingesta estructurada en base de datos):

### 1. Recursos específicos de Saladin / Morfofunción
* **AnkiWeb (`ankiweb.net`):**
  * Mazos compartidos por capítulo buscando `Saladin Anatomy and Physiology` (en inglés, muy completos) o `Morfofunción` / `Anatomía Humana` (en español).
  * **Ventaja técnica:** Los archivos `.apkg` de Anki son internamente bases de datos **SQLite**, lo que facilita su exportación a CSV, JSON o SQL.
* **Quizlet:**
  * Cuestionarios creados por estudiantes universitarios de Medicina y exámenes de ingreso.
  * Búsquedas recomendadas: `Morfofuncion Saladin`, `Saladin anatomia capitulo [número]` (ej. `Saladin capitulo 5 histologia`).
* **Studocu / uDocz / Scribd:**
  * Recopilaciones en PDF de exámenes pasados de Morfofunción y solucionarios de las secciones *"Preguntas de revisión"* y *"Aplicación de lo aprendido"* del propio Saladin (6ta ed.).
* **Plataforma oficial (de pago/institucional):**
  * **McGraw-Hill Connect / LearnSmart:** Incluye el banco adaptativo oficial por capítulo y laboratorios virtuales (*Anatomy & Physiology Revealed*).

### 2. Repositorios abiertos en GitHub y Datasets legales (recomendado para poblar BD)
Si el objetivo es cargar preguntas en el sistema sin riesgos de copyright:

* **OpenStax – *Anatomy and Physiology* (Licencia CC BY 4.0):**
  * Cubre prácticamente los mismos 20 temas del temario (desde Histología hasta Aparato Reproductor).
  * Su código fuente y mirrors en HTML/JSON están disponibles en GitHub (organización oficial `openstax` y mirrors comunitarios como `philschatz/anatomy-and-physiology-book`), e incluyen preguntas de repaso por capítulo que pueden adaptarse y traducirse libremente.
* **MedMCQA (HuggingFace / GitHub):**
  * Dataset abierto de preguntas de opción múltiple de ingreso a medicina.
  * Permite filtrar directamente por `subject_name: "Anatomy"` y `"Physiology"`.
