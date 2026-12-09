import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { getActiveCloudUserId } from './userSessionScope';
import { UserProfileService } from './userProfileService';
import { AcademicSearchService } from './academicSearchService';
import { GapDiagnosticService } from './gapDiagnosticService';
import { ChallengeRoadmapEngine } from './challengeRoadmapEngine';
import { StudyPlanOrchestrator } from './studyPlanOrchestrator';
import { SettingsService } from './settingsService';
import { TrapNotebookService } from './trapNotebookService';

export interface SyncStatusResult {
  readonly isConnected: boolean;
  readonly message: string;
  readonly lastSyncTimestamp?: string;
  readonly syncedTablesCount?: number;
}

export class CloudSyncService {
  /**
   * Verifica la conexión activa con Supabase selah
   */
  public static async checkConnection(): Promise<SyncStatusResult> {
    if (!supabaseWrapper.hasActiveConnection()) {
      return {
        isConnected: false,
        message: 'Supabase no está configurado aún. Opera en Modo Local Offline.'
      };
    }

    const client = supabaseWrapper.getClient();
    if (!client) {
      return {
        isConnected: false,
        message: 'No se pudo instanciar el cliente de Supabase.'
      };
    }

    try {
      // Verificar conexión consultando perfiles_usuario o instituciones
      const { error } = await client.from('instituciones').select('id').limit(1);
      if (error) {
        // Fallback a perfiles_usuario
        const { error: pErr } = await client.from('perfiles_usuario').select('id').limit(1);
        if (pErr) {
          return {
            isConnected: false,
            message: `Conexión rechazada: ${error.message || pErr.message}`
          };
        }
      }

      return {
        isConnected: true,
        message: 'Conectado exitosamente con tu proyecto Supabase (selah).'
      };
    } catch (err: any) {
      return {
        isConnected: false,
        message: `Error de red: ${err.message || 'Sin conexión'}`
      };
    }
  }

  /**
   * Sube los datos locales hacia la base de datos de Supabase en español
   */
  public static async pushLocalToCloud(): Promise<{ success: boolean; message: string; syncedCount: number }> {
    const client = supabaseWrapper.getClient();
    if (!client) {
      return { success: false, message: 'Supabase no está conectado.', syncedCount: 0 };
    }

    try {
      let syncedCount = 0;
      const activeUserId = getActiveCloudUserId();
      if (!activeUserId) {
        return {
          success: false,
          message: 'Inicia sesión con tu cuenta real (correo o Google) para sincronizar con la nube.',
          syncedCount: 0
        };
      }
      const DEFAULT_USER_ID = activeUserId;

      // 1. Sincronizar Perfil del Postulante
      const profile = UserProfileService.getProfile();
      const { error: profileErr } = await client
        .from('perfiles_usuario')
        .upsert({
          id: DEFAULT_USER_ID,
          correo_electronico: 'estudiante@selah.bo',
          nombre_completo: profile.fullName,
          celular: profile.phoneE164,
          departamento: profile.department,
          rol_id: 'estudiante',
          carrera_activa_id: profile.targetCareerId,
          iniciales_avatar: profile.avatarInitials,
          dias_racha_estudio: profile.studyStreakDays,
          fecha_actualizacion: new Date().toISOString()
        });

      if (!profileErr) syncedCount++;

      // 2. Sincronizar Carreras Postuladas (Multi-Institución)
      const savedCareers = AcademicSearchService.getSavedCareersList();
      const activeId = AcademicSearchService.getActiveCareerId();

      for (const career of savedCareers) {
        const { error: cErr } = await client
          .from('carreras_postuladas')
          .upsert({
            usuario_id: DEFAULT_USER_ID,
            carrera_id: career.careerId,
            institucion_id: career.institutionId,
            examen_admision_id: career.examId || null,
            categoria_postulacion: profile.targetCategory,
            es_activa: career.careerId === activeId,
            puntaje_objetivo: career.cutoffScore
          }, { onConflict: 'usuario_id,carrera_id' });

        if (!cErr) syncedCount++;
      }

      // 3. Sincronizar Diagnósticos AGI
      for (const career of savedCareers) {
        const diag = GapDiagnosticService.getDiagnosticRecord(career.careerId, career.cutoffScore);
        if (diag) {
          const { error: gErr } = await client
            .from('diagnosticos_brecha_agi')
            .upsert({
              usuario_id: DEFAULT_USER_ID,
              carrera_id: diag.careerId,
              puntaje_corte: diag.cutoffScore,
              diagnostico_realizado: diag.hasTakenDiagnostic,
              puntaje_diagnostico: diag.diagnosticScore,
              puntaje_actual: diag.currentScore,
              brecha_neta: diag.realGap,
              probabilidad_ingreso: diag.admissionProbability,
              total_refuerzos_completados: diag.totalReinforcementsCompleted,
              desglose_materias: diag.subjectBreakdown,
              ultima_actualizacion: diag.lastUpdatedIso
            }, { onConflict: 'usuario_id,carrera_id' });

          if (!gErr) syncedCount++;
        }
      }

      // 4. Sincronizar Retos Socráticos con Dominio Comprobado
      const completedChallengeIds = ChallengeRoadmapEngine.getCompletedChallengeIds();
      const completedDates = ChallengeRoadmapEngine.getCompletedChallengeDates();

      for (const challengeId of completedChallengeIds) {
        const completedAt = completedDates[challengeId] || new Date().toISOString();
        const { error: rErr } = await client
          .from('retos_socraticos_progreso')
          .upsert({
            usuario_id: DEFAULT_USER_ID,
            reto_id: challengeId,
            ciclo_entrenamiento: 1,
            fase_1_problema_respondido: true,
            fase_2_solucion_revisada: true,
            fase_3_tip_examen_leido: true,
            fase_4_ejercicios_gemelos_resueltos: 1,
            fase_5_dominio_comprobado: true,
            completado: true,
            fecha_completado: completedAt
          }, { onConflict: 'usuario_id,reto_id,ciclo_entrenamiento' });

        if (!rErr) syncedCount++;
      }

      // 5. Sincronizar Actividades Diarias y Planes de Estudio por Carrera
      for (const career of savedCareers) {
        // Plan de estudio
        const plan = SettingsService.getStudyPlan(career.careerId);
        if (plan) {
          const { error: pErr } = await client
            .from('planes_estudio_postulante')
            .upsert({
              usuario_id: DEFAULT_USER_ID,
              carrera_id: career.careerId,
              carrera_nombre: career.careerName,
              puntaje_meta: plan.targetScore,
              fecha_examen_meta: plan.targetExamDate,
              dias_restantes: plan.calculatedDaysRemaining || 60,
              semanas_restantes: plan.calculatedWeeksRemaining || 8,
              dedicacion_minutos_dia: plan.dailyStudyMinutes,
              dias_activos: plan.activeDays,
              estrategia_estudio: plan.studyStrategy,
              meta_preguntas_dia: plan.dailyQuestionGoal,
              meta_mashal_dia: plan.dailyMashalGoal,
              frecuencia_simulador_dias: plan.officialSimIntervalDays,
              horario_preferido: plan.preferredStudyTimeSlot,
              compromiso_personal: plan.personalCommitment,
              ultima_actualizacion: new Date().toISOString()
            }, { onConflict: 'usuario_id,carrera_id' });

          if (!pErr) syncedCount++;
        }

        // Progreso diario de hoy
        const todayProgress = StudyPlanOrchestrator.getTodayProgress(career.careerId);
        if (todayProgress) {
          const retosObj = Math.max(5, plan?.dailyMashalGoal || 8);
          const isDone =
            todayProgress.completedFlashcardsToday &&
            todayProgress.completedMashalsToday >= retosObj &&
            todayProgress.completedMicroSprintToday;
          const hasAny =
            todayProgress.completedFlashcardsToday ||
            todayProgress.completedMashalsToday > 0 ||
            todayProgress.completedMicroSprintToday ||
            todayProgress.completedRevanchaToday ||
            todayProgress.completedOfficialSimToday;

          const baseActPayload = {
            usuario_id: DEFAULT_USER_ID,
            carrera_id: career.careerId,
            fecha_iso: todayProgress.dateIso,
            dia_indice: 1,
            materia_foco_nombre: career.careerName,
            retos_objetivo: retosObj,
            retos_completados: todayProgress.completedMashalsToday,
            micro_simulacro_completado: todayProgress.completedMicroSprintToday,
            minutos_estudiados: todayProgress.minutesStudiedToday,
            desbloqueado: true,
            estado: isDone ? 'COMPLETADO' : hasAny ? 'EN_PROGRESO' : 'PENDIENTE',
            ultima_actualizacion: new Date().toISOString()
          };

          const { error: aErr } = await client
            .from('actividades_diarias_progreso')
            .upsert({
              ...baseActPayload,
              flashcards_objetivo: retosObj,
              flashcards_completadas: todayProgress.completedFlashcardsToday,
              flashcards_repasadas: todayProgress.flashcardsReviewedToday,
              revancha_completada: todayProgress.completedRevanchaToday,
              revancha_trampas_resueltas: todayProgress.revanchaTrapsClearedToday,
              simulacro_oficial_completado: todayProgress.completedOfficialSimToday
            }, { onConflict: 'usuario_id,carrera_id,fecha_iso' });

          if (aErr) {
            const { error: fallbackAErr } = await client
              .from('actividades_diarias_progreso')
              .upsert(baseActPayload, { onConflict: 'usuario_id,carrera_id,fecha_iso' });
            if (!fallbackAErr) syncedCount++;
          } else {
            syncedCount++;
          }
        }
      }

      // 6. Sincronizar Cuaderno de Trampas Detectadas
      const traps = TrapNotebookService.getAllTraps();
      for (const trap of traps) {
        const { error: tErr } = await client
          .from('cuaderno_trampas_detectadas')
          .upsert({
            usuario_id: DEFAULT_USER_ID,
            reto_id: trap.challengeId,
            titulo_reto: trap.challengeTitle,
            familia_concepto_id: trap.familyConceptId || null,
            materia_id: trap.subjectCode,
            materia_nombre: trap.subjectName,
            pregunta_latex: trap.questionLatex,
            opcion_elegida_id: trap.chosenOptionId,
            opcion_elegida_texto: trap.chosenOptionText,
            opcion_correcta_id: trap.correctOptionId,
            opcion_correcta_texto: trap.correctOptionText,
            explicacion_trampa: trap.trapExplanation,
            regla_de_oro: trap.ruleOfGold,
            veces_repasada: trap.reviewedCount,
            fecha_deteccion: trap.detectedAtIso
          }, { onConflict: 'usuario_id,reto_id,opcion_elegida_id' });

        if (!tErr) syncedCount++;
      }

      return {
        success: true,
        message: `Sincronización completada: se sincronizaron ${syncedCount} registros con las tablas en español de Supabase (Perfiles, Retos con Dominio, Actividades Diarias, Cuaderno de Trampas, Brechas y Planes).`,
        syncedCount
      };
    } catch (err: any) {
      return {
        success: false,
        message: `Fallo al sincronizar: ${err.message || 'Error desconocido'}`,
        syncedCount: 0
      };
    }
  }
}
