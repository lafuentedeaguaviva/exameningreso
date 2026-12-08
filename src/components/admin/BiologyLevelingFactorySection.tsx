import React, { useMemo, useState } from 'react';
import {
  Dna,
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
  BIOLOGY_LEVELING_TEMPLATES,
  BiologyDifficultyMode,
  BiologyLevelingGeneratorService,
  BiologyLevelingTemplateId,
  GeneratedBiologyLevelingQuestion
} from '../../domain/services/biologyLevelingGeneratorService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { DesignTokens } from '../../styles/designTokens';

interface BiologyLevelingFactorySectionProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly exams: ReadonlyArray<AdmissionExamRecord>;
  readonly onSavedToSupabase?: () => Promise<void> | void;
}

export const BiologyLevelingFactorySection: React.FC<BiologyLevelingFactorySectionProps> = ({
  subjects,
  exams,
  onSavedToSupabase
}) => {
  const defaultBiologySubjectId = useMemo(() => {
    const found = subjects.find(
      s =>
        s.id.toLowerCase().includes('bio') ||
        s.nombre.toLowerCase().includes('biolog') ||
        s.nombre.toLowerCase().includes('anatom')
    );
    return found?.id || subjects[0]?.id || 'biologia';
  }, [subjects]);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(defaultBiologySubjectId);
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [selectedTemplates, setSelectedTemplates] = useState<BiologyLevelingTemplateId[]>(() =>
    BIOLOGY_LEVELING_TEMPLATES.map(t => t.id)
  );
  const [difficultyMode, setDifficultyMode] = useState<BiologyDifficultyMode>('ESCALERA_1_5');
  const [count, setCount] = useState<number>(20);
  const [generatedBatch, setGeneratedBatch] = useState<
    ReadonlyArray<GeneratedBiologyLevelingQuestion>
  >([]);
  const [isEnrichingDeepSeek, setIsEnrichingDeepSeek] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ readonly ok: boolean; readonly text: string } | null>(
    null
  );

  const toggleTemplate = (id: BiologyLevelingTemplateId) => {
    setSelectedTemplates(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleGeneratePreview = () => {
    setFeedback(null);
    const batch = BiologyLevelingGeneratorService.generateBatch({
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
    const res = await BiologyLevelingGeneratorService.enrichBatchMashalWithDeepSeek(generatedBatch);
    setIsEnrichingDeepSeek(false);
    setGeneratedBatch(res.questions);
    setFeedback({ ok: res.ok, text: res.message });
  };

  const handleSaveToSupabase = async () => {
    if (generatedBatch.length === 0) return;
    setIsSaving(true);
    setFeedback(null);
    const res = await BiologyLevelingGeneratorService.saveBatchToSupabase(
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
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
            $0 en Tokens IA · Medicina / Salud / Ciencias
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
            6 Campos Mashal + Punnett & ADN SVG
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
            Entra en REVISION · NIVELACION
          </span>
        </div>

        <h2 className="text-xl font-black text-slate-900 dark:text-white">
          Fábrica Determinística de Nivelación Biología y Genética
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Genera lotes para Medicina, Enfermería, Bioquímica y Odontología (UMSA/UMSS/UAGRM/USFX/UTO): cuadros de Punnett SVG, transcripción ADN → ARNm SVG, citología, mitosis/meiosis, anatomía humana y bioenergética. Se guardan en estado <strong>REVISION</strong> y uso <strong>NIVELACION</strong>.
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
              onChange={e => setDifficultyMode(e.target.value as BiologyDifficultyMode)}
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
              Plantillas de Biología ({selectedTemplates.length}/{BIOLOGY_LEVELING_TEMPLATES.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setSelectedTemplates(
                  selectedTemplates.length === BIOLOGY_LEVELING_TEMPLATES.length
                    ? []
                    : BIOLOGY_LEVELING_TEMPLATES.map(t => t.id)
                )
              }
              className="text-[11px] font-extrabold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              {selectedTemplates.length === BIOLOGY_LEVELING_TEMPLATES.length
                ? 'Desmarcar todas'
                : 'Seleccionar todas'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {BIOLOGY_LEVELING_TEMPLATES.map(tpl => {
              const active = selectedTemplates.includes(tpl.id);
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => toggleTemplate(tpl.id)}
                  className={`text-left p-3 rounded-2xl border transition-all ${
                    active
                      ? 'bg-teal-500/10 border-teal-500/40 text-slate-900 dark:text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="text-[10px] font-black uppercase tracking-wider text-teal-600 dark:text-teal-400">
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
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
          >
            <Dna className="w-4 h-4" />
            Generar Lote Biología ($0 Tokens)
          </button>

          {generatedBatch.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleEnrichMashalDeepSeek}
                disabled={isEnrichingDeepSeek || isSaving}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-black transition-colors"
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
      </div>

      {/* Vista previa del lote generado */}
      {generatedBatch.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
              Vista Previa del Lote de Biología ({generatedBatch.length} reactivos)
            </h3>
            <span className="text-[11px] font-bold text-slate-500">
              Renderizado en tiempo real con KaTeX + mhchem + SVG Genética
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {generatedBatch.slice(0, 12).map((q, index) => (
              <div
                key={q.id}
                className={`${DesignTokens.surface.card} rounded-3xl p-4 space-y-3`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300">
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
