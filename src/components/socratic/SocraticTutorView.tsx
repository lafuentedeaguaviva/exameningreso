import React, { useState } from 'react';
import { GOLDEN_SEED_QUESTIONS } from '../../data/seedQuestions';
import { QuestionCanonical, QuestionOption } from '../../types/questions';
import { defaultLlmService } from '../../infrastructure/llm/MockSocraticLlmService';
import { DialogueMessage, ErrorDiagnosisResponse } from '../../domain/services/ILlmService';
import { MathRenderer } from './MathRenderer';
import { Badge, BadgeVariant } from '../common/Badge';
import { 
  Bot, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  RotateCcw
} from 'lucide-react';

export const SocraticTutorView: React.FC = () => {
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<QuestionOption | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [diagnosis, setDiagnosis] = useState<ErrorDiagnosisResponse | null>(null);
  const [conversation, setConversation] = useState<DialogueMessage[]>([]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [currentPhase, setCurrentPhase] = useState<'REVIEW' | 'HEURISTIC' | 'RECTIFICATION' | 'SUMMARIZATION'>('REVIEW');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const currentQuestion: QuestionCanonical = GOLDEN_SEED_QUESTIONS[selectedQuestionIndex];

  const handleSelectOption = (opt: QuestionOption) => {
    if (isAnswered) return;
    setSelectedOption(opt);
  };

  const handleConfirmAnswer = async () => {
    if (!selectedOption) return;

    setIsAnswered(true);
    setIsLoading(true);

    // Diagnosticar error
    const diag = await defaultLlmService.diagnoseError({
      question: currentQuestion,
      selectedOption,
      secondsSpent: 75
    });
    setDiagnosis(diag);

    if (!selectedOption.isCorrect) {
      // Iniciar el andamiaje socrático
      const initialGuidance = await defaultLlmService.generateSocraticGuidance({
        question: currentQuestion,
        selectedOption,
        conversationHistory: [],
        currentPhase: 'REVIEW'
      });

      setConversation([
        {
          role: 'assistant',
          content: initialGuidance.replyMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setCurrentPhase(initialGuidance.nextPhase);
    }

    setIsLoading(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !selectedOption || isLoading) return;

    const userMsg: DialogueMessage = {
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...conversation, userMsg];
    setConversation(updatedHistory);
    setInputMessage('');
    setIsLoading(true);

    const guidance = await defaultLlmService.generateSocraticGuidance({
      question: currentQuestion,
      selectedOption,
      conversationHistory: updatedHistory,
      currentPhase
    });

    const botMsg: DialogueMessage = {
      role: 'assistant',
      content: guidance.replyMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversation([...updatedHistory, botMsg]);
    setCurrentPhase(guidance.nextPhase);
    setIsLoading(false);
  };

  const handleReset = (newIndex?: number) => {
    if (typeof newIndex === 'number') {
      setSelectedQuestionIndex(newIndex);
    }
    setSelectedOption(null);
    setIsAnswered(false);
    setDiagnosis(null);
    setConversation([]);
    setInputMessage('');
    setCurrentPhase('REVIEW');
  };

  const getErrorBadge = (dim: string): { text: string; variant: BadgeVariant } => {
    switch (dim) {
      case 'VACIO_CONCEPTUAL':
        return { text: 'Vacío Conceptual', variant: 'red' };
      case 'FALLA_CALCULO':
        return { text: 'Falla de Cálculo', variant: 'gold' };
      case 'DESGASTE_TIEMPO':
        return { text: 'Desgaste de Tiempo', variant: 'gold' };
      case 'DISTRACTOR_SEMANTICO':
        return { text: 'Distractor Docente', variant: 'cyan' };
      default:
        return { text: 'Acierto', variant: 'green' };
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fadeIn">
      {/* Selector de Preguntas del Banco Semilla */}
      <section className="relative overflow-hidden p-4 sm:p-6 rounded-3xl selah-card space-y-3">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase tracking-wider mb-1">
              <Bot className="w-3.5 h-3.5" />
              <span>Banco Semilla Oficial</span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              Tutor Socrático & Diagnóstico de Errores en Vivo
            </h2>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {GOLDEN_SEED_QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => handleReset(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedQuestionIndex === idx
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400'
                }`}
              >
                {q.institutionId.replace('-la-paz', '').replace('-oruro', '').replace('-cochabamba', '').toUpperCase()} ({q.subjectCode.toUpperCase()})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Container: Question View & Socratic Dialogue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: The Question Card */}
        <section className={`space-y-4 ${isAnswered && !selectedOption?.isCorrect ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
          <div className="p-4 sm:p-6 rounded-3xl selah-card space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  {currentQuestion.institutionId.toUpperCase()}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold">{currentQuestion.subjectName}</span>
              </div>
              <Badge text={`Dificultad ${currentQuestion.difficultyLevel}/5`} variant="teal" />
            </div>

            {/* Statement */}
            <div className="text-sm sm:text-base text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
              <MathRenderer text={currentQuestion.questionLatex} />
            </div>

            {/* Options */}
            <div className="space-y-2.5 pt-2">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOption?.id === opt.id;
                let optStyles = 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-700 dark:text-slate-200';

                if (isAnswered) {
                  if (opt.isCorrect) {
                    optStyles = 'bg-emerald-500/15 border-emerald-500/50 text-emerald-950 dark:text-emerald-200 font-semibold';
                  } else if (isSelected && !opt.isCorrect) {
                    optStyles = 'bg-rose-500/15 border-rose-500/50 text-rose-950 dark:text-rose-200 font-semibold';
                  } else {
                    optStyles = 'bg-slate-50/40 dark:bg-slate-950/30 border-slate-200/60 dark:border-slate-800/60 text-slate-400';
                  }
                } else if (isSelected) {
                  optStyles = 'bg-cyan-500/15 border-cyan-500 text-cyan-950 dark:text-cyan-200 shadow-xs ring-1 ring-cyan-400/40';
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${optStyles}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-900 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-slate-200 dark:border-slate-700">
                      {opt.label}
                    </span>
                    <div className="text-xs sm:text-sm flex-1 min-w-0">
                      <MathRenderer text={opt.textLatex} />
                      {isAnswered && opt.explanationLatex && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 italic font-normal">
                          {opt.explanationLatex}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-between">
              {!isAnswered ? (
                <button
                  onClick={handleConfirmAnswer}
                  disabled={!selectedOption || isLoading}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-2xl font-black text-xs sm:text-sm bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 hover:brightness-105 disabled:opacity-40 transition-all shadow-xs"
                >
                  Confirmar y Diagnosticar
                </button>
              ) : (
                <button
                  onClick={() => handleReset()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reintentar este ejercicio</span>
                </button>
              )}
            </div>

            {/* Diagnostic Banner if Answered */}
            {diagnosis && (
              <div className={`p-4 rounded-2xl border mt-3 text-xs space-y-1.5 animate-fadeIn ${
                selectedOption?.isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950 dark:text-emerald-200' 
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-950 dark:text-amber-200'
              }`}>
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm flex-wrap">
                  {selectedOption?.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>¡Acierto Confirmado!</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>Diagnóstico de Error Activado</span>
                      <Badge 
                        text={getErrorBadge(diagnosis.diagnosedError).text} 
                        variant={getErrorBadge(diagnosis.diagnosedError).variant} 
                      />
                    </>
                  )}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{diagnosis.clinicalExplanation}</p>
                <p className="text-slate-500 dark:text-slate-400"><strong>Prescripción proyectoedu.cloud:</strong> {diagnosis.recommendedAction}</p>
              </div>
            )}
          </div>
        </section>

        {/* Right: Socratic Tutor Chat Window (Opens when error diagnosed) */}
        {isAnswered && !selectedOption?.isCorrect && (
          <section className="lg:col-span-6 p-4 sm:p-5 rounded-3xl selah-card flex flex-col h-[520px]">
            {/* Header */}
            <div className="pb-3 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-cyan-500/15 rounded-xl border border-cyan-500/30 text-cyan-600 dark:text-cyan-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>proyectoedu.cloud · Tutor Socrático</span>
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  </h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                    Fase Activa: {currentPhase}
                  </span>
                </div>
              </div>
              <Badge text="Andamiaje Guiado" variant="cyan" />
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 text-xs">
              {conversation.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`p-3 rounded-2xl max-w-[88%] leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-cyan-500 text-slate-950 font-semibold rounded-tr-none shadow-xs' 
                      : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-tl-none shadow-2xs'
                  }`}>
                    <MathRenderer text={msg.content} />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.timestamp}</span>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs italic">
                  <Lightbulb className="w-3.5 h-3.5 animate-pulse text-amber-400" />
                  <span>Tutor de proyectoedu.cloud analizando tu razonamiento...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex gap-2">
              <input 
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu razonamiento o deduce el siguiente paso..."
                className="min-w-0 flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="p-2.5 bg-gradient-to-r from-cyan-500 to-teal-400 hover:brightness-105 disabled:opacity-40 text-slate-950 font-bold rounded-2xl transition-all shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
};
