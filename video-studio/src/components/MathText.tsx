import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  readonly text: string;
  readonly style?: React.CSSProperties;
}

function renderBoldSegment(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts = segment.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, idx) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} style={{ color: '#fbbf24', fontWeight: 900 }}>
          {p.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{p}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, style }) => {
  if (!text) return null;
  const tokens = text.split(/(\$[^$]+\$)/g);

  return (
    <span style={style}>
      {tokens.map((token, idx) => {
        if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
          const expr = token.slice(1, -1);
          try {
            const html = katex.renderToString(expr, {
              throwOnError: false,
              displayMode: false,
              strict: 'ignore'
            });
            return (
              <span
                key={`k-${idx}`}
                style={{ display: 'inline-block', margin: '0 2px' }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <code key={`e-${idx}`}>{expr}</code>;
          }
        }
        return <React.Fragment key={`s-${idx}`}>{renderBoldSegment(token, `s-${idx}`)}</React.Fragment>;
      })}
    </span>
  );
};
