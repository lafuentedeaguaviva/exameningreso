import { QuestionCanonical, QuestionFilterCriteria } from '../../types/questions';

export interface IQuestionRepository {
  getById(id: string): Promise<QuestionCanonical | null>;
  query(criteria: QuestionFilterCriteria): Promise<ReadonlyArray<QuestionCanonical>>;
  save(question: QuestionCanonical): Promise<void>;
  saveBatch(questions: ReadonlyArray<QuestionCanonical>): Promise<void>;
}
