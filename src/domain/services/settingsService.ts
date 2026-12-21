import {
  AppSettings,
  DEFAULT_APP_SETTINGS,
  StudentStudyPlan,
  createDefaultStudyPlan,
  calculateDaysAndWeeks
} from '../../types/settings';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { getActiveCloudUserId, scopedUserCareerKey } from './userSessionScope';

const STORAGE_KEY = 'selah_app_settings_v1';
const SIDEBAR_COLLAPSED_KEY = 'selah_sidebar_collapsed_v1';
const STUDY_PLAN_PREFIX = 'selah_study_plan_';
const memoryStudyPlanCache = new Map<string, StudentStudyPlan>();

export class SettingsService {
  public static getSettings(): AppSettings {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_APP_SETTINGS;
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_APP_SETTINGS, ...parsed };
    } catch {
      return DEFAULT_APP_SETTINGS;
    }
  }

  public static updateSettings(partial: Partial<AppSettings>): AppSettings {
    const current = this.getSettings();
    const updated: AppSettings = { ...current, ...partial };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage fallback
    }
    return updated;
  }

  public static isSidebarCollapsed(): boolean {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
    } catch {
      return false;
    }
  }

  public static setSidebarCollapsed(collapsed: boolean): void {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? 'true' : 'false');
    } catch {
      // localStorage fallback
    }
  }

  /**
   * Obtiene el plan de estudio guardado para una carrera específica
   */
  public static getStudyPlan(
    careerId: string,
    careerName?: string,
    defaultCutoff?: number,
    defaultExamDate?: string
  ): StudentStudyPlan {
    const defaultPlan = createDefaultStudyPlan(careerId, careerName || 'Carrera Meta', defaultCutoff || 70.0, defaultExamDate);
    const cacheKey = scopedUserCareerKey(STUDY_PLAN_PREFIX, careerId);
    const mem = memoryStudyPlanCache.get(cacheKey);
    try {
      const raw = localStorage.getItem(cacheKey);
      const parsed = raw ? JSON.parse(raw) : mem;
      if (parsed) {
        const examDate = parsed.targetExamDate || defaultPlan.targetExamDate;
        const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(examDate);

        return {
          ...defaultPlan,
          ...parsed,
          targetExamDate: examDate,
          calculatedDaysRemaining: daysRemaining,
          calculatedWeeksRemaining: weeksRemaining,
          weeksRemaining: Math.round(weeksRemaining),
          dailyStudyMinutes: parsed.dailyStudyMinutes ?? (parsed.dailyStudyHours ? Math.round(parsed.dailyStudyHours * 60) : 90),
          dailyStudyHours: parsed.dailyStudyHours ?? (parsed.dailyStudyMinutes ? Number((parsed.dailyStudyMinutes / 60).toFixed(1)) : 1.5),
          studyStrategy: parsed.studyStrategy || 'ALTO_ROI_PONDERADO',
          preferredStudyTimeSlot: parsed.preferredStudyTimeSlot || 'NOCHE',
          dailyQuestionGoal: parsed.dailyQuestionGoal || 15,
          dailyMashalGoal: Math.max(5, parsed.dailyMashalGoal || 5),
          dailyFlashcardGoal: Math.max(5, parsed.dailyFlashcardGoal || 10),
          revanchaEnabled: parsed.revanchaEnabled ?? true,
          officialSimIntervalDays: parsed.officialSimIntervalDays || 7
        };
      }
    } catch {
      if (mem) return mem;
    }
    return defaultPlan;
  }

  /**
   * Guarda el plan de estudio con enfoque Supabase-First (espera confirmación real de la nube)
   * y actualiza caché en memoria + localStorage.
   */
  public static async saveStudyPlanToCloud(plan: StudentStudyPlan): Promise<{
    readonly plan: StudentStudyPlan;
    readonly savedToCloud: boolean;
    readonly errorMessage?: string;
  }> {
    const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(plan.targetExamDate);
    const updated: StudentStudyPlan = {
      ...plan,
      calculatedDaysRemaining: daysRemaining,
      calculatedWeeksRemaining: weeksRemaining,
      weeksRemaining: Math.round(weeksRemaining),
      dailyStudyHours: Number((plan.dailyStudyMinutes / 60).toFixed(1)),
      lastUpdatedIso: new Date().toISOString()
    };

    const cacheKey = scopedUserCareerKey(STUDY_PLAN_PREFIX, plan.careerId);
    memoryStudyPlanCache.set(cacheKey, updated);
    try {
      localStorage.setItem(cacheKey, JSON.stringify(updated));
    } catch {
      // fallback en memoria
    }

    const cloudUserId = getActiveCloudUserId();
    if (!supabaseWrapper.hasActiveConnection()) {
      return { plan: updated, savedToCloud: false, errorMessage: 'Sin conexión activa a Supabase.' };
    }
    if (!cloudUserId) {
      return { plan: updated, savedToCloud: false, errorMessage: 'Sesión local sin UUID de Supabase.' };
    }
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { plan: updated, savedToCloud: false, errorMessage: 'Cliente de Supabase no inicializado.' };
    }

    const basePayload = {
      usuario_id: cloudUserId,
      carrera_id: updated.careerId,
      carrera_nombre: updated.careerName,
      puntaje_meta: updated.targetScore,
      fecha_examen_meta: updated.targetExamDate,
      dias_restantes: updated.calculatedDaysRemaining,
      semanas_restantes: updated.calculatedWeeksRemaining,
      dedicacion_minutos_dia: updated.dailyStudyMinutes,
      dias_activos: updated.activeDays,
      estrategia_estudio: updated.studyStrategy,
      meta_preguntas_dia: updated.dailyQuestionGoal,
      meta_mashal_dia: updated.dailyMashalGoal,
      frecuencia_simulador_dias: updated.officialSimIntervalDays,
      horario_preferido: updated.preferredStudyTimeSlot,
      compromiso_personal: updated.personalCommitment,
      ultima_actualizacion: updated.lastUpdatedIso
    };

    try {
      const { error } = await client.from('planes_estudio_postulante').upsert(
        {
          ...basePayload,
          meta_flashcards_dia: updated.dailyFlashcardGoal || 0,
          incluir_revancha_previa: updated.revanchaEnabled ?? true,
          plan_confirmado: Boolean(updated.isPlanConfirmed)
        },
        { onConflict: 'usuario_id,carrera_id' }
      );

      if (!error) {
        return { plan: updated, savedToCloud: true };
      }

      const { error: fallbackErr } = await client
        .from('planes_estudio_postulante')
        .upsert(basePayload, { onConflict: 'usuario_id,carrera_id' });

      if (fallbackErr) {
        console.warn('Error guardando plan en Supabase:', fallbackErr.message);
        return { plan: updated, savedToCloud: false, errorMessage: fallbackErr.message };
      }
      return { plan: updated, savedToCloud: true };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error de red al guardar plan en Supabase';
      return { plan: updated, savedToCloud: false, errorMessage: msg };
    }
  }

  /**
   * Guarda o actualiza permanentemente el plan de estudio (mantiene firma síncrona para compatibilidad)
   */
  public static saveStudyPlan(plan: StudentStudyPlan): StudentStudyPlan {
    const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(plan.targetExamDate);
    const updated: StudentStudyPlan = {
      ...plan,
      calculatedDaysRemaining: daysRemaining,
      calculatedWeeksRemaining: weeksRemaining,
      weeksRemaining: Math.round(weeksRemaining),
      dailyStudyHours: Number((plan.dailyStudyMinutes / 60).toFixed(1)),
      lastUpdatedIso: new Date().toISOString()
    };
    void this.saveStudyPlanToCloud(updated);
    return updated;
  }

  /**
   * Hidrata el plan de estudio desde Supabase si hay conexión activa y existe un registro más reciente.
   */
  public static async hydrateStudyPlanFromDb(
    careerId: string,
    careerName?: string,
    defaultCutoff?: number
  ): Promise<StudentStudyPlan | null> {
    const cloudUserId = getActiveCloudUserId();
    if (!supabaseWrapper.hasActiveConnection() || !cloudUserId) return null;
    const client = supabaseWrapper.getClient();
    if (!client) return null;

    try {
      const { data, error } = await client
        .from('planes_estudio_postulante')
        .select('*')
        .eq('usuario_id', cloudUserId)
        .eq('carrera_id', careerId)
        .maybeSingle();

      if (error || !data) return null;

      const localPlan = this.getStudyPlan(careerId, careerName, defaultCutoff);
      const { daysRemaining, weeksRemaining } = calculateDaysAndWeeks(data.fecha_examen_meta || localPlan.targetExamDate);
      const hydrated: StudentStudyPlan = {
        ...localPlan,
        careerName: data.carrera_nombre || localPlan.careerName,
        targetScore: Number(data.puntaje_meta) || localPlan.targetScore,
        targetExamDate: data.fecha_examen_meta || localPlan.targetExamDate,
        calculatedDaysRemaining: daysRemaining,
        calculatedWeeksRemaining: weeksRemaining,
        weeksRemaining: Math.round(weeksRemaining),
        dailyStudyMinutes: Number(data.dedicacion_minutos_dia) || localPlan.dailyStudyMinutes,
        dailyStudyHours: Number(((Number(data.dedicacion_minutos_dia) || localPlan.dailyStudyMinutes) / 60).toFixed(1)),
        activeDays: Array.isArray(data.dias_activos) && data.dias_activos.length > 0 ? data.dias_activos : localPlan.activeDays,
        daysPerWeek: Array.isArray(data.dias_activos) && data.dias_activos.length > 0 ? data.dias_activos.length : localPlan.daysPerWeek,
        studyStrategy: data.estrategia_estudio || localPlan.studyStrategy,
        dailyQuestionGoal: Number(data.meta_preguntas_dia) || localPlan.dailyQuestionGoal,
        dailyMashalGoal: Math.max(5, Number(data.meta_mashal_dia) || localPlan.dailyMashalGoal),
        dailyFlashcardGoal: Math.max(5, Number(data.meta_flashcards_dia) || localPlan.dailyFlashcardGoal || 10),
        revanchaEnabled: typeof data.incluir_revancha_previa === 'boolean' ? data.incluir_revancha_previa : true,
        officialSimIntervalDays: Number(data.frecuencia_simulador_dias) || localPlan.officialSimIntervalDays,
        preferredStudyTimeSlot: data.horario_preferido || localPlan.preferredStudyTimeSlot,
        personalCommitment: data.compromiso_personal || localPlan.personalCommitment,
        acceptedCommitment: typeof data.plan_confirmado === 'boolean' ? data.plan_confirmado : true,
        isPlanConfirmed: typeof data.plan_confirmado === 'boolean' ? data.plan_confirmado : true,
        lastUpdatedIso: data.ultima_actualizacion || localPlan.lastUpdatedIso
      };

      const cacheKey = scopedUserCareerKey(STUDY_PLAN_PREFIX, careerId);
      memoryStudyPlanCache.set(cacheKey, hydrated);
      try {
        localStorage.setItem(cacheKey, JSON.stringify(hydrated));
      } catch {
        // fallback
      }
      return hydrated;
    } catch {
      return null;
    }
  }

  /**
   * Obtiene todos los planes de estudio guardados en el sistema
   */
  public static getAllStudyPlans(): StudentStudyPlan[] {
    const plans: StudentStudyPlan[] = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(STUDY_PLAN_PREFIX)) {
          const val = localStorage.getItem(key);
          if (val) {
            plans.push(JSON.parse(val));
          }
        }
      }
    } catch {
      // fallback
    }
    return plans;
  }
}
