import React, { useMemo, useState } from 'react';
import { isSvgRecipe, resolveDiagramImageSrc } from '../../domain/services/svgDiagramResolver';

interface QuestionDiagramImageProps {
  readonly src?: string | null;
  readonly alt?: string;
  readonly className?: string;
  readonly showRecipeBadge?: boolean;
}

/**
 * Renderiza gráficos de preguntas de forma agnóstica:
 * - Recetas vectoriales `svg://...` (al vuelo, ~30 bytes en BD)
 * - URLs de imágenes externas (`https://...`) o `data:image/...`
 */
export const QuestionDiagramImage: React.FC<QuestionDiagramImageProps> = ({
  src,
  alt = 'Gráfico ilustrativo de la pregunta',
  className = 'max-h-52 w-auto rounded-2xl bg-white p-2 border border-slate-200 dark:border-slate-700 shadow-xs',
  showRecipeBadge = false
}) => {
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = useMemo(() => resolveDiagramImageSrc(src), [src]);
  const isRecipe = useMemo(() => isSvgRecipe(src), [src]);

  if (!resolvedSrc) return null;

  if (hasError) {
    return (
      <div className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
        No se pudo cargar el gráfico de la pregunta.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <img
        src={resolvedSrc}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setHasError(true)}
      />
      {showRecipeBadge && isRecipe && src && (
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25 max-w-full truncate">
          {src}
        </span>
      )}
    </div>
  );
};
