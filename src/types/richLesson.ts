export interface RichLessonStep {
  readonly badge: string;
  readonly title: string;
  readonly detail: string;
}

export interface RichLessonMiniCheck {
  readonly prompt: string;
  readonly options: ReadonlyArray<string>;
  readonly correctIndex: number;
  readonly successFeedback: string;
  readonly retryFeedback: string;
}

export interface RichWorkedExample {
  readonly level: 'BASICO' | 'EXAMEN';
  readonly title: string;
  readonly problemLatex: string;
  readonly stepsLatex: ReadonlyArray<string>;
  readonly finalAnswerLatex: string;
}

export interface RichTrapComparison {
  readonly wrongTitle: string;
  readonly wrongLatex: string;
  readonly rightTitle: string;
  readonly rightLatex: string;
  readonly whyItHappens: string;
}

export interface RichLessonVideo {
  readonly url: string;
  readonly title?: string;
  readonly durationLabel?: string;
  readonly source?: 'NOTEBOOKLM' | 'REMOTION' | 'YOUTUBE' | 'CUSTOM';
}

export interface RichDeepExplanation {
  readonly title: string;
  readonly paragraphs: ReadonlyArray<string>;
}

export type RichInteractiveVisualKey = 'BORROW_SUBTRACTION';

export interface RichCampLessonContent {
  readonly topicId: string;
  /** Gancho motivacional: ¿para qué sirve este tema en la vida real (contexto Bolivia)? */
  readonly realWorldHook?: string;
  /** Explicación narrativa paciente desde cero (el "porqué" antes de la regla) */
  readonly deepExplanation?: RichDeepExplanation;
  /** Pizarra visual interactiva paso a paso opcional */
  readonly interactiveVisualKey?: RichInteractiveVisualKey;
  readonly comic: {
    readonly mateoAsk: string;
    readonly profeExplain: string;
    readonly mateoAha: string;
  };
  readonly visualDiagramUrl?: string;
  readonly visualDiagramCaption?: string;
  /** 3 a 6 pasos conceptuales "Cero Saltos" (explican el porqué y el cómo) */
  readonly detailedSteps: ReadonlyArray<RichLessonStep>;
  /** 2 ejemplos progresivos (Básico + Nivel Examen) destapables paso a paso */
  readonly progressiveExamples?: ReadonlyArray<RichWorkedExample>;
  /** Contraste visual directo: ❌ Qué NO hacer vs. ✅ Qué SÍ hacer */
  readonly trapComparison?: RichTrapComparison;
  /** Mini-check principal de calentamiento (sin nota) */
  readonly miniCheck: RichLessonMiniCheck;
  /** Segundo mini-check opcional (o lista extendida) */
  readonly extraMiniChecks?: ReadonlyArray<RichLessonMiniCheck>;
  /** Video explicativo opcional (NotebookLM, Remotion MP4 o YouTube embebido) */
  readonly video?: RichLessonVideo;
  readonly funSuccessMessages: ReadonlyArray<string>;
  readonly funErrorMessages: ReadonlyArray<string>;
}
