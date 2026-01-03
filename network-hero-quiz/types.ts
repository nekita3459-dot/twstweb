
export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  explanation?: string;
  isMultiSelect: boolean;
}

export enum QuizMode {
  STUDY = 'STUDY',       // All questions with answers shown
  FULL_TEST = 'FULL_TEST', // All questions, shuffled options
  EXAM = 'EXAM'          // 40 random questions, shuffled options
}

export interface QuizState {
  currentQuestionIndex: number;
  userAnswers: Record<number, string[]>; // questionId -> array of option ids
  isFinished: boolean;
  startTime: number | null;
  endTime: number | null;
}
