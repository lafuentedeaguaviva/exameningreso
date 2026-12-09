import { CareerAdmissionTarget } from '../../types/admissions';
import { StudyChallenge } from '../../types/challenges';
import { ChallengeRoadmapEngine } from './challengeRoadmapEngine';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { scopedUserKey } from './userSessionScope';

const DB_SUBTEMA_FLASHCARDS_CACHE = new Map<string, ReadonlyArray<LivingFormulaFlashcardItem>>();

export interface LivingFormulaFlashcardItem {
  readonly id: string;
  readonly challengeTitle: string;
  readonly subjectCode: string;
  readonly subjectName: string;
  readonly frontQuestion: string;
  readonly formulaOrRuleLatex: string;
  readonly examTrick: string;
  readonly keyTakeaway: string;
  readonly isUnlocked: boolean;
  readonly isMastered5s: boolean;
  readonly isTodayChallenge: boolean;
}

const MASTERED_STORAGE_KEY = 'selah_flashcard_5s_mastered_v2';

function cleanChallengeTopicTitle(rawTitle: string): string {
  return rawTitle
    .replace(/^Reto(?:\s+Mashal)?\s*#?\d*\s*:\s*/i, '')
    .replace(/\bReto\s+Mashal\b/gi, 'Reto')
    .replace(/\bMashal\b/gi, '')
    .replace(/\s*\(Nivel\s*\d+\)\s*$/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export class FormulaAndFlashcardDeckService {
  public static getMasteredIds(): ReadonlyArray<string> {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(scopedUserKey(MASTERED_STORAGE_KEY));
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  public static setMastered5s(cardId: string, mastered: boolean): ReadonlyArray<string> {
    const current = new Set(this.getMasteredIds());
    if (mastered) {
      current.add(cardId);
    } else {
      current.delete(cardId);
    }
    const updated = Array.from(current);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(scopedUserKey(MASTERED_STORAGE_KEY), JSON.stringify(updated));
      } catch {
        // Ignorar cuota de almacenamiento llena
      }
    }
    return updated;
  }

  public static buildCardFromChallenge(
    challenge: StudyChallenge,
    options?: {
      readonly isUnlockedOverride?: boolean;
      readonly isTodayChallenge?: boolean;
      readonly masteredSet?: ReadonlySet<string>;
    }
  ): LivingFormulaFlashcardItem {
    const cleanTopic = cleanChallengeTopicTitle(challenge.title);
    const masteredSet = options?.masteredSet ?? new Set(this.getMasteredIds());
    const isUnlocked =
      options?.isUnlockedOverride !== undefined
        ? options.isUnlockedOverride
        : challenge.status === 'COMPLETADO';

    return {
      id: challenge.id,
      challengeTitle: cleanTopic,
      subjectCode: challenge.subjectCode,
      subjectName: challenge.subjectName,
      frontQuestion: `En ${challenge.subjectName}, ¿cuál es la fórmula o regla de oro para "${cleanTopic}" y qué trampa debes evitar?`,
      formulaOrRuleLatex: challenge.microLessonSummaryLatex,
      examTrick:
        challenge.trucoExamen ||
        challenge.keyTakeaway ||
        'Descarta distractores absolutos y verifica unidades antes de operar.',
      keyTakeaway: challenge.keyTakeaway,
      isUnlocked,
      isMastered5s: masteredSet.has(challenge.id),
      isTodayChallenge: Boolean(options?.isTodayChallenge)
    };
  }

  /**
   * Hidrata flashcards oficiales desde `subtemas_materia` en Supabase para las materias de la carrera.
   */
  public static async hydrateDbFlashcards(career: CareerAdmissionTarget): Promise<void> {
    if (!supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    const subjectIds = Array.from(new Set(career.subjectWeights.map(s => s.subjectId).filter(Boolean)));
    if (subjectIds.length === 0) return;

    const subjectMap = new Map(career.subjectWeights.map(s => [s.subjectId, s.name]));
    const masteredSet = new Set(this.getMasteredIds());

    try {
      const { data: temasData, error: temasErr } = await client
        .from('temas_materia')
        .select('id, materia_id, nombre')
        .eq('activo', true)
        .in('materia_id', subjectIds);

      if (temasErr || !temasData || temasData.length === 0) {
        DB_SUBTEMA_FLASHCARDS_CACHE.set(career.id, []);
        return;
      }

      const temaMap = new Map<string, { materiaId: string; temaName: string }>();
      (temasData as any[]).forEach(t => {
        temaMap.set(String(t.id), {
          materiaId: String(t.materia_id),
          temaName: String(t.nombre || '')
        });
      });

      const temaIds = Array.from(temaMap.keys());
      const { data: subData, error: subErr } = await client
        .from('subtemas_materia')
        .select('id, tema_id, nombre, formula_o_resumen_latex, dato_flashcard_frente, dato_flashcard_reverso')
        .eq('activo', true)
        .in('tema_id', temaIds)
        .limit(120);

      if (subErr || !subData) {
        DB_SUBTEMA_FLASHCARDS_CACHE.set(career.id, []);
        return;
      }

      const items: LivingFormulaFlashcardItem[] = [];
      for (const row of subData as any[]) {
        const frente = String(row.dato_flashcard_frente || '').trim();
        const reverso = String(row.dato_flashcard_reverso || row.formula_o_resumen_latex || '').trim();
        if (!frente && !reverso) continue;

        const temaInfo = temaMap.get(String(row.tema_id));
        const subCode = temaInfo?.materiaId || subjectIds[0];
        const subName = subjectMap.get(subCode) || subCode;
        const cardId = `db-subtema-fc-${row.id}`;

        items.push({
          id: cardId,
          challengeTitle: String(row.nombre || temaInfo?.temaName || subName),
          subjectCode: subCode,
          subjectName: subName,
          frontQuestion: frente || `En ${subName}, ¿cuál es la fórmula o concepto clave de "${row.nombre}"?`,
          formulaOrRuleLatex: reverso || String(row.nombre || ''),
          examTrick: `Tema: ${temaInfo?.temaName || subName}`,
          keyTakeaway: reverso || String(row.nombre || ''),
          isUnlocked: true,
          isMastered5s: masteredSet.has(cardId),
          isTodayChallenge: false
        });
      }

      DB_SUBTEMA_FLASHCARDS_CACHE.set(career.id, items);
    } catch {
      DB_SUBTEMA_FLASHCARDS_CACHE.set(career.id, []);
    }
  }

  public static buildDeckForCareer(
    career: CareerAdmissionTarget,
    todayChallengeIds: ReadonlyArray<string> = []
  ): ReadonlyArray<LivingFormulaFlashcardItem> {
    const roadmap = ChallengeRoadmapEngine.generateRoadmap(career);
    const masteredSet = new Set(this.getMasteredIds());
    const todaySet = new Set(todayChallengeIds);

    const fromChallenges = roadmap.challenges.map(ch =>
      this.buildCardFromChallenge(ch, {
        isTodayChallenge: todaySet.has(ch.id),
        masteredSet
      })
    );

    if (supabaseWrapper.hasActiveConnection()) {
      const fromSubtemas = (DB_SUBTEMA_FLASHCARDS_CACHE.get(career.id) || []).map(item => ({
        ...item,
        isMastered5s: masteredSet.has(item.id)
      }));
      return [...fromChallenges, ...fromSubtemas];
    }

    return fromChallenges;
  }

  public static exportPocketFormulaPdf(
    careerName: string,
    items: ReadonlyArray<LivingFormulaFlashcardItem>,
    onlyUnlocked: boolean
  ): void {
    if (typeof window === 'undefined') return;
    const targetItems = onlyUnlocked ? items.filter(i => i.isUnlocked) : items;
    const finalItems = targetItems.length > 0 ? targetItems : items;

    const popup = window.open('', '_blank', 'width=920,height=740');
    if (!popup) return;

    const grouped = new Map<string, LivingFormulaFlashcardItem[]>();
    finalItems.forEach(item => {
      const list = grouped.get(item.subjectName) || [];
      list.push(item);
      grouped.set(item.subjectName, list);
    });

    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\$/g, '');

    const sectionsHtml = Array.from(grouped.entries())
      .map(
        ([subjectName, list]) => `
        <div class="subject-block">
          <div class="subject-title">${escapeHtml(subjectName)} (${list.length} reglas clave)</div>
          <div class="grid">
            ${list
              .map(
                (it, idx) => `
              <div class="card">
                <div class="card-head">
                  <span class="num">#${idx + 1} • ${escapeHtml(it.challengeTitle)}</span>
                  <span class="status">${it.isUnlocked ? '✓ Dominada' : 'Referencia'}</span>
                </div>
                <div class="formula">${escapeHtml(it.formulaOrRuleLatex)}</div>
                <div class="tip"><strong>⚡ Tip 5s:</strong> ${escapeHtml(it.examTrick)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    popup.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Mi Formulario de Bolsillo — ${escapeHtml(careerName)}</title>
  <style>
    @page { size: letter; margin: 10mm; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 0; font-size: 9.5pt; }
    .header { border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: flex-end; }
    .header h1 { font-size: 13pt; margin: 0; text-transform: uppercase; }
    .header span { font-size: 8.5pt; color: #475569; font-weight: bold; }
    .subject-block { margin-bottom: 12px; }
    .subject-title { background: #0f172a; color: #ffffff; font-size: 9.5pt; font-weight: bold; padding: 4px 8px; border-radius: 4px; margin-bottom: 6px; text-transform: uppercase; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
    .card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 8px; break-inside: avoid; background: #f8fafc; }
    .card-head { display: flex; justify-content: space-between; font-size: 8pt; font-weight: bold; color: #0369a1; margin-bottom: 3px; }
    .status { color: #047857; }
    .formula { font-size: 9.2pt; font-weight: bold; margin: 3px 0; color: #0f172a; line-height: 1.35; }
    .tip { font-size: 8.2pt; color: #334155; border-top: 1px dashed #cbd5e1; padding-top: 3px; margin-top: 3px; line-height: 1.3; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <h1>📐 Mi Formulario Vivo de Bolsillo — ${escapeHtml(careerName)}</h1>
      <span>${
        onlyUnlocked
          ? 'Compendio personal de fórmulas y reglas desbloqueadas en mis Retos Socráticos'
          : 'Compendio integral de fórmulas, leyes y atajos de examen'
      }</span>
    </div>
    <span>Selah Bolivia • Repaso Pre-Examen</span>
  </div>
  ${sectionsHtml}
  <script>window.onload = () => { setTimeout(() => window.print(), 250); };</script>
</body>
</html>`);
    popup.document.close();
  }
}
