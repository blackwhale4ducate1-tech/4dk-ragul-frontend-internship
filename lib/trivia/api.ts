import { TriviaQuestion, GameQuestion, CategoryOption } from './types';
import { decode } from 'html-entities';

// Using Next.js API route as proxy
const TRIVIA_API_ROUTE = '/api/trivia';

export const TRIVIA_CATEGORIES: CategoryOption[] = [
  { id: 9, name: 'General Knowledge' },
  { id: 21, name: 'Sports' },
  { id: 23, name: 'History' },
  { id: 27, name: 'Animals' },
  { id: 28, name: 'Vehicles' },
  { id: 29, name: 'Comics' },
  { id: 30, name: 'Gadgets' },
  { id: 31, name: 'Anime & Manga' },
  { id: 32, name: 'Cartoons' },
  { id: 17, name: 'Science & Nature' },
  { id: 18, name: 'Science: Computers' },
  { id: 19, name: 'Science: Mathematics' },
  { id: 11, name: 'Film' },
  { id: 12, name: 'Music' },
  { id: 13, name: 'Musicals & Theatre' },
];

export async function fetchTrivia(
  categoryId: number,
  difficulty: string,
  amount: number
): Promise<GameQuestion[]> {
  try {
    const params = new URLSearchParams({
      amount: amount.toString(),
      category: categoryId.toString(),
      difficulty,
    });

    const response = await fetch(`${TRIVIA_API_ROUTE}?${params}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.response_code !== 0) {
      throw new Error(`API Error: ${data.response_code}`);
    }

    return data.results.map((q: TriviaQuestion, index: number) => ({
      ...q,
      id: index,
      question: decode(q.question),
      correct_answer: decode(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map((a) => decode(a)),
      all_answers: shuffleArray([
        decode(q.correct_answer),
        ...q.incorrect_answers.map((a) => decode(a)),
      ]),
    }));
  } catch (error) {
    console.error('[v0] Error fetching trivia:', error);
    throw error;
  }
}

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getDisplayName(categoryId: number): string {
  return TRIVIA_CATEGORIES.find((c) => c.id === categoryId)?.name || 'Unknown';
}
