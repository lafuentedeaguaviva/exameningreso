import { CareerAdmissionTarget } from './admissions';

export type PaymentMethodType = 'SIMPLE_QR' | 'TIGO_MONEY' | 'TRANSFERENCIA_BANCARIA';

export type SubscriptionStatus = 'ACTIVA' | 'PENDIENTE_PAGO' | 'VENCIDA';

export interface ParentSubscriptionProfile {
  readonly id: string;
  readonly studentName: string;
  readonly parentPhoneE164: string; // ej: "+59171234567"
  readonly parentName: string;
  readonly targetCareer: CareerAdmissionTarget;
  readonly status: SubscriptionStatus;
  readonly monthlyFeeBOB: number; // 35 BOB
  readonly paymentMethod: PaymentMethodType;
  readonly lastReportSentAt?: string;
  readonly nextReportScheduledFor: string;
  readonly activatedAt?: string;
}

export interface SimpleQrPaymentPayload {
  readonly transactionId: string;
  readonly amountBOB: number;
  readonly qrImagePlaceholder: string;
  readonly qrRawString: string;
  readonly bankEntity: string;
  readonly expirationSeconds: number;
}

export interface ParentWeeklyMetrics {
  readonly hoursStudiedThisWeek: number;
  readonly examsCompletedCount: number;
  readonly admissionProbabilityPercentage: number;
  readonly currentGapScore: number;
  readonly weakSubjectName: string;
  readonly exercisesAssignedCount: number;
}

export interface WhatsAppReportPayload {
  readonly recipientPhoneE164: string;
  readonly templateName: string;
  readonly formattedMessageText: string;
  readonly directWhatsAppUrl: string;
}
