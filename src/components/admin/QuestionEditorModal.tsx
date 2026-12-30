import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Loader2,
  Plus,
  Save,
  Sparkles,
  UserCheck,
  X
} from 'lucide-react';
import { AdmissionExamRecord, InstitutionRecord, SubtopicRecord, TopicRecord } from '../../types/adminSchema';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import {
  isPlaceholderReadingText,
  QuestionReviewStatus,
  ReadingBaseRecord
} from '../../domain/services/questionReviewService';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { SvgDiagramPicker } from './SvgDiagramPicker';
import { inferDiagramRecipeFromQuestionText } from '../../domain/services/svgDiagramResolver';
import { ReadingComprehensionHelperService } from '../../domain/services/readingComprehensionHelperService';
import { COGNITIVE_TRAP_OPTIONS } from './cognitiveTrapOptions';

interface QuestionEditorModalProps {
  readonly question: QuestionCanonical;
  readonly topics: ReadonlyArray<TopicRecord>;
  readonly subtopics: ReadonlyArray<SubtopicRecord>;
  readonly institutions?: ReadonlyArray<InstitutionRecord>;
  readonly exams?: ReadonlyArray<AdmissionExamRecord>;
  readonly readings?: ReadonlyArray<ReadingBaseRecord>;
  readonly existingFamilies?: ReadonlyArray<string>;
  readonly defaultReviewerName: string;
  readonly isSaving: boolean;
  readonly onClose: () => void;
  readonly onSave: (params: {
    question: QuestionCanonical;
    status: QuestionReviewStatus;
    reviewerName: string;
    auditNotes: string;
  }) => Promise<void>;
}

export const QuestionEditorModal: React.FC<QuestionEditorModalProps> = ({
  question,
  topics,
  subtopics,
  institutions = [],
  exams = [],
  readings = [],
  existingFamilies = [],
  defaultReviewerName,
  isSaving,
  onClose,
  onSave
}) => {
  const [draft, setDraft] = useState<QuestionCanonical>(() => ({
    ...question,
    options: question.options.map(o => ({ ...o }))
  }));
  const [status, setStatus] = useState<QuestionReviewStatus>(question.status || 'REVISION');
  const [reviewerName, setReviewerName] = useState<string>(
    defaultReviewerName || question.reviewedBy || 'Comité Curricular Selah'
  );
  const [auditNotes, setAuditNotes] = useState<string>(question.auditNotes || '');

  const subjectTopics = useMemo(
    () => topics.filter(t => t.materia_id === draft.subjectCode),
    [topics, draft.subjectCode]
  );

  const topicSubtopics = useMemo(
    () => subtopics.filter(st => st.tema_id === draft.topicId),
    [subtopics, draft.topicId]
  );

  const updateOption = (index: number, patch: Partial<QuestionOption>) => {
    setDraft(prev => ({
      ...prev,
      options: prev.options.map((opt, idx) => (idx === index ? { ...opt, ...patch } : opt))
    }));
  };

  const setCorrectOption = (index: number) => {
    setDraft(prev => ({
      ...prev,
      options: prev.options.map((opt, idx) => ({
        ...opt,
        isCorrect: idx === index,
        cognitiveTrapType:
          idx === index
            ? 'RESPUESTA_CORRECTA'
            : opt.cognitiveTrapType === 'RESPUESTA_CORRECTA'
            ? 'LECTURA_APRESURADA'
            : opt.cognitiveTrapType
      }))
    }));
  };

  const handleSubmit = async (forcedStatus?: QuestionReviewStatus) => {
    const finalStatus = forcedStatus || status;
    const matchedTopic = topics.find(t => t.id === draft.topicId);
    const matchedSub = subtopics.find(st => st.id === draft.subtopicId);

    await onSave({
      question: {
        ...draft,
        topic: matchedTopic?.nombre || draft.topic,
        subtopic: matchedSub?.nombre || draft.subtopic
      },
      status: finalStatus,
      reviewerName,
      auditNotes
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-4xl max-h-[92vh] rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
        {/* Cabecera */}
        <header className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-950/70">
          <div className="min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
              Corrección y Registro en Supabase • {draft.subjectName}
            </span>
            <h3 className="text-base font-black text-white truncate">
              Editar Reactivo <span className="font-mono text-cyan-300">{draft.id}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center shrink-0"
            aria-label="Cerrar editor"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Cuerpo Scrolleable */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5 text-xs">
          {/* 1. Ubicación Curricular y Trazabilidad */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800">
            <div>
              <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Tema Oficial:
              </label>
              <select
                value={draft.topicId || ''}
                onChange={e => {
                  const nextTopicId = e.target.value || undefined;
                  const firstSub = subtopics.find(st => st.tema_id === nextTopicId);
                  setDraft(prev => ({
                    ...prev,
                    topicId: nextTopicId,
                    subtopicId: firstSub?.id || undefined
                  }));
                }}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold"
              >
                <option value="">Sin tema asignado</option>
                {subjectTopics.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Subtema:
              </label>
              <select
                value={draft.subtopicId || ''}
                onChange={e =>
                  setDraft(prev => ({ ...prev, subtopicId: e.target.value || undefined }))
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold"
              >
                <option value="">Sin subtema</option>
                {topicSubtopics.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Página
                </label>
                <input
                  type="text"
                  value={draft.pageReference || ''}
                  onChange={e => setDraft(prev => ({ ...prev, pageReference: e.target.value }))}
                  placeholder="11"
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Nivel (1-5)
                </label>
                <select
                  value={draft.difficultyLevel}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      difficultyLevel: Number(e.target.value) as 1 | 2 | 3 | 4 | 5
                    }))
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold"
                >
                  <option value={1}>Nivel 1 · Base</option>
                  <option value={2}>Nivel 2 · Intermedio Inicial</option>
                  <option value={3}>Nivel 3 · Estándar Admisión</option>
                  <option value={4}>Nivel 4 · Avanzado</option>
                  <option value={5}>Nivel 5 · Reto Maestro</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Seg.
                </label>
                <input
                  type="number"
                  min={15}
                  max={600}
                  value={draft.estimatedSeconds}
                  onChange={e =>
                    setDraft(prev => ({ ...prev, estimatedSeconds: Number(e.target.value) || 90 }))
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/70 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[10px] font-bold uppercase text-cyan-300 block mb-1">
                  Uso Pedagógico (Nivelación vs. Simulador Oficial):
                </label>
                <select
                  value={draft.pedagogicalUse || 'EXAMEN_OFICIAL'}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      pedagogicalUse: e.target.value as 'NIVELACION' | 'EXAMEN_OFICIAL' | 'AMBOS'
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                >
                  <option value="EXAMEN_OFICIAL">
                    🏆 EXAMEN_OFICIAL — Exámenes Pasados / Nivel Oficial
                  </option>
                  <option value="NIVELACION">
                    🌱 NIVELACION — Práctica previa menor dificultad
                  </option>
                  <option value="AMBOS">
                    ⚡ AMBOS — Práctica avanzada (Sprints)
                  </option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-amber-300 block mb-1">
                  Examen Oficial al que pertenece (examen_admision_id):
                </label>
                <select
                  value={draft.examId || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      examId: e.target.value || undefined
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                >
                  <option value="">🌐 General / Nivelación (compartida entre exámenes)</option>
                  {exams.map(ex => (
                    <option key={ex.id} value={ex.id}>
                      🎯 {ex.nombre_examen} ({ex.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 1.2. Familia de Concepto, Variantes y Trazabilidad */}
          <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Familia de Concepto, Variantes y Trazabilidad Bibliográfica</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Familia de Concepto (familia_concepto_id):
                </label>
                <input
                  type="text"
                  list="selah-existing-families"
                  value={draft.conceptFamilyId || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      conceptFamilyId: e.target.value || undefined
                    }))
                  }
                  placeholder="Ej. fam-historia-tecnologica-01"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs"
                />
                {existingFamilies.length > 0 && (
                  <datalist id="selah-existing-families">
                    {existingFamilies.map(fam => (
                      <option key={fam} value={fam} />
                    ))}
                  </datalist>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Rol en Familia:
                </label>
                <select
                  value={draft.isMainQuestion === false ? 'GEMELO' : 'PRINCIPAL'}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      isMainQuestion: e.target.value === 'PRINCIPAL',
                      variantNumber:
                        e.target.value === 'PRINCIPAL' ? 1 : Math.max(2, prev.variantNumber || 2)
                    }))
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold"
                >
                  <option value="PRINCIPAL">👑 Principal</option>
                  <option value="GEMELO">🔁 Variante / Gemelo</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Variante # (1-10):
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={draft.variantNumber || 1}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      variantNumber: Math.min(10, Math.max(1, Number(e.target.value) || 1))
                    }))
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Institución de Origen:
                </label>
                <select
                  value={draft.institutionId || 'general'}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      institutionId: e.target.value || 'general'
                    }))
                  }
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold"
                >
                  <option value="general">Sin institución específica</option>
                  {institutions.map(inst => (
                    <option key={inst.id} value={inst.id}>
                      {inst.sigla ? `${inst.sigla} — ${inst.nombre}` : inst.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Gestión / Examen Origen:
                </label>
                <input
                  type="text"
                  value={draft.examSessionOrigin || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      examSessionOrigin: e.target.value || undefined
                    }))
                  }
                  placeholder="Ej. ESFM 2024 / PSA 2025"
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Cita Legal / Norma:
                </label>
                <input
                  type="text"
                  value={draft.legalCitation || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      legalCitation: e.target.value || undefined
                    }))
                  }
                  placeholder="Ej. Ley 070 Art. 5 / CPE Art. 77"
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Fuente Bibliográfica:
                </label>
                <input
                  type="text"
                  value={draft.bibliographicSource || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      bibliographicSource: e.target.value || undefined
                    }))
                  }
                  placeholder="Ej. Repositorio_de_Preguntas — Ministerio de Educación"
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400">
                    URL de Imagen o Receta SVG (opcional):
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const inferred = inferDiagramRecipeFromQuestionText(
                        draft.questionLatex,
                        draft.subjectName
                      );
                      if (inferred) {
                        setDraft(prev => ({ ...prev, diagramImageUrl: inferred }));
                      }
                    }}
                    className="px-2 py-0.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/35 text-teal-300 text-[10px] font-black inline-flex items-center gap-1"
                    title="Detecta automáticamente un gráfico SVG de Física, Química, Biología o Lógica a partir del enunciado"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Auto-detectar SVG</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={draft.diagramImageUrl || ''}
                  onChange={e =>
                    setDraft(prev => ({
                      ...prev,
                      diagramImageUrl: e.target.value || undefined
                    }))
                  }
                  placeholder="https://... o svg://pitagoras?a=3+cm&b=4+cm&c=c+%3D+%3F"
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-[11px]"
                />
                <SvgDiagramPicker
                  value={draft.diagramImageUrl}
                  onChange={nextUrl =>
                    setDraft(prev => ({
                      ...prev,
                      diagramImageUrl: nextUrl
                    }))
                  }
                />
                {draft.diagramImageUrl && (
                  <div className="mt-2 p-2 rounded-xl bg-slate-900/70 border border-slate-800 flex justify-center">
                    <QuestionDiagramImage
                      src={draft.diagramImageUrl}
                      alt="Vista previa del gráfico"
                      className="max-h-36 w-auto rounded-xl bg-white p-1.5 border border-slate-700"
                      showRecipeBadge
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 1.5. Texto / Lectura Base de Comprensión (SOLO para Comprensión Lectora) */}
          {ReadingComprehensionHelperService.supportsReadingPassages({
            subjectId: draft.subjectCode,
            subjectName: draft.subjectName
          }) && (
          <div
            className={`p-3.5 rounded-2xl border space-y-2.5 ${
              isPlaceholderReadingText(draft.readingContentMarkdown)
                ? 'bg-amber-950/25 border-amber-500/45'
                : 'bg-sky-950/35 border-sky-500/35'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[10px] font-black uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Texto / Lectura Base de Comprensión (public.lecturas_base)</span>
              </span>

              <div className="flex items-center gap-2 flex-wrap">
                {readings.length > 0 && (
                  <select
                    value={draft.readingId || ''}
                    onChange={e => {
                      const nextId = e.target.value;
                      if (!nextId) {
                        setDraft(prev => ({
                          ...prev,
                          readingId: undefined,
                          readingTitle: undefined,
                          readingContentMarkdown: undefined,
                          readingSource: undefined,
                          readingPage: undefined
                        }));
                        return;
                      }
                      const found = readings.find(r => r.id === nextId);
                      if (found) {
                        setDraft(prev => ({
                          ...prev,
                          readingId: found.id,
                          readingTitle: found.titulo,
                          readingContentMarkdown: found.contenido_markdown,
                          readingSource: found.autor_o_fuente || undefined,
                          readingPage: found.pagina_referencia || undefined
                        }));
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-sky-200 font-semibold max-w-[260px]"
                  >
                    <option value="">Sin lectura vinculada</option>
                    {readings.map(r => (
                      <option key={r.id} value={r.id}>
                        {r.titulo}
                      </option>
                    ))}
                  </select>
                )}

                {!draft.readingId && (
                  <button
                    type="button"
                    onClick={() => {
                      const newId = `lectura-${draft.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                      setDraft(prev => ({
                        ...prev,
                        readingId: newId,
                        readingTitle: prev.topic || 'Lectura de Comprensión',
                        readingContentMarkdown: '',
                        readingSource: prev.bibliographicSource || 'Repositorio Oficial',
                        readingPage: prev.pageReference || ''
                      }));
                    }}
                    className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Crear Lectura Base</span>
                  </button>
                )}
              </div>
            </div>

            {draft.readingId ? (
              <div className="space-y-2.5">
                {isPlaceholderReadingText(draft.readingContentMarkdown) && (
                  <div className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-[11px] text-amber-200">
                    ⚠️ Esta lectura tiene aún el texto genérico de ingesta. Pega aquí el fragmento real o ejecuta el script{' '}
                    <code className="font-mono text-amber-100">ACTUALIZAR_LECTURAS_BASE_ESFM_REAL.sql</code> en Supabase.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Título de la Lectura:
                    </label>
                    <input
                      type="text"
                      value={draft.readingTitle || ''}
                      onChange={e =>
                        setDraft(prev => ({ ...prev, readingTitle: e.target.value }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Autor / Fuente:
                    </label>
                    <input
                      type="text"
                      value={draft.readingSource || ''}
                      onChange={e =>
                        setDraft(prev => ({ ...prev, readingSource: e.target.value }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                      Pág. Lectura:
                    </label>
                    <input
                      type="text"
                      value={draft.readingPage || ''}
                      onChange={e =>
                        setDraft(prev => ({ ...prev, readingPage: e.target.value }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">
                      Fragmento / Contenido de Lectura (Markdown — actualiza todas las preguntas vinculadas a{' '}
                      <span className="font-mono text-sky-300">{draft.readingId}</span>):
                    </label>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {(draft.readingContentMarkdown || '').length} caracteres
                    </span>
                  </div>
                  <textarea
                    rows={7}
                    value={draft.readingContentMarkdown || ''}
                    onChange={e =>
                      setDraft(prev => ({
                        ...prev,
                        readingContentMarkdown: e.target.value
                      }))
                    }
                    placeholder="Pega o edita aquí el texto completo de la lectura..."
                    className="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-700 text-xs text-slate-100 leading-relaxed focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 italic">
                Esta pregunta no tiene un texto de lectura vinculado. Puedes elegir uno del selector superior o crear uno nuevo.
              </p>
            )}
          </div>
          )}

          {/* 2. Enunciado + Previsualización KaTeX */}
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-300 block">
              Enunciado de la Pregunta (soporta LaTeX $...$ y Química $\ce&#123;...&#125;$):
            </label>
            <textarea
              rows={3}
              value={draft.questionLatex}
              onChange={e => setDraft(prev => ({ ...prev, questionLatex: e.target.value }))}
              className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-700 text-sm text-white leading-relaxed focus:outline-none focus:border-cyan-500"
            />
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 text-xs">
              <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                Vista previa:
              </span>
              <MathRenderer text={draft.questionLatex} />
            </div>
          </div>

          {/* 3. Opciones A..D + Clave Correcta + Trampas Cognitivas */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-300 block">
              Opciones y Clave Correcta (haz clic en la letra para marcar la correcta):
            </span>
            <div className="space-y-2">
              {draft.options.map((opt, idx) => (
                <div
                  key={opt.id}
                  className={`p-3 rounded-2xl border space-y-2 ${
                    opt.isCorrect
                      ? 'bg-emerald-500/8 border-emerald-500/40'
                      : 'bg-slate-950/70 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setCorrectOption(idx)}
                      className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center shrink-0 transition-all ${
                        opt.isCorrect
                          ? 'bg-emerald-500 text-slate-950 shadow-xs'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                      title="Marcar como respuesta correcta"
                    >
                      {opt.label}
                    </button>
                    <input
                      type="text"
                      value={opt.textLatex}
                      onChange={e => updateOption(idx, { textLatex: e.target.value })}
                      className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium"
                    />
                    {opt.isCorrect && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-black text-[10px] shrink-0">
                        ✓ Correcta
                      </span>
                    )}
                  </div>

                  {(opt.textLatex.includes('$') || opt.textLatex.includes('\\ce{')) && (
                    <div className="pl-9 text-xs text-cyan-200 bg-slate-900/60 border border-slate-800/80 rounded-xl px-2.5 py-1.5">
                      <span className="text-[9px] font-bold uppercase text-slate-500 mr-1.5">
                        Fórmula:
                      </span>
                      <MathRenderer text={opt.textLatex} className="inline" />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pl-9">
                    {!opt.isCorrect && (
                      <select
                        value={opt.cognitiveTrapType || 'LECTURA_APRESURADA'}
                        onChange={e => updateOption(idx, { cognitiveTrapType: e.target.value })}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-rose-300 text-[11px] font-bold"
                      >
                        {COGNITIVE_TRAP_OPTIONS.map(t => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    )}
                    <input
                      type="text"
                      value={opt.explanationLatex || ''}
                      onChange={e => updateOption(idx, { explanationLatex: e.target.value })}
                      placeholder={
                        opt.isCorrect
                          ? 'Justificación breve de por qué es la clave correcta...'
                          : 'Explicación de por qué este distractor es trampa...'
                      }
                      className={`px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-[11px] ${
                        opt.isCorrect ? 'sm:col-span-3' : 'sm:col-span-2'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Las 6 Dimensiones Pedagógicas Mashal */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pedagogía Mashal & Guía del Postulante</span>
            </span>

            <div>
              <label className="text-[10px] font-bold uppercase text-amber-300 block mb-1">
                Analogía Mashal:
              </label>
              <textarea
                rows={2}
                value={draft.mashalAnalogy || ''}
                onChange={e => setDraft(prev => ({ ...prev, mashalAnalogy: e.target.value }))}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-rose-400 block mb-1">
                  Trampa Cognitiva Principal:
                </label>
                <textarea
                  rows={2}
                  value={draft.trapAnalysis || ''}
                  onChange={e => setDraft(prev => ({ ...prev, trapAnalysis: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-emerald-400 block mb-1">
                  Tip de Examen (&lt; 60s):
                </label>
                <textarea
                  rows={2}
                  value={draft.examTip || ''}
                  onChange={e => setDraft(prev => ({ ...prev, examTip: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-cyan-400 block mb-1">
                  Regla de Oro:
                </label>
                <input
                  type="text"
                  value={draft.goldenRule || ''}
                  onChange={e => setDraft(prev => ({ ...prev, goldenRule: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
                {draft.goldenRule && (draft.goldenRule.includes('$') || draft.goldenRule.includes('\\ce{')) && (
                  <div className="mt-1 px-2.5 py-1 rounded-lg bg-slate-900/70 border border-slate-800 text-[11px] text-cyan-200">
                    <MathRenderer text={draft.goldenRule} />
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-indigo-400 block mb-1">
                  Pista Salvavidas (90s):
                </label>
                <input
                  type="text"
                  value={draft.lifelineHint || ''}
                  onChange={e => setDraft(prev => ({ ...prev, lifelineHint: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Solución Paso a Paso:
              </label>
              <textarea
                rows={3}
                value={draft.stepByStepSolution || ''}
                onChange={e => setDraft(prev => ({ ...prev, stepByStepSolution: e.target.value }))}
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
              />
              {draft.stepByStepSolution &&
                (draft.stepByStepSolution.includes('$') || draft.stepByStepSolution.includes('\\ce{')) && (
                  <div className="mt-1.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-200 whitespace-pre-line">
                    <span className="text-[9px] font-bold uppercase text-slate-500 block mb-1">
                      Vista previa solución:
                    </span>
                    <MathRenderer text={draft.stepByStepSolution} />
                  </div>
                )}
            </div>
          </div>

          {/* 5. Registro de Auditoría (estado, nombre_revisor, notas_auditoria) */}
          <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/25 space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Registro de Revisión y Observaciones (se guarda en Supabase)</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Revisor autenticado (Correo / Google):
                </label>
                <input
                  type="text"
                  value={reviewerName}
                  readOnly={Boolean(defaultReviewerName && defaultReviewerName.includes('@'))}
                  onChange={e => setReviewerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-emerald-300 font-semibold read-only:opacity-85"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Estado de Curaduría:
                </label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as QuestionReviewStatus)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold"
                >
                  <option value="APROBADA">✅ Aprobada (Lista para el estudiante)</option>
                  <option value="REVISION">🟠 Observada / En Revisión</option>
                  <option value="BORRADOR">📝 Borrador</option>
                  <option value="OBSOLETA">🚫 Obsoleta (Oculta)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Notas de Auditoría / Observación registrada:
              </label>
              <textarea
                rows={2}
                value={auditNotes}
                onChange={e => setAuditNotes(e.target.value)}
                placeholder="Ej. Se corrigió el distractor B y se verificó la cifra con la página 11 del compendio oficial..."
                className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
              />
            </div>
          </div>
        </div>

        {/* Pie con Acciones Directas a Supabase */}
        <footer className="px-5 py-3.5 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
          >
            Cancelar
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => handleSubmit('REVISION')}
              className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-black flex items-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Guardar como Observada</span>
            </button>

            <button
              type="button"
              disabled={isSaving}
              onClick={() => handleSubmit('APROBADA')}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 disabled:opacity-50 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-sm"
            >
              {isSaving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              <span>Guardar y Aprobar en Supabase</span>
            </button>

            {status !== 'APROBADA' && status !== 'REVISION' && (
              <button
                type="button"
                disabled={isSaving}
                onClick={() => handleSubmit(status)}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-black flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Guardar ({status})</span>
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
};
