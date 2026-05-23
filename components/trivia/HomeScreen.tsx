'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TRIVIA_CATEGORIES } from '@/lib/trivia/api';
import { Difficulty } from '@/lib/trivia/types';

interface HomeScreenProps {
  onStart: (categoryId: number, difficulty: Difficulty, questionCount: number) => void;
  isLoading: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, isLoading }) => {
  const [selectedCategory, setSelectedCategory] = useState<number>(9);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');
  const [selectedCount, setSelectedCount] = useState<number>(10);

  const handleStart = async () => {
    onStart(selectedCategory, selectedDifficulty, selectedCount);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 pointer-events-auto">
      <Card className="w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-indigo-500 border-2 p-8 pointer-events-auto">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Trivia Quest
            </h1>
            <p className="text-slate-300 text-lg">Test your knowledge in 3D</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                Select Category
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                {TRIVIA_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-indigo-500 text-white'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                Difficulty
              </label>
              <div className="flex gap-2">
                {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`flex-1 p-3 rounded-lg font-medium transition-all capitalize ${
                      selectedDifficulty === diff
                        ? 'bg-indigo-500 text-white'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                Number of Questions
              </label>
              <div className="flex gap-2">
                {[10, 20, 30].map((count) => (
                  <button
                    key={count}
                    onClick={() => setSelectedCount(count)}
                    className={`flex-1 p-3 rounded-lg font-medium transition-all ${
                      selectedCount === count
                        ? 'bg-indigo-500 text-white'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={handleStart}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-3 rounded-lg text-lg disabled:opacity-50"
          >
            {isLoading ? 'Loading Questions...' : 'Start Game'}
          </Button>
        </div>
      </Card>
    </div>
  );
};
