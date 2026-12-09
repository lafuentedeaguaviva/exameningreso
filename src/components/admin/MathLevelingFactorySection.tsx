import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lightbulb,
  ShieldAlert,
  BookOpen,
  Compass,
  Award
} from 'lucide-react';
import { AdmissionExamRecord, SubjectRecord } from '../../types/adminSchema';
import {
  GeneratedMathLevelingQuestion,
  MATH_LEVELING_TEMPLATES,
  MathLevelingGeneratorService,
  MathLevelingTemplateId
} from '../../domain/services/mathLevelingGeneratorService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { DesignTokens } from '../../styles/designTokens';

interface MathLevelingFactorySectionProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly exams: ReadonlyArray<AdmissionExamRecord>;
  readonly onSavedToSupabase?: () => Promise<void> | void;
}

export const MathLevelingFactorySection: React.FC<MathLevelingFactorySectionProps> = ({
  subjects,
  exams,
  onSavedToSupabase
}) => {
  const defaultMathSubjectId = useMemo(() => {
    const found = subjects.find(
      s =>
        s.id.toLowerCase().includes('mat') ||
        s.nombre.toLowerCase().includes('matem') ||
        s.id.toLowerCase().includes('razonamiento_logico')
    );
    return found?.id || subjects[0]?.id || 'matematicas';
  }, [subjects]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(defaultMathSubjectId);
  const [selectedExamId, setSelectedExamId] = useState<string>(''); // vacío = General / Nivelación compartida
  const [selectedTemplates, setSelectedTemplates] = useState<MathLevelingTemplateId[]>(() =>
    MATH_LEVELING_TEMPLATES.map(t => t.id)
  );
  const [difficultyMode, setDifficultyMode] = useState<
    '1' | '2' | '3' | '4' | '5' | 'MIXTO' | 'OFICIAL_3_5' | 'ESCALERA_1_5'
  >('ESCALERA_1_5');
  const [count, setCount] = useState<number>(20);
  const [generatedBatch, setGeneratedBatch] = useState<
    ReadonlyArray<GeneratedMathLevelingQuestion>
  >([]);
  const [isEnrichingDeepSeek, setIsEnrichingDeepSeek] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ readonly ok: boolean; readonly text: string } | null>(
    null
  );

  const toggleTemplate = (id: MathLevelingTemplateId) => {
    setSelectedTemplates(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleGeneratePreview = () => {
    setFeedback(null);
    const batch = MathLevelingGeneratorService.generateBatch({
      subjectId: selectedSubjectId,
      templateIds: selectedTemplates,
      difficultyMode,
      count
    });
    setGeneratedBatch(batch);
  };

  const handleEnrichMashalDeepSeek = async () => {
    if (generatedBatch.length === 0) return;
    setIsEnrichingDeepSeek(true);
    setFeedback(null);
    const res = await MathLevelingGeneratorService.enrichBatchMashalWithDeepSeek(generatedBatch);
    setIsEnrichingDeepSeek(false);
    setGeneratedBatch(res.questions);
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleSaveToSupabase = async () => {
    if (generatedBatch.length === 0) return;
    setIsSaving(true);
    setFeedback(null);
    const res = await MathLevelingGeneratorService.persistBatchToSupabase(
      generatedBatch,
      selectedExamId || null
    );
    setIsSaving(false);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) {
      await onSavedToSupabase?.();
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Encabezado */}
      <div className={`${DesignTokens.surface.card} rounded-3xl p-5 space-y-2`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
            $0 en Tokens IA · 100% Precisión Matemática
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            6 Campos Mashal Incluidos
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
            Entra en REVISION · NIVELACION
          </span>
        </div>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">
          Fábrica Determinística de Nivelación Matemática (Álgebra, Trigonometría y Geometría)
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Genera lotes de ejercicios de Dificultad 1 y 2 en LaTeX con respuesta exacta, distractores con trampas cognitivas y los 6 campos del Método Mashal. Se guardan en estado <strong>REVISION</strong> y uso <strong>NIVELACION</strong> para que el Revisor los apruebe sin contaminar los Simuladores Oficiales.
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
              onChange={e =>
                setDifficultyMode(
                  e.target.value as
                    | '1'
                    | '2'
                    | '3'
                    | '4'
                    | '5'
                    | 'MIXTO'
                    | 'OFICIAL_3_5'
                    | 'ESCALERA_1_5'
                )
              }
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="ESCALERA_1_5">🪜 Escalera Adaptativa Completa (Nivel 1 → 5)</option>
              <option value="MIXTO">🌱 Mixto Nivelación (Nivel 1 y 2)</option>
              <option value="OFICIAL_3_5">🎯 Mixto Admisión Oficial (Nivel 3 a 5)</option>
              <option value="1">Nivel 1 — Base absoluta</option>
              <option value="2">Nivel 2 — Intermedio Inicial</option>
              <option value="3">Nivel 3 — Estándar Admisión</option>
              <option value="4">Nivel 4 — Avanzado / Trampa</option>
              <option value="5">Nivel 5 — Reto Maestro</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 block mb-1">
              Cantidad a generar
            </label>
            <select
              value={count}
              onChange={e => setCount(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value={10}>10 preguntas</option>
              <option value={20}>20 preguntas</option>
              <option value={40}>40 preguntas</option>
              <option value={60}>60 preguntas</option>
            </select>
          </div>
        </div>

        {/* Selección de plantillas por área */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              Temas incluidos ({selectedTemplates.length}/{MATH_LEVELING_TEMPLATES.length})
            </span>
            <div className="flex items-center gap-2 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setSelectedTemplates(MATH_LEVELING_TEMPLATES.map(t => t.id))}
                className="text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                Seleccionar todos
              </button>
              <button
                type="button"
                onClick={() => setSelectedTemplates([])}
                className="text-slate-500 hover:underline"
              >
                Limpiar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {MATH_LEVELING_TEMPLATES.map(tpl => {
              const checked = selectedTemplates.includes(tpl.id);
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => toggleTemplate(tpl.id)}
                  className={`p-2.5 rounded-2xl border text-left text-xs font-bold transition-all ${
                    checked
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-900 dark:text-cyan-200'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider block opacity-75">
                    {tpl.area}
                  </span>
                  <span className="truncate block">{tpl.label.replace(/^[^·]+·\s*/, '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleGeneratePreview}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black inline-flex items-center gap-2 ${DesignTokens.button.primaryCyan}`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Generar Lote con Mashal ($0)</span>
          </button>

          {generatedBatch.length > 0 && (
            <>
              <button
                type="button"
                disabled={isEnrichingDeepSeek || isSaving}
                onClick={handleEnrichMashalDeepSeek}
                className="px-4 py-2.5 rounded-2xl bg-violet-500/15 hover:bg-violet-500/25 border border-violet-500/40 text-violet-800 dark:text-violet-200 text-xs font-black inline-flex items-center gap-2 disabled:opacity-60"
              >
                {isEnrichingDeepSeek ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Lightbulb className="w-4 h-4" />
                )}
                <span>Enriquecer Mashal con DeepSeek (Opcional)</span>
              </button>

              <button
                type="button"
                disabled={isSaving || isEnrichingDeepSeek}
                onClick={handleSaveToSupabase}
                className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black inline-flex items-center gap-2 shadow-sm disabled:opacity-60"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UploadCloud className="w-4 h-4" />
                )}
                <span>Guardar {generatedBatch.length} en Supabase (REVISION · NIVELACION)</span>
              </button>
            </>
          )}
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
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
      </div>

      {/* Vista Previa de Preguntas Generadas con LaTeX y 6 Campos Mashal */}
      {generatedBatch.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">
            Vista previa generada ({generatedBatch.length} ejercicios listos para guardar en REVISION)
          </h3>

          <div className="space-y-3 max-h-[650px] overflow-y-auto pr-1">
            {generatedBatch.slice(0, 15).map((q, idx) => (
              <div
                key={q.id}
                className={`${DesignTokens.surface.card} rounded-3xl p-4 sm:p-5 space-y-3`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[10px] font-black">
                      #{idx + 1}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-black">
                      {q.area} · {q.topicName}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                      🌱 NIVELACION · Dif. {q.difficultyLevel}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{q.conceptFamilyId}</span>
                </div>

                <div className="text-sm text-slate-900 dark:text-white font-semibold space-y-2.5">
                  <MathRenderer text={q.questionLatex} />
                  {q.diagramImageUrl && (
                    <div className="flex justify-center">
                      <QuestionDiagramImage
                        src={q.diagramImageUrl}
                        alt={`Diagrama de ${q.topicName}`}
                        className="max-h-48 w-auto rounded-2xl bg-white p-1.5 border border-slate-200 dark:border-slate-700 shadow-xs"
                        showRecipeBadge
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map(opt => (
                    <div
                      key={opt.id}
                      className={`p-2.5 rounded-xl border text-xs ${
                        opt.isCorrect
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-900 dark:text-emerald-200 font-bold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5">
                          <strong>{opt.label})</strong>
                          <MathRenderer text={opt.textLatex} />
                        </span>
                        <span className="text-[9px] font-black uppercase opacity-75">
                          {opt.cognitiveTrapType}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 6 Campos Mashal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-900 dark:text-amber-200 space-y-0.5">
                    <strong className="flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5" /> Analogía Mashal:
                    </strong>
                    <p>{q.mashalAnalogy}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 space-y-0.5">
                    <strong className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> Regla de Oro:
                    </strong>
                    <MathRenderer text={q.goldenRule} />
                  </div>
                  <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-900 dark:text-rose-200 space-y-0.5">
                    <strong className="flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" /> Análisis de Trampa:
                    </strong>
                    <MathRenderer text={q.trapAnalysis} />
                  </div>
                  <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-900 dark:text-violet-200 space-y-0.5">
                    <strong className="flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5" /> Pista Salvavidas & Tip:
                    </strong>
                    <MathRenderer text={`${q.lifelineHint} · Tip: ${q.examTip}`} />
                  </div>
                  <div className="md:col-span-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 space-y-0.5">
                    <strong className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-500" /> Solución Paso a Paso:
                    </strong>
                    <MathRenderer text={q.stepByStepSolution} />
                  </div>
                </div>
              </div>
            ))}
            {generatedBatch.length > 15 && (
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Mostrando las primeras 15 de {generatedBatch.length} preguntas generadas. Todas se guardarán al presionar Guardar en Supabase.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
