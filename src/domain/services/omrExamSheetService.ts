import { CareerAdmissionTarget } from '../../types/admissions';
import { QuestionCanonical } from '../../types/questions';

/**
 * Servicio puro para generar e imprimir el Cuadernillo de Simulacro a 2 Columnas
 * + Hoja Óptica Oficial OMR (Burbujas A-B-C-D para Lápiz 2B) + Plantilla recortable de Claves.
 */
export class OmrExamSheetService {
  private static escapeHtml(raw: string): string {
    return raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/\$([^$]+)\$/g, '<strong>$1</strong>');
  }

  public static generateOmrCode(careerId: string): string {
    const prefix = careerId.slice(0, 6).toUpperCase();
    const stamp = String(Date.now()).slice(-4);
    return `OMR-${prefix}-${stamp}`;
  }

  public static openPrintableOmrExam(
    institutionName: string,
    career: CareerAdmissionTarget,
    questions: ReadonlyArray<QuestionCanonical>,
    omrCodeOverride?: string
  ): string {
    const omrCode = omrCodeOverride || this.generateOmrCode(career.id);
    if (typeof window === 'undefined' || questions.length === 0) return omrCode;
    const dateLabel = new Date().toLocaleDateString('es-BO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const bubblesHtml = questions
      .map(
        (_, idx) => `
        <div class="omr-row">
          <span class="omr-num">${String(idx + 1).padStart(2, '0')}</span>
          <span class="bubble">A</span>
          <span class="bubble">B</span>
          <span class="bubble">C</span>
          <span class="bubble">D</span>
        </div>`
      )
      .join('');

    const questionsHtml = questions
      .map(
        (q, idx) => `
        <div class="question-block">
          <div class="q-header">
            <strong>${idx + 1}.</strong>
            <span class="q-subject">[${this.escapeHtml(q.subjectName)}]</span>
          </div>
          <div class="q-stem">${this.escapeHtml(q.questionLatex)}</div>
          <div class="q-options">
            ${q.options
              .slice(0, 4)
              .map(
                opt =>
                  `<div class="q-opt"><strong>${this.escapeHtml(opt.label)})</strong> ${this.escapeHtml(
                    opt.textLatex
                  )}</div>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');

    const answerKeyHtml = questions
      .map((q, idx) => {
        const correct = q.options.find(o => o.isCorrect);
        return `<div class="key-chip"><strong>${idx + 1}:</strong> ${correct ? correct.label : 'A'}</div>`;
      })
      .join('');

    const htmlDocument = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Simulacro Oficial + Hoja OMR — ${this.escapeHtml(career.careerName)}</title>
  <style>
    @page { size: letter; margin: 12mm; }
    * { box-sizing: border-box; font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; }
    body { margin: 0; padding: 16px; background: #ffffff; font-size: 11px; line-height: 1.38; }
    .no-print-bar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 16px; margin-bottom: 16px; background: #0f172a; color: #fff; border-radius: 10px;
    }
    .no-print-bar span { color: #e2e8f0; font-size: 12px; font-weight: 600; }
    .btn-print {
      background: #22d3ee; color: #0f172a; border: none; padding: 8px 16px;
      border-radius: 8px; font-weight: 800; cursor: pointer; font-size: 12px;
    }
    .omr-sheet {
      position: relative; border: 2px solid #0f172a; padding: 18px 20px; page-break-after: always;
    }
    .fiducial {
      position: absolute; width: 12px; height: 12px; background: #000;
    }
    .fid-tl { top: 6px; left: 6px; }
    .fid-tr { top: 6px; right: 6px; }
    .fid-bl { bottom: 6px; left: 6px; }
    .fid-br { bottom: 6px; right: 6px; }
    .sheet-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      border-bottom: 2px solid #0f172a; padding-bottom: 8px; margin-bottom: 10px;
    }
    .sheet-title { font-size: 15px; font-weight: 900; text-transform: uppercase; margin: 0; }
    .sheet-sub { font-size: 11px; color: #334155; margin: 2px 0 0 0; }
    .omr-code-box {
      border: 1.5px solid #0f172a; padding: 4px 10px; text-align: right; font-family: monospace; font-weight: 800;
    }
    .candidate-grid {
      display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 8px; margin-bottom: 10px;
    }
    .field-box {
      border: 1px solid #475569; padding: 5px 8px; height: 38px;
    }
    .field-label { font-size: 8.5px; font-weight: 800; text-transform: uppercase; color: #475569; display: block; }
    .instructions {
      background: #f1f5f9; border: 1px solid #94a3b8; padding: 6px 10px; margin-bottom: 12px; font-size: 10px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .omr-grid {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px 14px;
    }
    .omr-row {
      display: flex; align-items: center; gap: 5px; padding: 2px 4px; border-bottom: 1px dotted #cbd5e1;
    }
    .omr-num { width: 20px; font-weight: 800; font-size: 10px; text-align: right; margin-right: 2px; }
    .bubble {
      width: 17px; height: 17px; border-radius: 50%; border: 1.3px solid #0f172a;
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 8.5px; font-weight: 700;
    }
    .booklet-title {
      font-size: 14px; font-weight: 900; text-transform: uppercase;
      border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 12px;
    }
    .two-columns { column-count: 2; column-gap: 20px; column-rule: 1px solid #cbd5e1; }
    .question-block { break-inside: avoid; margin-bottom: 11px; padding-bottom: 7px; border-bottom: 1px dashed #e2e8f0; }
    .q-header { margin-bottom: 3px; }
    .q-subject { font-size: 9px; font-weight: 700; color: #475569; text-transform: uppercase; }
    .q-stem { margin-bottom: 5px; font-weight: 600; white-space: pre-line; }
    .q-options { padding-left: 6px; }
    .q-opt { margin-bottom: 2px; }
    .answer-key-page { page-break-before: always; border-top: 2px dashed #0f172a; padding-top: 14px; }
    .key-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; margin-top: 10px; }
    .key-chip { border: 1px solid #94a3b8; padding: 4px; text-align: center; font-size: 10px; border-radius: 4px; }
    @media print { .no-print-bar { display: none !important; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <span>📄 Vista previa lista — Usa "Guardar como PDF" o imprime en tamaño Carta para practicar con Lápiz 2B</span>
    <button class="btn-print" onclick="window.print()">🖨️ Imprimir / Guardar PDF</button>
  </div>

  <!-- PÁGINA 1: HOJA ÓPTICA OFICIAL DE RESPUESTAS OMR -->
  <section class="omr-sheet">
    <div class="fiducial fid-tl"></div>
    <div class="fiducial fid-tr"></div>
    <div class="fiducial fid-bl"></div>
    <div class="fiducial fid-br"></div>

    <div class="sheet-header">
      <div>
        <h1 class="sheet-title">Hoja Óptica de Respuestas (OMR) — Selah Bolivia</h1>
        <p class="sheet-sub">${this.escapeHtml(institutionName)} • Carrera: <strong>${this.escapeHtml(
      career.careerName
    )}</strong></p>
        <p class="sheet-sub">Tiempo Oficial: ${career.typicalExamDurationMinutes} min • Nota Mínima Corte: ${
      career.historicalCutoffScore
    } / 100 pts • Fecha: ${dateLabel}</p>
      </div>
      <div class="omr-code-box">
        <div>CÓDIGO HOJA</div>
        <div>${omrCode}</div>
      </div>
    </div>

    <div class="candidate-grid">
      <div class="field-box"><span class="field-label">Apellidos y Nombres del Postulante</span></div>
      <div class="field-box"><span class="field-label">Carnet de Identidad (C.I.)</span></div>
      <div class="field-box"><span class="field-label">Firma</span></div>
    </div>

    <div class="instructions">
      <span><strong>INSTRUCCIONES:</strong> Rellena completamente el círculo con <strong>Lápiz Negro 2B</strong> sin salir del borde. No dobles ni manches esta hoja.</span>
      <span>Marca Correcta: ● &nbsp;|&nbsp; Incorrectas: ✗ ✓ ◐</span>
    </div>

    <div class="omr-grid">
      ${bubblesHtml}
    </div>
  </section>

  <!-- CUADERNILLO DE PREGUNTAS A DOS COLUMNAS -->
  <section>
    <div class="booklet-title">
      Cuadernillo Oficial de Simulacro (${questions.length} Reactivos) — ${this.escapeHtml(career.careerName)} (${omrCode})
    </div>
    <div class="two-columns">
      ${questionsHtml}
    </div>
  </section>

  <!-- HOJA RECORTABLE DE CLAVES PARA AUTOCORRECCIÓN -->
  <section class="answer-key-page">
    <h2 class="sheet-title">✂️ Plantilla Oficial de Claves (Doblar o separar antes de rendir el examen)</h2>
    <p class="sheet-sub">Código: ${omrCode} • Revisa esta hoja únicamente después de terminar el cronómetro de ${
      career.typicalExamDurationMinutes
    } minutos.</p>
    <div class="key-grid">
      ${answerKeyHtml}
    </div>
  </section>
</body>
</html>`;

    const printWindow = window.open('', '_blank', 'width=980,height=820');
    if (!printWindow) return omrCode;
    printWindow.document.open();
    printWindow.document.write(htmlDocument);
    printWindow.document.close();
    return omrCode;
  }
}
