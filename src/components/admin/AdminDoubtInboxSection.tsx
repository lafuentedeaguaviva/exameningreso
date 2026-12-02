import React, { useCallback, useEffect, useState } from 'react';
import {
  SocraticFaqTutorService,
  StudentDoubtInboxItem
} from '../../domain/services/socraticFaqTutorService';
import { ADMIN_TOKENS } from './adminTokens';
import {
  MessageSquare,
  RefreshCw,
  CheckCircle2,
  Trash2,
  Send,
  Clock,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface AdminDoubtInboxSectionProps {
  readonly isCloudConnected: boolean;
  readonly onNotify: (message: string, type: 'success' | 'error') => void;
  readonly onPendingCountChange?: (pendingCount: number) => void;
}

export const AdminDoubtInboxSection: React.FC<AdminDoubtInboxSectionProps> = ({
  isCloudConnected,
  onNotify,
  onPendingCountChange
}) => {
  const [statusFilter, setStatusFilter] = useState<'PENDIENTE' | 'CURADA_PUBLICADA' | 'DESCARTADA' | 'ALL'>('PENDIENTE');
  const [doubts, setDoubts] = useState<ReadonlyArray<StudentDoubtInboxItem>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeDoubtId, setActiveDoubtId] = useState<string | null>(null);

  // Campos del formulario de respuesta en voz de Azriel
  const [questionDraft, setQuestionDraft] = useState<string>('');
  const [answerDraft, setAnswerDraft] = useState<string>('');
  const [keywordsDraft, setKeywordsDraft] = useState<string>('');
  const [analogyDraft, setAnalogyDraft] = useState<string>('');
  const [tipDraft, setTipDraft] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const loadDoubts = useCallback(async () => {
    setIsLoading(true);
    const list = await SocraticFaqTutorService.fetchDoubtInbox(statusFilter);
    setDoubts(list);
    if (statusFilter === 'PENDIENTE' && onPendingCountChange) {
      onPendingCountChange(list.length);
    } else if (onPendingCountChange) {
      const pendingOnly = await SocraticFaqTutorService.fetchDoubtInbox('PENDIENTE');
      onPendingCountChange(pendingOnly.length);
    }
    setIsLoading(false);
  }, [statusFilter, onPendingCountChange]);

  useEffect(() => {
    loadDoubts();
  }, [loadDoubts]);

  const handleOpenReplyForm = (item: StudentDoubtInboxItem) => {
    setActiveDoubtId(item.id);
    setQuestionDraft(item.textoConsultaEstudiante);
    setAnswerDraft('');
    setKeywordsDraft('');
    setAnalogyDraft('');
    setTipDraft('');
  };

  const handlePublish = async (doubt: StudentDoubtInboxItem) => {
    if (!questionDraft.trim() || !answerDraft.trim()) {
      onNotify('Escribe tanto la pregunta como la respuesta de Azriel antes de publicar.', 'error');
      return;
    }

    setIsSubmitting(true);
    const keywordsArr = keywordsDraft
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const res = await SocraticFaqTutorService.publishDoubtAsFaq({
      doubt,
      questionLabel: questionDraft,
      answerMarkdown: answerDraft,
      keywords: keywordsArr,
      analogy: analogyDraft,
      examTip: tipDraft
    });

    setIsSubmitting(false);

    if (res.success) {
      onNotify('¡Respuesta publicada en Azriel! Ahora todos los estudiantes la verán al instante ($0 tokens).', 'success');
      setActiveDoubtId(null);
      await loadDoubts();
    } else {
      onNotify(`No se pudo publicar: ${res.errorMessage || 'Error desconocido'}`, 'error');
    }
  };

  const handleDiscard = async (doubtId: string) => {
    setIsSubmitting(true);
    const ok = await SocraticFaqTutorService.discardDoubt(doubtId);
    setIsSubmitting(false);
    if (ok) {
      onNotify('Duda marcada como descartada.', 'success');
      if (activeDoubtId === doubtId) setActiveDoubtId(null);
      await loadDoubts();
    } else {
      onNotify('No se pudo descartar la duda.', 'error');
    }
  };

  if (!isCloudConnected) {
    return (
      <div className={`${ADMIN_TOKENS.cardElevated} p-6 text-center space-y-2`}>
        <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
        <h3 className="text-sm font-black text-slate-900 dark:text-white">
          Conecta Supabase para gestionar el Buzón de Dudas
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Las consultas enviadas por estudiantes desde el chat de Azriel se almacenan en `public.buzon_dudas_pendientes_ia`.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Cabecera y Filtros */}
      <div className={`${ADMIN_TOKENS.cardElevated} p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
        <div className="space-y-0.5">
          <span className="text-[10px] font-black uppercase tracking-wider text-cyan-500 block">
            Aprendizaje Continuo de Azriel ($0 Tokens)
          </span>
          <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-500" />
            <span>Buzón de Dudas de Estudiantes</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Responde una vez aquí y la respuesta quedará publicada en `consultas_frecuentes_tutor` para todos los estudiantes.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {([
            { id: 'PENDIENTE' as const, label: 'Pendientes' },
            { id: 'CURADA_PUBLICADA' as const, label: 'Publicadas' },
            { id: 'DESCARTADA' as const, label: 'Descartadas' },
            { id: 'ALL' as const, label: 'Todas' }
          ]).map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                statusFilter === tab.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}

          <button
            type="button"
            onClick={loadDoubts}
            className={ADMIN_TOKENS.btnSecondary}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      {/* Lista de Dudas */}
      {isLoading ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center text-xs text-slate-500 dark:text-slate-400`}>
          Cargando dudas desde Supabase...
        </div>
      ) : doubts.length === 0 ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center space-y-2`}>
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            No hay dudas en estado "{statusFilter === 'ALL' ? 'Todas' : statusFilter}"
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cuando un estudiante use el botón "✏️ Otro" en el chat de Azriel, su pregunta aparecerá aquí lista para responder.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {doubts.map(item => {
            const isReplying = activeDoubtId === item.id;
            const dateLabel = item.ultimaAparicion
              ? new Date(item.ultimaAparicion).toLocaleString('es-BO', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                })
              : 'Reciente';

            return (
              <div
                key={item.id}
                className={`${ADMIN_TOKENS.cardSurface} p-4 sm:p-5 space-y-3`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          item.estado === 'PENDIENTE'
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-400/40'
                            : item.estado === 'CURADA_PUBLICADA'
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-400/40'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {item.estado === 'PENDIENTE'
                          ? '⏳ Pendiente'
                          : item.estado === 'CURADA_PUBLICADA'
                            ? '✓ Publicada en Azriel'
                            : 'Descartada'}
                      </span>

                      {item.materiaId && (
                        <span className="px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-bold">
                          Materia: {item.materiaId}
                        </span>
                      )}

                      <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{dateLabel}</span>
                      </span>
                    </div>

                    <p className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                      "{item.textoConsultaEstudiante}"
                    </p>

                    {item.contextoPantalla && (
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                        Contexto: {item.contextoPantalla}
                      </span>
                    )}
                  </div>

                  {item.estado === 'PENDIENTE' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => (isReplying ? setActiveDoubtId(null) : handleOpenReplyForm(item))}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{isReplying ? 'Cerrar editor' : 'Responder en Azriel'}</span>
                      </button>

                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => handleDiscard(item.id)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30"
                        title="Descartar duda"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Editor Inline para Responder y Publicar como FAQ de Azriel */}
                {isReplying && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-fadeIn">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                        Pregunta publicada en Azriel (puedes pulir la redacción):
                      </label>
                      <input
                        type="text"
                        value={questionDraft}
                        onChange={e => setQuestionDraft(e.target.value)}
                        className={ADMIN_TOKENS.inputField}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                        Respuesta en tono Azriel (alegre, cordial y juvenil — soporta **negritas** y LaTeX):
                      </label>
                      <textarea
                        rows={4}
                        value={answerDraft}
                        onChange={e => setAnswerDraft(e.target.value)}
                        placeholder="Ej. ¡Qué buena pregunta! Mira qué fácil se entiende: ..."
                        className={`${ADMIN_TOKENS.inputField} resize-y`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                          Palabras clave (separadas por coma):
                        </label>
                        <input
                          type="text"
                          value={keywordsDraft}
                          onChange={e => setKeywordsDraft(e.target.value)}
                          placeholder="ej. dial up, telefono, 56kbps"
                          className={ADMIN_TOKENS.inputField}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                          Analogía cotidiana (opcional):
                        </label>
                        <input
                          type="text"
                          value={analogyDraft}
                          onChange={e => setAnalogyDraft(e.target.value)}
                          placeholder="Como usar un teléfono antiguo..."
                          className={ADMIN_TOKENS.inputField}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block">
                          Tip de examen (opcional):
                        </label>
                        <input
                          type="text"
                          value={tipDraft}
                          onChange={e => setTipDraft(e.target.value)}
                          placeholder="Descarta términos modernos..."
                          className={ADMIN_TOKENS.inputField}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveDoubtId(null)}
                        className={ADMIN_TOKENS.btnSecondary}
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        disabled={isSubmitting || !answerDraft.trim()}
                        onClick={() => handlePublish(item)}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmitting ? 'Publicando...' : 'Publicar en Azriel'}</span>
                      </button>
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
