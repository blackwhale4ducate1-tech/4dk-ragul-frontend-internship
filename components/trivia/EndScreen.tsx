'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { calculateGrade, calculateAccuracy, formatTime } from '@/lib/trivia/gameLogic';
import { audioManager } from '@/lib/trivia/audioManager';
import { leaderboardManager } from '@/lib/trivia/leaderboard';

interface EndScreenProps {
  score: number;
  streak: number;
  totalQuestions: number;
  totalTime: number;
  category: string;
  difficulty: string;
  onRestart: () => void;
  onHome: () => void;
}

export const EndScreen: React.FC<EndScreenProps> = ({
  score,
  streak,
  totalQuestions,
  totalTime,
  category,
  difficulty,
  onRestart,
  onHome,
}) => {
  const accuracy = calculateAccuracy(score, totalQuestions * 100); // Assuming max 100 points per question
  const grade = calculateGrade(accuracy);
  const realAccuracy = (streak / totalQuestions) * 100;

  useEffect(() => {
    audioManager.playSuccess();
    leaderboardManager.addEntry({
      category,
      difficulty: difficulty as any,
      score,
      accuracy: realAccuracy,
      time: totalTime,
      streak,
    });
  }, []);

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A':
        return 'text-green-400';
      case 'B':
        return 'text-blue-400';
      case 'C':
        return 'text-yellow-400';
      default:
        return 'text-red-400';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-indigo-500 border-2 p-8">
        <div className="space-y-6">
          {/* Grade */}
          <div className="text-center">
            <div
              className={`text-9xl font-black mb-4 ${getGradeColor(grade)}`}
              style={{ textShadow: '0 0 30px rgba(99,102,241,0.5)' }}
            >
              {grade}
            </div>
            <h1 className="text-4xl font-bold text-slate-100">Game Complete!</h1>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Score</div>
              <div className="text-3xl font-bold text-indigo-400">{score}</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Accuracy</div>
              <div className="text-3xl font-bold text-green-400">
                {Math.round(realAccuracy)}%
              </div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Time</div>
              <div className="text-3xl font-bold text-purple-400">
                {formatTime(totalTime)}
              </div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Best Streak</div>
              <div className="text-3xl font-bold text-yellow-400">{streak}</div>
            </div>
          </div>

          {/* Category and Difficulty */}
          <div className="text-center text-slate-300">
            <p>
              {category} • {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </p>
            <p className="text-sm text-slate-400 mt-1">{totalQuestions} questions</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={onRestart}
              className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 rounded-lg"
            >
              Play Again
            </Button>
            <Button
              onClick={onHome}
              variant="outline"
              className="flex-1 text-slate-200 border-slate-600 hover:bg-slate-700"
            >
              Home
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
