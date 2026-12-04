/**
 * Wrapper agnóstico para KaTeX + extensión química mhchem (\ce{...}).
 * Centraliza la dependencia externa para que la UI no importe KaTeX directamente.
 */
import katex from 'katex';
import 'katex/contrib/mhchem';

export interface LatexRenderOptions {
  readonly displayMode?: boolean;
  readonly throwOnError?: boolean;
}

class KatexWrapper {
  public renderToString(expression: string, options: LatexRenderOptions = {}): string {
    const trimmed = expression.trim();
    if (!trimmed) return '';

    try {
      return katex.renderToString(trimmed, {
        displayMode: options.displayMode ?? false,
        throwOnError: options.throwOnError ?? false,
        trust: false
      });
    } catch {
      return expression;
    }
  }
}

export const katexWrapper = new KatexWrapper();
