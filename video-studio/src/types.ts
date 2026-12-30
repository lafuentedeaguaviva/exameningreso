export type VideoSceneKind = 'INTRO' | 'COMIC' | 'STEP' | 'EXAMPLE' | 'TRAP' | 'OUTRO';

export interface LessonVideoScene {
  readonly id: string;
  readonly kind: VideoSceneKind;
  readonly durationInFrames: number;
  readonly audioFile?: string;
  readonly badge?: string;
  readonly heading: string;
  readonly bodyLatex?: string;
  readonly subItemsLatex?: ReadonlyArray<string>;
  readonly finalAnswerLatex?: string;
  readonly wrongTitle?: string;
  readonly wrongLatex?: string;
  readonly rightTitle?: string;
  readonly rightLatex?: string;
  readonly mateoAsk?: string;
  readonly profeExplain?: string;
  readonly mateoAha?: string;
}

export interface LessonVideoProps {
  readonly topicId: string;
  readonly campName: string;
  readonly title: string;
  readonly subtitle: string;
  readonly format: '16x9' | '9x16';
  readonly fps: number;
  readonly scenes: ReadonlyArray<LessonVideoScene>;
}
