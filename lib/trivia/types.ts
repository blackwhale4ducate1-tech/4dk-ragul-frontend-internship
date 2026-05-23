export interface TriviaQuestion {
  category: string;
  type: 'multiple' | 'boolean';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface GameQuestion extends TriviaQuestion {
  id: number;
  all_answers: string[];
}

export interface GameState {
  phase: 'home' | 'countdown' | 'playing' | 'result' | 'end';
  currentQuestionIndex: number;
  score: number;
  streak: number;
  totalTime: number;
  questions: GameQuestion[];
  selectedAnswer: string | null;
  showResult: boolean;
  showCorrectAnswer: boolean;
  lifelineUsed: {
    fiftyFifty: boolean;
    skip: boolean;
  };
  remainingAnswers: string[];
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  totalQuestions: number;
  startTime: number;
}

export interface LeaderboardEntry {
  id: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  score: number;
  accuracy: number;
  time: number;
  streak: number;
  timestamp: number;
}

export interface CategoryOption {
  id: number;
  name: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';
export type GamePhase = 'home' | 'countdown' | 'playing' | 'result' | 'end';
