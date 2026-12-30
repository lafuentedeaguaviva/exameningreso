import { describe, expect, it } from 'vitest';
import {
  buildPythagorasRecipe,
  inferDiagramRecipeFromQuestionText,
  sanitizeAiDiagramUrl
} from './svgDiagramResolver';

describe('svgDiagramResolver', () => {
  it('sanitizes empty, non-string, and unsupported SVG recipe URLs', () => {
    expect(sanitizeAiDiagramUrl(undefined)).toBeUndefined();
    expect(sanitizeAiDiagramUrl('')).toBeUndefined();
    expect(sanitizeAiDiagramUrl('   ')).toBeUndefined();
    expect(sanitizeAiDiagramUrl('svg://unknown-recipe?a=1')).toBeUndefined();

    const valid = buildPythagorasRecipe('3', '4', '5');
    expect(sanitizeAiDiagramUrl(valid)).toBe(valid);
  });

  it('infers an Ohm circuit recipe from physics circuit question text', () => {
    const recipe = inferDiagramRecipeFromQuestionText(
      'Un circuito tiene un voltaje de 12 V y una resistencia de 4 Ω. Calcula la corriente.',
      'Física'
    );
    expect(recipe).toBeDefined();
    expect(recipe?.startsWith('svg://ohm-circuit?')).toBe(true);
  });
});
