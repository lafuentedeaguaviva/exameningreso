import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  readonly text: string;
  readonly className?: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ text, className = '' }) => {
  const renderedContent = useMemo(() => {
    if (!text) return '';

    // Reemplaza bloques $$...$$ y luego inline $...$
    let processed = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, math) => {
      try {
        return katex.renderToString(math, { displayMode: true, throwOnError: false });
      } catch (err) {
        return math;
      }
    });

    processed = processed.replace(/\$([^\$]+?)\$/g, (_, math) => {
      try {
        return katex.renderToString(math, { displayMode: false, throwOnError: false });
      } catch (err) {
        return math;
      }
    });

    return processed;
  }, [text]);

  return (
    <div 
      className={`math-rendered leading-relaxed ${className}`} 
      dangerouslySetInnerHTML={{ __html: renderedContent }} 
    />
  );
};
