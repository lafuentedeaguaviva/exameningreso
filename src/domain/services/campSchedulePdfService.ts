import { CampsCurriculumService } from './campsCurriculumService';
import {
  GRADE_BAND_LABELS,
  StudentCampScheduleConfig,
  WeeklyScheduleSlot
} from './campScheduleService';

/**
 * Genera un Horario Escolar Semanal en PDF (A4 apaisado y colorido)
 * listo para imprimir o compartir por WhatsApp a los padres.
 */
export class CampSchedulePdfService {
  public static async downloadWeeklySchedulePdf(params: {
    readonly studentName: string;
    readonly config: StudentCampScheduleConfig;
    readonly slots: ReadonlyArray<WeeklyScheduleSlot>;
  }): Promise<void> {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pageW = doc.internal.pageSize.getWidth(); // 297mm
    const pageH = doc.internal.pageSize.getHeight(); // 210mm

    // Fondo limpio
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 0, pageW, pageH, 'F');

    // Cabecera estilo colegio
    doc.setFillColor(16, 185, 129);
    doc.roundedRect(12, 12, pageW - 24, 28, 5, 5, 'F');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('MI HORARIO SEMANAL DE CAMPAMENTOS (15 MIN/DIA)', pageW / 2, 24, {
      align: 'center'
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    const safeName = (params.studentName || 'Estudiante SELAH').trim();
    doc.text(
      `Estudiante: ${safeName}   |   Nivel: ${GRADE_BAND_LABELS[params.config.gradeBand]}   |   proyectoedu.cloud`,
      pageW / 2,
      33,
      { align: 'center' }
    );

    // 6 columnas: Lunes a Sábado
    const monToSat = params.slots.filter(s => s.dayIndex !== 0);
    const colGap = 4;
    const startX = 12;
    const colW = (pageW - 24 - colGap * (monToSat.length - 1)) / monToSat.length;
    const topY = 48;
    const cardH = 114;

    const palette: ReadonlyArray<readonly [number, number, number]> = [
      [245, 158, 11], // Lun - Ámbar
      [59, 130, 246], // Mar - Azul
      [249, 115, 22], // Mié - Naranja
      [14, 165, 233], // Jue - Celeste
      [139, 92, 246], // Vie - Violeta
      [217, 119, 6]   // Sáb - Dorado
    ];

    monToSat.forEach((slot, idx) => {
      const x = startX + idx * (colW + colGap);
      const [r, g, b] = palette[idx % palette.length];
      const camp = slot.campId ? CampsCurriculumService.getCampById(slot.campId) : null;

      // Tarjeta blanca
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.5);
      doc.roundedRect(x, topY, colW, cardH, 4, 4, 'FD');

      // Banda superior de color
      doc.setFillColor(r, g, b);
      doc.roundedRect(x, topY, colW, 18, 4, 4, 'F');
      doc.rect(x, topY + 12, colW, 6, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(slot.dayName.toUpperCase(), x + colW / 2, topY + 11.5, { align: 'center' });

      // Duración / Prioridad
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      const badge = slot.isPriorityDay
        ? 'PRIORIDAD • 15 MIN'
        : slot.mode === 'TOOL_PLAY'
          ? 'JUEGO VISUAL • 5 MIN'
          : 'MISION • 15 MIN';
      doc.text(badge, x + colW / 2, topY + 28, { align: 'center' });

      // Título del campamento
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      const titleText = camp ? camp.name : 'Dia Ludico con Herramientas';
      const titleLines = doc.splitTextToSize(titleText, colW - 8);
      doc.text(titleLines, x + colW / 2, topY + 42, { align: 'center' });

      // Herramienta sugerida
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(x + 4, topY + 72, colW - 8, 26, 3, 3, 'F');
      doc.setTextColor(51, 65, 85);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const cleanPrompt = slot.toolPlayPrompt.replace(/[^\x20-\x7E\u00C0-\u017F]/g, '').trim();
      const toolLines = doc.splitTextToSize(`Extra: ${cleanPrompt}`, colW - 12);
      doc.text(toolLines, x + colW / 2, topY + 81, { align: 'center' });

      // Casilla de check para marcar con lápiz
      doc.setDrawColor(148, 163, 184);
      doc.roundedRect(x + colW / 2 - 14, topY + 102, 28, 8, 2, 2, 'S');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text('[  ] HECHO', x + colW / 2, topY + 107.2, { align: 'center' });
    });

    // Banda inferior: Domingo Descanso Oficial
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(110, 231, 183);
    doc.roundedRect(12, 170, pageW - 24, 24, 4, 4, 'FD');
    doc.setTextColor(6, 95, 70);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(
      'DOMINGO: DESCANSO OFICIAL (Sin tareas acumuladas · La racha no se rompe)',
      pageW / 2,
      180,
      { align: 'center' }
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(
      'Recuerda: 15 minutos diarios constantes valen mas que 3 horas un solo dia. ¡Tu puedes!',
      pageW / 2,
      188,
      { align: 'center' }
    );

    doc.save('Mi_Horario_SELAH_Campamentos.pdf');
  }
}
