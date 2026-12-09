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

import { scopedUserKey } from './userSessionScope';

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

    return newTrap;
  }

  /**
   * Incrementa el contador de repaso de una trampa
   */
  public static markAsReviewed(trapId: string): void {
    const all = [...this.getAllTraps()];
    const index = all.findIndex(t => t.id === trapId);
    if (index >= 0) {
      all[index] = {
        ...all[index],
        reviewedCount: (all[index].reviewedCount || 0) + 1
      };
      try {
        localStorage.setItem(scopedUserKey(STORAGE_KEY), JSON.stringify(all));
      } catch {
        // ignore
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
  }
}
