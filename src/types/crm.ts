/**
 * Tipos de dominio para el módulo CRM WhatsApp + Contestador IA DeepSeek.
 */

export type CrmLeadStage =
  | 'NUEVO'
  | 'PDF_ENVIADO'
  | 'EN_SEGUIMIENTO'
  | 'REBAJA_OFRECIDA'
  | 'INSCRITO'
  | 'DESCARTADO';

export interface CrmCampana {
  readonly id: string;
  readonly nombre: string;
  readonly campamento_id: string | null;
  readonly porcentaje_rebaja: number;
  readonly codigo_cupon: string | null;
  readonly fecha_limite_rebaja: string | null;
  readonly mensaje_bienvenida: string;
  readonly prompt_sistema_ia: string;
  readonly pdf_url: string | null;
  readonly pdf_nombre_archivo: string | null;
  readonly esta_activa: boolean;
  readonly es_default: boolean;
  readonly fecha_creacion: string;
  readonly fecha_actualizacion: string;
}

export interface CrmLead {
  readonly id: string;
  readonly telefono_wa: string;
  readonly nombre_contacto: string;
  readonly etapa: CrmLeadStage;
  readonly campana_id: string | null;
  readonly campamento_interes: string | null;
  readonly bot_activo: boolean;
  readonly pdf_enviado: boolean;
  readonly notas: string;
  readonly ultimo_mensaje: string;
  readonly ultimo_contacto_en: string;
  readonly fecha_creacion: string;
  readonly fecha_actualizacion: string;
}

export interface CrmMessage {
  readonly id: string;
  readonly lead_id: string;
  readonly direccion: 'ENTRANTE' | 'SALIENTE';
  readonly origen: 'CLIENTE' | 'BOT_DEEPSEEK' | 'HUMANO_ADMIN';
  readonly tipo: 'TEXTO' | 'DOCUMENTO_PDF';
  readonly contenido: string;
  readonly media_url: string | null;
  readonly wa_message_id: string | null;
  readonly fecha_creacion: string;
}

export const CRM_STAGE_OPTIONS: ReadonlyArray<{
  readonly code: CrmLeadStage;
  readonly label: string;
  readonly badgeClass: string;
}> = [
  { code: 'NUEVO', label: 'Nuevo Lead', badgeClass: 'bg-sky-950/70 border-sky-700/70 text-sky-300' },
  { code: 'PDF_ENVIADO', label: 'PDF Enviado', badgeClass: 'bg-cyan-950/70 border-cyan-700/70 text-cyan-300' },
  { code: 'EN_SEGUIMIENTO', label: 'En Seguimiento', badgeClass: 'bg-amber-950/70 border-amber-700/70 text-amber-300' },
  { code: 'REBAJA_OFRECIDA', label: 'Rebaja Ofrecida', badgeClass: 'bg-purple-950/70 border-purple-700/70 text-purple-300' },
  { code: 'INSCRITO', label: 'Inscrito', badgeClass: 'bg-emerald-950/70 border-emerald-700/70 text-emerald-300' },
  { code: 'DESCARTADO', label: 'Descartado', badgeClass: 'bg-slate-800 border-slate-700 text-slate-400' }
];
