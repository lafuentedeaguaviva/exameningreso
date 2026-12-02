import React, { useEffect, useMemo, useState } from 'react';
import { UserProfile } from '../../types/user';
import { SelectedCareerTarget } from '../../types/admissions';
import { QuestionCanonical } from '../../types/questions';
import { AcademicSearchService } from '../../domain/services/academicSearchService';
import {
  CompetitiveArenaService,
  CompetitiveEventItem,
  CompetitiveLeaderboardEntry,
  resolveTournamentPhase
} from '../../domain/services/competitiveArenaService';
import { TrapNotebookService } from '../../domain/services/trapNotebookService';
import { MathRenderer } from '../socratic/MathRenderer';
import {
  Trophy,
  Users,
  Clock,
  Play,
  Plus,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShieldAlert,
  Medal,
  Hash,
  Lock,
  Bell,
  FastForward,
  Eye,
  GraduationCap
} from 'lucide-react';

interface CompetitiveArenaViewProps {
  readonly userProfile: UserProfile;
  readonly activeCareer?: SelectedCareerTarget;
  readonly savedCareersList?: ReadonlyArray<SelectedCareerTarget>;
  readonly onAddCareerFromArena?: (target: SelectedCareerTarget) => void;
  readonly onOpenProfileModal?: () => void;
}

function formatDuration(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatCountdownToStart(msRemaining: number): string {
  const totalSec = Math.max(0, Math.floor(msRemaining / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (days > 0) {
    return `${days}d ${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export const CompetitiveArenaView: React.FC<CompetitiveArenaViewProps> = ({
  userProfile,
  activeCareer,
  savedCareersList = [],
  onAddCareerFromArena,
  onOpenProfileModal
}) => {
  const [arenaScope, setArenaScope] = useState<'MY_CAREERS' | 'OTHER_CAREERS'>('MY_CAREERS');
  const [editionMode, setEditionMode] = useState<'CURRENT_OR_NEXT' | 'LAST_FINISHED'>('CURRENT_OR_NEXT');
  const [events, setEvents] = useState<ReadonlyArray<CompetitiveEventItem>>([]);
  const [selectedEvent, setSelectedEvent] = useState<CompetitiveEventItem | null>(null);
  const [leaderboard, setLeaderboard] = useState<ReadonlyArray<CompetitiveLeaderboardEntry>>([]);
  const [registeredIds, setRegisteredIds] = useState<ReadonlyArray<string>>(() =>
    CompetitiveArenaService.getRegisteredEventIds()
  );

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [demoPhaseOverride, setDemoPhaseOverride] = useState<'EN_VIVO' | 'FINALIZADO' | null>(null);

  const [joinCodeInput, setJoinCodeInput] = useState<string>('');
  const [newRoomQuestionCount, setNewRoomQuestionCount] = useState<number>(15);
  const [newRoomDelayMin, setNewRoomDelayMin] = useState<number>(5);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [isRunningMatch, setIsRunningMatch] = useState<boolean>(false);
  const [matchStartedAtMs, setMatchStartedAtMs] = useState<number>(0);
  const [matchClosingAtMs, setMatchClosingAtMs] = useState<number>(0);
  const [matchQuestions, setMatchQuestions] = useState<ReadonlyArray<QuestionCanonical>>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    const clock = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    let mounted = true;
    setDemoPhaseOverride(null);
    CompetitiveArenaService.listEvents(editionMode, {
      savedCareers: savedCareersList,
      activeCareerId: activeCareer?.careerId,
      scope: arenaScope
    }).then(list => {
      if (!mounted) return;
      setEvents(list);
      setSelectedEvent(list[0] || null);
    });
    return () => {
      mounted = false;
    };
  }, [editionMode, arenaScope, savedCareersList, activeCareer?.careerId]);

  useEffect(() => {
    if (!selectedEvent) return;
    let mounted = true;
    CompetitiveArenaService.getLeaderboardForEvent(selectedEvent).then(board => {
      if (mounted) setLeaderboard(board);
    });
    return () => {
      mounted = false;
    };
  }, [selectedEvent]);

  const effectivePhase = useMemo(() => {
    if (!selectedEvent) return 'SALA_ESPERA';
    if (demoPhaseOverride) return demoPhaseOverride;
    return resolveTournamentPhase(selectedEvent, nowMs);
  }, [selectedEvent, demoPhaseOverride, nowMs]);

  const userSubmission = useMemo(
    () => (selectedEvent ? CompetitiveArenaService.hasUserSubmittedEvent(selectedEvent.id) : undefined),
    [selectedEvent, leaderboard]
  );

  const liveMatchSecondsRemaining = isRunningMatch
    ? Math.max(0, Math.floor((matchClosingAtMs - nowMs) / 1000))
    : 0;

  useEffect(() => {
    if (isRunningMatch && liveMatchSecondsRemaining === 0 && matchQuestions.length > 0) {
      handleFinishMatch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveMatchSecondsRemaining, isRunningMatch]);

  const handleStartMatch = async (eventItem: CompetitiveEventItem, isDemoStart = false) => {
    const sealed = await CompetitiveArenaService.getSealedQuestionsForEvent(eventItem);
    const startNow = Date.now();
    const closeTarget = isDemoStart
      ? startNow + eventItem.durationMinutes * 60 * 1000
      : eventItem.closesAtMs;

    setSelectedEvent(eventItem);
    setMatchQuestions(sealed);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setMatchStartedAtMs(startNow);
    setMatchClosingAtMs(closeTarget);
    if (isDemoStart) {
      setDemoPhaseOverride('EN_VIVO');
    }
    setIsRunningMatch(true);
  };

  const handleFinishMatch = async () => {
    if (!selectedEvent) return;
    let correct = 0;

    matchQuestions.forEach(q => {
      const chosenId = selectedAnswers[q.id];
      const chosenOpt = q.options.find(o => o.id === chosenId);
      const correctOpt = q.options.find(o => o.isCorrect);
      if (chosenOpt?.isCorrect) {
        correct += 1;
      } else if (chosenOpt && correctOpt) {
        TrapNotebookService.recordTrapFall({
          challengeId: q.id,
          challengeTitle: q.topic || q.subjectName,
          familyConceptId: q.conceptFamilyId,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          questionLatex: q.questionLatex,
          chosenOptionId: chosenOpt.label,
          chosenOptionText: chosenOpt.textLatex,
          correctOptionId: correctOpt.label,
          correctOptionText: correctOpt.textLatex,
          trapExplanation:
            chosenOpt.explanationLatex ||
            q.trapAnalysis ||
            'Distractor competitivo de selección rápida.',
          ruleOfGold:
            q.goldenRule || q.examTip || 'En competencia por cupos, asegura precisión antes que azar.'
        });
      }
    });

    const spentSec = Math.max(8, Math.floor((Date.now() - matchStartedAtMs) / 1000));
    setIsRunningMatch(false);

    const updatedBoard = await CompetitiveArenaService.submitParticipation({
      event: selectedEvent,
      userProfile,
      correctCount: correct,
      totalQuestions: matchQuestions.length,
      timeSpentSeconds: spentSec
    });
    setLeaderboard(updatedBoard);
  };

  const handleCreateRoom = async () => {
    const created = await CompetitiveArenaService.createFriendRoom({
      title: `Duelo ${activeCareer?.institutionAcronym || 'Bolivia'} — ${
        activeCareer?.careerName || 'Admisión'
      }`,
      institutionAcronym: activeCareer?.institutionAcronym || 'DUELO',
      careerId: activeCareer?.careerId || 'general',
      careerName: activeCareer?.careerName || 'Admisión General',
      questionCount: newRoomQuestionCount,
      startDelayMinutes: newRoomDelayMin
    });
    setArenaScope('MY_CAREERS');
    setEditionMode('CURRENT_OR_NEXT');
    const refreshed = await CompetitiveArenaService.listEvents('CURRENT_OR_NEXT', {
      savedCareers: savedCareersList,
      activeCareerId: activeCareer?.careerId,
      scope: 'MY_CAREERS'
    });
    setEvents(refreshed);
    setDemoPhaseOverride(null);
    setSelectedEvent(created);
  };

  const handleJoinRoom = async () => {
    if (!joinCodeInput.trim()) return;
    const joined = await CompetitiveArenaService.joinRoomByCode(joinCodeInput);
    if (joined) {
      setArenaScope('MY_CAREERS');
      setEditionMode('CURRENT_OR_NEXT');
      const refreshed = await CompetitiveArenaService.listEvents('CURRENT_OR_NEXT', {
        savedCareers: savedCareersList,
        activeCareerId: activeCareer?.careerId,
        scope: 'MY_CAREERS'
      });
      setEvents(refreshed);
      setDemoPhaseOverride(null);
      setSelectedEvent(joined);
      setJoinCodeInput('');
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // =========================================================================
  // VISTA EN VIVO RINDIENDO EL PLIEGO SELLADO COMPETITIVO (UNIFICADA MÓVIL/PC)
  // =========================================================================
  if (isRunningMatch && selectedEvent && matchQuestions.length > 0) {
    const q = matchQuestions[currentIdx];
    const answeredCount = Object.keys(selectedAnswers).length;

    return (
      <div className="max-w-4xl mx-auto space-y-4 animate-fadeIn">
        <div className="relative overflow-hidden p-4 rounded-3xl selah-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-500" />
          <div className="min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300 block truncate">
              🔴 {selectedEvent.roomCode ? `Sala ${selectedEvent.roomCode}` : 'Torneo Nacional en Vivo (Dom 9:00 PM)'}
            </span>
            <strong className="text-sm text-slate-900 dark:text-white">
              Pregunta {currentIdx + 1} de {matchQuestions.length} ({answeredCount} marcadas)
            </strong>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <div className="px-3 py-1.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 font-mono font-black text-xs sm:text-sm text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(liveMatchSecondsRemaining)}</span>
            </div>
            <button
              type="button"
              onClick={handleFinishMatch}
              className="px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 text-xs font-black shadow-xs"
            >
              Entregar Pliego
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 rounded-3xl selah-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-200/80 dark:border-slate-800 pb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 font-black uppercase">
              {q.subjectName}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Claves y puestos ocultos hasta el cierre general
            </span>
          </div>

          <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
            <MathRenderer text={q.questionLatex} />
          </div>

          <div className="space-y-2.5">
            {q.options.map(opt => {
              const isSelected = selectedAnswers[q.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers(prev => ({
                      ...prev,
                      [q.id]: opt.id
                    }))
                  }
                  className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-slate-900 dark:text-amber-100 shadow-xs'
                      : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-amber-400/60 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shrink-0 border ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 border-amber-400'
                        : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </span>
                  <div className="text-xs sm:text-sm font-medium flex-1 min-w-0">
                    <MathRenderer text={opt.textLatex} />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200/80 dark:border-slate-800 gap-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
              className="px-3.5 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 disabled:opacity-35 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            {currentIdx < matchQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx(prev => Math.min(matchQuestions.length - 1, prev + 1))}
                className="px-4 py-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 text-xs font-black flex items-center gap-1 shadow-xs"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishMatch}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Entregar Pliego</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LOBBY COMPETITIVO UNIFICADO (100% COHERENTE CLARO/OSCURO Y PERFECTO EN CELULAR)
  // =========================================================================
  const cutoffIndex = selectedEvent ? selectedEvent.availableSeats : 50;
  const cutoffScoreRef =
    leaderboard.length >= cutoffIndex
      ? leaderboard[cutoffIndex - 1]?.scoreOutOf100 || 65
      : leaderboard[Math.max(0, leaderboard.length - 1)]?.scoreOutOf100 || 65;

  const isRegistered = selectedEvent ? registeredIds.includes(selectedEvent.id) : false;
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="space-y-5 max-w-6xl mx-auto animate-fadeIn">
      {/* Cabecera Unificada con el Sistema de Diseño Selah (Cero Desbordes en Móvil y PC) */}
      <div className="relative overflow-hidden p-4 sm:p-7 rounded-3xl selah-card">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-500" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row gap-5 items-stretch justify-between">
          {/* Izquierda: Título, explicación, perfil competitivo público y selector de edición */}
          <div className="flex-1 min-w-0 space-y-3.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 text-[11px] font-black uppercase tracking-wider">
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>Domingos • 9:00 PM (Hora Bolivia)</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-800 dark:text-cyan-300 text-[10px] font-bold">
                Fuera de tu Plan • Shabat respetado
              </span>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Arena Nacional por Cupos & Duelos Sincronizados
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Cada <strong>Domingo a las 21:00 hrs en punto</strong> se abre el mismo pliego sellado para todo el país. Al cerrar (9:35 PM) se publica el <strong>Acta Oficial de Ganadores</strong> por <strong>1° Nota</strong> y <strong>2° Menor Tiempo</strong>.
            </p>

            {/* Banner de Identidad Pública del Usuario en la Arena */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-cyan-500/10 border border-amber-500/30 flex items-center justify-between gap-3 max-w-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-10 h-10 rounded-2xl bg-amber-400 text-2xl flex items-center justify-center shadow-xs shrink-0 select-none">
                  {userProfile.avatarEmoji || '🦅'}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <strong className="text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                      {userProfile.nickname || userProfile.fullName.split(' ')[0]}
                    </strong>
                    <span className="px-1.5 py-0.5 rounded bg-amber-400/25 text-amber-800 dark:text-amber-300 text-[9px] font-bold">
                      Tu Nick
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 truncate">
                    📍 {userProfile.city || 'La Paz'}
                    {userProfile.showSchoolInRanking !== false && userProfile.highSchoolName
                      ? ` • 🏫 ${userProfile.highSchoolName}`
                      : ''}
                  </p>
                </div>
              </div>

              {onOpenProfileModal && (
                <button
                  type="button"
                  onClick={onOpenProfileModal}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold shrink-0 transition-all shadow-2xs"
                >
                  Editar Nick
                </button>
              )}
            </div>

            {/* Control Segmentado Unificado */}
            <div className="p-1 rounded-2xl bg-slate-200/75 dark:bg-slate-950/90 border border-slate-200/80 dark:border-slate-800 inline-grid grid-cols-1 sm:grid-cols-2 gap-1 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setEditionMode('CURRENT_OR_NEXT')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
                  editionMode === 'CURRENT_OR_NEXT'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                ⏳ Próximo Domingo 9PM & Salas
              </button>
              <button
                type="button"
                onClick={() => setEditionMode('LAST_FINISHED')}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all ${
                  editionMode === 'LAST_FINISHED'
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                🏆 Ganadores Último Domingo
              </button>
            </div>
          </div>

          {/* Derecha: Tarjeta Limpia para Sala Privada por Código (WhatsApp) - Sin Desborde */}
          <div className="w-full lg:w-80 xl:w-96 min-w-0 p-4 rounded-2xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200/90 dark:border-slate-800 space-y-2.5 shrink-0 self-center lg:self-start">
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Sala Sincronizada con Amigos (WhatsApp)</span>
            </span>

            <div className="flex items-center gap-2 min-w-0">
              <input
                type="text"
                placeholder="Código ej: SALA-8X4K"
                value={joinCodeInput}
                onChange={e => setJoinCodeInput(e.target.value)}
                className="min-w-0 flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              />
              <button
                type="button"
                onClick={handleJoinRoom}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 text-slate-950 text-xs font-black shrink-0 shadow-2xs"
              >
                Unirme
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-slate-200/80 dark:border-slate-800">
              <select
                value={newRoomQuestionCount}
                onChange={e => setNewRoomQuestionCount(Number(e.target.value))}
                className="min-w-0 w-full px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 font-bold"
              >
                <option value={10}>10 preg. (15m)</option>
                <option value={15}>15 preg. (22m)</option>
                <option value={20}>20 preg. (30m)</option>
              </select>

              <select
                value={newRoomDelayMin}
                onChange={e => setNewRoomDelayMin(Number(e.target.value))}
                className="min-w-0 w-full px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-amber-700 dark:text-amber-300 font-bold"
              >
                <option value={0}>Empezar YA</option>
                <option value={2}>En 2 min (todos)</option>
                <option value={5}>En 5 min (todos)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleCreateRoom}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.99] transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Crear Sala con Código</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cuerpo Dividido Responsivo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Lista de Torneos / Salas (Por defecto SOLO Mis Carreras + botón opcional para curiosear otras) */}
        <div className="lg:col-span-5 min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              {arenaScope === 'MY_CAREERS' ? (
                <>
                  <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Mis Carreras & Salas ({events.length})</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-amber-500" />
                  <span>Rankings de Otras Carreras ({events.length})</span>
                </>
              )}
            </h3>

            <button
              type="button"
              onClick={() =>
                setArenaScope(prev => (prev === 'MY_CAREERS' ? 'OTHER_CAREERS' : 'MY_CAREERS'))
              }
              className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all flex items-center gap-1 ${
                arenaScope === 'OTHER_CAREERS'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {arenaScope === 'MY_CAREERS'
                  ? 'Curiosear otras carreras'
                  : '← Volver a Mis Carreras'}
              </span>
            </button>
          </div>

          <div className="space-y-2.5">
            {events.map(ev => {
              const isSelected = selectedEvent?.id === ev.id;
              const evPhase = resolveTournamentPhase(ev, nowMs);
              return (
                <div
                  key={ev.id}
                  onClick={() => {
                    setDemoPhaseOverride(null);
                    setSelectedEvent(ev);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 border-amber-400 ring-2 ring-amber-400/30 shadow-md'
                      : 'bg-white/85 dark:bg-slate-900/75 border-slate-200/90 dark:border-slate-800 hover:border-cyan-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        ev.eventType === 'SALA_CODIGO_AMIGOS'
                          ? 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                          : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {ev.roomCode ? `🔑 ${ev.roomCode}` : `🏆 ${ev.institutionAcronym}`}
                    </span>

                    <span
                      className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                        evPhase === 'EN_VIVO'
                          ? 'bg-rose-500 text-white animate-pulse'
                          : evPhase === 'SALA_ESPERA'
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {evPhase === 'EN_VIVO'
                        ? '🔴 EN VIVO'
                        : evPhase === 'SALA_ESPERA'
                        ? '⏳ Sala de Espera'
                        : '✅ Acta Cerrada'}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-snug">
                    {ev.title}
                  </h4>

                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="capitalize truncate">{ev.editionLabel}</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                      Top {ev.availableSeats} cupos
                    </span>
                  </div>

                  {ev.roomCode && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          handleCopyCode(ev.roomCode!);
                        }}
                        className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5"
                      >
                        {copiedCode === ev.roomCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Copiado para WhatsApp</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar {ev.roomCode}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Panel Dinámico de Fase (Sala de Espera / En Vivo / Acta Final) */}
        <div className="lg:col-span-7 min-w-0 p-4 sm:p-6 rounded-3xl selah-card space-y-5">
          {selectedEvent && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-200/80 dark:border-slate-800 pb-3.5">
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block capitalize">
                    {selectedEvent.editionLabel}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {selectedEvent.title}
                  </h3>
                </div>
                <span className="px-3 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-black shrink-0 self-start sm:self-center inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Plazas: {selectedEvent.availableSeats}</span>
                </span>
              </div>

              {/* FASE 1: SALA DE ESPERA */}
              {effectivePhase === 'SALA_ESPERA' && (
                <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                    <Lock className="w-6 h-6" />
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block">
                      Pliego Sellado para Largada Simultánea
                    </span>
                    <div className="font-mono text-xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                      {formatCountdownToStart(selectedEvent.startsAtMs - nowMs)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                      El candado se abre el <strong className="capitalize">{selectedEvent.editionLabel}</strong> al mismo tiempo para todos ({selectedEvent.durationMinutes} min).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-lg mx-auto">
                    {arenaScope === 'OTHER_CAREERS' ? (
                      <div className="sm:col-span-2 space-y-2.5">
                        <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">
                          👀 Estás curioseando una carrera externa. Puedes ver sus ganadores en la pestaña <strong>Ganadores Último Domingo</strong> o añadirla a <strong>Mis Carreras</strong> si deseas competir en ella.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setEditionMode('LAST_FINISHED')}
                            className="py-3 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-black flex items-center justify-center gap-1.5"
                          >
                            <Trophy className="w-4 h-4 text-amber-500" />
                            <span>Ver su Ranking Pasado</span>
                          </button>

                          {onAddCareerFromArena && (
                            <button
                              type="button"
                              onClick={() => {
                                const res = AcademicSearchService.resolveCareerAndInstitution(
                                  selectedEvent.careerId
                                );
                                onAddCareerFromArena({
                                  careerId: res.career.id,
                                  careerName: res.career.careerName,
                                  facultyName: res.career.facultyName,
                                  institutionId: res.institution.id,
                                  institutionAcronym: res.institution.acronym,
                                  institutionName: res.institution.fullName,
                                  department: res.institution.department,
                                  cutoffScore: res.career.historicalCutoffScore,
                                  examDurationMinutes: res.career.typicalExamDurationMinutes,
                                  subjectWeights: res.career.subjectWeights,
                                  savedAtIso: new Date().toISOString()
                                });
                                setArenaScope('MY_CAREERS');
                              }}
                              className="py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 text-xs font-black flex items-center justify-center gap-1.5 shadow-xs"
                            >
                              <Plus className="w-4 h-4 stroke-[2.5]" />
                              <span>Añadir a Mis Carreras</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setRegisteredIds(
                              CompetitiveArenaService.toggleRegistration(selectedEvent.id)
                            )
                          }
                          className={`py-3 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 transition-all shadow-xs ${
                            isRegistered
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 hover:brightness-105'
                          }`}
                        >
                          <Bell className="w-4 h-4 shrink-0" />
                          <span>
                            {isRegistered ? '✓ Inscrito al Domingo 9PM' : 'Inscribirme al Torneo'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartMatch(selectedEvent, true)}
                          className="py-3 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-amber-400/60 hover:bg-amber-50 dark:hover:bg-slate-800 text-amber-800 dark:text-amber-300 text-xs font-black flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                          <span>Ensayar Largada (Demo)</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* FASE 2: EN VIVO */}
              {effectivePhase === 'EN_VIVO' && (
                <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/10 border border-rose-500/40 space-y-4">
                  {!userSubmission ? (
                    <div className="text-center space-y-3">
                      <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider inline-block animate-pulse">
                        🔴 ¡Torneo Abierto Ahora Mismo!
                      </span>
                      <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                        Entra antes de que cierre el reloj general
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                        Todos resuelven las mismas {selectedEvent.questionCount} preguntas. El acta de ganadores saldrá apenas cierre el tiempo oficial.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleStartMatch(selectedEvent, Boolean(demoPhaseOverride))}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Entrar y Rendir Pliego Ahora</span>
                      </button>
                    </div>
                  ) : (
                    <div className="text-center space-y-3">
                      <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                        ⏳ Pliego Recibido ({formatDuration(userSubmission.timeSpentSeconds)})
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                        Los puestos y claves permanecen sellados hasta el cierre general (<strong>9:35 PM</strong>).
                      </p>
                      {demoPhaseOverride === 'EN_VIVO' && (
                        <button
                          type="button"
                          onClick={() => setDemoPhaseOverride('FINALIZADO')}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <FastForward className="w-3.5 h-3.5" />
                          <span>Simular Cierre (9:35 PM) y Ver Ganadores →</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* FASE 3: ACTA OFICIAL FINALIZADA */}
              {effectivePhase === 'FINALIZADO' && (
                <div className="space-y-4 animate-fadeIn">
                  {topThree.length >= 3 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { entry: topThree[0], title: '🥇 1° Campeón', bg: 'border-amber-400/70 bg-amber-500/10' },
                        { entry: topThree[1], title: '🥈 2° Subcampeón', bg: 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60' },
                        { entry: topThree[2], title: '🥉 3° Puesto', bg: 'border-orange-300/70 bg-orange-500/10' }
                      ].map(podium => (
                        <div
                          key={podium.entry.id}
                          className={`p-3.5 rounded-2xl border ${podium.bg} space-y-1.5 text-xs min-w-0`}
                        >
                          <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 block">
                            {podium.title}
                          </span>
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-8 h-8 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-lg flex items-center justify-center shrink-0 select-none shadow-2xs">
                              {podium.entry.avatarEmoji || '🦅'}
                            </span>
                            <div className="min-w-0 flex-1">
                              <strong className="text-slate-900 dark:text-white block truncate font-black text-xs sm:text-sm">
                                {podium.entry.nickname || podium.entry.publicAlias}
                              </strong>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                📍 {podium.entry.city || podium.entry.department?.replace('_', ' ')}
                                {podium.entry.highSchool ? ` • 🏫 ${podium.entry.highSchool}` : ''}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-200/60 dark:border-slate-800/60">
                            <span className="font-black text-emerald-700 dark:text-emerald-400">
                              {podium.entry.scoreOutOf100} pts
                            </span>
                            <span className="font-mono text-slate-500">
                              ⏱️ {formatDuration(podium.entry.timeSpentSeconds)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {leaderboard.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                      <Trophy className="w-8 h-8 text-amber-400 mx-auto" />
                      <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                        Sin entregas registradas en esta sala.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[48vh] overflow-y-auto pr-1">
                      {leaderboard.map((row, idx) => {
                        const rankPos = idx + 1;
                        const isInsideSeat = rankPos <= selectedEvent.availableSeats;
                        const isExactCutoffBorder = rankPos === selectedEvent.availableSeats;
                        const missingPts = Math.max(
                          0,
                          Number((cutoffScoreRef - row.scoreOutOf100).toFixed(1))
                        );

                        return (
                          <React.Fragment key={row.id}>
                            <div
                              className={`p-3 rounded-2xl border flex items-center justify-between gap-2.5 text-xs transition-all ${
                                row.isCurrentUser
                                  ? 'bg-cyan-500/10 border-cyan-500 ring-1 ring-cyan-400/40'
                                  : isInsideSeat
                                  ? 'bg-emerald-500/5 border-emerald-500/25'
                                  : 'bg-rose-500/5 border-rose-500/20'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${
                                    rankPos === 1
                                      ? 'bg-amber-400 text-slate-950'
                                      : rankPos === 2
                                      ? 'bg-slate-300 text-slate-900'
                                      : rankPos === 3
                                      ? 'bg-amber-700 text-white'
                                      : isInsideSeat
                                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                  }`}
                                >
                                  #{rankPos}
                                </span>

                                <span className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-lg flex items-center justify-center shrink-0 select-none shadow-2xs">
                                  {row.avatarEmoji || '🦅'}
                                </span>

                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <strong className="text-slate-900 dark:text-white truncate font-bold">
                                      {row.nickname || row.publicAlias}
                                    </strong>
                                    {row.isCurrentUser && (
                                      <span className="px-1.5 py-0.5 rounded bg-cyan-500 text-slate-950 text-[9px] font-black uppercase">
                                        TÚ
                                      </span>
                                    )}
                                    {rankPos <= 3 && <Medal className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                                  </div>
                                  <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1 flex-wrap truncate">
                                    <span>📍 {row.city || row.department?.replace('_', ' ')}</span>
                                    {row.highSchool && (
                                      <>
                                        <span>•</span>
                                        <span className="truncate">🏫 {row.highSchool}</span>
                                      </>
                                    )}
                                  </div>
                                  <span
                                    className={`text-[9px] font-bold block truncate mt-0.5 ${
                                      isInsideSeat
                                        ? 'text-emerald-600 dark:text-emerald-400'
                                        : 'text-rose-600 dark:text-rose-400'
                                    }`}
                                  >
                                    {isInsideSeat
                                      ? `✅ Con cupo (${row.correctCount}/${row.totalQuestions})`
                                      : `🔴 A -${missingPts} pts del corte`}
                                  </span>
                                </div>
                              </div>

                              <div className="text-right shrink-0">
                                <strong className="text-sm font-black text-slate-900 dark:text-white block">
                                  {row.scoreOutOf100} pts
                                </strong>
                                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                  ⏱️ {formatDuration(row.timeSpentSeconds)}
                                </span>
                              </div>
                            </div>

                            {isExactCutoffBorder && idx < leaderboard.length - 1 && (
                              <div className="py-1.5 px-3 rounded-xl bg-amber-500/15 border border-dashed border-amber-500 text-center text-[10px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center justify-center gap-1.5">
                                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  Línea Oficial de Corte — Top {selectedEvent.availableSeats} cupos
                                </span>
                              </div>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
