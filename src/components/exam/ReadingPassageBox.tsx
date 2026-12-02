import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, BookMarked, Sparkles } from 'lucide-react';
import { ReadingComprehensionHelperService } from '../../domain/services/readingComprehensionHelperService';

interface ReadingPassageBoxProps {
  readonly title?: string;
  readonly content: string;
  readonly source?: string;
  readonly pageReference?: string;
  /** Solo en modo práctica (Retos): muestra rutina de 3 pasos y vocabulario contextual */
  readonly showPracticeTools?: boolean;
  /** En Paso 2 (Solución): resalta en verde la oración exacta que demuestra la respuesta */
  readonly highlightEvidenceSentence?: string | null;
  readonly defaultExpanded?: boolean;
}

function renderInlineMarkdown(text: string, highlightTarget?: string | null): React.ReactNode {
  if (highlightTarget && highlightTarget.length >= 20) {
    const cleanTarget = highlightTarget.replace(/\*\*/g, '').trim();
    const idx = text.toLowerCase().indexOf(cleanTarget.toLowerCase());
    if (idx >= 0) {
      const before = text.slice(0, idx);
      const match = text.slice(idx, idx + cleanTarget.length);
      const after = text.slice(idx + cleanTarget.length);
      return (
        <>
          {before && renderInlineMarkdown(before, null)}
          <mark className="px-1 py-0.5 rounded bg-emerald-200/90 dark:bg-emerald-500/35 text-emerald-950 dark:text-emerald-100 font-semibold">
            {match}
          </mark>
          {after && renderInlineMarkdown(after, null)}
        </>
      );
    }
  }

  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-indigo-100/80 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200 text-[0.9em] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMarkdownBlocks(markdown: string, highlightTarget?: string | null): React.ReactNode {
  const normalized = markdown.replace(/\r\n/g, '\n').replace(/\\n/g, '\n');
  const lines = normalized.split('\n');
  const nodes: React.ReactNode[] = [];
  let paragraphLines: string[] = [];

  const flushParagraph = (keySeed: number) => {
    if (paragraphLines.length === 0) return;
    const joined = paragraphLines.join(' ').trim();
    if (joined) {
      nodes.push(
        <p key={`p-${keySeed}`} className="leading-relaxed">
          {renderInlineMarkdown(joined, highlightTarget)}
        </p>
      );
    }
    paragraphLines = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph(idx);
      return;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s*(.+)$/);
    if (headingMatch) {
      flushParagraph(idx);
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      const sizeClass =
        level === 1
          ? 'text-sm sm:text-base font-black text-indigo-950 dark:text-white pt-1.5'
          : level === 2
            ? 'text-xs sm:text-sm font-black text-indigo-900 dark:text-white pt-1'
            : 'text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white pt-1';
      nodes.push(
        <h4 key={`h-${idx}`} className={sizeClass}>
          {renderInlineMarkdown(headingText, highlightTarget)}
        </h4>
      );
      return;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph(idx);
      nodes.push(
        <div key={`li-${idx}`} className="flex items-start gap-2 pl-2 leading-relaxed">
          <span className="text-indigo-500 font-black mt-0.5 shrink-0">•</span>
          <span>{renderInlineMarkdown(bulletMatch[1], highlightTarget)}</span>
        </div>
      );
      return;
    }

    const numberedMatch = trimmed.match(/^(\d+[.)])\s+(.+)$/);
    if (numberedMatch) {
      flushParagraph(idx);
      nodes.push(
        <div key={`ol-${idx}`} className="flex items-start gap-2 pl-2 leading-relaxed">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold shrink-0">{numberedMatch[1]}</span>
          <span>{renderInlineMarkdown(numberedMatch[2], highlightTarget)}</span>
        </div>
      );
      return;
    }

    paragraphLines.push(trimmed);
  });

  flushParagraph(lines.length);
  return nodes;
}

export interface ReadingMarkdownContentProps {
  readonly content: string;
  readonly highlightEvidenceSentence?: string | null;
  readonly className?: string;
}

export const ReadingMarkdownContent: React.FC<ReadingMarkdownContentProps> = ({
  content,
  highlightEvidenceSentence = null,
  className = ''
}) => {
  if (!content || !content.trim()) return null;
  return <div className={`space-y-2.5 ${className}`}>{renderMarkdownBlocks(content, highlightEvidenceSentence)}</div>;
};

export const ReadingPassageBox: React.FC<ReadingPassageBoxProps> = ({
  title,
  content,
  source,
  pageReference,
  showPracticeTools = false,
  highlightEvidenceSentence = null,
  defaultExpanded = true
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
  const [showGlossary, setShowGlossary] = useState<boolean>(false);

  const glossaryTerms = useMemo(
    () => (showPracticeTools ? ReadingComprehensionHelperService.extractGlossaryTermsFromReading(content) : []),
    [showPracticeTools, content]
  );

  if (!content.trim()) return null;

  return (
    <div className="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-700/60 overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 bg-indigo-100/80 dark:bg-indigo-950/60 border-b border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
              {highlightEvidenceSentence ? 'Evidencia en la Lectura Oficial' : 'Lectura Base Oficial'}
            </span>
            {title && (
              <strong className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white block truncate">
                {title}
              </strong>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {showPracticeTools && glossaryTerms.length > 0 && (
            <button
              type="button"
              onClick={() => setShowGlossary(prev => !prev)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                showGlossary
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-white/80 dark:bg-slate-900/80 border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>Vocabulario ({glossaryTerms.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded(prev => !prev)}
            className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-indigo-200 dark:border-indigo-700 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1 shrink-0 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{isExpanded ? 'Ocultar' : 'Leer texto'}</span>
          </button>
        </div>
      </div>

      {/* Micro-guía de 3 pasos en modo práctica */}
      {showPracticeTools && isExpanded && (
        <div className="px-4 py-2 bg-white/75 dark:bg-slate-900/60 border-b border-indigo-200/60 dark:border-indigo-800/50 flex items-center gap-2 flex-wrap text-[11px] text-indigo-900 dark:text-indigo-200">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span className="font-bold">Rutina rápida:</span>
          <span>1) Lee la pregunta y ubica la palabra ancla</span>
          <span className="text-indigo-400">→</span>
          <span>2) Escanea el párrafo</span>
          <span className="text-indigo-400">→</span>
          <span>3) Descarta opciones extremas</span>
        </div>
      )}

      {/* Mini-Glosario desplegable de Vocabulario en Contexto */}
      {showPracticeTools && showGlossary && glossaryTerms.length > 0 && (
        <div className="p-3.5 bg-white/95 dark:bg-slate-900/95 border-b border-indigo-200 dark:border-indigo-800 space-y-2 animate-fadeIn">
          <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
            📖 Vocabulario clave de esta lectura (definición sencilla + sinónimo):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {glossaryTerms.map(item => (
              <div
                key={item.term}
                className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/60 text-[11px] space-y-0.5"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <strong className="text-indigo-950 dark:text-indigo-100 font-black">{item.term}</strong>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                    ≈ {item.synonym}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-snug">{item.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="p-4 space-y-2.5">
          {highlightEvidenceSentence && (
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 text-[11px] text-emerald-900 dark:text-emerald-200">
              <strong>📍 Frase evidencia resaltada en verde:</strong> ubica esta línea en el texto para comprobar la respuesta correcta.
            </div>
          )}

          <div className="max-h-60 sm:max-h-72 overflow-y-auto pr-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-2.5">
            {renderMarkdownBlocks(content, highlightEvidenceSentence)}
          </div>
          {(source || pageReference) && (
            <div className="pt-2 border-t border-indigo-200/60 dark:border-indigo-800/50 flex items-center justify-between gap-2 flex-wrap text-[10px] text-indigo-700/85 dark:text-indigo-300/85 font-semibold">
              {source && <span className="truncate">Fuente: {source}</span>}
              {pageReference && <span className="shrink-0">{pageReference}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
