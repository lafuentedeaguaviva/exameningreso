import React, { useMemo } from 'react';
import { katexWrapper } from '../../infrastructure/math/katexWrapper';

interface MathRendererProps {
  readonly text: string;
  readonly className?: string;
}

function escapeHtmlBasic(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatInlineMarkdown(safeText: string): string {
  return safeText
    .replace(/`([^`]+)`/g, '<code class="math-inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
}

function renderRichMathHtml(rawText: string, isInlineMode: boolean): string {
  if (!rawText) return '';

  // Normalizar saltos de línea literales ("\n" escapados desde BD/JSON)
  let working = rawText.replace(/\\n/g, '\n');

  const blockTokens: string[] = [];
  const inlineTokens: string[] = [];

  // 1. Extraer bloques $$...$$ primero para que nunca los altere el formateo de texto
  working = working.replace(/\$\$([\s\S]+?)\$\$/g, (_, math: string) => {
    const html = katexWrapper.renderToString(math, { displayMode: true, throwOnError: false });
    const idx = blockTokens.push(`<div class="math-display-block">${html}</div>`) - 1;
    return isInlineMode ? ` __MATH_BLOCK_${idx}__ ` : `\n__MATH_BLOCK_${idx}__\n`;
  });

  // 2. Extraer fórmulas inline $...$ (incluye química \ce{...})
  working = working.replace(/\$([^\$]+?)\$/g, (_, math: string) => {
    const html = katexWrapper.renderToString(math, { displayMode: false, throwOnError: false });
    const idx = inlineTokens.push(`<span class="math-inline-expr">${html}</span>`) - 1;
    return `__MATH_INLINE_${idx}__`;
  });

  // 3. Escapar HTML y aplicar markdown ligero al texto fuera de fórmulas
  let prose = formatInlineMarkdown(escapeHtmlBasic(working));

  // 4. Si es modo bloque, asegurar saltos limpios entre pasos numerados (ej. "1) ... 2) ..." o "Paso 2:")
  if (!isInlineMode) {
    prose = prose
      .replace(/([^\n])\s+((?:[2-9]|10)\)\s+)/g, '$1\n$2')
      .replace(/([^\n])\s+(Paso\s+[2-9]\s*:)/gi, '$1\n$2');
  }

  let outputHtml: string;
  if (isInlineMode) {
    outputHtml = prose.replace(/\n+/g, ' ');
  } else {
    const lines = prose
      .split(/\n+/)
      .map(line => line.trim())
      .filter(Boolean);

    outputHtml = lines
      .map(line => {
        if (/^__MATH_BLOCK_\d+__$/.test(line)) {
          return line;
        }
        return `<p class="math-line">${line}</p>`;
      })
      .join('');
  }

  // 5. Reinyectar fórmulas KaTeX intactas
  outputHtml = outputHtml.replace(/__MATH_BLOCK_(\d+)__/g, (_, i: string) => blockTokens[Number(i)] || '');
  outputHtml = outputHtml.replace(/__MATH_INLINE_(\d+)__/g, (_, i: string) => inlineTokens[Number(i)] || '');

  return outputHtml;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ text, className = '' }) => {
  const isInlineMode = /\binline\b/.test(className);

  const renderedContent = useMemo(
    () => renderRichMathHtml(text, isInlineMode),
    [text, isInlineMode]
  );

  if (isInlineMode) {
    return (
      <span
        className={`math-rendered math-rendered-inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedContent }}
      />
    );
  }

  return (
    <div
      className={`math-rendered leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedContent }}
    />
  );
};
