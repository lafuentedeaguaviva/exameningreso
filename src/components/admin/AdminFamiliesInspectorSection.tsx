import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { fetchAllSupabaseRows } from '../../infrastructure/supabase/supabasePagination';
import { SubjectRecord } from '../../types/adminSchema';
import { ADMIN_TOKENS } from './adminTokens';
import { MathRenderer } from '../socratic/MathRenderer';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';
import { SpeakTextButton } from '../common/SpeakTextButton';
import {
  GitBranch,
  RefreshCw,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sparkles,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  Eye,
  Lightbulb,
  Trophy,
  Compass,
  AlertTriangle
} from 'lucide-react';

interface AdminFamiliesInspectorSectionProps {
  readonly isCloudConnected: boolean;
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly onNotify?: (message: string, type: 'success' | 'error') => void;
}

interface FamilyQuestionItem {
  readonly id: string;
  readonly materiaId: string;
  readonly questionLatex: string;
  readonly diagramImageUrl?: string;
  readonly status: string;
  readonly isMain: boolean;
  readonly variantNum: number;
  readonly lecturaId: string | null;
  readonly trapAnalysis: string;
  readonly stepByStepSolution: string;
  readonly tipExamen: string;
  readonly reglaDeOro: string;
  readonly analogiaMashal: string;
}

interface FamilyRetoOption {
  readonly id: string;
  readonly texto: string;
}

interface FamilyRetoItem {
  readonly id: string;
  readonly materiaId: string;
  readonly titulo: string;
  readonly enunciadoProblema: string;
  readonly opciones: ReadonlyArray<FamilyRetoOption>;
  readonly opcionCorrecta: string;
  readonly trampaTipica: string;
  readonly solucionPasoAPaso: string;
  readonly dificultad: string;
  readonly orden: number;
  readonly tipExamen: string;
  readonly reglaDeOro: string;
  readonly analogiaMashal: string;
}

interface FamilyFaqItem {
  readonly id: string;
  readonly materiaId: string | null;
  readonly preguntaFrecuente: string;
  readonly pistaSinSpoiler: string;
  readonly respuestaCompleta: string;
  readonly categoria: string;
}

interface ConceptFamilySummary {
  readonly familyId: string;
  readonly materiaId: string;
  readonly materiaName: string;
  readonly officialTip: string;
  readonly officialRule: string;
  readonly officialAnalogy: string;
  readonly hasTipMismatch: boolean;
  readonly questions: ReadonlyArray<FamilyQuestionItem>;
  readonly retos: ReadonlyArray<FamilyRetoItem>;
  readonly faqs: ReadonlyArray<FamilyFaqItem>;
}

export const AdminFamiliesInspectorSection: React.FC<AdminFamiliesInspectorSectionProps> = ({
  isCloudConnected,
  subjects,
  onNotify
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUnifyingId, setIsUnifyingId] = useState<string | null>(null);
  const [families, setFamilies] = useState<ReadonlyArray<ConceptFamilySummary>>([]);
  const [orphanQuestionsCount, setOrphanQuestionsCount] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [subjectFilter, setSubjectFilter] = useState<string>('ALL');
  const [healthFilter, setHealthFilter] = useState<'ALL' | 'COMPLETE' | 'INCOMPLETE'>('ALL');
  const [expandedFamilyId, setExpandedFamilyId] = useState<string | null>(null);
  const [activeInnerTabByFamily, setActiveInnerTabByFamily] = useState<
    Record<string, 'RETOS' | 'PREGUNTAS' | 'FAQS'>
  >({});

  const subjectNameMap = useMemo(() => {
    const map = new Map<string, string>();
    subjects.forEach(s => map.set(s.id, s.nombre));
    return map;
  }, [subjects]);

  const loadFamiliesFromDb = useCallback(async () => {
    if (!supabaseWrapper.hasActiveConnection()) {
      setIsLoading(false);
      return;
    }
    const client = supabaseWrapper.getClient();
    if (!client) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const [qRes, rRes, fRes] = await Promise.all([
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('preguntas_banco_canonico')
              .select('id, materia_id, familia_concepto_id, es_pregunta_principal, variante_num, lectura_id, pregunta_latex, imagen_url, estado, analisis_trampa, solucion_paso_a_paso, tip_examen, regla_de_oro, analogia_mashal')
              .eq('activo', true)
              .range(from, to),
          { maxRows: 10000 }
        ),
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('catalogo_retos_socraticos')
              .select('id, materia_id, familia_concepto_id, titulo, enunciado_problema, opciones, opcion_correcta, trampa_tipica, solucion_paso_a_paso, dificultad, orden_en_familia, tip_examen, regla_de_oro, analogia_mashal')
              .eq('activo', true)
              .range(from, to),
          { maxRows: 10000 }
        ),
        fetchAllSupabaseRows(
          (from, to) =>
            client
              .from('consultas_frecuentes_tutor')
              .select('id, materia_id, familia_concepto_id, pregunta_frecuente, pista_socratica_sin_spoiler, respuesta_isa_markdown, categoria')
              .eq('activo', true)
              .range(from, to),
          { maxRows: 15000 }
        )
      ]);

      const map = new Map<
        string,
        {
          materiaId: string;
          questions: FamilyQuestionItem[];
          retos: FamilyRetoItem[];
          faqs: FamilyFaqItem[];
        }
      >();

      let orphans = 0;

      const ensureFamily = (famId: string, materiaId: string) => {
        if (!map.has(famId)) {
          map.set(famId, { materiaId, questions: [], retos: [], faqs: [] });
        }
        return map.get(famId)!;
      };

      for (const row of (qRes.data || []) as any[]) {
        const famId = String(row.familia_concepto_id || '').trim();
        if (!famId) {
          orphans++;
          continue;
        }
        const entry = ensureFamily(famId, String(row.materia_id || ''));
        entry.questions.push({
          id: String(row.id),
          materiaId: String(row.materia_id || ''),
          questionLatex: String(row.pregunta_latex || ''),
          diagramImageUrl: row.imagen_url ? String(row.imagen_url) : undefined,
          status: String(row.estado || 'REVISION'),
          isMain: Boolean(row.es_pregunta_principal),
          variantNum: Number(row.variante_num) || 1,
          lecturaId: row.lectura_id ? String(row.lectura_id) : null,
          trapAnalysis: String(row.analisis_trampa || '').trim(),
          stepByStepSolution: String(row.solucion_paso_a_paso || '').trim(),
          tipExamen: String(row.tip_examen || '').trim(),
          reglaDeOro: String(row.regla_de_oro || '').trim(),
          analogiaMashal: String(row.analogia_mashal || '').trim()
        });
      }

      for (const row of (rRes.data || []) as any[]) {
        const famId = String(row.familia_concepto_id || '').trim();
        if (!famId) continue;
        const entry = ensureFamily(famId, String(row.materia_id || ''));
        const parsedOpts: FamilyRetoOption[] = Array.isArray(row.opciones)
          ? row.opciones.map((o: any, idx: number) => ({
              id: String(o?.id || o?.letra || ['A', 'B', 'C', 'D'][idx] || 'A'),
              texto: String(o?.texto || o?.textLatex || '')
            }))
          : [];
        entry.retos.push({
          id: String(row.id),
          materiaId: String(row.materia_id || ''),
          titulo: String(row.titulo || ''),
          enunciadoProblema: String(row.enunciado_problema || ''),
          opciones: parsedOpts,
          opcionCorrecta: String(row.opcion_correcta || 'A').toUpperCase(),
          trampaTipica: String(row.trampa_tipica || '').trim(),
          solucionPasoAPaso: String(row.solucion_paso_a_paso || '').trim(),
          dificultad: String(row.dificultad || 'INTERMEDIO'),
          orden: Number(row.orden_en_familia) || 1,
          tipExamen: String(row.tip_examen || '').trim(),
          reglaDeOro: String(row.regla_de_oro || '').trim(),
          analogiaMashal: String(row.analogia_mashal || '').trim()
        });
      }

      for (const row of (fRes.data || []) as any[]) {
        const famId = String(row.familia_concepto_id || '').trim();
        if (!famId) continue;
        const entry = ensureFamily(famId, String(row.materia_id || ''));
        entry.faqs.push({
          id: String(row.id),
          materiaId: row.materia_id ? String(row.materia_id) : null,
          preguntaFrecuente: String(row.pregunta_frecuente || ''),
          pistaSinSpoiler: String(row.pista_socratica_sin_spoiler || '').trim(),
          respuestaCompleta: String(row.respuesta_isa_markdown || '').trim(),
          categoria: String(row.categoria || 'ACADEMICA')
        });
      }

      const list: ConceptFamilySummary[] = Array.from(map.entries())
        .map(([familyId, data]) => {
          const sortedQuestions = data.questions.sort((a, b) => a.variantNum - b.variantNum);
          const sortedRetos = data.retos.sort((a, b) => a.orden - b.orden);
          const mainReto = sortedRetos.find(r => r.orden === 1) || sortedRetos[0];
          const mainQ = sortedQuestions.find(q => q.isMain) || sortedQuestions[0];

          const officialTip = mainReto?.tipExamen || mainQ?.tipExamen || '';
          const officialRule = mainReto?.reglaDeOro || mainQ?.reglaDeOro || '';
          const officialAnalogy = mainReto?.analogiaMashal || mainQ?.analogiaMashal || '';

          const allTips = new Set<string>(
            [...sortedRetos.map(r => r.tipExamen), ...sortedQuestions.map(q => q.tipExamen)].filter(Boolean)
          );
          const hasTipMismatch = allTips.size > 1;

          return {
            familyId,
            materiaId: data.materiaId,
            materiaName: subjectNameMap.get(data.materiaId) || data.materiaId || 'Sin materia',
            officialTip,
            officialRule,
            officialAnalogy,
            hasTipMismatch,
            questions: sortedQuestions,
            retos: sortedRetos,
            faqs: data.faqs
          };
        })
        .sort((a, b) => a.familyId.localeCompare(b.familyId));

      setFamilies(list);
      setOrphanQuestionsCount(orphans);
    } catch (err) {
      console.warn('Error cargando familias conceptuales:', err);
    } finally {
      setIsLoading(false);
    }
  }, [subjectNameMap]);

  useEffect(() => {
    loadFamiliesFromDb();
  }, [loadFamiliesFromDb]);

  const handleUnifyFamilyTip = async (fam: ConceptFamilySummary) => {
    const client = supabaseWrapper.getClient();
    if (!client || !fam.officialTip) return;

    setIsUnifyingId(fam.familyId);
    try {
      const updatePayload: Record<string, string> = {
        tip_examen: fam.officialTip
      };

      await Promise.all([
        client
          .from('catalogo_retos_socraticos')
          .update(updatePayload)
          .eq('familia_concepto_id', fam.familyId),
        client
          .from('preguntas_banco_canonico')
          .update(updatePayload)
          .eq('familia_concepto_id', fam.familyId)
      ]);

      onNotify?.(`Tip de examen unificado en preguntas y retos de la familia ${fam.familyId} (sin alterar FAQs de Azriel).`, 'success');
      await loadFamiliesFromDb();
    } catch {
      onNotify?.(`No se pudo unificar el tip de la familia ${fam.familyId}.`, 'error');
    } finally {
      setIsUnifyingId(null);
    }
  };

  const filteredFamilies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return families.filter(fam => {
      if (subjectFilter !== 'ALL' && fam.materiaId !== subjectFilter) return false;
      const isComplete = fam.questions.length > 0 && fam.retos.length > 0 && fam.faqs.length > 0;
      if (healthFilter === 'COMPLETE' && !isComplete) return false;
      if (healthFilter === 'INCOMPLETE' && isComplete) return false;
      if (!q) return true;
      return (
        fam.familyId.toLowerCase().includes(q) ||
        fam.materiaName.toLowerCase().includes(q) ||
        fam.retos.some(r => r.titulo.toLowerCase().includes(q)) ||
        fam.questions.some(qu => qu.questionLatex.toLowerCase().includes(q))
      );
    });
  }, [families, searchQuery, subjectFilter, healthFilter]);

  const stats = useMemo(() => {
    const complete = families.filter(
      f => f.questions.length > 0 && f.retos.length > 0 && f.faqs.length > 0
    ).length;
    const withoutRetos = families.filter(f => f.retos.length === 0).length;
    const withoutFaqs = families.filter(f => f.faqs.length === 0).length;
    return { total: families.length, complete, withoutRetos, withoutFaqs };
  }, [families]);

  if (!isCloudConnected) {
    return (
      <div className={`${ADMIN_TOKENS.cardElevated} p-6 text-center space-y-2`}>
        <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
        <h3 className="text-sm font-black text-white">Conecta Supabase para inspeccionar Familias</h3>
        <p className="text-xs text-slate-400">
          Esta vista cruza `preguntas_banco_canonico`, `catalogo_retos_socraticos` y `consultas_frecuentes_tutor` por `familia_concepto_id`.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* KPIs de Salud de Familias */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className={`${ADMIN_TOKENS.cardSurface} p-3.5`}>
          <span className="text-[10px] font-bold uppercase text-slate-400 block">Total Familias</span>
          <strong className="text-xl font-black text-white">{stats.total}</strong>
        </div>
        <div className={`${ADMIN_TOKENS.cardSurface} p-3.5`}>
          <span className="text-[10px] font-bold uppercase text-emerald-400 block">Completas (P+R+FAQ)</span>
          <strong className="text-xl font-black text-emerald-400">{stats.complete}</strong>
        </div>
        <div className={`${ADMIN_TOKENS.cardSurface} p-3.5`}>
          <span className="text-[10px] font-bold uppercase text-amber-400 block">Sin Retos Mashal</span>
          <strong className="text-xl font-black text-amber-400">{stats.withoutRetos}</strong>
        </div>
        <div className={`${ADMIN_TOKENS.cardSurface} p-3.5`}>
          <span className="text-[10px] font-bold uppercase text-cyan-400 block">Sin FAQs Azriel</span>
          <strong className="text-xl font-black text-cyan-400">{stats.withoutFaqs}</strong>
        </div>
        <div className={`${ADMIN_TOKENS.cardSurface} p-3.5`}>
          <span className="text-[10px] font-bold uppercase text-rose-400 block">Preguntas sin Familia</span>
          <strong className="text-xl font-black text-rose-400">{orphanQuestionsCount}</strong>
        </div>
      </div>

      {/* Barra de Filtros */}
      <div className={`${ADMIN_TOKENS.cardElevated} p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3`}>
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar familia_concepto_id, título de reto o pregunta..."
            className={`${ADMIN_TOKENS.inputField} pl-8`}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={subjectFilter}
            onChange={e => setSubjectFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
          >
            <option value="ALL">Todas las materias</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id}>
                {s.nombre}
              </option>
            ))}
          </select>

          {([
            { id: 'ALL' as const, label: 'Todas' },
            { id: 'COMPLETE' as const, label: 'Completas' },
            { id: 'INCOMPLETE' as const, label: 'Incompletas' }
          ]).map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setHealthFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                healthFilter === f.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {f.label}
            </button>
          ))}

          <button type="button" onClick={loadFamiliesFromDb} className={ADMIN_TOKENS.btnSecondary}>
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      {/* Listado de Familias */}
      {isLoading ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center text-xs text-slate-400`}>
          Cargando familias conceptuales desde Supabase...
        </div>
      ) : filteredFamilies.length === 0 ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center text-xs text-slate-400`}>
          No se encontraron familias con los filtros actuales.
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredFamilies.map(fam => {
            const isExpanded = expandedFamilyId === fam.familyId;
            const isComplete = fam.questions.length > 0 && fam.retos.length > 0 && fam.faqs.length > 0;

            return (
              <div key={fam.familyId} className={`${ADMIN_TOKENS.cardSurface} overflow-hidden`}>
                <button
                  type="button"
                  onClick={() => setExpandedFamilyId(isExpanded ? null : fam.familyId)}
                  className="w-full p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-slate-800/40 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <GitBranch className="w-4 h-4 text-purple-400 shrink-0" />
                      <strong className="text-xs sm:text-sm font-black text-white font-mono">
                        {fam.familyId}
                      </strong>
                      <span className={ADMIN_TOKENS.badgePrimary}>{fam.materiaName}</span>
                      {isComplete ? (
                        <span className={ADMIN_TOKENS.badgeSuccess}>✓ Completa</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-lg bg-amber-950/70 border border-amber-700/60 text-amber-300 text-[10px] font-black uppercase">
                          Incompleta
                        </span>
                      )}
                      {fam.hasTipMismatch && (
                        <span className="px-2 py-0.5 rounded-lg bg-rose-950/80 border border-rose-700/70 text-rose-300 text-[10px] font-black uppercase">
                          ⚠ Tips distintos
                        </span>
                      )}
                    </div>
                    {fam.retos[0] && (
                      <span className="text-xs text-slate-400 block truncate">
                        Reto principal: {fam.retos[0].titulo}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-bold text-slate-200 flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{fam.questions.length} preg.</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-bold text-slate-200 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>{fam.retos.length} retos</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-bold text-slate-200 flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{fam.faqs.length} FAQs</span>
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (() => {
                  const innerTab =
                    activeInnerTabByFamily[fam.familyId] ||
                    (fam.retos.length > 0 ? 'RETOS' : 'PREGUNTAS');

                  return (
                    <div className="p-4 pt-3 border-t border-slate-800 space-y-4 text-xs animate-fadeIn">
                      {/* Guía Mashal Oficial de la Familia (igual que la ve el alumno) */}
                      <div className="rounded-2xl bg-slate-950/90 border border-amber-500/35 p-4 space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-300">
                            <Eye className="w-3.5 h-3.5" />
                            <span>Vista Estudiante · Guía Mashal de la Familia</span>
                          </span>
                          <div className="flex items-center gap-2 flex-wrap">
                            {(fam.officialAnalogy || fam.officialTip || fam.officialRule) && (
                              <SpeakTextButton
                                speechKey={`fam-mashal-${fam.familyId}`}
                                text={`${fam.officialAnalogy ? `Analogía Mashal: ${fam.officialAnalogy}. ` : ''}${fam.officialRule ? `Regla de oro: ${fam.officialRule}. ` : ''}${fam.officialTip ? `Tip de examen: ${fam.officialTip}.` : ''}`}
                                labelIdle="Escuchar Mashal"
                              />
                            )}
                            {fam.officialTip && fam.hasTipMismatch && (
                              <button
                                type="button"
                                disabled={isUnifyingId === fam.familyId}
                                onClick={() => handleUnifyFamilyTip(fam)}
                                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black text-[11px] shrink-0 transition-all"
                              >
                                {isUnifyingId === fam.familyId ? 'Unificando...' : '⚡ Unificar Tip en la familia'}
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 border-l-4 border-l-amber-400 space-y-1">
                            <span className="text-[10px] font-black uppercase text-amber-400 inline-flex items-center gap-1">
                              <Lightbulb className="w-3.5 h-3.5" /> Analogía Mashal
                            </span>
                            <div className="text-slate-100 italic leading-relaxed">
                              <MathRenderer text={fam.officialAnalogy || 'Sin analogía registrada.'} />
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase text-cyan-400 inline-flex items-center gap-1">
                              <Trophy className="w-3.5 h-3.5" /> Regla de Oro
                            </span>
                            <div className="text-slate-100 font-medium leading-relaxed">
                              <MathRenderer text={fam.officialRule || 'Sin regla de oro registrada.'} />
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                            <span className="text-[10px] font-black uppercase text-emerald-400 inline-flex items-center gap-1">
                              <Compass className="w-3.5 h-3.5" /> Tip de Examen (&lt; 60s)
                            </span>
                            <div className="text-slate-200 leading-relaxed">
                              <MathRenderer text={fam.officialTip || 'Sin tip registrado aún.'} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Pestañas internas limpias (sin columnas apretadas) */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {[
                          { id: 'RETOS' as const, label: `🎯 Retos Mashal (${fam.retos.length})` },
                          { id: 'PREGUNTAS' as const, label: `📝 Preguntas Banco (${fam.questions.length})` },
                          { id: 'FAQS' as const, label: `💬 Tutor IA Azriel/Isa (${fam.faqs.length})` }
                        ].map(tab => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() =>
                              setActiveInnerTabByFamily(prev => ({ ...prev, [fam.familyId]: tab.id }))
                            }
                            className={`px-3.5 py-2 rounded-xl font-black text-xs border transition-all ${
                              innerTab === tab.id
                                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {/* TAB 1: RETOS MASHAL COMO LOS VE EL ESTUDIANTE */}
                      {innerTab === 'RETOS' && (
                        <div className="space-y-3">
                          {fam.retos.length === 0 ? (
                            <p className="text-slate-500 italic p-4 text-center rounded-2xl bg-slate-950 border border-slate-800">
                              Sin retos en catalogo_retos_socraticos para esta familia.
                            </p>
                          ) : (
                            fam.retos.map(r => (
                              <div
                                key={r.id}
                                className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                              >
                                <div className="flex items-center justify-between gap-2 flex-wrap pb-2 border-b border-slate-200 dark:border-slate-800">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-black">
                                      {r.orden === 1 ? '⭐ Reto Principal' : `Gemelo #${r.orden}`}
                                    </span>
                                    <strong className="text-slate-900 dark:text-white text-xs sm:text-sm">
                                      {r.titulo}
                                    </strong>
                                  </div>
                                  <span className="font-mono text-[10px] text-slate-500">
                                    {r.dificultad} · {r.id}
                                  </span>
                                </div>

                                {r.enunciadoProblema && (
                                  <div className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                                    <MathRenderer text={r.enunciadoProblema} />
                                  </div>
                                )}

                                {r.opciones.length > 0 && (
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {r.opciones.map(opt => {
                                      const isCorr = opt.id.toUpperCase() === r.opcionCorrecta;
                                      return (
                                        <div
                                          key={opt.id}
                                          className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                                            isCorr
                                              ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/50 text-emerald-900 dark:text-emerald-100 font-bold'
                                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                                          }`}
                                        >
                                          <span
                                            className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                                              isCorr
                                                ? 'bg-emerald-500 text-slate-950'
                                                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                            }`}
                                          >
                                            {opt.id}
                                          </span>
                                          <div className="flex-1 min-w-0">
                                            <MathRenderer text={opt.texto} />
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}

                                {(r.solucionPasoAPaso || r.trampaTipica) && (
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                                    {r.solucionPasoAPaso && (
                                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                                        <span className="text-[10px] font-black uppercase text-slate-500 block">
                                          📘 Solución Paso a Paso
                                        </span>
                                        <div className="text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                                          <MathRenderer text={r.solucionPasoAPaso} />
                                        </div>
                                      </div>
                                    )}
                                    {r.trampaTipica && (
                                      <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-slate-900 border border-rose-200 dark:border-slate-800 space-y-1">
                                        <span className="text-[10px] font-black uppercase text-rose-600 dark:text-rose-400 inline-flex items-center gap-1">
                                          <AlertTriangle className="w-3 h-3" /> Trampa Típica
                                        </span>
                                        <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                          <MathRenderer text={r.trampaTipica} />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* TAB 2: PREGUNTAS DEL BANCO COMO LAS VE EL ESTUDIANTE */}
                      {innerTab === 'PREGUNTAS' && (
                        <div className="space-y-3">
                          {fam.questions.length === 0 ? (
                            <p className="text-slate-500 italic p-4 text-center rounded-2xl bg-slate-950 border border-slate-800">
                              Sin preguntas vinculadas a esta familia.
                            </p>
                          ) : (
                            fam.questions.map(q => (
                              <div
                                key={q.id}
                                className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                              >
                                <div className="flex items-center justify-between gap-2 flex-wrap text-[10px]">
                                  <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-black">
                                      {q.isMain ? 'Principal' : `Variante #${q.variantNum}`}
                                    </span>
                                    <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                                      {q.status === 'REVISION' ? 'Por Revisar' : q.status}
                                    </span>
                                  </div>
                                  <span className="font-mono text-slate-500">{q.id}</span>
                                </div>

                                <div className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                                  <MathRenderer text={q.questionLatex} />
                                </div>

                                {q.diagramImageUrl && (
                                  <div className="flex justify-center">
                                    <QuestionDiagramImage
                                      src={q.diagramImageUrl}
                                      alt={`Diagrama de ${q.id}`}
                                      className="max-h-48 w-auto rounded-xl bg-white p-1.5 border border-slate-200 dark:border-slate-700"
                                      showRecipeBadge
                                    />
                                  </div>
                                )}

                                {(q.stepByStepSolution || q.trapAnalysis) && (
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                                    {q.stepByStepSolution && (
                                      <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                                        <span className="text-[10px] font-black uppercase text-slate-500 block">
                                          📘 Solución Paso a Paso
                                        </span>
                                        <div className="text-slate-800 dark:text-slate-200 whitespace-pre-line">
                                          <MathRenderer text={q.stepByStepSolution} />
                                        </div>
                                      </div>
                                    )}
                                    {q.trapAnalysis && (
                                      <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-slate-900 border border-rose-200 dark:border-slate-800 space-y-1">
                                        <span className="text-[10px] font-black uppercase text-rose-600 dark:text-rose-400 block">
                                          ⚠️ Trampa Cognitiva
                                        </span>
                                        <div className="text-slate-700 dark:text-slate-300">
                                          <MathRenderer text={q.trapAnalysis} />
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* TAB 3: FAQS DEL TUTOR IA (ANTES SIN SPOILER / DESPUÉS COMPLETO) */}
                      {innerTab === 'FAQS' && (
                        <div className="space-y-3">
                          {fam.faqs.length === 0 ? (
                            <p className="text-slate-500 italic p-4 text-center rounded-2xl bg-slate-950 border border-slate-800">
                              Sin FAQs registradas en consultas_frecuentes_tutor para esta familia.
                            </p>
                          ) : (
                            fam.faqs.map(f => (
                              <div
                                key={f.id}
                                className="rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-black text-[10px] inline-flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> {f.categoria}
                                  </span>
                                  <span className="font-mono text-[10px] text-slate-500">{f.id}</span>
                                </div>

                                <div className="text-sm font-bold text-slate-900 dark:text-white">
                                  <MathRenderer text={f.preguntaFrecuente} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                  {f.pistaSinSpoiler && (
                                    <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-slate-900 border border-amber-300/50 dark:border-slate-800 space-y-1">
                                      <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-400 block">
                                        🤫 Modo ANTES (Sin Spoiler)
                                      </span>
                                      <div className="text-slate-800 dark:text-slate-200">
                                        <MathRenderer text={f.pistaSinSpoiler} />
                                      </div>
                                    </div>
                                  )}
                                  {f.respuestaCompleta && (
                                    <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-slate-900 border border-emerald-300/50 dark:border-slate-800 space-y-1">
                                      <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block">
                                        ✅ Modo DESPUÉS (Explicación Completa)
                                      </span>
                                      <div className="text-slate-800 dark:text-slate-200 whitespace-pre-line">
                                        <MathRenderer text={f.respuestaCompleta} />
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
