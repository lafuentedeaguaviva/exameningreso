/**
 * Servicio Central de Persistencia y Base de Datos Local de Selah Pasau
 * Encargado de coordinar la integridad, diagnóstico, exportación y respaldo de todos los datos.
 */

export interface DatabaseDiagnostics {
  readonly totalKeys: number;
  readonly totalSizeBytes: number;
  readonly totalSizeFormatted: string;
  readonly savedCareersCount: number;
  readonly activeDiagnosticsCount: number;
  readonly completedChallengesCount: number;
  readonly completedNormalMissionsCount: number;
  readonly savedStudyPlansCount: number;
  readonly hasCustomSettings: boolean;
  readonly lastBackupDate?: string;
  readonly itemsSummary: ReadonlyArray<{
    readonly key: string;
    readonly category: string;
    readonly description: string;
    readonly approximateSize: string;
  }>;
}

export interface BackupPayload {
  readonly app: 'SelahPasauBolivia';
  readonly version: string;
  readonly exportedAt: string;
  readonly entries: Record<string, string>;
}

export class DatabaseStorageService {
  private static readonly STORAGE_PREFIXES = [
    'selah_',
    'SELAH_',
    'academic_',
    'esfm_'
  ];

  /**
   * Determina si una clave pertenece al ecosistema Selah
   */
  private static isSelahKey(key: string): boolean {
    return this.STORAGE_PREFIXES.some(prefix => key.startsWith(prefix));
  }

  /**
   * Obtiene un diagnóstico completo del estado de almacenamiento
   */
  public static getDiagnostics(): DatabaseDiagnostics {
    if (typeof window === 'undefined') {
      return {
        totalKeys: 0,
        totalSizeBytes: 0,
        totalSizeFormatted: '0 KB',
        savedCareersCount: 0,
        activeDiagnosticsCount: 0,
        completedChallengesCount: 0,
        completedNormalMissionsCount: 0,
        savedStudyPlansCount: 0,
        hasCustomSettings: false,
        itemsSummary: []
      };
    }

    let totalSizeBytes = 0;
    const itemsSummary: Array<{
      key: string;
      category: string;
      description: string;
      approximateSize: string;
    }> = [];

    let savedCareersCount = 0;
    let activeDiagnosticsCount = 0;
    let completedChallengesCount = 0;
    let completedNormalMissionsCount = 0;
    let savedStudyPlansCount = 0;
    let hasCustomSettings = false;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !this.isSelahKey(key)) continue;

      const value = localStorage.getItem(key) || '';
      const itemBytes = (key.length + value.length) * 2; // UTF-16 approximate
      totalSizeBytes += itemBytes;

      let category = 'Configuración';
      let description = 'Datos de la plataforma';

      if (key.includes('saved_careers')) {
        category = 'Carreras';
        description = 'Lista de carreras guardadas por el estudiante';
        try {
          const list = JSON.parse(value);
          if (Array.isArray(list)) savedCareersCount = list.length;
        } catch { /* ignore */ }
      } else if (key.includes('GAP_DIAGNOSTIC')) {
        category = 'Diagnóstico AGI';
        description = `Brecha y calibración de carrera: ${key.replace('SELAH_GAP_DIAGNOSTIC_V2_', '')}`;
        activeDiagnosticsCount++;
      } else if (key.includes('study_plan')) {
        category = 'Plan de Estudio';
        description = `Plan personalizado para ${key.replace('selah_study_plan_', '')}`;
        savedStudyPlansCount++;
      } else if (key.includes('settings')) {
        category = 'Configuración';
        description = 'Preferencias de simulador, racha y accesibilidad';
        hasCustomSettings = true;
      } else if (key.includes('daily_progress') || key.includes('DAILY_PROGRESS')) {
        category = 'Actividades Diarias';
        description = 'Progreso de la agenda diaria (8 retos + micro-simulacro)';
      } else if (key.includes('ROADMAP') || key.includes('completed_challenges')) {
        category = 'Retos Socráticos';
        description = 'Misiones pedagógicas y retos de examen superados';
        try {
          const ids = JSON.parse(value);
          if (Array.isArray(ids)) completedChallengesCount = ids.length;
        } catch { /* ignore */ }
      } else if (key.includes('ESFM') || key.includes('COMPLETED_MISSIONS')) {
        category = 'Normales (ESFM)';
        description = 'Progreso en misiones didácticas de maestros';
        try {
          const ids = JSON.parse(value);
          if (Array.isArray(ids)) completedNormalMissionsCount = ids.length;
        } catch { /* ignore */ }
      } else if (key.includes('profile')) {
        category = 'Perfil';
        description = 'Identidad del estudiante y estadísticas globales';
      } else if (key.includes('theme')) {
        category = 'Apariencia';
        description = 'Preferencia de tema (Claro / Oscuro)';
      }

      itemsSummary.push({
        key,
        category,
        description,
        approximateSize: `${(itemBytes / 1024).toFixed(2)} KB`
      });
    }

    const totalSizeFormatted = totalSizeBytes < 1024 * 1024
      ? `${(totalSizeBytes / 1024).toFixed(2)} KB`
      : `${(totalSizeBytes / (1024 * 1024)).toFixed(2)} MB`;

    return {
      totalKeys: itemsSummary.length,
      totalSizeBytes,
      totalSizeFormatted,
      savedCareersCount,
      activeDiagnosticsCount,
      completedChallengesCount,
      completedNormalMissionsCount,
      savedStudyPlansCount,
      hasCustomSettings,
      itemsSummary
    };
  }

  /**
   * Exporta todo el estado de la aplicación a una cadena JSON estructurada
   */
  public static exportFullBackup(): string {
    const entries: Record<string, string> = {};

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && this.isSelahKey(key)) {
        const val = localStorage.getItem(key);
        if (val !== null) {
          entries[key] = val;
        }
      }
    }

    const payload: BackupPayload = {
      app: 'SelahPasauBolivia',
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      entries
    };

    return JSON.stringify(payload, null, 2);
  }

  /**
   * Dispara la descarga directa de un archivo .json de respaldo en el navegador
   */
  public static downloadBackupFile(): void {
    if (typeof window === 'undefined') return;

    const json = this.exportFullBackup();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    link.href = url;
    link.download = `selah_respaldo_estudiante_${timestamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Restaura los datos desde una cadena JSON de respaldo
   */
  public static importBackup(jsonString: string): { success: boolean; importedKeys: number; message: string } {
    try {
      const parsed = JSON.parse(jsonString) as BackupPayload;
      if (!parsed || !parsed.entries || typeof parsed.entries !== 'object') {
        return {
          success: false,
          importedKeys: 0,
          message: 'El archivo seleccionado no tiene el formato de respaldo válido de Selah.'
        };
      }

      let count = 0;
      for (const [key, value] of Object.entries(parsed.entries)) {
        if (this.isSelahKey(key) && typeof value === 'string') {
          localStorage.setItem(key, value);
          count++;
        }
      }

      return {
        success: true,
        importedKeys: count,
        message: `Se restauraron exitosamente ${count} registros de la base de datos.`
      };
    } catch (err: any) {
      return {
        success: false,
        importedKeys: 0,
        message: `Error al leer el archivo de respaldo: ${err.message || 'Error desconocido'}`
      };
    }
  }

  /**
   * Restaura la configuración a los valores iniciales predeterminados (incluyendo la Normal ESFM)
   */
  public static resetToDefaultWorkspace(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && this.isSelahKey(key) && !key.includes('theme')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
  }
}
