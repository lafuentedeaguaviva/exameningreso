/**
 * Servicio de Cuaderno Inteligente de Trampas Detectadas (Selah Pasau)
 * Registra automáticamente las trampas en las que cae el estudiante durante
 * los Retos Socráticos y sus ejercicios similares para repaso pre-examen.
 */

export interface DetectedTrapEntry {
  readonly id: string;
  readonly challengeId: string;
  readonly challengeTitle: string;
  readonly familyConceptId?: string;
  readonly subjectCode: string;
  readonly subjectName: string;
  readonly questionLatex: string;
  readonly chosenOptionId: string;
  readonly chosenOptionText: string;
  readonly correctOptionId: string;
  readonly correctOptionText: string;
  readonly trapExplanation: string;
  readonly ruleOfGold: string;
  readonly detectedAtIso: string;
  readonly reviewedCount: number;
}

import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

const STORAGE_KEY = 'selah_detected_traps_notebook';

export class TrapNotebookService {
  /**
   * Obtiene todas las trampas registradas por el estudiante
   */
  public static getAllTraps(): ReadonlyArray<DetectedTrapEntry> {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(scopedUserKey(STORAGE_KEY));
      if (!raw) return [];
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  /**
   * Registra una caída en trampa típica
   */
  public static recordTrapFall(entry: Omit<DetectedTrapEntry, 'id' | 'detectedAtIso' | 'reviewedCount'>): DetectedTrapEntry {
    const all = [...this.getAllTraps()];
    
    // Evitar duplicados idénticos en la misma pregunta
    const existingIndex = all.findIndex(t => t.challengeId === entry.challengeId && t.chosenOptionId === entry.chosenOptionId);
    
    const newTrap: DetectedTrapEntry = {
      ...entry,
      id: existingIndex >= 0 ? all[existingIndex].id : `trap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      detectedAtIso: new Date().toISOString(),
      reviewedCount: existingIndex >= 0 ? all[existingIndex].reviewedCount : 0
    };

    if (existingIndex >= 0) {
      all[existingIndex] = newTrap;
    } else {
      all.unshift(newTrap); // Lo más reciente primero
    }

    // Limitar a las últimas 100 trampas para optimizar almacenamiento
    const trimmed = all.slice(0, 100);
    try {
      localStorage.setItem(scopedUserKey(STORAGE_KEY), JSON.stringify(trimmed));
    } catch {
      // ignore storage quota
    }

    const cloudUserId = getActiveCloudUserId();
    if (supabaseWrapper.hasActiveConnection() && cloudUserId) {
      const client = supabaseWrapper.getClient();
      if (client) {
        client
          .from('cuaderno_trampas_detectadas')
          .upsert(
            {
              usuario_id: cloudUserId,
              reto_id: newTrap.challengeId,
              titulo_reto: newTrap.challengeTitle,
              familia_concepto_id: newTrap.familyConceptId || null,
              materia_id: newTrap.subjectCode || null,
              materia_nombre: newTrap.subjectName,
              pregunta_latex: newTrap.questionLatex,
              opcion_elegida_id: newTrap.chosenOptionId,
              opcion_elegida_texto: newTrap.chosenOptionText,
              opcion_correcta_id: newTrap.correctOptionId,
              opcion_correcta_texto: newTrap.correctOptionText,
              explicacion_trampa: newTrap.trapExplanation,
              regla_de_oro: newTrap.ruleOfGold || null,
              veces_repasada: newTrap.reviewedCount,
              fecha_deteccion: newTrap.detectedAtIso
            },
            { onConflict: 'usuario_id,reto_id,opcion_elegida_id' }
          )
          .then(({ error }) => {
            if (error) {
              console.warn('Sync cloud de cuaderno de trampas en espera:', error.message);
            }
          });
      }
    }

    return newTrap;
  }

  public static async hydrateTrapsFromDb(): Promise<ReadonlyArray<DetectedTrapEntry>> {
    const cloudUserId = getActiveCloudUserId();
    if (!supabaseWrapper.hasActiveConnection() || !cloudUserId) {
      return this.getAllTraps();
    }
    const client = supabaseWrapper.getClient();
    if (!client) return this.getAllTraps();

    try {
      const { data, error } = await client
        .from('cuaderno_trampas_detectadas')
        .select('*')
        .eq('usuario_id', cloudUserId)
        .order('fecha_deteccion', { ascending: false })
        .limit(100);

      if (error || !Array.isArray(data) || data.length === 0) {
        return this.getAllTraps();
      }

      const localList = [...this.getAllTraps()];
      const map = new Map<string, DetectedTrapEntry>();
      for (const item of localList) {
        map.set(`${item.challengeId}::${item.chosenOptionId}`, item);
      }
      for (const row of data) {
        const entry: DetectedTrapEntry = {
          id: String(row.id),
          challengeId: String(row.reto_id),
          challengeTitle: String(row.titulo_reto || 'Trampa detectada'),
          familyConceptId: row.familia_concepto_id ? String(row.familia_concepto_id) : undefined,
          subjectCode: String(row.materia_id || ''),
          subjectName: String(row.materia_nombre || 'General'),
          questionLatex: String(row.pregunta_latex || ''),
          chosenOptionId: String(row.opcion_elegida_id || ''),
          chosenOptionText: String(row.opcion_elegida_texto || ''),
          correctOptionId: String(row.opcion_correcta_id || ''),
          correctOptionText: String(row.opcion_correcta_texto || ''),
          trapExplanation: String(row.explicacion_trampa || ''),
          ruleOfGold: String(row.regla_de_oro || ''),
          detectedAtIso: String(row.fecha_deteccion || new Date().toISOString()),
          reviewedCount: Number(row.veces_repasada) || 0
        };
        const key = `${entry.challengeId}::${entry.chosenOptionId}`;
        const existing = map.get(key);
        map.set(key, existing
          ? { ...entry, reviewedCount: Math.max(existing.reviewedCount, entry.reviewedCount) }
          : entry
        );
      }

      const merged = Array.from(map.values())
        .sort((a, b) => b.detectedAtIso.localeCompare(a.detectedAtIso))
        .slice(0, 100);

      try {
        localStorage.setItem(scopedUserKey(STORAGE_KEY), JSON.stringify(merged));
      } catch {
        // ignore storage quota
      }
      return merged;
    } catch {
      return this.getAllTraps();
    }
  }

  /**
   * Incrementa el contador de repaso de una trampa
   */
  public static markAsReviewed(trapId: string): void {
    const all = [...this.getAllTraps()];
    const index = all.findIndex(t => t.id === trapId);
    if (index >= 0) {
      const updatedTrap: DetectedTrapEntry = {
        ...all[index],
        reviewedCount: (all[index].reviewedCount || 0) + 1
      };
      all[index] = updatedTrap;
      try {
        localStorage.setItem(scopedUserKey(STORAGE_KEY), JSON.stringify(all));
      } catch {
        // ignore
      }

      const cloudUserId = getActiveCloudUserId();
      if (supabaseWrapper.hasActiveConnection() && cloudUserId) {
        const client = supabaseWrapper.getClient();
        if (client) {
          client
            .from('cuaderno_trampas_detectadas')
            .update({ veces_repasada: updatedTrap.reviewedCount })
            .eq('usuario_id', cloudUserId)
            .eq('reto_id', updatedTrap.challengeId)
            .eq('opcion_elegida_id', updatedTrap.chosenOptionId)
            .then(({ error }) => {
              if (error) {
                console.warn('Sync cloud de repaso de trampa en espera:', error.message);
              }
            });
        }
      }
    }
  }

  /**
   * Filtra trampas por materia
   */
  public static getTrapsBySubject(subjectCode: string): ReadonlyArray<DetectedTrapEntry> {
    const all = this.getAllTraps();
    const s = subjectCode.toLowerCase();
    return all.filter(t => t.subjectCode.toLowerCase().includes(s) || s.includes(t.subjectCode.toLowerCase()));
  }

  /**
   * Limpia el cuaderno de trampas
   */
  public static clearTraps(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(scopedUserKey(STORAGE_KEY));
    } catch {
      // ignore
    }

    const cloudUserId = getActiveCloudUserId();
    if (supabaseWrapper.hasActiveConnection() && cloudUserId) {
      const client = supabaseWrapper.getClient();
      if (client) {
        client
          .from('cuaderno_trampas_detectadas')
          .delete()
          .eq('usuario_id', cloudUserId)
          .then(({ error }) => {
            if (error) {
              console.warn('Sync cloud de limpieza de trampas en espera:', error.message);
            }
          });
      }
    }
  }
}
