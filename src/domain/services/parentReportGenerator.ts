import { ParentSubscriptionProfile, ParentWeeklyMetrics, WhatsAppReportPayload } from '../../types/subscription';

export class ParentReportGenerator {
  /**
   * Genera el contenido del mensaje dominical para padres.
   * Diseñado bajo la plantilla de utilidad de Meta WhatsApp Business ($0.0113 USD).
   */
  public static generateWeeklyReport(
    profile: ParentSubscriptionProfile,
    metrics: ParentWeeklyMetrics
  ): WhatsAppReportPayload {
    const cleanPhone = profile.parentPhoneE164.replace(/[^\d]/g, '');
    const gapSign = metrics.currentGapScore > 0 ? `+${metrics.currentGapScore}` : `${metrics.currentGapScore}`;
    const statusEmoji = metrics.currentGapScore >= 0 ? '🟢 En zona de aprobación' : '🟡 En proceso de nivelación';

    const text = `
*SELAH | Reporte Semanal de Admisión Universitaria* 🎓
Hola *${profile.parentName || 'Familia'}*, este es el resumen semanal de preparación de *${profile.studentName}* para ingresar a *${profile.targetCareer.careerName}*:

⏱️ *Horas estudiadas esta semana:* ${metrics.hoursStudiedThisWeek.toFixed(1)} hrs
📝 *Simulacros completados:* ${metrics.examsCompletedCount} exámenes
📊 *Probabilidad estimada de admisión:* *${metrics.admissionProbabilityPercentage}%*
🎯 *Distancia a la nota mínima histórica (${profile.targetCareer.historicalCutoffScore} pts):* *${gapSign} pts* (${statusEmoji})

⚠️ *Punto de atención detectado:*
Su materia con mayor margen de mejora actual es *${metrics.weakSubjectName}*. El sistema le asignó ${metrics.exercisesAssignedCount} reactivos socráticos de refuerzo prioritario.

_Selah: Tu hijo se prepara con método, tú tienes tranquilidad._
`.trim();

    const encoded = encodeURIComponent(text);
    const directWhatsAppUrl = `https://wa.me/${cleanPhone}?text=${encoded}`;

    return {
      recipientPhoneE164: profile.parentPhoneE164,
      templateName: 'selah_reporte_tranquilidad_padres_v1',
      formattedMessageText: text,
      directWhatsAppUrl
    };
  }

  /**
   * Genera la notificación de la "Pregunta del Día" para el estudiante
   */
  public static generateDailyQuestionNudge(
    studentPhone: string,
    studentName: string,
    careerName: string
  ): { text: string; url: string } {
    const clean = studentPhone.replace(/[^\d]/g, '');
    const text = `
*Selah | Pregunta del Día* ⚡
Hola *${studentName}*, tu meta de hoy para *${careerName}* te espera:
🎯 1 reactivo clave de admisión con cronómetro activo.
¡No pierdas tu racha de preparación!
👉 Ingresa a tu PWA: https://selah.bo/simulador
`.trim();

    return {
      text,
      url: `https://wa.me/${clean}?text=${encodeURIComponent(text)}`
    };
  }
}
