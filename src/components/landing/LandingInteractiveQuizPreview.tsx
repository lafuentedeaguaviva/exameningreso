import React, { useState } from 'react';
import { Brain, CheckCircle2, XCircle, Sparkles, ArrowRight } from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';

interface LandingInteractiveQuizPreviewProps {
  readonly onTryMoreClick: () => void;
}

const SAMPLE_OPTIONS = [
  { id: 'A', text: '36 estudiantes' },
  { id: 'B', text: '42 estudiantes' },
  { id: 'C', text: '48 estudiantes' },
  { id: 'D', text: '54 estudiantes' }
] as const;

const CORRECT_ID = 'C';

export const LandingInteractiveQuizPreview: React.FC<LandingInteractiveQuizPreviewProps> = ({
  onTryMoreClick
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === CORRECT_ID;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 border border-cyan-500/30 p-5 sm:p-8 text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 text-[11px] font-black uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pruébalo ahora mismo</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Resuelve 1 pregunta real tipo ESFM / UMSA
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Así se siente estudiar en tu celular con proyectoedu.cloud: respuesta inmediata y explicación clara del Tutor IA para que nunca vuelvas a cometer el mismo error.
          </p>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-slate-950/90 border border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-cyan-300 uppercase tracking-wider">
              Razonamiento Lógico · Nivel Examen Oficial
            </span>
            <span className="text-[11px] font-bold text-slate-400">1 / 1 demo</span>
          </div>

          <p className="text-sm sm:text-base font-bold text-white leading-snug">
            En un aula de preparación para la ESFM, la razón entre varones y mujeres es de 3 a 5. Si hay 18 varones, ¿cuántos estudiantes hay en total en el aula?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SAMPLE_OPTIONS.map(opt => {
              const isSelected = selectedId === opt.id;
              const showRight = isAnswered && opt.id === CORRECT_ID;
              const showWrong = isAnswered && isSelected && !isCorrect;

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedId(opt.id)}
                  className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all active:scale-[0.98] ${
                    showRight
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : showWrong
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900 border-slate-800 hover:border-cyan-500/50 text-slate-200'
                  }`}
                >
                  <span>
                    <strong className="mr-2 text-cyan-400">{opt.id})</strong>
                    {opt.text}
                  </span>
                  {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  {showWrong && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 space-y-2 animate-fadeIn">
              <div className="flex items-center gap-2 text-xs font-black text-cyan-300">
                <Brain className="w-4 h-4 shrink-0" />
                <span>
                  {isCorrect
                    ? '¡Excelente! Acertaste a la primera.'
                    : '¡Casi! Mira cómo lo resuelve el Tutor IA en 2 pasos:'}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Si 3 partes equivalen a 18 varones, cada parte vale <strong>18 ÷ 3 = 6</strong>. Como el total tiene <strong>3 + 5 = 8 partes</strong>, entonces <strong>8 × 6 = 48 estudiantes</strong>.
              </p>
              <button
                type="button"
                onClick={onTryMoreClick}
                className={`mt-1 w-full sm:w-auto px-4 py-2 rounded-xl text-xs inline-flex items-center justify-center gap-1.5 ${DesignTokens.button.primaryCyan}`}
              >
                <span>Practicar con el banco completo gratis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
