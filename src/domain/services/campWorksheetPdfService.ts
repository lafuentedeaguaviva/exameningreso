/**
 * Servicio de Hojas de Ejercicios Imprimibles (PDF) y Auto-Comprobación ($0 IA).
 * - Genera 5, 10, 15, 20 o cantidad personalizada (3–40) ejercicios del tema actual.
 * - Soporta formato vertical de cuaderno para +, −, ×, ÷ y opción múltiple A/B/C/D para todos los demás temas.
 * - Asigna un código verificable `HOJA-XXXX` guardado en localStorage para auto-corregir en la app.
 */
import {
  CampsCurriculumService,
  ResolvedCampTopicNode
} from './campsCurriculumService';
import { getActiveCloudUserId, scopedUserKey } from './userSessionScope';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

export type WorksheetItemKind = 'VERTICAL_NUMERIC' | 'MULTIPLE_CHOICE';

export interface WorksheetItem {
  readonly number: number;
  readonly kind: WorksheetItemKind;
  readonly promptPlain: string;
  readonly verticalTop?: number;
  readonly verticalBottom?: number;
  readonly verticalOp?: '+' | '-' | '×' | '÷';
  readonly audioTextEn?: string;
  readonly audioTextHe?: string;
  readonly options?: ReadonlyArray<{ readonly label: string; readonly textPlain: string }>;
  readonly correctAnswer: string; // Número exacto para VERTICAL_NUMERIC, o letra A/B/C/D para MULTIPLE_CHOICE
  readonly correctDisplay: string; // Texto legible de la respuesta correcta
}

export interface SavedWorksheetRecord {
  readonly code: string;
  readonly topicId: string;
  readonly topicTitle: string;
  readonly campName: string;
  readonly createdAtIso: string;
  readonly items: ReadonlyArray<WorksheetItem>;
  readonly lastScorePct?: number;
  readonly lastCorrectCount?: number;
  readonly lastCheckedAtIso?: string;
  readonly userAnswers?: Record<number, string>;
}

const WORKSHEET_STORAGE_KEY = 'selah_camp_worksheets_v1';
const MAX_SAVED_WORKSHEETS = 50;
const memoryWorksheetsCache = new Map<string, SavedWorksheetRecord[]>();

/** PRNG determinista Mulberry32 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

const HEBREW_TO_LATIN_MAP: Record<string, string> = {
  'א': 'Alef', 'ב': 'Bet', 'ג': 'Guimel', 'ד': 'Dalet', 'ה': 'He', 'ו': 'Vav',
  'ז': 'Zayin', 'ח': 'Jet', 'ט': 'Tet', 'י': 'Yod', 'כ': 'Kaf', 'ך': 'Kaf-Sofit',
  'ל': 'Lamed', 'מ': 'Mem', 'ם': 'Mem-Sofit', 'נ': 'Nun', 'ן': 'Nun-Sofit',
  'ס': 'Samej', 'ע': 'Ayin', 'פ': 'Pe', 'ף': 'Pe-Sofit', 'צ': 'Tsadi', 'ץ': 'Tsadi-Sofit',
  'ק': 'Qof', 'ר': 'Resh', 'ש': 'Shin', 'ת': 'Tav'
};

/** Limpia LaTeX y Markdown a texto legible para el Cuaderno interactivo (conserva hebreo nativo en HTML) */
export function latexToPlainPdfText(input: string): string {
  if (!input) return '';
  let text = input
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]+)\}/g, 'raiz($1)')
    .replace(/\\times/g, ' x ')
    .replace(/\\cdot/g, ' · ')
    .replace(/\\div/g, ' ÷ ')
    .replace(/\\pm/g, ' +/- ')
    .replace(/\\le/g, ' <= ')
    .replace(/\\ge/g, ' >= ')
    .replace(/\\ne/g, ' != ')
    .replace(/\\pi/g, 'pi')
    .replace(/\\theta/g, 'theta')
    .replace(/\\alpha/g, 'alfa')
    .replace(/\\beta/g, 'beta')
    .replace(/\\rho/g, 'rho')
    .replace(/\\Delta/g, 'Delta')
    .replace(/\\Sigma|\\sum/g, 'Suma')
    .replace(/\\Omega/g, 'Ohm')
    .replace(/\\lambda/g, 'lambda')
    .replace(/\\circ/g, '°')
    .replace(/\\rightarrow|\\Rightarrow/g, ' -> ')
    .replace(/\\leftrightarrow/g, ' <-> ')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathbf\{([^}]+)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\\,/g, ' ')
    .replace(/\\;/g, ' ')
    .replace(/\\quad/g, '  ')
    .replace(/\\ /g, ' ')
    .replace(/\{|\}/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Normalizar símbolos científicos Unicode
  text = text
    .replace(/−/g, '-')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≠/g, '!=')
    .replace(/→/g, '->')
    .replace(/↔/g, '<->')
    .replace(/≈/g, '~=')
    .replace(/√/g, 'raiz')
    .replace(/π/g, 'pi')
    .replace(/Σ/g, 'Suma')
    .replace(/Δ/g, 'Delta')
    .replace(/ρ/g, 'rho')
    .replace(/Ω/g, 'Ohm')
    .replace(/₀/g, '0')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/₄/g, '4')
    .replace(/₅/g, '5')
    .replace(/₆/g, '6')
    .replace(/₇/g, '7')
    .replace(/₈/g, '8')
    .replace(/₉/g, '9')
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
    .trim();

  return text;
}

/** Convierte caracteres no-WinAnsi (como hebreo) a transliteración segura para jsPDF Helvetica */
function sanitizeForJsPdfHelvetica(input: string): string {
  const plain = latexToPlainPdfText(input);
  // Eliminar marcas de niqqud/cantilación hebrea y transliterar consonantes hebreas si existen
  const noNiqqud = plain.replace(/[\u0591-\u05C7]/g, '');
  const withHebrewSafe = noNiqqud.replace(/[\u05D0-\u05EA]+/g, match => {
    if (match.length === 1) {
      return `[${HEBREW_TO_LATIN_MAP[match] || 'Heb'}]`;
    }
    return `[Heb:${match
      .split('')
      .map(ch => (HEBREW_TO_LATIN_MAP[ch] || '').slice(0, 3))
      .filter(Boolean)
      .join('-')}]`;
  });
  return withHebrewSafe
    .replace(/—|–/g, '-')
    .replace(/•/g, '*')
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function generateVerticalArithmeticItems(
  op: '+' | '-' | '×' | '÷',
  count: number,
  seed: number,
  variant?: 'ZEROS' | 'TWO_DIGITS'
): WorksheetItem[] {
  const rng = mulberry32(seed);
  const items: WorksheetItem[] = [];

  for (let i = 0; i < count; i++) {
    const progress = count <= 1 ? 0 : i / (count - 1);
    let top = 12;
    let bottom = 5;
    let answer = 17;

    if (op === '+') {
      if (progress < 0.25) {
        top = randInt(rng, 12, 49);
        bottom = randInt(rng, 11, 48);
      } else if (progress < 0.65) {
        top = randInt(rng, 125, 489);
        bottom = randInt(rng, 118, 495);
      } else {
        top = randInt(rng, 1250, 4890);
        bottom = randInt(rng, 1180, 4950);
      }
      answer = top + bottom;
    } else if (op === '-') {
      if (variant === 'ZEROS') {
        const zeroTops = [300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000];
        top = zeroTops[randInt(rng, 0, progress < 0.5 ? 6 : zeroTops.length - 1)];
        bottom = randInt(rng, 114, top - 105);
      } else if (progress < 0.25) {
        top = randInt(rng, 35, 98);
        bottom = randInt(rng, 12, top - 5);
      } else if (progress < 0.65) {
        top = randInt(rng, 312, 954);
        bottom = randInt(rng, 115, top - 45);
      } else {
        top = randInt(rng, 1524, 6432);
        bottom = randInt(rng, 425, top - 180);
      }
      answer = top - bottom;
    } else if (op === '×') {
      if (variant === 'TWO_DIGITS') {
        top = progress < 0.5 ? randInt(rng, 21, 68) : randInt(rng, 112, 285);
        bottom = randInt(rng, 12, 39);
      } else if (progress < 0.35) {
        top = randInt(rng, 12, 49);
        bottom = randInt(rng, 3, 9);
      } else if (progress < 0.75) {
        top = randInt(rng, 115, 385);
        bottom = randInt(rng, 4, 9);
      } else {
        top = randInt(rng, 24, 89);
        bottom = randInt(rng, 12, 35);
      }
      answer = top * bottom;
    } else {
      const divisor =
        variant === 'TWO_DIGITS'
          ? randInt(rng, 12, 25)
          : progress < 0.4
            ? randInt(rng, 3, 8)
            : randInt(rng, 4, 12);
      const quotient =
        variant === 'TWO_DIGITS'
          ? randInt(rng, 8, 28)
          : progress < 0.4
            ? randInt(rng, 5, 19)
            : randInt(rng, 12, 48);
      top = divisor * quotient;
      bottom = divisor;
      answer = quotient;
    }

    items.push({
      number: i + 1,
      kind: 'VERTICAL_NUMERIC',
      promptPlain: `${top} ${op} ${bottom} =`,
      verticalTop: top,
      verticalBottom: bottom,
      verticalOp: op,
      correctAnswer: String(answer),
      correctDisplay: String(answer)
    });
  }

  return items;
}

export class CampWorksheetPdfService {
  private static getScopedKey(): string {
    return scopedUserKey(WORKSHEET_STORAGE_KEY);
  }

  private static readAllSaved(): SavedWorksheetRecord[] {
    const key = this.getScopedKey();
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          memoryWorksheetsCache.set(key, parsed);
          return parsed;
        }
      }
    } catch {
      // fallback a memoria
    }
    return memoryWorksheetsCache.get(key) || [];
  }

  private static writeAllSaved(records: ReadonlyArray<SavedWorksheetRecord>): void {
    const key = this.getScopedKey();
    const trimmed = records.slice(0, MAX_SAVED_WORKSHEETS);
    memoryWorksheetsCache.set(key, trimmed);
    try {
      localStorage.setItem(key, JSON.stringify(trimmed));
    } catch {
      // Si el almacenamiento está lleno, conservar las 20 hojas más recientes
      try {
        localStorage.setItem(key, JSON.stringify(trimmed.slice(0, 20)));
      } catch (err) {
        console.warn('[CampWorksheetPdfService] No se pudo escribir en localStorage:', err);
      }
    }
  }

  private static syncWorksheetToCloud(record: SavedWorksheetRecord): void {
    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    const basePayload = {
      usuario_id: cloudUserId,
      codigo: record.code,
      tema_id: record.topicId,
      tema_titulo: record.topicTitle,
      campamento_nombre: record.campName,
      items_json: record.items,
      ultima_nota_pct: record.lastScorePct ?? null,
      ultimos_aciertos: record.lastCorrectCount ?? null,
      fecha_comprobacion: record.lastCheckedAtIso ?? null,
      fecha_creacion: record.createdAtIso
    };

    void client
      .from('campamentos_hojas_pdf')
      .upsert(
        { ...basePayload, respuestas_json: record.userAnswers ?? {} },
        { onConflict: 'usuario_id,codigo' }
      )
      .then(
        res => {
          if (res?.error) {
            if (String(res.error.message || '').includes('respuestas_json')) {
              return client
                .from('campamentos_hojas_pdf')
                .upsert(basePayload, { onConflict: 'usuario_id,codigo' })
                .then(fb => {
                  if (fb?.error) {
                    console.warn('[CampWorksheetPdfService] Error guardando hoja en Supabase:', fb.error.message);
                  }
                });
            }
            console.warn('[CampWorksheetPdfService] Error guardando hoja en Supabase:', res.error.message);
          }
          return undefined;
        },
        err => {
          console.warn('[CampWorksheetPdfService] Fallo de red al guardar hoja en Supabase:', err);
        }
      );
  }

  public static async hydrateFromCloud(): Promise<boolean> {
    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return false;
    const client = supabaseWrapper.getClient();
    if (!client) return false;

    try {
      const primaryRes = await client
        .from('campamentos_hojas_pdf')
        .select(
          'codigo, tema_id, tema_titulo, campamento_nombre, items_json, ultima_nota_pct, ultimos_aciertos, respuestas_json, fecha_comprobacion, fecha_creacion'
        )
        .eq('usuario_id', cloudUserId)
        .order('fecha_creacion', { ascending: false })
        .limit(MAX_SAVED_WORKSHEETS);

      let data: ReadonlyArray<Record<string, unknown>> | null =
        primaryRes.data as ReadonlyArray<Record<string, unknown>> | null;
      let error = primaryRes.error;

      if (error && String(error.message || '').includes('respuestas_json')) {
        const fallbackRes = await client
          .from('campamentos_hojas_pdf')
          .select(
            'codigo, tema_id, tema_titulo, campamento_nombre, items_json, ultima_nota_pct, ultimos_aciertos, fecha_comprobacion, fecha_creacion'
          )
          .eq('usuario_id', cloudUserId)
          .order('fecha_creacion', { ascending: false })
          .limit(MAX_SAVED_WORKSHEETS);
        data = fallbackRes.data as ReadonlyArray<Record<string, unknown>> | null;
        error = fallbackRes.error;
      }

      if (error || !Array.isArray(data)) return false;

      const localRecords = this.readAllSaved();
      const cloudCodes = new Set<string>();
      const byCode = new Map<string, SavedWorksheetRecord>();
      localRecords.forEach(r => byCode.set(r.code.toUpperCase(), r));

      for (const row of data) {
        const code = String(row.codigo || '').toUpperCase();
        if (!code) continue;
        cloudCodes.add(code);
        const rawAnswers = (row as Record<string, unknown>).respuestas_json;
        const parsedAnswers: Record<number, string> | undefined =
          rawAnswers && typeof rawAnswers === 'object' && !Array.isArray(rawAnswers)
            ? Object.entries(rawAnswers as Record<string, unknown>).reduce<Record<number, string>>(
                (acc, [k, v]) => {
                  const numKey = Number(k);
                  if (!Number.isNaN(numKey) && typeof v === 'string') {
                    acc[numKey] = v;
                  }
                  return acc;
                },
                {}
              )
            : undefined;
        const cloudRec: SavedWorksheetRecord = {
          code,
          topicId: String(row.tema_id || ''),
          topicTitle: String(row.tema_titulo || ''),
          campName: String(row.campamento_nombre || ''),
          createdAtIso: String(row.fecha_creacion || new Date().toISOString()),
          items: Array.isArray(row.items_json) ? (row.items_json as WorksheetItem[]) : [],
          lastScorePct: typeof row.ultima_nota_pct === 'number' ? row.ultima_nota_pct : undefined,
          lastCorrectCount:
            typeof row.ultimos_aciertos === 'number' ? row.ultimos_aciertos : undefined,
          lastCheckedAtIso: row.fecha_comprobacion ? String(row.fecha_comprobacion) : undefined,
          userAnswers:
            parsedAnswers && Object.keys(parsedAnswers).length > 0 ? parsedAnswers : undefined
        };
        const existing = byCode.get(code);
        if (
          !existing ||
          (cloudRec.lastScorePct !== undefined && existing.lastScorePct === undefined)
        ) {
          byCode.set(code, {
            ...cloudRec,
            userAnswers: cloudRec.userAnswers ?? existing?.userAnswers
          });
        }
      }

      // Resubir a Supabase cualquier hoja creada localmente que todavía no esté en la nube
      localRecords
        .filter(r => !cloudCodes.has(r.code.toUpperCase()))
        .forEach(r => this.syncWorksheetToCloud(r));

      const merged = Array.from(byCode.values()).sort(
        (a, b) => new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()
      );
      this.writeAllSaved(merged);
      return true;
    } catch {
      return false;
    }
  }

  private static saveRecord(record: SavedWorksheetRecord): void {
    const existing = this.readAllSaved().filter(r => r.code !== record.code);
    const next = [record, ...existing].slice(0, MAX_SAVED_WORKSHEETS);
    this.writeAllSaved(next);
    this.syncWorksheetToCloud(record);
  }

  public static findByCode(code: string): SavedWorksheetRecord | null {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) return null;
    return this.readAllSaved().find(r => r.code.toUpperCase() === clean) || null;
  }

  public static listRecentForTopic(topicId: string): ReadonlyArray<SavedWorksheetRecord> {
    return this.readAllSaved().filter(r => r.topicId === topicId).slice(0, 15);
  }

  public static listAllHistory(): ReadonlyArray<SavedWorksheetRecord> {
    return this.readAllSaved();
  }

  public static getPendingCount(): number {
    return this.readAllSaved().filter(r => r.lastScorePct === undefined).length;
  }

  public static deleteWorksheet(code: string): void {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) return;
    const remaining = this.readAllSaved().filter(r => r.code.toUpperCase() !== clean);
    this.writeAllSaved(remaining);

    const cloudUserId = getActiveCloudUserId();
    if (!cloudUserId || !supabaseWrapper.hasActiveConnection()) return;
    const client = supabaseWrapper.getClient();
    if (!client) return;

    void client
      .from('campamentos_hojas_pdf')
      .delete()
      .eq('usuario_id', cloudUserId)
      .eq('codigo', clean)
      .then(() => undefined, () => undefined);
  }

  public static recordCheckResult(
    code: string,
    correct: number,
    total: number,
    userAnswers?: Record<number, string>
  ): void {
    const clean = (code || '').trim().toUpperCase();
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    const checkedAt = new Date().toISOString();
    let updatedTarget: SavedWorksheetRecord | null = null;
    const updated = this.readAllSaved().map(r => {
      if (r.code.toUpperCase() === clean) {
        updatedTarget = {
          ...r,
          lastScorePct: pct,
          lastCorrectCount: correct,
          lastCheckedAtIso: checkedAt,
          userAnswers: userAnswers ? { ...userAnswers } : r.userAnswers
        };
        return updatedTarget;
      }
      return r;
    });
    this.writeAllSaved(updated);
    if (updatedTarget) {
      this.syncWorksheetToCloud(updatedTarget);
    }
  }

  public static buildWorksheet(
    topic: ResolvedCampTopicNode,
    campName: string,
    requestedCount: number
  ): SavedWorksheetRecord {
    const count = Math.max(3, Math.min(40, Math.round(requestedCount || 10)));
    const seedNum = Math.floor(1000 + Math.random() * 8999);
    const code = `HOJA-${seedNum}`;

    let items: WorksheetItem[] = [];

    if (topic.id === 'tema-mat-bas-suma') {
      items = generateVerticalArithmeticItems('+', count, seedNum);
    } else if (topic.id === 'tema-mat-bas-resta') {
      items = generateVerticalArithmeticItems('-', count, seedNum, 'ZEROS');
    } else if (topic.id === 'tema-mat-bas-resta-prestamo') {
      items = generateVerticalArithmeticItems('-', count, seedNum);
    } else if (topic.id === 'tema-mat-bas-mult') {
      items = generateVerticalArithmeticItems('×', count, seedNum);
    } else if (topic.id === 'tema-mat-bas-mult-2c') {
      items = generateVerticalArithmeticItems('×', count, seedNum, 'TWO_DIGITS');
    } else if (topic.id === 'tema-mat-bas-div') {
      items = generateVerticalArithmeticItems('÷', count, seedNum);
    } else if (topic.id === 'tema-mat-bas-div-2c') {
      items = generateVerticalArithmeticItems('÷', count, seedNum, 'TWO_DIGITS');
    } else {
      const generated = CampsCurriculumService.generatePracticeQuestions(topic, count);
      items = generated.map((q, idx) => {
        const correctOpt = q.options.find(o => o.isCorrect) || q.options[0];
        const plainOpts = q.options.map(o => ({
          label: o.label,
          textPlain: latexToPlainPdfText(o.textLatex)
        }));
        return {
          number: idx + 1,
          kind: 'MULTIPLE_CHOICE' as const,
          promptPlain: latexToPlainPdfText(q.questionLatex),
          audioTextEn: q.audioTextEn,
          audioTextHe: q.audioTextHe,
          options: plainOpts,
          correctAnswer: (correctOpt?.label || 'A').toUpperCase(),
          correctDisplay: `${correctOpt?.label || 'A'}) ${latexToPlainPdfText(correctOpt?.textLatex || '')}`
        };
      });
    }

    const record: SavedWorksheetRecord = {
      code,
      topicId: topic.id,
      topicTitle: topic.title,
      campName,
      createdAtIso: new Date().toISOString(),
      items
    };

    this.saveRecord(record);
    return record;
  }

  public static async downloadWorksheetPdf(
    record: SavedWorksheetRecord,
    options: { readonly includeAnswerKey: boolean; readonly studentName?: string }
  ): Promise<void> {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageW = doc.internal.pageSize.getWidth(); // 210mm
    const pageH = doc.internal.pageSize.getHeight(); // 297mm
    const marginX = 14;
    const usableW = pageW - marginX * 2;

    const drawHeader = (isAnswerKey: boolean, pageNum: number) => {
      // Diseño Eco-Impresión: 100% fondo blanco sin bloques negros (ahorra tinta en impresora casera)
      doc.setDrawColor(71, 85, 105);
      doc.setLineWidth(0.6);
      doc.line(marginX, 23, pageW - marginX, 23);

      doc.setTextColor(5, 120, 87);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.text(
        isAnswerKey
          ? 'PROYECTOEDU.CLOUD  •  CLAVE DE RESPUESTAS (PARA PAPAS / DOCENTE)'
          : 'PROYECTOEDU.CLOUD  •  HOJA DE EJERCICIOS IMPRIMIBLE',
        marginX,
        9.5
      );

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      const safeTitle = sanitizeForJsPdfHelvetica(`${record.campName} — ${record.topicTitle}`);
      doc.text(safeTitle.slice(0, 62), marginX, 17.5);

      // Caja limpia con borde fino (sin fondo negro/pesado) para el código HOJA-XXXX
      doc.setDrawColor(15, 23, 42);
      doc.setLineWidth(0.5);
      doc.roundedRect(pageW - marginX - 38, 5, 38, 14, 2, 2, 'S');
      doc.setTextColor(71, 85, 105);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.text('CODIGO DE HOJA', pageW - marginX - 19, 9.2, { align: 'center' });
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(10.5);
      doc.text(record.code, pageW - marginX - 19, 15.8, { align: 'center' });

      // Pie de página limpio
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(
        `Comprueba tus respuestas en proyectoedu.cloud usando el codigo ${record.code}`,
        marginX,
        pageH - 8
      );
      doc.text(`Pag. ${pageNum}`, pageW - marginX, pageH - 8, { align: 'right' });
    };

    let pageNum = 1;
    drawHeader(false, pageNum);

    // Línea de datos del estudiante en la página 1
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const nameLabel = options.studentName
      ? `Estudiante: ${latexToPlainPdfText(options.studentName)}`
      : 'Nombre: ______________________________________';
    doc.text(nameLabel, marginX, 33);
    doc.text('Fecha: ____ / ____ / ______   Nota: ____ / ' + record.items.length, pageW - marginX, 33, {
      align: 'right'
    });

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.4);
    doc.line(marginX, 37, pageW - marginX, 37);

    const isVerticalSheet = record.items[0]?.kind === 'VERTICAL_NUMERIC';

    if (isVerticalSheet) {
      // Cuadrícula de 3 columnas con operaciones verticales tipo cuaderno
      const cols = 3;
      const colW = usableW / cols;
      const boxH = 44;
      let cursorY = 43;

      record.items.forEach((item, idx) => {
        const col = idx % cols;
        if (idx > 0 && col === 0) {
          cursorY += boxH + 5;
        }
        if (cursorY + boxH > pageH - 16) {
          doc.addPage();
          pageNum += 1;
          drawHeader(false, pageNum);
          cursorY = 32;
        }

        const x = marginX + col * colW;
        doc.setDrawColor(180, 190, 200);
        doc.roundedRect(x + 2, cursorY, colW - 4, boxH, 2.5, 2.5, 'S');

        // Número de ejercicio
        doc.setTextColor(100, 116, 139);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.text(`${item.number})`, x + 6, cursorY + 7);

        if (item.verticalOp === '÷') {
          // Formato cuaderno escolar con galera: dividendo | divisor
          const midX = x + colW * 0.56;
          doc.setTextColor(15, 23, 42);
          doc.setFont('courier', 'bold');
          doc.setFontSize(14);
          doc.text(String(item.verticalTop ?? ''), midX - 4, cursorY + 18, { align: 'right' });
          doc.text(String(item.verticalBottom ?? ''), midX + 4, cursorY + 18);
          doc.setDrawColor(15, 23, 42);
          doc.setLineWidth(0.6);
          doc.line(midX, cursorY + 11, midX, cursorY + 23);
          doc.line(midX, cursorY + 22, x + colW - 8, cursorY + 22);
          doc.setLineWidth(0.4);
        } else {
          const rightX = x + colW - 14;
          const opSymbol = item.verticalOp === '×' ? 'x' : item.verticalOp || '+';
          doc.setTextColor(15, 23, 42);
          doc.setFont('courier', 'bold');
          doc.setFontSize(15);
          doc.text(String(item.verticalTop ?? ''), rightX, cursorY + 15, { align: 'right' });
          doc.text(`${opSymbol}  ${String(item.verticalBottom ?? '')}`, rightX, cursorY + 24, {
            align: 'right'
          });
          doc.setDrawColor(15, 23, 42);
          doc.setLineWidth(0.7);
          doc.line(x + 14, cursorY + 27.5, rightX + 2, cursorY + 27.5);
          doc.setLineWidth(0.4);
        }
      });
    } else {
      // Formato limpio de 2 columnas con enunciado + opciones A/B/C/D
      const cols = 2;
      const gapX = 6;
      const colW = (usableW - gapX) / cols;
      let colY = [43, 43];

      record.items.forEach((item, idx) => {
        const col = idx % 2;
        const x = marginX + col * (colW + gapX);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.2);
        const promptLines = doc.splitTextToSize(
          `${item.number}. ${sanitizeForJsPdfHelvetica(item.promptPlain)}`,
          colW - 8
        );
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.6);
        const wrappedOptions = (item.options || []).map(opt =>
          doc.splitTextToSize(
            `[ ] ${opt.label}) ${sanitizeForJsPdfHelvetica(opt.textPlain)}`,
            colW - 10
          ) as string[]
        );
        const totalOptionLines = wrappedOptions.reduce((sum, lines) => sum + Math.max(1, lines.length), 0);
        const neededH = 10 + promptLines.length * 4.5 + totalOptionLines * 4.4 + 5;

        if (colY[col] + neededH > pageH - 16) {
          if (col === 0 || colY[0] + neededH > pageH - 16) {
            doc.addPage();
            pageNum += 1;
            drawHeader(false, pageNum);
            colY = [32, 32];
          }
        }

        const y = colY[col];
        doc.setDrawColor(226, 232, 240);
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x, y, colW, neededH, 2.5, 2.5, 'FD');

        doc.setTextColor(15, 23, 42);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.2);
        doc.text(promptLines, x + 4, y + 6.5);

        let optY = y + 7 + promptLines.length * 4.5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.6);
        doc.setTextColor(51, 65, 85);

        wrappedOptions.forEach(lines => {
          doc.text(lines, x + 5, optY);
          optY += Math.max(1, lines.length) * 4.4;
        });

        colY[col] = y + neededH + 4;
      });
    }

    // Página opcional de respuestas para papás / docente
    if (options.includeAnswerKey) {
      doc.addPage();
      pageNum += 1;
      drawHeader(true, pageNum);

      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(
        `Respuestas Oficiales — ${record.code} (${record.items.length} ejercicios)`,
        marginX,
        34
      );

      let ansY = 44;
      const ansColW = usableW / 2;

      record.items.forEach((item, idx) => {
        const col = idx % 2;
        if (idx > 0 && col === 0) ansY += 9;
        if (ansY > pageH - 18) {
          doc.addPage();
          pageNum += 1;
          drawHeader(true, pageNum);
          ansY = 34;
        }
        const x = marginX + col * ansColW;
        doc.setDrawColor(180, 190, 200);
        doc.roundedRect(x + 1, ansY - 5.5, ansColW - 4, 7.5, 1.5, 1.5, 'S');

        doc.setTextColor(15, 23, 42);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.text(
          `${item.number}. ${sanitizeForJsPdfHelvetica(item.correctDisplay).slice(0, 42)}`,
          x + 4,
          ansY - 0.5
        );
      });
    }

    const slug = record.topicId.replace(/[^a-z0-9-_]/gi, '_');
    doc.save(`Hoja_${record.code}_${slug}.pdf`);
  }
}
