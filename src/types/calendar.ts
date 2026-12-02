import { InstitutionCategory, BolivianDepartment } from './admissions';

export interface AdmissionCalendarEvent {
  readonly id: string;
  readonly institutionAcronym: string;
  readonly institutionName: string;
  readonly category: InstitutionCategory;
  readonly department: BolivianDepartment;
  readonly eventTitle: string; // ej: "Venta de Prospectos y Balotas" o "Prueba de Suficiencia Académica"
  readonly periodLabel: string; // ej: "Noviembre 2026 - Enero 2027"
  readonly estimatedMonth: string;
  readonly status: 'ABIERTO' | 'PROXIMO' | 'CERRADO';
  readonly bankDepositInfo: string;
  readonly registrationFeeBOB: number;
  readonly officialUrl: string;
  readonly keyAdvisory: string;
}
