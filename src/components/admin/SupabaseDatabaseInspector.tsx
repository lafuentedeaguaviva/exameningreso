import React, { useEffect, useMemo, useState } from 'react';
import { ReadingMarkdownContent } from '../exam/ReadingPassageBox';
import {
  BookMarked,
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  Database,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  RefreshCw,
  Search,
  Sparkles
} from 'lucide-react';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { SubjectRecord, SubtopicRecord, TopicRecord } from '../../types/adminSchema';
import { QuestionCanonical } from '../../types/questions';
import { MathRenderer } from '../socratic/MathRenderer';
import { ADMIN_TOKENS } from './adminTokens';

export type InspectorTabId =
  | 'TEMAS_SUBTEMAS'
  | 'PREGUNTAS_MASHAL'
  | 'RETOS_SOCRATICOS'
  | 'DUDAS_ISA'
  | 'LIBROS_LECTURAS';

interface SupabaseDatabaseInspectorProps {
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly topics: ReadonlyArray<TopicRecord>;
  readonly subtopics: ReadonlyArray<SubtopicRecord>;
  readonly questions: ReadonlyArray<QuestionCanonical>;
  readonly initialTab?: InspectorTabId;
}

export const SupabaseDatabaseInspector: React.FC<SupabaseDatabaseInspectorProps> = ({
  subjects,
  topics,
  subtopics,
  questions,
  initialTab
}) => {
  const [activeTab, setActiveTab] = useState<InspectorTabId>(initialTab || 'PREGUNTAS_MASHAL');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('ALL');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('ALL');
  const [mashalFilter, setMashalFilter] = useState<'ALL' | 'WITH_MASHAL' | 'NO_MASHAL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllMashalBoxes, setShowAllMashalBoxes] = useState<boolean>(true);
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [expandedReadings, setExpandedReadings] = useState<Record<string, boolean>>({});

  // Tablas adicionales en vivo desde Supabase (Retos, Isa, Libros, Lecturas)
  const [loadingExtra, setLoadingExtra] = useState<boolean>(false);
  const [retosRows, setRetosRows] = useState<any[]>([]);
  const [faqsRows, setFaqsRows] = useState<any[]>([]);
  const [librosRows, setLibrosRows] = useState<any[]>([]);
  const [lecturasRows, setLecturasRows] = useState<any[]>([]);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const loadExtraTables = async () => {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) return;
    setLoadingExtra(true);
    try {
      const [retosRes, faqsRes, librosRes, lecturasRes] = await Promise.all([
        client
          .from('catalogo_retos_socraticos')
          .select('*')
          .order('familia_concepto_id')
          .order('orden_en_familia')
          .limit(500),
        client
          .from('consultas_frecuentes_tutor')
          .select('*')
          .order('fecha_creacion', { ascending: false })
          .limit(500),
        client
          .from('libros_bibliografia_oficial')
          .select('*')
          .order('fecha_creacion', { ascending: false })
          .limit(200),
        client
          .from('lecturas_base')
          .select('*')
          .order('fecha_creacion', { ascending: false })
          .limit(300)
      ]);

      setRetosRows(retosRes.data || []);
      setFaqsRows(faqsRes.data || []);
      setLibrosRows(librosRes.data || []);
      setLecturasRows(lecturasRes.data || []);
    } catch (err) {
      console.warn('Error cargando tablas adicionales de Supabase:', err);
    } finally {
      setLoadingExtra(false);
    }
  };

  useEffect(() => {
    loadExtraTables();
  }, []);

  const subjectNameMap = useMemo(() => {
    const map = new Map<string, string>();
    subjects.forEach(s => map.set(s.id, s.nombre));
    return map;
  }, [subjects]);

  const bookMap = useMemo(() => {
    const map = new Map<string, any>();
    librosRows.forEach(b => map.set(b.id, b));
    return map;
  }, [librosRows]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter(t => {
      if (selectedSubjectId !== 'ALL' && t.materia_id !== selectedSubjectId) return false;
      if (!q) return true;
      const tSub = subtopics.filter(st => st.tema_id === t.id);
      return (
        t.nombre.toLowerCase().includes(q) ||
        (t.codigo_tema || '').toLowerCase().includes(q) ||
        tSub.some(st => st.nombre.toLowerCase().includes(q))
      );
    });
  }, [topics, subtopics, selectedSubjectId, searchQuery]);

  const topicsForFilter = useMemo(() => {
    if (selectedSubjectId === 'ALL') return topics;
    return topics.filter(t => t.materia_id === selectedSubjectId);
  }, [topics, selectedSubjectId]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions.filter(item => {
      if (selectedSubjectId !== 'ALL' && item.subjectCode !== selectedSubjectId) return false;
      if (selectedTopicId !== 'ALL' && item.topicId !== selectedTopicId) return false;

      const hasMashal = Boolean(item.mashalAnalogy && item.mashalAnalogy.trim().length > 10);
      if (mashalFilter === 'WITH_MASHAL' && !hasMashal) return false;
      if (mashalFilter === 'NO_MASHAL' && hasMashal) return false;

      if (!q) return true;
      return (
        item.questionLatex.toLowerCase().includes(q) ||
        (item.topic || '').toLowerCase().includes(q) ||
        (item.mashalAnalogy || '').toLowerCase().includes(q) ||
        (item.trapAnalysis || '').toLowerCase().includes(q) ||
        (item.goldenRule || '').toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [questions, selectedSubjectId, selectedTopicId, mashalFilter, searchQuery]);

  const filteredRetos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return retosRows.filter(r => {
      if (selectedSubjectId !== 'ALL' && r.materia_id !== selectedSubjectId) return false;
      if (!q) return true;
      return (
        String(r.titulo || '').toLowerCase().includes(q) ||
        String(r.enunciado_problema || '').toLowerCase().includes(q) ||
        String(r.analogia_mashal || '').toLowerCase().includes(q) ||
        String(r.familia_concepto_id || '').toLowerCase().includes(q)
      );
    });
  }, [retosRows, selectedSubjectId, searchQuery]);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqsRows.filter(f => {
      if (selectedSubjectId !== 'ALL' && f.materia_id !== selectedSubjectId) return false;
      if (!q) return true;
      return (
        String(f.pregunta_frecuente || '').toLowerCase().includes(q) ||
        String(f.respuesta_isa_markdown || '').toLowerCase().includes(q) ||
        String(f.pista_socratica_sin_spoiler || '').toLowerCase().includes(q)
      );
    });
  }, [faqsRows, selectedSubjectId, searchQuery]);

  const questionsWithMashalCount = useMemo(
    () => questions.filter(q => Boolean(q.mashalAnalogy && q.mashalAnalogy.trim().length > 10)).length,
    [questions]
  );

  return (
    <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5" />
            <span>Explorador en Vivo de Supabase</span>
          </span>
          <h3 className="text-base font-black text-white">
            Revisar Temas, Preguntas, Mashal, Retos, Dudas Isa y Libros en Base de Datos
          </h3>
        </div>

        <button
          type="button"
          onClick={loadExtraTables}
          disabled={loadingExtra}
          className={ADMIN_TOKENS.btnSecondary}
        >
          <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${loadingExtra ? 'animate-spin' : ''}`} />
          <span>Recargar desde Supabase</span>
        </button>
      </div>

      {/* 5 Pestañas de Inspección Real */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs">
        {[
          { id: 'TEMAS_SUBTEMAS', label: 'Temas y Subtemas', count: `${topics.length} / ${subtopics.length}`, icon: Layers },
          { id: 'PREGUNTAS_MASHAL', label: 'Preguntas y Mashal', count: `${questionsWithMashalCount}/${questions.length}`, icon: BookOpen },
          { id: 'RETOS_SOCRATICOS', label: 'Retos Mashal', count: String(retosRows.length), icon: Sparkles },
          { id: 'DUDAS_ISA', label: 'Dudas Tutor Isa', count: String(faqsRows.length), icon: Bot },
          { id: 'LIBROS_LECTURAS', label: 'Libros y Lecturas', count: `${librosRows.length} · ${lecturasRows.length}`, icon: BookMarked }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as InspectorTabId)}
              className={`px-3 py-2 rounded-xl font-bold flex items-center justify-between gap-1.5 transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-black shrink-0 ${
                  isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-cyan-300'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Barra de Filtros Globales */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5 text-xs">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar por tema, texto de pregunta, analogía Mashal, trampa o ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <select
          value={selectedSubjectId}
          onChange={e => {
            setSelectedSubjectId(e.target.value);
            setSelectedTopicId('ALL');
          }}
          className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200"
        >
          <option value="ALL">Todas las Materias ({subjects.length})</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>
              {s.nombre}
            </option>
          ))}
        </select>

        {activeTab === 'PREGUNTAS_MASHAL' && (
          <>
            <select
              value={selectedTopicId}
              onChange={e => setSelectedTopicId(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200 max-w-[220px]"
            >
              <option value="ALL">Todos los Temas ({topicsForFilter.length})</option>
              {topicsForFilter.map(t => (
                <option key={t.id} value={t.id}>
                  {t.nombre}
                </option>
              ))}
            </select>

            <select
              value={mashalFilter}
              onChange={e => setMashalFilter(e.target.value as any)}
              className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-amber-300"
            >
              <option value="ALL">Todo (Con y sin Mashal)</option>
              <option value="WITH_MASHAL">🏛️ Con Mashal ({questionsWithMashalCount})</option>
              <option value="NO_MASHAL">⏳ Sin Mashal ({questions.length - questionsWithMashalCount})</option>
            </select>

            <button
              type="button"
              onClick={() => setShowAllMashalBoxes(prev => !prev)}
              className="px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 font-black flex items-center gap-1.5 shrink-0"
            >
              {showAllMashalBoxes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showAllMashalBoxes ? 'Ocultar Mashal' : 'Ver Todo Mashal'}</span>
            </button>
          </>
        )}
      </div>

      {/* CONTENIDO DE CADA PESTAÑA */}
      {loadingExtra && (activeTab === 'RETOS_SOCRATICOS' || activeTab === 'DUDAS_ISA' || activeTab === 'LIBROS_LECTURAS') ? (
        <div className="py-10 text-center text-slate-400 text-xs space-y-2">
          <Loader2 className="w-6 h-6 animate-spin mx-auto text-cyan-400" />
          <p>Consultando registros en vivo desde Supabase...</p>
        </div>
      ) : activeTab === 'TEMAS_SUBTEMAS' ? (
        <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
          {filteredTopics.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center">
              No hay temas cargados en Supabase para este filtro.
            </p>
          ) : (
            filteredTopics.map(topic => {
              const tSubs = subtopics.filter(st => st.tema_id === topic.id);
              const tQCount = questions.filter(q => q.topicId === topic.id).length;
              const isExpanded = expandedTopics[topic.id] !== false;

              return (
                <div
                  key={topic.id}
                  className="rounded-2xl bg-slate-950/80 border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTopics(prev => ({
                        ...prev,
                        [topic.id]: !isExpanded
                      }))
                    }
                    className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-900/60"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 font-mono text-[10px] font-black">
                          {topic.codigo_tema || topic.id}
                        </span>
                        <strong className="text-xs sm:text-sm text-white">{topic.nombre}</strong>
                      </div>
                      <span className="text-[11px] text-slate-400 block">
                        Materia: <strong className="text-slate-300">{subjectNameMap.get(topic.materia_id) || topic.materia_id}</strong> • {tSubs.length} subtemas • {tQCount} preguntas en BD
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-800/70 space-y-2">
                      {tSubs.length === 0 ? (
                        <p className="text-[11px] text-slate-500 italic">Sin subtemas registrados en este tema.</p>
                      ) : (
                        tSubs.map(st => (
                          <div
                            key={st.id}
                            className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <strong className="text-emerald-300">
                                {st.codigo_subtema ? `${st.codigo_subtema} — ` : ''}{st.nombre}
                              </strong>
                              <span className="text-[10px] font-mono text-slate-500">{st.id}</span>
                            </div>
                            {st.formula_o_resumen_latex && (
                              <div className="text-[11px] text-cyan-200 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1.5 rounded-lg">
                                <strong>📐 Fórmula / Resumen:</strong> <MathRenderer text={st.formula_o_resumen_latex} />
                              </div>
                            )}
                            {(st.dato_flashcard_frente || st.dato_flashcard_reverso) && (
                              <div className="text-[11px] text-amber-200 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5 rounded-lg space-y-0.5">
                                <div><strong>⚡ Flashcard Frente:</strong> {st.dato_flashcard_frente}</div>
                                <div><strong>✓ Reverso:</strong> {st.dato_flashcard_reverso}</div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : activeTab === 'PREGUNTAS_MASHAL' ? (
        <div className="space-y-3 max-h-[650px] overflow-y-auto pr-1">
          <div className="text-[11px] text-slate-400 flex items-center justify-between">
            <span>Mostrando {Math.min(filteredQuestions.length, 80)} de {filteredQuestions.length} preguntas en Supabase</span>
            <span>{questionsWithMashalCount} con analogía Mashal completa</span>
          </div>

          {filteredQuestions.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center">
              No se encontraron preguntas en Supabase con estos filtros.
            </p>
          ) : (
            filteredQuestions.slice(0, 80).map(q => (
              <div
                key={q.id}
                className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3 text-xs"
              >
                {/* Metadatos */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono text-[10px] font-bold">
                      {q.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 font-black text-[10px]">
                      {q.subjectName}
                    </span>
                    {q.topic && (
                      <span className="px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 text-[10px] font-bold">
                        {q.topic}
                      </span>
                    )}
                    {q.conceptFamilyId && (
                      <span className="px-2 py-0.5 rounded-md bg-purple-500/15 text-purple-300 text-[10px] font-bold">
                        👨‍👩‍👧 {q.conceptFamilyId}
                      </span>
                    )}
                    {q.pageReference && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                        📖 Pág. {q.pageReference}
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                      q.mashalAnalogy
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-rose-500/15 text-rose-300'
                    }`}
                  >
                    {q.mashalAnalogy ? '✓ Con Mashal' : 'Sin Mashal'}
                  </span>
                </div>

                {/* Enunciado */}
                <div className="text-sm font-bold text-white leading-relaxed">
                  <MathRenderer text={q.questionLatex} />
                </div>

                {/* Incisos con Trampas */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map(opt => (
                      <div
                        key={opt.id}
                        className={`p-2.5 rounded-xl border flex items-start gap-2 ${
                          opt.isCorrect
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                            : 'bg-slate-900/80 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md text-[10px] font-black flex items-center justify-center shrink-0 ${
                            opt.isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className={opt.isCorrect ? 'font-bold' : ''}>
                            <MathRenderer text={opt.textLatex} />
                          </div>
                          {!opt.isCorrect && (opt.cognitiveTrapType || opt.explanationLatex) && (
                            <div className="text-[10px] text-slate-400">
                              {opt.cognitiveTrapType && (
                                <span className="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 font-bold mr-1">
                                  {opt.cognitiveTrapType}
                                </span>
                              )}
                              <span>{opt.explanationLatex}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 6 Dimensiones Mashal & Pedagogía */}
                {showAllMashalBoxes && (
                  <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/25 space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block">
                      🏛️ Pedagogía Mashal en Supabase
                    </span>
                    {q.mashalAnalogy && (
                      <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-100">
                        <strong className="text-amber-300 block text-[10px] uppercase">💡 Analogía Mashal:</strong>
                        <p className="italic mt-0.5">&ldquo;{q.mashalAnalogy}&rdquo;</p>
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      {q.trapAnalysis && (
                        <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200">
                          <strong className="text-rose-400 text-[10px] uppercase block">⚠️ Trampa Cognitiva:</strong>
                          <p>{q.trapAnalysis}</p>
                        </div>
                      )}
                      {q.examTip && (
                        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
                          <strong className="text-emerald-400 text-[10px] uppercase block">⏱️ Tip de Examen:</strong>
                          <p>{q.examTip}</p>
                        </div>
                      )}
                      {q.goldenRule && (
                        <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200">
                          <strong className="text-blue-400 text-[10px] uppercase block">🏆 Regla de Oro:</strong>
                          <p>{q.goldenRule}</p>
                        </div>
                      )}
                      {q.lifelineHint && (
                        <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200">
                          <strong className="text-purple-400 text-[10px] uppercase block">🆘 Pista Salvavidas (90s):</strong>
                          <p>{q.lifelineHint}</p>
                        </div>
                      )}
                    </div>
                    {q.stepByStepSolution && (
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-[11px]">
                        <strong className="text-cyan-400 text-[10px] uppercase block">📘 Solución Paso a Paso:</strong>
                        <p className="mt-0.5">{q.stepByStepSolution}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      ) : activeTab === 'RETOS_SOCRATICOS' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[620px] overflow-y-auto pr-1">
          {filteredRetos.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center md:col-span-2">
              Aún no hay Retos Socráticos en <code className="font-mono">catalogo_retos_socraticos</code> para este filtro. Genéralos en el Paso 4 (Paso B) y sincroniza a Supabase.
            </p>
          ) : (
            filteredRetos.map(r => (
              <div
                key={r.id}
                className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-white truncate">
                    {r.es_reto_principal ? '🏛️ Principal' : `♊ Gemelo #${Number(r.orden_en_familia) - 1}`} • {r.titulo}
                  </strong>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-black text-[10px] shrink-0">
                    Clave: {r.opcion_correcta}
                  </span>
                </div>
                <p className="text-slate-300 text-[11px]">{r.enunciado_problema}</p>
                {r.analogia_mashal && (
                  <p className="text-[11px] text-amber-200 bg-amber-500/10 p-2 rounded-xl">
                    <strong>Mashal:</strong> {r.analogia_mashal}
                  </p>
                )}
                {r.regla_de_oro && (
                  <p className="text-[11px] text-cyan-200">
                    <strong>⚡ Regla de oro:</strong> {r.regla_de_oro}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      ) : activeTab === 'DUDAS_ISA' ? (
        <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
          {filteredFaqs.length === 0 ? (
            <p className="text-xs text-slate-400 py-8 text-center">
              Aún no hay dudas en <code className="font-mono">consultas_frecuentes_tutor</code> para este filtro. Genéralas en el Paso 4 (Paso C) y sincroniza a Supabase.
            </p>
          ) : (
            filteredFaqs.map(f => (
              <div
                key={f.id}
                className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className="text-white">{f.pregunta_frecuente}</strong>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-black text-[10px]">
                    {f.categoria}{f.opcion_trampa_letra ? ` (${f.opcion_trampa_letra})` : ''}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 text-[11px]">
                  <strong>🧭 Modo Guía (sin spoiler):</strong> {f.pista_socratica_sin_spoiler}
                </div>
                <p className="text-slate-300 text-[11px] whitespace-pre-line">
                  <strong>💬 Respuesta Isa:</strong> {f.respuesta_isa_markdown}
                </p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4 max-h-[620px] overflow-y-auto pr-1">
          {/* Libros Oficiales */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-cyan-400">
              📚 Libros en public.libros_bibliografia_oficial ({librosRows.length})
            </h4>
            {librosRows.length === 0 ? (
              <p className="text-xs text-slate-500">Sin libros registrados aún.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {librosRows.map(b => (
                  <div
                    key={b.id}
                    className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-white truncate">{b.titulo_libro}</strong>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-black shrink-0 ${
                          b.mostrar_como_material_oficial
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {b.mostrar_como_material_oficial ? 'Botón Material Oficial' : 'Solo Carpeta'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {b.autor_o_editorial || 'Autor Oficial'} • {b.edicion_anio || 'Vigente'} • {b.tipo_documento}
                    </p>
                    {b.archivo_hash && (
                      <p className="text-[10px] font-mono text-cyan-400 truncate">
                        SHA-256: {b.archivo_hash}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lecturas Base */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              📖 Lecturas Base en public.lecturas_base ({lecturasRows.length})
            </h4>
            {lecturasRows.slice(0, 50).map(l => {
              const linkedBook = l.libro_id ? bookMap.get(l.libro_id) : null;
              const isExp = Boolean(expandedReadings[l.id]);
              return (
                <div
                  key={l.id}
                  className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <strong className="text-white block truncate">{l.titulo}</strong>
                      <span className="text-[10px] text-amber-300">
                        📖 {linkedBook ? `${linkedBook.titulo_libro} (${linkedBook.edicion_anio || ''})` : l.autor_o_fuente || 'Fuente Oficial'}
                        {l.pagina_referencia ? ` • Pág. ${l.pagina_referencia}` : ''}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedReadings(prev => ({ ...prev, [l.id]: !prev[l.id] }))
                      }
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-cyan-300 text-[10px] font-bold shrink-0"
                    >
                      {isExp ? 'Contraer' : 'Ver contenido'}
                    </button>
                  </div>
                  <div
                    className={`text-[11px] text-slate-300 bg-slate-900 p-2.5 rounded-lg ${
                      isExp ? '' : 'max-h-20 overflow-hidden'
                    }`}
                  >
                    <ReadingMarkdownContent content={l.contenido_markdown} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
