import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { SubjectRecord } from '../../types/adminSchema';
import { ADMIN_TOKENS } from './adminTokens';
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
  CheckCircle2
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
  readonly isMain: boolean;
  readonly variantNum: number;
  readonly lecturaId: string | null;
  readonly tipExamen: string;
  readonly reglaDeOro: string;
  readonly analogiaMashal: string;
}

interface FamilyRetoItem {
  readonly id: string;
  readonly materiaId: string;
  readonly titulo: string;
  readonly orden: number;
  readonly tipExamen: string;
  readonly reglaDeOro: string;
  readonly analogiaMashal: string;
}

interface FamilyFaqItem {
  readonly id: string;
  readonly materiaId: string | null;
  readonly preguntaFrecuente: string;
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
        client
          .from('preguntas_banco_canonico')
          .select('id, materia_id, familia_concepto_id, es_pregunta_principal, variante_num, lectura_id, pregunta_latex, tip_examen, regla_de_oro, analogia_mashal')
          .eq('activo', true)
          .limit(1000),
        client
          .from('catalogo_retos_socraticos')
          .select('id, materia_id, familia_concepto_id, titulo, orden_en_familia, tip_examen, regla_de_oro, analogia_mashal')
          .eq('activo', true)
          .limit(1000),
        client
          .from('consultas_frecuentes_tutor')
          .select('id, materia_id, familia_concepto_id, pregunta_frecuente, categoria')
          .eq('activo', true)
          .limit(1000)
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
          isMain: Boolean(row.es_pregunta_principal),
          variantNum: Number(row.variante_num) || 1,
          lecturaId: row.lectura_id ? String(row.lectura_id) : null,
          tipExamen: String(row.tip_examen || '').trim(),
          reglaDeOro: String(row.regla_de_oro || '').trim(),
          analogiaMashal: String(row.analogia_mashal || '').trim()
        });
      }

      for (const row of (rRes.data || []) as any[]) {
        const famId = String(row.familia_concepto_id || '').trim();
        if (!famId) continue;
        const entry = ensureFamily(famId, String(row.materia_id || ''));
        entry.retos.push({
          id: String(row.id),
          materiaId: String(row.materia_id || ''),
          titulo: String(row.titulo || ''),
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

                {isExpanded && (
                  <div className="p-4 pt-3 border-t border-slate-800 space-y-3 text-xs animate-fadeIn">
                    {/* Banner del Tip Único de la Familia + Botón Unificar */}
                    <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-700/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div className="space-y-0.5 min-w-0">
                        <span className="text-[10px] font-black uppercase text-amber-400 block">
                          Tip Único de la Familia (debe aplicar a todos los ejercicios)
                        </span>
                        <p className="text-xs text-amber-100 leading-relaxed">
                          {fam.officialTip || 'Sin tip registrado aún en el reto principal.'}
                        </p>
                      </div>
                      {fam.officialTip && fam.hasTipMismatch && (
                        <button
                          type="button"
                          disabled={isUnifyingId === fam.familyId}
                          onClick={() => handleUnifyFamilyTip(fam)}
                          className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black text-xs shrink-0 transition-all"
                        >
                          {isUnifyingId === fam.familyId ? 'Unificando...' : '⚡ Unificar Tip en la familia'}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {/* Columna 1: Preguntas */}
                    <div className={`${ADMIN_TOKENS.subSurface} p-3 space-y-2`}>
                      <span className="text-[10px] font-black uppercase text-cyan-400 block">
                        Preguntas en Banco ({fam.questions.length})
                      </span>
                      {fam.questions.length === 0 ? (
                        <span className="text-slate-500 italic block">Sin preguntas vinculadas</span>
                      ) : (
                        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                          {fam.questions.map(q => (
                            <div key={q.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                              <div className="flex items-center justify-between gap-1 text-[10px]">
                                <span className="font-mono text-slate-400 truncate">{q.id}</span>
                                <span className="text-cyan-300 font-bold shrink-0">
                                  {q.isMain ? 'Principal' : `Var #${q.variantNum}`}
                                </span>
                              </div>
                              <p className="text-slate-200 line-clamp-2">{q.questionLatex}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Columna 2: Retos Socráticos */}
                    <div className={`${ADMIN_TOKENS.subSurface} p-3 space-y-2`}>
                      <span className="text-[10px] font-black uppercase text-amber-400 block">
                        Retos Socráticos ({fam.retos.length})
                      </span>
                      {fam.retos.length === 0 ? (
                        <span className="text-slate-500 italic block">Sin retos en catalogo_retos_socraticos</span>
                      ) : (
                        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                          {fam.retos.map(r => (
                            <div key={r.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-0.5">
                              <div className="flex items-center justify-between gap-1 text-[10px]">
                                <span className="font-mono text-slate-400 truncate">{r.id}</span>
                                <span className="text-amber-300 font-bold">#{r.orden}</span>
                              </div>
                              <p className="text-slate-200 font-semibold">{r.titulo}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Columna 3: FAQs de Azriel */}
                    <div className={`${ADMIN_TOKENS.subSurface} p-3 space-y-2`}>
                      <span className="text-[10px] font-black uppercase text-emerald-400 block">
                        Preguntas Frecuentes Azriel ({fam.faqs.length})
                      </span>
                      {fam.faqs.length === 0 ? (
                        <span className="text-slate-500 italic block">Sin FAQs en consultas_frecuentes_tutor</span>
                      ) : (
                        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                          {fam.faqs.map(f => (
                            <div key={f.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-0.5">
                              <div className="flex items-center justify-between gap-1 text-[10px]">
                                <span className="text-emerald-300 font-bold flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" /> {f.categoria}
                                </span>
                              </div>
                              <p className="text-slate-200">{f.preguntaFrecuente}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
