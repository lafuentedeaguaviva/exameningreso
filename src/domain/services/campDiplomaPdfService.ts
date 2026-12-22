/**
 * Wrapper agnóstico para generación de Diplomas PDF Verificables de Campamentos.
 * Usa carga dinámica de `jspdf` para no penalizar el bundle inicial en celular.
 */

export interface CampDiplomaPayload {
  readonly studentName: string;
  readonly campName: string;
  readonly schoolName: string;
  readonly suggestedGrade: string;
  readonly masteredCount: number;
  readonly totalCount: number;
  readonly averageScorePct: number;
  readonly finalExamScorePct?: number;
  readonly campId: string;
  readonly completedAtIso?: string;
}

function buildVerificationCode(studentName: string, campId: string, year: number): string {
  const seed = `${studentName.trim().toUpperCase()}|${campId.toUpperCase()}|${year}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
  return `SELAH-CAMP-${year}-${hex}`;
}

export class CampDiplomaPdfService {
  public static getVerificationCode(studentName: string, campId: string): string {
    return buildVerificationCode(studentName, campId, new Date().getFullYear());
  }

  public static async downloadCampDiplomaPdf(payload: CampDiplomaPayload): Promise<string> {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pageW = doc.internal.pageSize.getWidth(); // 297mm
    const pageH = doc.internal.pageSize.getHeight(); // 210mm
    const issuedDate = payload.completedAtIso ? new Date(payload.completedAtIso) : new Date();
    const formattedDate = issuedDate.toLocaleDateString('es-BO', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    const verificationCode = buildVerificationCode(
      payload.studentName,
      payload.campId,
      issuedDate.getFullYear()
    );

    // Fondo crema suave
    doc.setFillColor(250, 252, 251);
    doc.rect(0, 0, pageW, pageH, 'F');

    // Marco exterior esmeralda oscuro
    doc.setDrawColor(5, 150, 105);
    doc.setLineWidth(2.4);
    doc.rect(10, 10, pageW - 20, pageH - 20);

    // Marco interior dorado
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(0.9);
    doc.rect(14.5, 14.5, pageW - 29, pageH - 29);

    // Banda superior de cabecera
    doc.setFillColor(15, 23, 42);
    doc.rect(14.5, 14.5, pageW - 29, 26, 'F');

    doc.setTextColor(52, 211, 153);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('PROYECTOEDU.CLOUD  •  SELAH ESCUELAS Y CAMPAMENTOS', pageW / 2, 25, {
      align: 'center'
    });

    doc.setTextColor(226, 232, 240);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('CERTIFICADO OFICIAL DE DOMINIO SECUENCIAL', pageW / 2, 34, {
      align: 'center'
    });

    // Título principal
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('DIPLOMA DE LOGRO', pageW / 2, 60, { align: 'center' });

    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text('Otorgado con distinción al estudiante:', pageW / 2, 72, { align: 'center' });

    // Nombre del estudiante
    const safeName = (payload.studentName || 'Estudiante Selah').trim().toUpperCase();
    doc.setTextColor(5, 150, 105);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.text(safeName, pageW / 2, 88, { align: 'center' });

    // Línea decorativa bajo el nombre
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(0.8);
    doc.line(pageW / 2 - 70, 93, pageW / 2 + 70, 93);

    // Descripción del Campamento completado
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text('Por haber completado y dominado satisfactoriamente el 100% del campamento:', pageW / 2, 105, {
      align: 'center'
    });

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text(payload.campName, pageW / 2, 116, { align: 'center' });

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`${payload.schoolName}  •  Nivel sugerido: ${payload.suggestedGrade}`, pageW / 2, 125, {
      align: 'center'
    });

    // Caja de métricas verificadas
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(110, 231, 183);
    doc.setLineWidth(0.6);
    doc.roundedRect(46, 134, pageW - 92, 24, 4, 4, 'FD');

    doc.setTextColor(6, 95, 70);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    const examScore = payload.finalExamScorePct ?? Math.round(payload.averageScorePct);
    const medalTxt =
      examScore >= 95 ? 'DISTINCION ORO' : examScore >= 85 ? 'DISTINCION PLATA' : 'CERTIFICADO BRONCE';
    doc.text(`Temas Dominados: ${payload.masteredCount} / ${payload.totalCount}`, 80, 148, {
      align: 'center'
    });
    doc.text(`Examen Final: ${Math.round(examScore)}% (${medalTxt})`, pageW - 92, 148, {
      align: 'center'
    });

    // Pie de firma y código verificable
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.5);
    doc.line(38, 178, 110, 178);
    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Dirección Académica SELAH', 74, 184, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text('proyectoedu.cloud', 74, 189, { align: 'center' });

    // Fecha y código de verificación
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`Código verificable: ${verificationCode}`, pageW - 32, 178, { align: 'right' });
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(`Emitido el ${formattedDate}`, pageW - 32, 184, { align: 'right' });

    const slug = payload.campId.replace(/[^a-z0-9-_]/gi, '_');
    doc.save(`Diploma_SELAH_${slug}.pdf`);
    return verificationCode;
  }
}
