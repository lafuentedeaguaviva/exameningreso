import React, { useEffect, useRef, useState } from 'react';
import { StudyChallenge } from '../../types/challenges';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import {
  SocraticFaqTutorService,
  PredefinedTutorQuestion
} from '../../domain/services/socraticFaqTutorService';
import { UserProfileService } from '../../domain/services/userProfileService';
import { getActiveScopeUserName } from '../../domain/services/userSessionScope';
import { DEFAULT_USER_PROFILE } from '../../types/user';
import { MathRenderer } from '../socratic/MathRenderer';
import { SpeakTextButton } from '../common/SpeakTextButton';
import { Send, Sparkles, CheckCheck, ChevronDown, ChevronUp } from 'lucide-react';

interface PredefinedTutorPanelProps {
  readonly challenge: StudyChallenge;
  readonly question: QuestionCanonical;
  readonly selectedOption: QuestionOption | null;
  /** Nombre opcional explícito (ej. simulación de estudiante desde el Revisor). */
  readonly studentNameOverride?: string;
  /** En modo vista previa del Revisor, no registra consultas de prueba en el Buzón de Dudas real. */
  readonly previewMode?: boolean;
}

const GENERIC_FIRST_NAMES = new Set([
  'nuevo',
  'estudiante',
  'postulante',
  'usuario',
  'invitado',
  'alumno'
]);

function resolveActiveFirstName(overrideName?: string): string {
  const candidates = [
    overrideName,
    getActiveScopeUserName(),
    UserProfileService.getProfile().fullName
  ];

  for (const raw of candidates) {
    const clean = (raw || '').trim();
    if (!clean) continue;
    // Evitar el nombre demo por defecto si no fue elegido explícitamente
    if (
      !overrideName &&
      !getActiveScopeUserName() &&
      clean.toLowerCase() === DEFAULT_USER_PROFILE.fullName.toLowerCase()
    ) {
      continue;
    }
    // Si tiene prefijo profesional ("Lic. Amparo..."), tomar el primer nombre real
    const tokens = clean.split(/\s+/).filter(Boolean);
    const firstNonTitle =
      tokens.find(t => !/^(lic\.?|ing\.?|dr\.?|dra\.?|prof\.?|mgr\.?|msc\.?)$/i.test(t)) || tokens[0] || '';
    const cleanedFirst = firstNonTitle.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ-]/g, '');
    if (cleanedFirst && !GENERIC_FIRST_NAMES.has(cleanedFirst.toLowerCase())) {
      return cleanedFirst;
    }
  }
  return '';
}

interface ChatBubble {
  readonly id: string;
  readonly role: 'tutor' | 'student';
  readonly textMarkdown: string;
  readonly tipText?: string;
  readonly timestamp: string;
}

const HUMAN_INTROS = [
  '¡Buenísima pregunta',
  '¡A ver, mira qué fácil se ve esto',
  '¡Genial que lo preguntes',
  '¡Te lo cuento súper claro'
];

const HUMAN_FOLLOWUPS = [
  '¿Qué tal, quedó más claro? Si quieres vemos otro punto 😄',
  '¿Seguimos destrabando otra duda o ya vamos al Tip de Examen? 🚀',
  '¡Cualquier otra cosa me escribes aquí abajo! 👇'
];

function getNowTimeLabel(): string {
  return new Date().toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' });
}

function stripMarkdownForSpeech(text: string): string {
  return text.replace(/\*\*/g, '').replace(/\$/g, '').replace(/\n+/g, '. ');
}

function renderFormattedAnswer(text: string): React.ReactNode {
  const paragraphs = text.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return (
    <div className="space-y-1.5">
      {paragraphs.map((para, pIdx) => {
        const parts = para.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={pIdx} className="leading-relaxed">
            {parts.map((part, idx) => {
              if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                return (
                  <strong key={idx} className="font-bold text-slate-900 dark:text-white">
                    <MathRenderer text={part.slice(2, -2)} />
                  </strong>
                );
              }
              return <MathRenderer key={idx} text={part} />;
            })}
          </p>
        );
      })}
    </div>
  );
}

export const PredefinedTutorPanel: React.FC<PredefinedTutorPanelProps> = ({
  challenge,
  question,
  selectedOption,
  studentNameOverride,
  previewMode = false
}) => {
  const [predefinedList, setPredefinedList] = useState<ReadonlyArray<PredefinedTutorQuestion>>([]);
  const [isLoadingFaqs, setIsLoadingFaqs] = useState<boolean>(true);
  const [askedIds, setAskedIds] = useState<ReadonlyArray<string>>([]);
  const [bubbles, setBubbles] = useState<ReadonlyArray<ChatBubble>>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showAllOptions, setShowAllOptions] = useState<boolean>(false);
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const customInputRef = useRef<HTMLInputElement | null>(null);

  const studentFirstName = resolveActiveFirstName(studentNameOverride);

  useEffect(() => {
    let active = true;
    setIsLoadingFaqs(true);
    setAskedIds([]);
    setShowAllOptions(false);
    setShowCustomInput(false);
    setIsTyping(false);

    const namePart = studentFirstName ? `, **${studentFirstName}**` : '';
    const greeting =
      selectedOption && !selectedOption.isCorrect
        ? `¡Hola${namePart}! 😄 Soy **Azriel**, tu ayudante de estudio. Vi que marcaste la opción **[${selectedOption.label}]** en *${challenge.title}*. ¡No pasa nada, esa trampa agarra a varios! Escríbeme tu duda o toca una opción rápida abajo y lo resolvemos juntos.`
        : `¡Hola${namePart}! 😄 Soy **Azriel**, tu ayudante de estudio. ¡Buen trabajo revisando *${challenge.title}*! Si quieres reforzar algún detalle, escríbeme o toca una pregunta rápida abajo.`;

    setBubbles([
      {
        id: 'welcome',
        role: 'tutor',
        textMarkdown: greeting,
        timestamp: getNowTimeLabel()
      }
    ]);

    SocraticFaqTutorService.getPredefinedQuestionsForChallenge({
      challenge,
      question,
      selectedOption
    }).then(list => {
      if (active) {
        setPredefinedList(list);
        setIsLoadingFaqs(false);
      }
    });

    return () => {
      active = false;
    };
  }, [challenge.id, question.id, selectedOption?.id, studentFirstName]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [bubbles, isTyping]);

  const remainingQuestions = predefinedList.filter(q => !askedIds.includes(q.id));
  const visibleSuggestions = showAllOptions ? remainingQuestions : remainingQuestions.slice(0, 3);
  const hiddenCount = Math.max(0, remainingQuestions.length - visibleSuggestions.length);

  const enqueueTutorReply = (replyMarkdown: string, tipText?: string, delayMs: number = 850) => {
    setIsTyping(true);
    setTimeout(() => {
      setBubbles(prev => [
        ...prev,
        {
          id: `tu-${Date.now()}`,
          role: 'tutor',
          textMarkdown: replyMarkdown,
          tipText,
          timestamp: getNowTimeLabel()
        }
      ]);
      setIsTyping(false);
    }, delayMs);
  };

  const handleAskPredefined = (item: PredefinedTutorQuestion) => {
    if (isTyping || isSending) return;
    const turnCount = askedIds.length;
    setAskedIds(prev => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setShowAllOptions(false);

    setBubbles(prev => [
      ...prev,
      {
        id: `st-${item.id}-${Date.now()}`,
        role: 'student',
        textMarkdown: item.label,
        timestamp: getNowTimeLabel()
      }
    ]);

    const intro = HUMAN_INTROS[turnCount % HUMAN_INTROS.length];
    const nameTag = studentFirstName ? `, ${studentFirstName}!` : '!';
    const followup = HUMAN_FOLLOWUPS[turnCount % HUMAN_FOLLOWUPS.length];
    const composed = `${intro}${nameTag}\n\n${item.answerMarkdown}\n\n${followup}`;

    enqueueTutorReply(composed, item.tipText, 780 + Math.min(400, item.answerMarkdown.length));
  };

  const handleSubmitFreeText = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInput.trim();
    if (!clean || isTyping || isSending) return;

    setCustomInput('');
    setIsSending(true);

    setBubbles(prev => [
      ...prev,
      {
        id: `st-free-${Date.now()}`,
        role: 'student',
        textMarkdown: clean,
        timestamp: getNowTimeLabel()
      }
    ]);

    const localMatch = SocraticFaqTutorService.matchFreeTextToAnswer({
      inputText: clean,
      predefinedList,
      challenge,
      question,
      studentFirstName
    });

    if (localMatch.matched) {
      if (localMatch.matchedPredefinedId) {
        const matchedId = localMatch.matchedPredefinedId;
        setAskedIds(prev => (prev.includes(matchedId) ? prev : [...prev, matchedId]));
      }
      setIsSending(false);
      enqueueTutorReply(localMatch.replyMarkdown, localMatch.tipText, 850);
      return;
    }

    // Sin coincidencia local: guardar en Buzón Docente (salvo en modo vista previa del revisor)
    setIsTyping(true);
    if (!previewMode) {
      await SocraticFaqTutorService.submitDoubtToInbox({
        questionText: clean,
        challenge,
        question
      });
    }

    const nameTag = studentFirstName ? `, **${studentFirstName}**` : '';
    const fallbackReply = previewMode
      ? `¡Gracias por escribir${nameTag}! 😊 *(Vista previa del Revisor: esta consulta no coincidió con ninguna FAQ local, así que en producción se enviaría al **Buzón de Dudas de Azriel** para que el docente la publique una sola vez).*`
      : `¡Gracias por escribir${nameTag}! 😊 **Revisaremos tu pregunta** con el equipo docente para darte la mejor explicación pronto. Mientras tanto, puedes revisar las sugerencias rápidas de abajo.`;

    setTimeout(() => {
      setBubbles(prev => [
        ...prev,
        {
          id: `tu-inbox-${Date.now()}`,
          role: 'tutor',
          textMarkdown: fallbackReply,
          timestamp: getNowTimeLabel()
        }
      ]);
      setIsTyping(false);
      setIsSending(false);
    }, 850);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950/90 border border-cyan-300/70 dark:border-cyan-800/60 rounded-2xl overflow-hidden flex flex-col shadow-sm animate-fadeIn">
      {/* Cabecera estilo Chat en Vivo con Azriel */}
      <div className="px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center shadow-sm">
              🧑‍🎓
            </div>
            <span
              className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900"
              title="En línea"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <strong className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                Azriel • Tu Ayudante proyectoedu.cloud
              </strong>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                • En línea
              </span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
              {isTyping ? 'Escribiendo...' : `Listo para ayudarte en ${question.subjectName}`}
            </span>
          </div>
        </div>
      </div>

      {/* Hilo de Conversación Continua */}
      <div
        ref={chatScrollRef}
        className="p-4 space-y-3 max-h-72 overflow-y-auto bg-gradient-to-b from-slate-50 to-slate-100/60 dark:from-slate-950 dark:to-slate-900/60"
      >
        {bubbles.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
          >
            {msg.role === 'student' ? (
              <div className="px-3.5 py-2 rounded-2xl rounded-tr-sm bg-cyan-600 text-white text-xs font-medium max-w-[85%] shadow-xs space-y-1">
                <p className="leading-relaxed">{msg.textMarkdown}</p>
                <div className="flex items-center justify-end gap-1 text-[9px] text-cyan-100/90">
                  <span>{msg.timestamp}</span>
                  <CheckCheck className="w-3 h-3 text-cyan-200" />
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl rounded-tl-sm bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs max-w-[92%] space-y-2 shadow-xs">
                {renderFormattedAnswer(msg.textMarkdown)}
                {msg.tipText && (
                  <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-[11px] text-amber-900 dark:text-amber-200">
                    <strong>⚡ Tip de examen:</strong> {msg.tipText}
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/70">
                  <SpeakTextButton
                    speechKey={`isa-${msg.id}`}
                    text={stripMarkdownForSpeech(msg.textMarkdown)}
                    labelIdle="Escuchar"
                  />
                  <span className="text-[9px] text-slate-400 font-medium">{msg.timestamp}</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Indicador realista de escritura (3 puntitos) */}
        {isTyping && (
          <div className="flex justify-start animate-fadeIn">
            <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-2 shadow-xs">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                Azriel está escribiendo...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Respuestas Rápidas Discretas + Barra de Escritura Libre */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
        {!isLoadingFaqs && visibleSuggestions.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-500" />
                <span>Sugerencias rápidas</span>
              </span>
              {remainingQuestions.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllOptions(prev => !prev)}
                  className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-0.5"
                >
                  {showAllOptions ? (
                    <>
                      <span>Menos</span>
                      <ChevronUp className="w-3 h-3" />
                    </>
                  ) : (
                    <>
                      <span>+{hiddenCount} más</span>
                      <ChevronDown className="w-3 h-3" />
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {visibleSuggestions.map(item => (
                <button
                  key={item.id}
                  type="button"
                  disabled={isTyping || isSending}
                  onClick={() => handleAskPredefined(item)}
                  className="px-3 py-1.5 rounded-full bg-cyan-50/80 hover:bg-cyan-100 dark:bg-cyan-950/40 dark:hover:bg-cyan-900/60 border border-cyan-200 dark:border-cyan-800/70 text-[11px] font-semibold text-cyan-900 dark:text-cyan-200 transition-all disabled:opacity-50 text-left"
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                disabled={isTyping || isSending}
                onClick={() => {
                  setShowCustomInput(prev => {
                    const next = !prev;
                    if (next) {
                      setTimeout(() => customInputRef.current?.focus(), 60);
                    }
                    return next;
                  });
                }}
                className={`px-3 py-1.5 rounded-full border text-[11px] font-bold transition-all disabled:opacity-50 ${
                  showCustomInput
                    ? 'bg-slate-800 dark:bg-cyan-500 text-white dark:text-slate-950 border-slate-700 dark:border-cyan-400'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                ✏️ Otro
              </button>
            </div>
          </div>
        )}

        {!isLoadingFaqs && visibleSuggestions.length === 0 && !showCustomInput && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Ya revisaste todas las sugerencias rápidas.
            </span>
            <button
              type="button"
              onClick={() => {
                setShowCustomInput(true);
                setTimeout(() => customInputRef.current?.focus(), 60);
              }}
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200"
            >
              ✏️ Otro
            </button>
          </div>
        )}

        {/* Caja de mensaje libre: aparece recién al tocar "Otro" */}
        {showCustomInput && (
          <form onSubmit={handleSubmitFreeText} className="flex items-center gap-2 pt-1 animate-fadeIn">
            <input
              ref={customInputRef}
              type="text"
              value={customInput}
              onChange={e => setCustomInput(e.target.value)}
              placeholder="Escribe tu otra pregunta para Azriel..."
              className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-full px-4 py-2 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 text-xs"
            />
            <button
              type="submit"
              disabled={!customInput.trim() || isTyping || isSending}
              className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-110 disabled:opacity-40 text-slate-950 font-black flex items-center justify-center shrink-0 shadow-sm transition-all active:scale-95"
              title="Enviar mensaje a Azriel"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
