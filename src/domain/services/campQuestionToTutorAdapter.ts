import { CampPracticeQuestion, ResolvedCampTopicNode } from '../../domain/services/campsCurriculumService';
import { StudyChallenge } from '../../types/challenges';
import { QuestionCanonical, QuestionOption } from '../../types/questions';

export interface CampTutorAdapterPayload {
  readonly challenge: StudyChallenge;
  readonly question: QuestionCanonical;
  readonly selectedOption: QuestionOption | null;
}

/**
 * Adapta una pregunta de Campamento (`CampPracticeQuestion`) y su tema (`ResolvedCampTopicNode`)
 * a la interfaz que consume `PredefinedTutorPanel` (Azriel) de Admisión, manteniendo $0 tokens
 * y compatibilidad con `SocraticFaqTutorService` + Buzón Docente.
 */
export function adaptCampQuestionForAzriel(params: {
  readonly topic: ResolvedCampTopicNode;
  readonly campName: string;
  readonly practiceQuestion: CampPracticeQuestion;
  readonly selectedOptionId: string | null;
}): CampTutorAdapterPayload {
  const { topic, campName, practiceQuestion, selectedOptionId } = params;

  const mappedOptions: QuestionOption[] = practiceQuestion.options.map(opt => ({
    id: opt.id,
    label: opt.label,
    textLatex: opt.textLatex,
    isCorrect: opt.isCorrect,
    explanationLatex: opt.explanationLatex
  }));

  const selectedOption =
    mappedOptions.find(o => o.id === selectedOptionId) || null;

  const subjectCode = topic.generator.engine || topic.campId;

  const canonicalQuestion: QuestionCanonical = {
    id: practiceQuestion.id,
    institutionId: 'CAMPAMENTOS_SELAH',
    subjectCode,
    subjectName: campName,
    topic: topic.title,
    topicId: topic.id,
    subtopic: topic.subtitle,
    subtopicId: topic.id,
    conceptFamilyId: topic.id,
    difficultyLevel: 2,
    estimatedSeconds: 60,
    questionLatex: practiceQuestion.questionLatex,
    diagramImageUrl: practiceQuestion.diagramImageUrl,
    options: mappedOptions,
    trapAnalysis: topic.topTrapWarning,
    stepByStepSolution: practiceQuestion.stepByStepSolution,
    examTip: topic.goldenRule,
    mashalAnalogy: topic.mashalAnalogy,
    goldenRule: practiceQuestion.goldenRule || topic.goldenRule,
    lifelineHint: practiceQuestion.lifelineHint
  };

  const challenge: StudyChallenge = {
    id: `camp-challenge-${topic.id}`,
    weekNumber: 1,
    orderIndex: topic.order,
    title: topic.title,
    subjectCode,
    subjectName: campName,
    potentialPointsToRecover: 20,
    status: 'EN_PROGRESO',
    estimatedMinutes: 5,
    microLessonSummaryLatex: topic.microLessonSummary,
    keyTakeaway: topic.goldenRule,
    priorityLevel: 'CRITICA',
    mashalAnalogia: topic.mashalAnalogy,
    trucoExamen: topic.topTrapWarning,
    familyConceptId: topic.id,
    questions: [canonicalQuestion]
  };

  return {
    challenge,
    question: canonicalQuestion,
    selectedOption
  };
}
