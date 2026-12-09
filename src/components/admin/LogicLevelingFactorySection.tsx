import React, { useMemo, useState } from 'react';
import {
  Brain,
  Sparkles,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lightbulb,
  ShieldAlert,
  BookOpen,
  Award
} from 'lucide-react';
import { AdmissionExamRecord, SubjectRecord } from '../../types/adminSchema';
import {
  GeneratedLogicLevelingQuestion,
  LOGIC_LEVELING_TEMPLATES,
  LogicDifficultyMode,
  LogicLevelingGeneratorService,
  LogicLevelingTemplateId
} from '../../domain/services/logicLevelingGeneratorService';
import { LogicReasoningHelperService } from '../../domain/services/logicReasoningHelperService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { DesignTokens } from '../../styles/designTokens';

interface LogicLevelingFactorySectionProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly exams: ReadonlyArray<AdmissionExamRecord>;
  readonly onSavedToSupabase?: () => Promise<void> | void;
}

export const LogicLevelingFactorySection: React.FC<LogicLevelingFactorySectionProps> = ({
  subjects,
  exams,
  onSavedToSupabase
}) => {
  const defaultLogicSubjectId = useMemo(() => {
    const found = subjects.find(
      s =>
        s.id.toLowerCase().includes('log') ||
        s.id.toLowerCase().includes('razon') ||
        s.nombre.toLowerCase().includes('lógic') ||
        s.nombre.toLowerCase().includes('razonamiento')
    );
    return found?.id || subjects[0]?.id || 'razonamiento-logico-esfm';
  }, [subjects]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(defaultLogicSubjectId);
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [selectedTemplates, setSelectedTemplates] = useState<LogicLevelingTemplateId[]>(() =>
    LOGIC_LEVELING_TEMPLATES.map(t => t.id)
  );
  const [difficultyMode, setDifficultyMode] = useState<LogicDifficultyMode>('ESCALERA_1_5');
  const [count, setCount] = useState<number>(20);
  const [generatedBatch, setGeneratedBatch] = useState<
    ReadonlyArray<GeneratedLogicLevelingQuestion>
  >([]);
  const [isEnrichingDeepSeek, setIsEnrichingDeepSeek] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isRepairingTips, setIsRepairingTips] = useState<boolean>(false);
  const [isGeneratingUniqueTipsAi, setIsGeneratingUniqueTipsAi] = useState<boolean>(false);
  const [repairSqlOutput, setRepairSqlOutput] = useState<string>('');
  const [copiedRepairSql, setCopiedRepairSql] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ readonly ok: boolean; readonly text: string } | null>(
    null
  );

  const toggleTemplate = (id: LogicLevelingTemplateId) => {
    setSelectedTemplates(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleGeneratePreview = () => {
    setFeedback(null);
    const batch = LogicLevelingGeneratorService.generateBatch({
      subjectId: selectedSubjectId,
      templates: selectedTemplates,
      difficultyMode,
      count
    });
    setGeneratedBatch(batch);
  };

  const handleEnrichMashalDeepSeek = async () => {
    if (generatedBatch.length === 0) return;
    setIsEnrichingDeepSeek(true);
    setFeedback(null);
    const res = await LogicLevelingGeneratorService.enrichBatchMashalWithDeepSeek(generatedBatch);
    setIsEnrichingDeepSeek(false);
    setGeneratedBatch(res.questions);
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleSaveToSupabase = async () => {
    if (generatedBatch.length === 0) return;
    setIsSaving(true);
    setFeedback(null);
    const res = await LogicLevelingGeneratorService.saveBatchToSupabase(
      generatedBatch,
      selectedExamId || null
    );
    setIsSaving(false);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) {
      await onSavedToSupabase?.();
    }
  };

  const handleRepairLeakedLogicTips = async () => {
    setIsRepairingTips(true);
    setFeedback(null);
    setRepairSqlOutput('');
    setCopiedRepairSql(false);
    const res = await LogicReasoningHelperService.repairLeakedLogicTipsInSupabase();
    setIsRepairingTips(false);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.repairSql) {
      setRepairSqlOutput(res.repairSql);
    }
    if (res.ok && res.repaired > 0) {
      await onSavedToSupabase?.();
    }
  };

  const handleRegenerateUniqueTipsWithDeepSeek = async () => {
    setIsGeneratingUniqueTipsAi(true);
    setFeedback(null);
    setRepairSqlOutput('');
    setCopiedRepairSql(false);
    const res = await LogicReasoningHelperService.regenerateUniqueLogicTipsWithDeepSeek(true);
    setIsGeneratingUniqueTipsAi(false);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.repairSql) {
      setRepairSqlOutput(res.repairSql);
    }
    if (res.ok && res.updated > 0) {
      await onSavedToSupabase?.();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Encabezado */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-2`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30">
            $0 en Tokens IA · ESFM / ANAPOL / COLMIL / Aptitud
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            6 Campos Mashal + Dominó & Rotación SVG
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
            Entra en REVISION · NIVELACION
          </span>
        </div>

        <h2 className="text-xl font-black text-slate-900 dark:text-white">
          Fábrica Determinística de Razonamiento Lógico, Series y Psicotécnicos
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Genera lotes de series numéricas, alfanuméricas, analogías 3×3, psicotécnicos visuales (dominó y rotación SVG), silogismos y problemas de edades/regla inversa. Se guardan en estado <strong>REVISION</strong> y uso <strong>NIVELACION</strong>.
        </p>
      </div>

      {/* Controles de Configuración */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-4`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 block mb-1">
              Materia destino en Supabase
            </label>
            <select
              value={selectedSubjectId}
              onChange={e => setSelectedSubjectId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              {subjects.map(s => (
                <option key={s.id} value={s.id}>
                  {s.nombre} ({s.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 block mb-1">
              Examen vinculado (opcional)
            </label>
            <select
              value={selectedExamId}
              onChange={e => setSelectedExamId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="">🌐 General (Nivelación para todas las carreras)</option>
              {exams.map(ex => (
                <option key={ex.id} value={ex.id}>
                  🎯 {ex.nombre_examen}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 block mb-1">
              Nivel de Dificultad (1–5)
            </label>
            <select
              value={difficultyMode}
              onChange={e => setDifficultyMode(e.target.value as LogicDifficultyMode)}
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="ESCALERA_1_5">🪜 Escalera Adaptativa Completa (Nivel 1 → 5)</option>
              <option value="MIXTO">Mixto Nivelación (Nivel 1 y 2)</option>
              <option value="OFICIAL_3_5">Mixto Admisión Oficial (Nivel 3 a 5)</option>
              <option value="1">Solo Nivel 1 (Base)</option>
              <option value="2">Solo Nivel 2 (Intermedio Inicial)</option>
              <option value="3">Solo Nivel 3 (Estándar Admisión)</option>
              <option value="4">Solo Nivel 4 (Avanzado / Trampa)</option>
              <option value="5">Solo Nivel 5 (Reto Maestro)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 block mb-1">
              Cantidad a generar
            </label>
            <input
              type="number"
              min={1}
              max={80}
              value={count}
              onChange={e => setCount(Math.max(1, Math.min(80, Number(e.target.value) || 1)))}
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Selector de plantillas */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Plantillas de Lógica y Series ({selectedTemplates.length}/{LOGIC_LEVELING_TEMPLATES.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedTemplates(
                  selectedTemplates.length === LOGIC_LEVELING_TEMPLATES.length
                    ? []
                    : LOGIC_LEVELING_TEMPLATES.map(t => t.id)
                )
              }
              className="text-[11px] font-extrabold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              {selectedTemplates.length === LOGIC_LEVELING_TEMPLATES.length
                ? 'Desmarcar todas'
                : 'Seleccionar todas'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {LOGIC_LEVELING_TEMPLATES.map(tpl => {
              const active = selectedTemplates.includes(tpl.id);
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => toggleTemplate(tpl.id)}
                  className={`text-left p-3 rounded-2xl border transition-all ${
                    active
                      ? 'bg-violet-500/10 border-violet-500/40 text-slate-900 dark:text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="text-[10px] font-black uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {tpl.area}
                  </div>
                  <div className="text-xs font-bold mt-0.5">{tpl.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleGeneratePreview}
            disabled={selectedTemplates.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
          >
            <Brain className="w-4 h-4" />
            Generar Lote Lógica + Series ($0 Tokens)
          </button>

          {generatedBatch.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleEnrichMashalDeepSeek}
                disabled={isEnrichingDeepSeek || isSaving}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
              >
                {isEnrichingDeepSeek ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                Enriquecer Mashal con DeepSeek (Opcional)
              </button>

              <button
                type="button"
                onClick={handleSaveToSupabase}
                disabled={isSaving || isEnrichingDeepSeek}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UploadCloud className="w-4 h-4" />
                )}
                Guardar {generatedBatch.length} en Supabase (REVISION)
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleRepairLeakedLogicTips}
            disabled={isRepairingTips || isGeneratingUniqueTipsAi || isSaving || isEnrichingDeepSeek}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-50 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-black transition-colors"
            title="Audita en Supabase todas las preguntas de Razonamiento Lógico y corrige automáticamente cualquier tip de Comprensión Lectora filtrado ($0 tokens)"
          >
            {isRepairingTips ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldAlert className="w-4 h-4" />
            )}
            Reparar Tips Rápido ($0)
          </button>

          <button
            type="button"
            onClick={handleRegenerateUniqueTipsWithDeepSeek}
            disabled={isGeneratingUniqueTipsAi || isRepairingTips || isSaving || isEnrichingDeepSeek}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
            title="Usa DeepSeek para redactar un Tip de Examen (<60s) ÚNICO y ESPECÍFICO para cada pregunta de Razonamiento Lógico con tip equivocado o genérico, lo guarda en Supabase y genera el SQL"
          >
            {isGeneratingUniqueTipsAi ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {isGeneratingUniqueTipsAi
              ? 'Creando tips únicos con DeepSeek...'
              : 'Crear Tip Único por Pregunta (DeepSeek IA)'}
          </button>
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-2xl border flex items-center gap-2 text-xs font-bold ${
              feedback.ok
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {repairSqlOutput && (
          <div className="rounded-2xl border border-amber-500/35 bg-slate-950 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                SQL de Reparación (ejecutar en Supabase → SQL Editor)
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(repairSqlOutput);
                  setCopiedRepairSql(true);
                  setTimeout(() => setCopiedRepairSql(false), 2500);
                }}
                className="px-3 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[11px] font-black transition-colors"
              >
                {copiedRepairSql ? '✓ SQL Copiado' : 'Copiar SQL'}
              </button>
            </div>
            <textarea
              readOnly
              rows={8}
              value={repairSqlOutput}
              className="w-full rounded-xl bg-slate-900 border border-slate-800 p-2.5 text-[11px] font-mono text-emerald-300 focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Vista previa del lote generado */}
      {generatedBatch.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
              Vista Previa del Lote de Lógica y Series ({generatedBatch.length} reactivos)
            </h3>
            <span className="text-[11px] font-bold text-slate-500">
              Renderizado en tiempo real con KaTeX + SVG Psicotécnico
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {generatedBatch.slice(0, 12).map((q, index) => (
              <div
                key={q.id}
                className={`${DesignTokens.surface.card} rounded-3xl p-4 space-y-3`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                    #{index + 1} · {q.area} · Dif {q.difficultyLevel}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    {q.subtopicName}
                  </span>
                </div>

                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  <MathRenderer text={q.questionLatex} />
                </div>

                {q.diagramImageUrl && (
                  <div className="max-w-[260px] mx-auto">
                    <QuestionDiagramImage src={q.diagramImageUrl} alt={q.subtopicName} />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map(opt => (
                    <div
                      key={opt.id}
                      className={`p-2.5 rounded-xl border text-xs ${
                        opt.isCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-900 dark:text-emerald-100 font-bold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <span className="font-black">{opt.label})</span>
                        <MathRenderer text={opt.textLatex} />
                      </div>
                      {!opt.isCorrect && (
                        <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-1">
                          Trampa: {opt.cognitiveTrapType}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Resumen Mashal */}
                <div className="grid grid-cols-1 gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px]">
                  <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Trampa:</strong> {q.trapAnalysis}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Mashal:</strong> {q.mashalAnalogy}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                    <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Regla de Oro:</strong> <MathRenderer text={q.goldenRule} className="inline" />
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                    <Lightbulb className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
                    <span>
                      <strong>Pista 90s:</strong> <MathRenderer text={q.lifelineHint} className="inline" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {generatedBatch.length > 12 && (
            <p className="text-center text-xs font-bold text-slate-500">
              Mostrando 12 de {generatedBatch.length} preguntas generadas. Al guardar se subirán las {generatedBatch.length} completas a Supabase.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
