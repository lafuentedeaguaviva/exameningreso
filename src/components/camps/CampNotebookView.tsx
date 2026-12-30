import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileText,
  Filter,
  PenLine,
  PlusCircle,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
  XCircle
} from 'lucide-react';
import { ResolvedCampTopicNode } from '../../domain/services/campsCurriculumService';
import {
  CampWorksheetPdfService,
  SavedWorksheetRecord
} from '../../domain/services/campWorksheetPdfService';

interface CampNotebookViewProps {
  readonly campName: string;
  readonly studentName?: string;
  readonly topics: ReadonlyArray<ResolvedCampTopicNode>;
  readonly refreshNonce?: number;
  readonly initialSelectedCode?: string | null;
  readonly onHistoryChanged: () => void;
  readonly onGoToPath: () => void;
}

type StatusFilter = 'ALL' | 'PENDING' | 'GRADED';
type ScopeFilter = 'CURRENT_CAMP' | 'ALL_CAMPS';

const PRESET_COUNTS = [5, 10, 15, 20] as const;

export const CampNotebookView: React.FC<CampNotebookViewProps> = ({
  campName,
  studentName,
  topics,
  refreshNonce = 0,
  initialSelectedCode = null,
  onHistoryChanged,
  onGoToPath
}) => {
  const lessonTopics = useMemo(
    () => topics.filter(t => t.nodeKind !== 'GAME_LAB'),
    [topics]
  );

  const [historyNonce, setHistoryNonce] = useState<number>(0);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('ALL_CAMPS');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  // Estado del generador rápido de hoja
  const [newTopicId, setNewTopicId] = useState<string>(() => lessonTopics[0]?.id || '');
  const [newCount, setNewCount] = useState<number>(10);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Hoja abierta en el cuaderno interactivo / verificador
  const [selectedCode, setSelectedCode] = useState<string | null>(initialSelectedCode);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>(() => {
    if (!initialSelectedCode) return {};
    const rec = CampWorksheetPdfService.findByCode(initialSelectedCode);
    return rec?.userAnswers ? { ...rec.userAnswers } : {};
  });
  const [isReviewMode, setIsReviewMode] = useState<boolean>(() => {
    if (!initialSelectedCode) return false;
    const rec = CampWorksheetPdfService.findByCode(initialSelectedCode);
    return rec?.lastScorePct !== undefined;
  });
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);

  const allWorksheets = useMemo(
    () => CampWorksheetPdfService.listAllHistory(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [historyNonce, refreshNonce]
  );

  const activeSheet: SavedWorksheetRecord | null = useMemo(() => {
    if (!selectedCode) return null;
    return allWorksheets.find(w => w.code.toUpperCase() === selectedCode.toUpperCase()) || null;
  }, [allWorksheets, selectedCode]);

  const filteredWorksheets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allWorksheets.filter(sheet => {
      if (scopeFilter === 'CURRENT_CAMP' && sheet.campName !== campName) return false;
      if (statusFilter === 'PENDING' && sheet.lastScorePct !== undefined) return false;
      if (statusFilter === 'GRADED' && sheet.lastScorePct === undefined) return false;
      if (q) {
        const matchCode = sheet.code.toLowerCase().includes(q);
        const matchTopic = sheet.topicTitle.toLowerCase().includes(q);
        const matchCamp = sheet.campName.toLowerCase().includes(q);
        if (!matchCode && !matchTopic && !matchCamp) return false;
      }
      return true;
    });
  }, [allWorksheets, scopeFilter, campName, statusFilter, searchQuery]);

  const pendingSheets = useMemo(
    () => filteredWorksheets.filter(s => s.lastScorePct === undefined),
    [filteredWorksheets]
  );

  const gradedSheets = useMemo(
    () => filteredWorksheets.filter(s => s.lastScorePct !== undefined),
    [filteredWorksheets]
  );

  const totalPendingGlobal = useMemo(
    () => allWorksheets.filter(s => s.lastScorePct === undefined).length,
    [allWorksheets]
  );

  const totalGradedGlobal = allWorksheets.length - totalPendingGlobal;

  const openSheet = (sheet: SavedWorksheetRecord, startFresh: boolean = false) => {
    setSelectedCode(sheet.code);
    if (startFresh) {
      setUserAnswers({});
      setIsReviewMode(false);
    } else {
      setUserAnswers(sheet.userAnswers ? { ...sheet.userAnswers } : {});
      setIsReviewMode(sheet.lastScorePct !== undefined);
    }
    setShowCreateForm(false);
  };

  const handleCreateSheet = async (alsoDownloadPdf: boolean) => {
    const topic = lessonTopics.find(t => t.id === newTopicId) || lessonTopics[0];
    if (!topic) return;
    setIsGeneratingPdf(true);
    try {
      const record = CampWorksheetPdfService.buildWorksheet(topic, campName, newCount);
      if (alsoDownloadPdf) {
        await CampWorksheetPdfService.downloadWorksheetPdf(record, {
          includeAnswerKey,
          studentName
        });
      }
      setHistoryNonce(prev => prev + 1);
      onHistoryChanged();
      setShowCreateForm(false);
      openSheet(record, true);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadPdf = async (sheet: SavedWorksheetRecord) => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await CampWorksheetPdfService.downloadWorksheetPdf(sheet, {
        includeAnswerKey,
        studentName
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleGradeActiveSheet = () => {
    if (!activeSheet) return;
    let correct = 0;
    activeSheet.items.forEach(item => {
      const val = (userAnswers[item.number] || '').trim().toUpperCase();
      if (val === item.correctAnswer.trim().toUpperCase()) {
        correct += 1;
      }
    });
    const total = Math.max(1, activeSheet.items.length);
    CampWorksheetPdfService.recordCheckResult(activeSheet.code, correct, total, userAnswers);
    setIsReviewMode(true);
    setHistoryNonce(prev => prev + 1);
    onHistoryChanged();
  };

  const handleDeleteSheet = (code: string) => {
    CampWorksheetPdfService.deleteWorksheet(code);
    if (selectedCode?.toUpperCase() === code.toUpperCase()) {
      setSelectedCode(null);
      setUserAnswers({});
      setIsReviewMode(false);
    }
    setConfirmDeleteCode(null);
    setHistoryNonce(prev => prev + 1);
    onHistoryChanged();
  };

  const answeredCount = activeSheet
    ? activeSheet.items.filter(it => (userAnswers[it.number] || '').trim().length > 0).length
    : 0;

  // =========================================================================
  // VISTA DETALLE: RESOLVER / VERIFICAR / REVISAR UNA HOJA DEL CUADERNO
  // =========================================================================
  if (activeSheet) {
    const scorePct = activeSheet.lastScorePct;
    const correctCount = activeSheet.lastCorrectCount ?? 0;

    return (
      <div className="space-y-4 animate-fadeIn">
        {/* Cabecera de la hoja activa */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSelectedCode(null)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black inline-flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al Cuaderno</span>
            </button>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                disabled={isGeneratingPdf}
                onClick={() => handleDownloadPdf(activeSheet)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isGeneratingPdf ? 'Generando...' : 'Descargar PDF'}</span>
              </button>
              {isReviewMode && (
                <button
                  type="button"
                  onClick={() => {
                    setUserAnswers({});
                    setIsReviewMode(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-400/60 text-amber-900 dark:text-amber-200 text-xs font-black inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reintentar hoja</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[11px] font-black font-mono">
                  {activeSheet.code}
                </span>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {activeSheet.campName} • {activeSheet.items.length} ejercicios
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                {activeSheet.topicTitle}
              </h2>
            </div>

            {isReviewMode && scorePct !== undefined ? (
              <div
                className={`px-3.5 py-2 rounded-2xl border-2 text-right ${
                  scorePct >= 80
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 text-amber-900 dark:text-amber-200'
                }`}
              >
                <span className="text-[10px] font-black uppercase block">Nota guardada</span>
                <span className="text-lg font-black">
                  {scorePct}% ({correctCount}/{activeSheet.items.length})
                </span>
              </div>
            ) : (
              <div className="px-3 py-1.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-black">
                Respondidos: {answeredCount}/{activeSheet.items.length}
              </div>
            )}
          </div>

          {!isReviewMode && (
            <p className="text-xs text-slate-600 dark:text-slate-300">
              ✏️ Resuelve directamente aquí o pasa las respuestas de tu hoja impresa y presiona{' '}
              <strong>Calificar y guardar</strong>. Tus respuestas quedarán guardadas para revisarlas cuando vuelvas.
            </p>
          )}
        </div>

        {/* Lista de ejercicios de la hoja */}
        <div className="space-y-2.5">
          {activeSheet.items.map(item => {
            const val = userAnswers[item.number] || '';
            const isRight =
              isReviewMode &&
              val.trim().toUpperCase() === item.correctAnswer.trim().toUpperCase();
            const isWrong = isReviewMode && !isRight;

            return (
              <div
                key={item.number}
                className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all space-y-2.5 ${
                  isRight
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-400'
                    : isWrong
                      ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-400'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <span className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 text-slate-700 dark:text-slate-200">
                      {item.number}
                    </span>

                    {item.kind === 'VERTICAL_NUMERIC' ? (
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-base font-black text-slate-900 dark:text-white">
                          {item.promptPlain}
                        </div>
                        <input
                          type="text"
                          inputMode="numeric"
                          disabled={isReviewMode}
                          value={val}
                          onChange={e =>
                            setUserAnswers(prev => ({
                              ...prev,
                              [item.number]: e.target.value
                            }))
                          }
                          placeholder="Tu respuesta"
                          className="w-32 px-3 py-2 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-mono font-black text-base text-slate-900 dark:text-white disabled:opacity-80"
                        />
                      </div>
                    ) : (
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                            {item.promptPlain || `Pregunta #${item.number}`}
                          </p>
                          {(item.audioTextEn || item.audioTextHe) && (
                            <button
                              type="button"
                              onClick={() => {
                                if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
                                window.speechSynthesis.cancel();
                                const utter = new SpeechSynthesisUtterance(
                                  item.audioTextEn || item.audioTextHe || ''
                                );
                                utter.lang = item.audioTextEn ? 'en-US' : 'he-IL';
                                utter.rate = 0.88;
                                window.speechSynthesis.speak(utter);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-400/50 text-sky-700 dark:text-sky-300 text-[11px] font-black inline-flex items-center gap-1 shrink-0 hover:bg-sky-500/25 transition-colors"
                              title="Escuchar pronunciación"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Audio</span>
                            </button>
                          )}
                        </div>
                        {item.options && item.options.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {item.options.map(opt => {
                              const picked = val === opt.label;
                              const isCorrectOpt =
                                opt.label.toUpperCase() === item.correctAnswer.trim().toUpperCase();
                              let optClass =
                                'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-400';
                              if (isReviewMode) {
                                if (isCorrectOpt) {
                                  optClass =
                                    'bg-emerald-500/20 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-black';
                                } else if (picked) {
                                  optClass =
                                    'bg-rose-500/20 border-rose-500 text-rose-950 dark:text-rose-200 font-black';
                                } else {
                                  optClass =
                                    'bg-slate-50/50 dark:bg-slate-950/50 border-slate-200/70 dark:border-slate-800/70 opacity-60';
                                }
                              } else if (picked) {
                                optClass =
                                  'bg-emerald-500 text-slate-950 border-emerald-500 font-black shadow-xs';
                              }

                              return (
                                <button
                                  key={opt.label}
                                  type="button"
                                  disabled={isReviewMode}
                                  onClick={() =>
                                    setUserAnswers(prev => ({
                                      ...prev,
                                      [item.number]: opt.label
                                    }))
                                  }
                                  className={`px-3 py-2 rounded-xl border-2 text-left text-xs font-semibold flex items-start gap-2 transition-all ${optClass}`}
                                >
                                  <span className="font-black shrink-0">{opt.label})</span>
                                  <span className="leading-snug break-words">{opt.textPlain}</span>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex gap-1.5">
                            {['A', 'B', 'C', 'D'].map(letter => (
                              <button
                                key={letter}
                                type="button"
                                disabled={isReviewMode}
                                onClick={() =>
                                  setUserAnswers(prev => ({
                                    ...prev,
                                    [item.number]: letter
                                  }))
                                }
                                className={`w-9 h-9 rounded-xl text-xs font-black border-2 ${
                                  val === letter
                                    ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                                    : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                                }`}
                              >
                                {letter}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {isRight && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />}
                  {isWrong && <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-1" />}
                </div>

                {isWrong && (
                  <div className="pl-9 text-xs font-bold text-rose-700 dark:text-rose-300">
                    Tu respuesta: <span className="underline">{val || 'Sin responder'}</span> ·
                    Correcta: <strong className="text-emerald-700 dark:text-emerald-300">{item.correctDisplay}</strong>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Barra de acción inferior */}
        {!isReviewMode && (
          <div className="sticky bottom-20 lg:bottom-4 z-20 p-3 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-400/60 shadow-xl flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black text-slate-700 dark:text-slate-200">
              {answeredCount} de {activeSheet.items.length} respondidos
            </span>
            <button
              type="button"
              onClick={handleGradeActiveSheet}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-2 shadow-md"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Calificar y guardar en Cuaderno</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VISTA PRINCIPAL DEL CUADERNO: PENDIENTES + CALIFICADAS + CREAR NUEVA
  // =========================================================================
  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Cabecera Cuaderno */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500/15 via-emerald-500/10 to-teal-500/15 border-2 border-amber-400/50 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 block">
              📓 Tu Cuaderno Digital e Imprimible
            </span>
            <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              Mi Cuaderno de Ejercicios
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Todas tus hojas quedan guardadas aquí para resolverlas, imprimirlas o verificarlas al día siguiente sin repetir la lección.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateForm(prev => !prev)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-md shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{showCreateForm ? 'Cerrar creador' : 'Nueva Hoja de Ejercicios'}</span>
          </button>
        </div>

        {/* KPIs rápidos del Cuaderno */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-amber-300/70 dark:border-amber-800/70 text-center">
            <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 block">
              ⏳ Pendientes
            </span>
            <strong className="text-lg font-black text-slate-900 dark:text-white">
              {totalPendingGlobal}
            </strong>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-emerald-300/70 dark:border-emerald-800/70 text-center">
            <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
              ✅ Calificadas
            </span>
            <strong className="text-lg font-black text-slate-900 dark:text-white">
              {totalGradedGlobal}
            </strong>
          </div>
          <div className="p-2.5 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 text-center">
            <span className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 block">
              📄 Total Hojas
            </span>
            <strong className="text-lg font-black text-slate-900 dark:text-white">
              {allWorksheets.length}
            </strong>
          </div>
        </div>
      </div>

      {/* Formulario colapsable para crear nueva hoja */}
      {showCreateForm && (
        <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-emerald-400/70 space-y-3.5 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <h2 className="text-sm font-black text-slate-900 dark:text-white">
              Crear nueva hoja de práctica ({campName})
            </h2>
          </div>

          {lessonTopics.length > 0 && (
            <div className="space-y-1">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
                Elige el tema:
              </label>
              <select
                value={newTopicId}
                onChange={e => setNewTopicId(e.target.value)}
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

          <div className="space-y-1.5">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
              Cantidad de ejercicios:
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_COUNTS.map(n => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNewCount(n)}
                  className={`px-4 py-2 rounded-xl font-black text-xs border-2 transition-all ${
                    newCount === n
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {n} ej.
                </button>
              ))}
              <input
                type="number"
                min={3}
                max={40}
                value={newCount}
                onChange={e =>
                  setNewCount(Math.max(3, Math.min(40, Number(e.target.value) || 5)))
                }
                className="w-20 px-2.5 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-center font-black text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={e => setIncludeAnswerKey(e.target.checked)}
              className="w-4 h-4 accent-emerald-500 rounded"
            />
            <span>Incluir hoja de respuestas al descargar PDF (para papás/docente)</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              disabled={isGeneratingPdf}
              onClick={() => handleCreateSheet(false)}
              className="py-3 px-4 rounded-xl bg-indigo-500 hover:brightness-105 text-white font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <PenLine className="w-4 h-4" />
              <span>Resolver ahora en pantalla</span>
            </button>
            <button
              type="button"
              disabled={isGeneratingPdf}
              onClick={() => handleCreateSheet(true)}
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              <span>{isGeneratingPdf ? 'Generando PDF...' : 'Crear y Descargar PDF'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar por código (HOJA-4821) o tema..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Filter className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          {(
            [
              { id: 'ALL', label: 'Todas' },
              { id: 'PENDING', label: '⏳ Pendientes' },
              { id: 'GRADED', label: '✅ Calificadas' }
            ] as const
          ).map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black transition-all ${
                statusFilter === f.id
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              setScopeFilter(prev => (prev === 'CURRENT_CAMP' ? 'ALL_CAMPS' : 'CURRENT_CAMP'))
            }
            className="px-2.5 py-1.5 rounded-xl text-[11px] font-black bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/30"
          >
            {scopeFilter === 'CURRENT_CAMP' ? 'Solo este campamento' : 'Todos los campamentos'}
          </button>
        </div>
      </div>

      {/* Estado vacío */}
      {filteredWorksheets.length === 0 ? (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
          <BookOpen className="w-9 h-9 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
              {allWorksheets.length === 0
                ? 'Tu Cuaderno aún está vacío'
                : 'No hay hojas con ese filtro'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {allWorksheets.length === 0
                ? 'Crea tu primera hoja de ejercicios para practicar en pantalla o imprimir en papel. Quedará guardada aquí para verificarla cuando vuelvas.'
                : 'Prueba cambiando el filtro a "Todos los campamentos" o crea una hoja nueva.'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black inline-flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Crear Hoja de Ejercicios</span>
            </button>
            {scopeFilter === 'CURRENT_CAMP' && allWorksheets.length > 0 && (
              <button
                type="button"
                onClick={() => setScopeFilter('ALL_CAMPS')}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black"
              >
                Ver todos los campamentos
              </button>
            )}
            <button
              type="button"
              onClick={onGoToPath}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-black"
            >
              Ir a mis pasos
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* SECCIÓN 1: PENDIENTES POR RESOLVER / VERIFICAR */}
          {pendingSheets.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Clock className="w-4 h-4 text-amber-500" />
                <h2 className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Pendientes por resolver o verificar ({pendingSheets.length})
                </h2>
              </div>
              <div className="space-y-2">
                {pendingSheets.map(sheet => {
                  const dateTxt = new Date(sheet.createdAtIso).toLocaleDateString('es-BO', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  return (
                    <div
                      key={sheet.code}
                      className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border-2 border-amber-400/80 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black font-mono">
                            {sheet.code}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-amber-400/30 text-amber-950 dark:text-amber-200 text-[10px] font-black">
                            ⏳ Lista para verificar
                          </span>
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white truncate">
                          {sheet.topicTitle}
                        </h3>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          {sheet.campName} • {sheet.items.length} ejercicios • {dateTxt}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openSheet(sheet)}
                          className="px-3.5 py-2 rounded-xl bg-amber-400 hover:brightness-105 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 shadow-xs"
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>Resolver / Verificar</span>
                        </button>
                        <button
                          type="button"
                          disabled={isGeneratingPdf}
                          onClick={() => handleDownloadPdf(sheet)}
                          className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                          title="Descargar PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        {confirmDeleteCode === sheet.code ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteSheet(sheet.code)}
                            className="px-2.5 py-2 rounded-xl bg-rose-500 text-white text-[11px] font-black"
                          >
                            Confirmar
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCode(sheet.code)}
                            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-500"
                            title="Eliminar hoja"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECCIÓN 2: HOJAS CALIFICADAS */}
          {gradedSheets.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <FileText className="w-4 h-4 text-emerald-500" />
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Hojas calificadas ({gradedSheets.length})
                </h2>
              </div>
              <div className="space-y-2">
                {gradedSheets.map(sheet => {
                  const dateTxt = new Date(
                    sheet.lastCheckedAtIso || sheet.createdAtIso
                  ).toLocaleDateString('es-BO', {
                    day: '2-digit',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  const pct = sheet.lastScorePct ?? 0;
                  return (
                    <div
                      key={sheet.code}
                      className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[10px] font-black font-mono">
                            {sheet.code}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              pct >= 80
                                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            ✅ {pct}% ({sheet.lastCorrectCount ?? 0}/{sheet.items.length})
                          </span>
                          {sheet.userAnswers && (
                            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                              • Respuestas guardadas
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white truncate">
                          {sheet.topicTitle}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {sheet.campName} • {sheet.items.length} ej. • {dateTxt}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openSheet(sheet)}
                          className="px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-800 dark:text-emerald-200 text-xs font-black inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Revisar</span>
                        </button>
                        <button
                          type="button"
                          disabled={isGeneratingPdf}
                          onClick={() => handleDownloadPdf(sheet)}
                          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                          title="Descargar PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        {confirmDeleteCode === sheet.code ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteSheet(sheet.code)}
                            className="px-2.5 py-2 rounded-xl bg-rose-500 text-white text-[11px] font-black"
                          >
                            Confirmar
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCode(sheet.code)}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-500"
                            title="Eliminar hoja"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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
    </div>
  );
};
