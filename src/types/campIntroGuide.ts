export interface CampIntroStepSummary {
  readonly order: number;
  readonly title: string;
  readonly kidSummary: string;
}

export interface CampIntroGuideContent {
  readonly campId: string;
  readonly welcomeTitle: string;
  readonly kidFriendlyHook: string;
  readonly bigIdeaTitle: string;
  readonly bigIdeaExplanation: string;
  readonly realLifeExamples: ReadonlyArray<string>;
  readonly whatYouAlreadyKnow: ReadonlyArray<string>;
  readonly roadmapSteps: ReadonlyArray<CampIntroStepSummary>;
  readonly goldenMindset: string;
}

