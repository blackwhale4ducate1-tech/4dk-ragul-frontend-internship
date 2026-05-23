import { GameState, GameQuestion } from './types';

export function calculateGrade(accuracy: number): string {
  if (accuracy >= 90) return 'A';
  if (accuracy >= 80) return 'B';
  if (accuracy >= 70) return 'C';
  return 'F';
}

export function calculateAccuracy(score: number, total: number): number {
  return total === 0 ? 0 : Math.round((score / total) * 100);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function applyFiftyFifty(
  question: GameQuestion,
  correctAnswer: string
): string[] {
  const wrong = question.incorrect_answers.slice(0, 2);
  return [correctAnswer, ...wrong].sort(() => Math.random() - 0.5);
}

export function checkAnswer(
  selected: string,
  correct: string
): boolean {
  return selected.toLowerCase().trim() === correct.toLowerCase().trim();
}

export function getStreakMultiplier(streak: number): number {
  if (streak < 3) return 1;
  if (streak < 5) return 1.25;
  if (streak < 10) return 1.5;
  return 2;
}

export function calculatePointsForQuestion(
  isCorrect: boolean,
  difficulty: string,
  timeRemaining: number,
  streak: number
): number {
  if (!isCorrect) return 0;

  let basePoints = 100;
  if (difficulty === 'medium') basePoints = 200;
  if (difficulty === 'hard') basePoints = 300;

  // Time bonus: up to 50% bonus for answering quickly
  const timeBonus = Math.max(0, Math.floor((timeRemaining / 30) * basePoints * 0.5));

  // Streak multiplier
  const multiplier = getStreakMultiplier(streak);

  return Math.floor((basePoints + timeBonus) * multiplier);
}

export function initializeGameState(
  questions: GameQuestion[],
  category: string,
  difficulty: string
): GameState {
  return {
    phase: 'countdown',
    currentQuestionIndex: 0,
    score: 0,
    streak: 0,
    totalTime: 0,
    questions,
    selectedAnswer: null,
    showResult: false,
    showCorrectAnswer: false,
    lifelineUsed: {
      fiftyFifty: false,
      skip: false,
    },
    remainingAnswers: questions[0]?.all_answers || [],
    category,
    difficulty,
    totalQuestions: questions.length,
    startTime: Date.now(),
  };
}

export function nextQuestion(state: GameState): GameState {
  const nextIndex = state.currentQuestionIndex + 1;

  if (nextIndex >= state.questions.length) {
    return { ...state, phase: 'end' };
  }

  const nextQuestion = state.questions[nextIndex];
  return {
    ...state,
    phase: 'playing',
    currentQuestionIndex: nextIndex,
    selectedAnswer: null,
    showResult: false,
    showCorrectAnswer: false,
    remainingAnswers: nextQuestion.all_answers,
  };
}

export function updateGameStateAfterAnswer(
  state: GameState,
  selected: string,
  isCorrect: boolean,
  timeRemaining: number
): GameState {
  const currentQuestion = state.questions[state.currentQuestionIndex];
  const points = calculatePointsForQuestion(
    isCorrect,
    state.difficulty,
    timeRemaining,
    isCorrect ? state.streak : 0
  );

  return {
    ...state,
    selectedAnswer: selected,
    showResult: true,
    showCorrectAnswer: isCorrect,
    score: state.score + points,
    streak: isCorrect ? state.streak + 1 : 0,
    totalTime: state.totalTime + (30 - timeRemaining),
  };
}
