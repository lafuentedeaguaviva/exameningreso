import { SimpleQrPaymentPayload, ParentSubscriptionProfile } from '../../types/subscription';

export class SimpleQrPaymentService {
  /**
   * Genera el payload para cobro mediante el estándar "Simple QR" (ASFI / Bancos de Bolivia).
   */
  public static generatePaymentQr(
    _studentName: string,
    amountBOB: number = 35.0
  ): SimpleQrPaymentPayload {
    const txId = `QR-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 899 + 100)}`;
    
    // Cadena estándar simulada de Simple QR interoperable en Bolivia
    const qrRawString = `00020101021226460014bo.gob.asfi.qr0110SELAH_EDU0212${txId}5204829953030685405${amountBOB.toFixed(2)}5802BO5915SELAH BOLIVIA6006LA PAZ62230519ADMISION_UNIVERSITARIA6304`;

    return {
      transactionId: txId,
      amountBOB,
      qrImagePlaceholder: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=' + encodeURIComponent(qrRawString),
      qrRawString,
      bankEntity: 'Banco Unión S.A. / BCP / BNB / Billetera Móvil',
      expirationSeconds: 900 // 15 minutos
    };
  }

  /**
   * Procesa la confirmación del webhook de pago Simple QR
   */
  public static processPaymentWebhook(
    profile: ParentSubscriptionProfile,
    _transactionId: string
  ): ParentSubscriptionProfile {
    return {
      ...profile,
      status: 'ACTIVA',
      activatedAt: new Date().toISOString(),
      lastReportSentAt: undefined
    };
  }
}
