import { describe, expect, it } from 'vitest';
import { LanguageLevelingGeneratorService } from './languageLevelingGeneratorService';

describe('LanguageLevelingGeneratorService', () => {
  it('does not repeat questions every 4 items in a batch of 10', () => {
    const batch = LanguageLevelingGeneratorService.generateBatch({
      subjectId: 'LENGUAJE',
      templateIds: ['LENG_ACENTUACION_REGLAS'],
      count: 10
    });

    expect(batch).toHaveLength(10);
    const uniquePrompts = new Set(batch.map(q => q.questionLatex));
    expect(uniquePrompts.size).toBe(10);
  });
});
