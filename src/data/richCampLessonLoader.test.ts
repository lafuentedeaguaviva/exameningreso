import { describe, expect, it } from 'vitest';
import { loadRichCampLesson } from './richCampLessonLoader';

describe('loadRichCampLesson dynamic loader', () => {
  it('loads handcrafted Camp 1 lesson', async () => {
    const lesson = await loadRichCampLesson('tema-mat-bas-suma');
    expect(lesson).toBeDefined();
    expect(lesson?.topicId).toBe('tema-mat-bas-suma');
  });

  it('dynamically loads algebra and biology lessons by prefix', async () => {
    const alg = await loadRichCampLesson('tema-mat-alg-semejantes');
    expect(alg?.topicId).toBe('tema-mat-alg-semejantes');

    const bio = await loadRichCampLesson('tema-niv-bio-niveles');
    expect(bio?.topicId).toBe('tema-niv-bio-niveles');
  });

  it('returns undefined for empty or unknown topicId', async () => {
    expect(await loadRichCampLesson('')).toBeUndefined();
    expect(await loadRichCampLesson('tema-inexistente-999')).toBeUndefined();
  });
});
