import { LeaderboardEntry } from './types';

const LEADERBOARD_KEY = 'trivia_leaderboard';
const MAX_ENTRIES_PER_CATEGORY = 10;

export class LeaderboardManager {
  private entries: LeaderboardEntry[] = [];

  constructor() {
    this.load();
  }

  private load() {
    if (typeof window === 'undefined') return;

    try {
      const stored = localStorage.getItem(LEADERBOARD_KEY);
      this.entries = stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      this.entries = [];
    }
  }

  private save() {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(this.entries));
    } catch (error) {
      console.error('Error saving leaderboard:', error);
    }
  }

  addEntry(entry: Omit<LeaderboardEntry, 'id' | 'timestamp'>): LeaderboardEntry {
    const newEntry: LeaderboardEntry = {
      ...entry,
      id: crypto.randomUUID?.() || Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };

    this.entries.push(newEntry);
    this.entries.sort((a, b) => b.score - a.score);

    // Keep only top entries per category+difficulty
    const grouped = new Map<string, LeaderboardEntry[]>();
    for (const e of this.entries) {
      const key = `${e.category}-${e.difficulty}`;
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(e);
    }

    const filtered: LeaderboardEntry[] = [];
    for (const entries of grouped.values()) {
      filtered.push(...entries.slice(0, MAX_ENTRIES_PER_CATEGORY));
    }

    this.entries = filtered.sort((a, b) => b.timestamp - a.timestamp);
    this.save();

    return newEntry;
  }

  getLeaderboard(
    category: string,
    difficulty: string
  ): LeaderboardEntry[] {
    return this.entries
      .filter((e) => e.category === category && e.difficulty === difficulty)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES_PER_CATEGORY);
  }

  getTopScores(category: string): LeaderboardEntry[] {
    return this.entries
      .filter((e) => e.category === category)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES_PER_CATEGORY);
  }

  getAllEntries(): LeaderboardEntry[] {
    return [...this.entries].sort((a, b) => b.score - a.score);
  }

  clearLeaderboard() {
    this.entries = [];
    this.save();
  }
}

export const leaderboardManager = new LeaderboardManager();
