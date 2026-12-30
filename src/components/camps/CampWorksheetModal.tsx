import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  PlusCircle,
  Printer,
  Search,
  Sparkles,
  X,
  XCircle
} from 'lucide-react';
import { ResolvedCampTopicNode } from '../../domain/services/campsCurriculumService';
import {
  CampWorksheetPdfService,
  SavedWorksheetRecord
} from '../../domain/services/campWorksheetPdfService';

interface CampWorksheetModalProps {
  readonly isOpen: boolean;
  readonly topic: ResolvedCampTopicNode | null;
  readonly availableTopics?: ReadonlyArray<ResolvedCampTopicNode>;
  readonly campName: string;
  readonly studentName?: string;
  readonly initialTab?: 'PRINT' | 'CHECK' | 'HISTORY';
  readonly initialCount?: number;
  readonly initialCheckCode?: string;
  readonly onClose: () => void;
  readonly onHistoryChanged?: () => void;
}

const PRESET_COUNTS = [5, 10, 15, 20] as const;

export const CampWorksheetModal: React.FC<CampWorksheetModalProps> = ({
  isOpen,
  topic,
  availableTopics = [],
  campName,
  studentName,
  initialTab = 'PRINT',
  initialCount = 10,
  initialCheckCode,
  onClose,
  onHistoryChanged
}) => {
  const lessonTopics = useMemo(
    () => availableTopics.filter(t => t.nodeKind !== 'GAME_LAB'),
    [availableTopics]
  );

  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    () => topic?.id || lessonTopics[0]?.id || ''
  );
  const [tab, setTab] = useState<'PRINT' | 'CHECK' | 'HISTORY'>(initialTab);
  const [count, setCount] = useState<number>(initialCount);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [lastRecord, setLastRecord] = useState<SavedWorksheetRecord | null>(null);
  const [historyNonce, setHistoryNonce] = useState<number>(0);

  // Estado del comprobador
  const [lookupCode, setLookupCode] = useState<string>(() => (initialCheckCode || '').toUpperCase());
  const [activeCheckRecord, setActiveCheckRecord] = useState<SavedWorksheetRecord | null>(() =>
    initialCheckCode ? CampWorksheetPdfService.findByCode(initialCheckCode) : null
  );
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>(() => {
    const rec = initialCheckCode ? CampWorksheetPdfService.findByCode(initialCheckCode) : null;
    return rec?.userAnswers ? { ...rec.userAnswers } : {};
  });
  const [gradedResult, setGradedResult] = useState<{
    readonly correct: number;
    readonly total: number;
    readonly pct: number;
  } | null>(() => {
    const rec = initialCheckCode ? CampWorksheetPdfService.findByCode(initialCheckCode) : null;
    if (rec && rec.lastScorePct !== undefined) {
      return {
        correct: rec.lastCorrectCount ?? 0,
        total: Math.max(1, rec.items.length),
        pct: rec.lastScorePct
      };
    }
    return null;
  });

  const activeTopic: ResolvedCampTopicNode | null = useMemo(() => {
    if (selectedTopicId && lessonTopics.length > 0) {
      return lessonTopics.find(t => t.id === selectedTopicId) || topic || lessonTopics[0] || null;
    }
    return topic || lessonTopics[0] || null;
  }, [selectedTopicId, lessonTopics, topic]);

  const allHistory = useMemo(
    () => CampWorksheetPdfService.listAllHistory(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [historyNonce, lastRecord, isOpen]
  );

  if (!isOpen) return null;

  const handleGenerateAndDownload = async () => {
    if (isGenerating || !activeTopic) return;
    setIsGenerating(true);
    try {
      const record = CampWorksheetPdfService.buildWorksheet(activeTopic, campName, count);
      await CampWorksheetPdfService.downloadWorksheetPdf(record, {
        includeAnswerKey,
        studentName
      });
      setLastRecord(record);
      setLookupCode(record.code);
      setActiveCheckRecord(record);
      setUserAnswers({});
      setGradedResult(null);
      setHistoryNonce(prev => prev + 1);
      onHistoryChanged?.();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRedownloadFromHistory = async (record: SavedWorksheetRecord) => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      await CampWorksheetPdfService.downloadWorksheetPdf(record, {
        includeAnswerKey,
        studentName
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadWorksheetCode = (codeToLoad?: string, switchToCheck: boolean = false) => {
    const code = (codeToLoad ?? lookupCode).trim().toUpperCase();
    const found = CampWorksheetPdfService.findByCode(code);
    if (!found) {
      setLookupError(
        `No encontramos el código "${code}" en este dispositivo. Genera primero una hoja o revisa tu Cuaderno.`
      );
      setActiveCheckRecord(null);
      return;
    }
    setLookupError(null);
    setLookupCode(found.code);
    setActiveCheckRecord(found);
    setUserAnswers(found.userAnswers ? { ...found.userAnswers } : {});
    setGradedResult(
      found.lastScorePct !== undefined
        ? {
            correct: found.lastCorrectCount ?? 0,
            total: Math.max(1, found.items.length),
            pct: found.lastScorePct
          }
        : null
    );
    if (switchToCheck) setTab('CHECK');
  };

  const handleGrade = () => {
    if (!activeCheckRecord) return;
    let correct = 0;
    activeCheckRecord.items.forEach(item => {
      const userVal = (userAnswers[item.number] || '').trim().toUpperCase();
      if (userVal === item.correctAnswer.trim().toUpperCase()) {
        correct += 1;
      }
    });
    const total = Math.max(1, activeCheckRecord.items.length);
    const pct = Math.round((correct / total) * 100);
    CampWorksheetPdfService.recordCheckResult(activeCheckRecord.code, correct, total, userAnswers);
    setHistoryNonce(prev => prev + 1);
    onHistoryChanged?.();
    setGradedResult({ correct, total, pct });
  };

  const content = (
    <div
      className="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[94vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Printer className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                Cuaderno de Hojas PDF • Eco-Impresión (Sin fondo negro)
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {activeTopic?.title || campName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Pestañas: Generar PDF · Comprobar · Mi Cuaderno */}
        <div className="px-3 sm:px-4 pt-2.5 pb-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setTab('PRINT')}
            className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1 transition-all ${
              tab === 'PRINT'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <Printer className="w-3.5 h-3.5 shrink-0" />
            <span>Generar PDF</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('CHECK')}
            className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1 transition-all ${
              tab === 'CHECK'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Comprobar</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('HISTORY')}
            className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-black inline-flex items-center justify-center gap-1 transition-all ${
              tab === 'HISTORY'
                ? 'bg-indigo-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>Cuaderno ({allHistory.length})</span>
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {tab === 'PRINT' && (
            <>
              {/* Selector de tema cuando se abre desde la pantalla principal */}
              {lessonTopics.length > 1 && (
                <div className="space-y-1">
                  <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Tema de la hoja de práctica:
                  </label>
                  <select
                    value={activeTopic?.id || ''}
                    onChange={e => setSelectedTopicId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs sm:text-sm font-bold text-slate-900 dark:text-white"
                  >
                    {lessonTopics.map(t => (
                      <option key={t.id} value={t.id}>
                        Paso {t.order}: {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  ¿Cuántos ejercicios quieres en tu hoja?
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {PRESET_COUNTS.map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCount(n)}
                      className={`py-2 rounded-xl font-black text-sm border-2 transition-all ${
                        count === n
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-sm'
                          : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    O escribe una cantidad personalizada (3 a 40):
                  </span>
                  <input
                    type="number"
                    min={3}
                    max={40}
                    value={count}
                    onChange={e =>
                      setCount(Math.max(3, Math.min(40, Number(e.target.value) || 5)))
                    }
                    className="w-20 px-3 py-1.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-black text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <label className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white">
                    Incluir hoja de respuestas al final
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Página aparte limpia (fondo blanco) para papás o docentes.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={includeAnswerKey}
                  onChange={e => setIncludeAnswerKey(e.target.checked)}
                  className="w-5 h-5 accent-emerald-500 rounded"
                />
              </label>

              <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300/60 dark:border-amber-800/60 space-y-1">
                <p className="text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Todas tus hojas se guardan en tu Cuaderno Historial</span>
                </p>
                <p className="text-[11px] text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
                  Puedes generar cuantas hojas nuevas quieras (ej. <strong>HOJA-4821</strong>, <strong>HOJA-7310</strong>). Cada una queda guardada en la pestaña <strong>Cuaderno</strong> para volver a imprimirla o comprobar tus respuestas después.
                </p>
              </div>

              {lastRecord && (
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-400/60 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-black text-emerald-900 dark:text-emerald-200">
                      ✅ ¡Hoja guardada y descargada! Código: {lastRecord.code}
                    </p>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                      {lastRecord.items.length} ejercicios • Guardada con sus respuestas en tu cuenta.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab('CHECK')}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black shrink-0"
                  >
                    Comprobar →
                  </button>
                </div>
              )}

              {/* Hojas anteriores generadas para este tema (siempre visibles al abrir Nueva Hoja) */}
              {(() => {
                const topicSheets = activeTopic
                  ? allHistory.filter(s => s.topicId === activeTopic.id)
                  : allHistory;
                if (topicSheets.length === 0) return null;
                return (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                      📄 Hojas anteriores de este tema ({topicSheets.length}):
                    </span>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                      {topicSheets.map(sheet => (
                        <div
                          key={sheet.code}
                          className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1.5 py-0.5 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black font-mono">
                                {sheet.code}
                              </span>
                              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                {sheet.items.length} ej.
                              </span>
                              {sheet.lastScorePct !== undefined ? (
                                <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                                  ✅ {sheet.lastScorePct}%
                                </span>
                              ) : (
                                <span className="px-1.5 py-0.5 rounded-full bg-amber-400/20 text-amber-800 dark:text-amber-200 text-[10px] font-bold">
                                  ⏳ Sin verificar
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              disabled={isGenerating}
                              onClick={() => handleRedownloadFromHistory(sheet)}
                              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-[10px] font-black text-slate-700 dark:text-slate-200"
                            >
                              PDF
                            </button>
                            <button
                              type="button"
                              onClick={() => handleLoadWorksheetCode(sheet.code, true)}
                              className="px-2 py-1 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-black"
                            >
                              Comprobar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </>
          )}

          {tab === 'CHECK' && (
            <div className="space-y-3.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={lookupCode}
                  onChange={e => setLookupCode(e.target.value.toUpperCase())}
                  placeholder="Escribe tu código (ej: HOJA-4821)"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 font-black text-sm text-slate-900 dark:text-white uppercase"
                />
                <button
                  type="button"
                  onClick={() => handleLoadWorksheetCode()}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black inline-flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Cargar</span>
                </button>
              </div>

              {allHistory.length > 0 && !activeCheckRecord && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    O toca una hoja de tu Cuaderno para comprobarla:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {allHistory.slice(0, 6).map(sheet => (
                      <button
                        key={sheet.code}
                        type="button"
                        onClick={() => handleLoadWorksheetCode(sheet.code)}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-black"
                      >
                        {sheet.code} · {sheet.topicTitle.slice(0, 22)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {lookupError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 text-xs font-bold text-rose-700 dark:text-rose-300">
                  {lookupError}
                </div>
              )}

              {activeCheckRecord && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-black text-slate-600 dark:text-slate-300">
                    <span>
                      {activeCheckRecord.code} • {activeCheckRecord.items.length} ejercicios
                    </span>
                    {gradedResult && (
                      <span
                        className={`px-2.5 py-1 rounded-full ${
                          gradedResult.pct >= 80
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        Nota: {gradedResult.correct}/{gradedResult.total} ({gradedResult.pct}%)
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {activeCheckRecord.items.map(item => {
                      const val = userAnswers[item.number] || '';
                      const isRight =
                        gradedResult !== null &&
                        val.trim().toUpperCase() === item.correctAnswer.trim().toUpperCase();
                      const isWrong = gradedResult !== null && !isRight;

                      return (
                        <div
                          key={item.number}
                          className={`p-2 rounded-xl border-2 flex flex-wrap items-center justify-between gap-2 ${
                            isRight
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400'
                              : isWrong
                                ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-400'
                                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-start gap-2 min-w-0 flex-1">
                            <span className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-800 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                              {item.number}
                            </span>
                            {item.kind === 'VERTICAL_NUMERIC' ? (
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                {item.promptPlain}
                              </span>
                            ) : (
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug">
                                {item.promptPlain || `Pregunta #${item.number}`}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            {item.kind === 'VERTICAL_NUMERIC' ? (
                              <input
                                type="text"
                                inputMode="numeric"
                                value={val}
                                onChange={e =>
                                  setUserAnswers(prev => ({
                                    ...prev,
                                    [item.number]: e.target.value
                                  }))
                                }
                                placeholder="Resp."
                                className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-black text-xs text-slate-900 dark:text-white"
                              />
                            ) : (
                              <div className="flex gap-1">
                                {['A', 'B', 'C', 'D'].map(letter => (
                                  <button
                                    key={letter}
                                    type="button"
                                    onClick={() =>
                                      setUserAnswers(prev => ({
                                        ...prev,
                                        [item.number]: letter
                                      }))
                                    }
                                    className={`w-8 h-8 rounded-lg text-xs font-black border transition-all ${
                                      val === letter
                                        ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                                    }`}
                                  >
                                    {letter}
                                  </button>
                                ))}
                              </div>
                            )}

                            {isRight && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                            {isWrong && (
                              <span className="text-[11px] font-black text-rose-600 dark:text-rose-400 inline-flex items-center gap-0.5">
                                <XCircle className="w-4 h-4 shrink-0" />
                                <span>{item.correctAnswer}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'HISTORY' && (
            <div className="space-y-2.5">
              {allHistory.length === 0 ? (
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
                  <p className="text-sm font-black text-slate-700 dark:text-slate-200">
                    📓 Tu Cuaderno de Hojas está vacío
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Genera tu primera hoja PDF y aquí quedará guardada para siempre con su código y su nota.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('PRINT')}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black inline-flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Crear mi primera hoja PDF</span>
                  </button>
                </div>
              ) : (
                allHistory.map(sheet => {
                  const dateTxt = new Date(sheet.createdAtIso).toLocaleDateString('es-BO', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  return (
                    <div
                      key={sheet.code}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black font-mono">
                            {sheet.code}
                          </span>
                          {sheet.lastScorePct !== undefined ? (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                sheet.lastScorePct >= 80
                                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                              }`}
                            >
                              ✅ Nota: {sheet.lastScorePct}% ({sheet.lastCorrectCount}/{sheet.items.length})
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                              ⏳ Pendiente de comprobar
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-black text-slate-900 dark:text-white truncate mt-1">
                          {sheet.topicTitle}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {sheet.campName} • {sheet.items.length} ej. • {dateTxt}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={isGenerating}
                          onClick={() => handleRedownloadFromHistory(sheet)}
                          className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-black inline-flex items-center gap-1"
                          title="Volver a descargar este PDF"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLoadWorksheetCode(sheet.code, true)}
                          className="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-[11px] font-black inline-flex items-center gap-1"
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>Comprobar</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 shrink-0">
          {tab === 'PRINT' && (
            <button
              type="button"
              disabled={isGenerating || !activeTopic}
              onClick={handleGenerateAndDownload}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>
                {isGenerating
                  ? 'Generando Hoja PDF...'
                  : lastRecord
                    ? `Generar OTRA hoja nueva (${count} ejercicios)`
                    : `Descargar Hoja PDF (${count} ejercicios)`}
              </span>
            </button>
          )}
          {tab === 'CHECK' && (
            <button
              type="button"
              disabled={!activeCheckRecord}
              onClick={handleGrade}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 disabled:opacity-40 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Calificar mi Hoja y guardar en Cuaderno</span>
            </button>
          )}
          {tab === 'HISTORY' && (
            <button
              type="button"
              onClick={() => setTab('PRINT')}
              className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Generar una nueva Hoja PDF</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
};
