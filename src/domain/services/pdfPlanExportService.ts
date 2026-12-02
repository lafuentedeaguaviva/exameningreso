import { jsPDF } from 'jspdf';
import { StudentStudyPlan } from '../../types/settings';
import { CareerAdmissionTarget, BolivianInstitution } from '../../types/admissions';

/**
 * Servicio Especializado de Generación y Exportación de Fichas Oficiales en PDF.
 * Diseñado conforme a los estándares de diseño sobrio, tipografía legible y formato A4 imprimible.
 */
export class PdfPlanExportService {
  public static generatePlanPdf(
    plan: StudentStudyPlan,
    career: CareerAdmissionTarget,
    institution: BolivianInstitution
  ): void {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = 210;
    const margin = 14;
    const contentWidth = pageWidth - (margin * 2);

    // =========================================================================
    // 1. HEADER CORPORATIVO OFICIAL
    // =========================================================================
    // Banda superior azul marino
    doc.setFillColor(11, 19, 43); // #0B132B
    doc.rect(0, 0, pageWidth, 28, 'F');

    // Título Principal y Branding
    doc.setTextColor(6, 182, 212); // Cyan #06B6D4
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('SELAH BOLIVIA • PLATAFORMA DE ADMISIÓN ACADÉMICA', margin, 10);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text('FICHA OFICIAL DE PLAN DE ESTUDIO Y PREPARACIÓN', margin, 18);

    doc.setTextColor(148, 163, 184); // Slate 400
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const todayFormatted = new Date().toLocaleDateString('es-BO', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    doc.text(`Fecha de Emisión: ${todayFormatted} • Documento de Compromiso Académico`, margin, 24);

    let currentY = 36;

    // =========================================================================
    // 2. DATOS DE LA CONVOCATORIA Y CARRERA
    // =========================================================================
    doc.setFillColor(248, 250, 252); // Slate 50
    doc.setDrawColor(226, 232, 240); // Slate 200
    doc.roundedRect(margin, currentY, contentWidth, 22, 2, 2, 'FD');

    doc.setTextColor(15, 23, 42); // Slate 900
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(`${career.careerName.toUpperCase()}`, margin + 4, currentY + 7);

    doc.setTextColor(71, 85, 105); // Slate 600
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`Institución: ${institution.fullName} (${institution.acronym})`, margin + 4, currentY + 13);
    doc.text(`Sede / Departamento: ${institution.department} • Modalidad: Prueba Oficial Cronometrada`, margin + 4, currentY + 18);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(14, 116, 144); // Cyan 700
    doc.text(`Mínimo de Referencia: ~${career.historicalCutoffScore} pts`, margin + contentWidth - 55, currentY + 13);

    currentY += 28;

    // =========================================================================
    // 3. TARJETAS DE MÉTRICAS CUANTITATIVAS (GRID DE 4 CAJAS)
    // =========================================================================
    const cardWidth = (contentWidth - 6) / 4;
    const cardHeight = 22;

    const cards = [
      {
        label: 'META DE PUNTAJE',
        val: `${plan.targetScore} pts`,
        sub: `Min. Ref: ~${career.historicalCutoffScore} pts`,
        color: [6, 182, 212]
      },
      {
        label: 'FECHA DEL EXAMEN',
        val: `${plan.targetExamDate}`,
        sub: `Faltan ${plan.calculatedDaysRemaining} días (${plan.calculatedWeeksRemaining} sem)`,
        color: [217, 119, 6]
      },
      {
        label: 'DEDICACIÓN DIARIA',
        val: `${plan.dailyStudyMinutes} min/día`,
        sub: `${plan.activeDays.length} días/sem • Turno: ${plan.preferredStudyTimeSlot}`,
        color: [16, 185, 129]
      },
      {
        label: 'VOLUMEN TOTAL',
        val: `${Math.round(((plan.dailyStudyMinutes * plan.activeDays.length) / 60) * plan.calculatedWeeksRemaining)} hrs`,
        sub: `${Math.max(5, plan.dailyMashalGoal || 5)} Mashal/día • Oficial c/${plan.officialSimIntervalDays || 7}d`,
        color: [99, 102, 241]
      }
    ];

    cards.forEach((card, idx) => {
      const cardX = margin + (idx * (cardWidth + 2));
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(cardX, currentY, cardWidth, cardHeight, 1.5, 1.5, 'FD');

      // Línea superior de acento
      doc.setFillColor(card.color[0], card.color[1], card.color[2]);
      doc.rect(cardX, currentY, cardWidth, 1.2, 'F');

      doc.setTextColor(100, 116, 139); // Slate 500
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.text(card.label, cardX + 2.5, currentY + 5.5);

      doc.setTextColor(15, 23, 42); // Slate 900
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(card.val, cardX + 2.5, currentY + 12.5);

      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6);
      doc.text(card.sub, cardX + 2.5, currentY + 18, { maxWidth: cardWidth - 4 });
    });

    currentY += cardHeight + 6;

    // =========================================================================
    // 4. ESTRATEGIA PEDAGÓGICA CONECTADA AL SISTEMA
    // =========================================================================
    let stratTitle = 'Estrategia de Alto Retorno / ROI Ponderado';
    let stratDesc = 'Enfoque algorítmico: Concentrar el 70% de la dedicación en las materias de mayor ponderación donde el diagnóstico detectó mayor distancia al puntaje mínimo requerido.';

    if (plan.studyStrategy === 'SOCRATICA_MICRO') {
      stratTitle = 'Estrategia Socrática & Micro-Dosis';
      stratDesc = 'Enfoque de micro-hábitos: 1 Reto Socrático diario con pistas graduales para razonar y 1 Micro-Simulacro cronometrado de 10 preguntas por materia débil.';
    } else if (plan.studyStrategy === 'SIMULACRO_OFICIAL' || plan.studyStrategy === 'SIMULACROS_INTENSIVOS') {
      stratTitle = 'Estrategia de Inmersión en Simulacros Oficiales';
      stratDesc = 'Enfoque de alta presión: Rendir 2 simuladores oficiales cronometrados de 90-120 min por semana y dedicar los días alternos a desglosar justificaciones teóricas.';
    }

    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, currentY, contentWidth, 20, 2, 2, 'FD');

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`ESTRATEGIA PEDAGÓGICA ACTIVA: ${stratTitle.toUpperCase()}`, margin + 4, currentY + 6.5);

    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(stratDesc, margin + 4, currentY + 12, { maxWidth: contentWidth - 8 });

    currentY += 26;

    // =========================================================================
    // 5. ESTRUCTURA DE MATERIAS Y PONDERACIONES OFICIALES (TABLA)
    // =========================================================================
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text('ESTRUCTURA DE PONDERACIONES OFICIALES PARA EL EXAMEN', margin, currentY);
    currentY += 4;

    // Encabezado de la tabla
    doc.setFillColor(15, 23, 42);
    doc.rect(margin, currentY, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'bold');
    doc.text('Materia Oficial', margin + 4, currentY + 4.2);
    doc.text('Ponderación (%)', margin + 90, currentY + 4.2);
    doc.text('Preguntas Estimadas', margin + 125, currentY + 4.2);
    doc.text('Aporte Máximo', margin + 160, currentY + 4.2);
    currentY += 6;

    career.subjectWeights.forEach((sub, idx) => {
      const isEven = idx % 2 === 0;
      doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 250, isEven ? 255 : 252);
      doc.rect(margin, currentY, contentWidth, 5.5, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, currentY + 5.5, margin + contentWidth, currentY + 5.5);

      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.text(sub.name, margin + 4, currentY + 4);
      doc.setFont('helvetica', 'bold');
      doc.text(`${sub.weightPercentage}%`, margin + 90, currentY + 4);
      doc.setFont('helvetica', 'normal');
      doc.text(`${sub.defaultQuestionCount} preguntas`, margin + 125, currentY + 4);
      doc.text(`${sub.weightPercentage} pts`, margin + 160, currentY + 4);
      currentY += 5.5;
    });

    currentY += 6;

    // =========================================================================
    // 6. COMPROMISO PERSONAL DEL POSTULANTE
    // =========================================================================
    doc.setFillColor(254, 252, 232); // Amber 50
    doc.setDrawColor(251, 191, 36); // Amber 400
    doc.roundedRect(margin, currentY, contentWidth, 22, 2, 2, 'FD');

    doc.setTextColor(180, 83, 9); // Amber 700
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('COMPROMISO PERSONAL Y DISCIPLINA DEL POSTULANTE:', margin + 4, currentY + 6);

    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    const commitmentText = `"${plan.personalCommitment || 'Me comprometo a cumplir con mi rutina de estudio y aplicar razonamiento socrático en cada reactivo.'}"`;
    doc.text(commitmentText, margin + 4, currentY + 12, { maxWidth: contentWidth - 8 });

    currentY += 28;

    // =========================================================================
    // 7. REGLAS DE ORO PARA EL DÍA DEL EXAMEN Y FIRMA
    // =========================================================================
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('REGLAS DE ORO PARA EL DÍA DE LA EVALUACIÓN OFICIAL:', margin, currentY);
    currentY += 4.5;

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('1. No memorizar respuestas mecánicamente: deducir principios base y conceptos fundamentales.', margin + 2, currentY);
    doc.text('2. Dormir 8 horas continuas la noche previa al examen para garantizar agudeza cognitiva y concentración.', margin + 2, currentY + 4);
    doc.text('3. Llegar al recinto universitario/normal con 45 minutos de anticipación portando C.I. original y comprobante.', margin + 2, currentY + 8);

    // Línea de firma
    doc.setDrawColor(148, 163, 184);
    doc.line(margin + contentWidth - 65, currentY + 12, margin + contentWidth - 5, currentY + 12);
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text('Firma y Aceptación del Postulante', margin + contentWidth - 56, currentY + 16);

    // =========================================================================
    // 8. PIE DE PÁGINA INSTITUCIONAL
    // =========================================================================
    doc.setFillColor(11, 19, 43);
    doc.rect(0, 287, pageWidth, 10, 'F');
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.text('Selah Pasau Bolivia • Tu Plataforma de Admisión Universitaria y Normales • selah.bo', margin, 293);
    doc.text('Documento oficial descargado por el estudiante • Registro en base de datos local y cloud', margin + contentWidth - 80, 293);

    // =========================================================================
    // 9. GUARDAR ARCHIVO PDF
    // =========================================================================
    const safeName = plan.careerName.toLowerCase().replace(/[^a-z0-9]/g, '_');
    doc.save(`plan_estudio_selah_${safeName}.pdf`);
  }
}
