'use client';

import React, { useState, useEffect } from 'react';
import { audioManager } from '@/lib/trivia/audioManager';

interface CircularTimerProps {
  duration: number; // seconds
  onTimeUp: () => void;
  isActive: boolean;
}

export const CircularTimer: React.FC<CircularTimerProps> = ({
  duration,
  onTimeUp,
  isActive,
}) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [hasWarned, setHasWarned] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next === 0) {
          onTimeUp();
          return 0;
        }
        if (next === 10 && !hasWarned) {
          audioManager.playBeep();
          setHasWarned(true);
        }
        if (next <= 5) {
          audioManager.playBeep();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onTimeUp, hasWarned]);

  useEffect(() => {
    setTimeLeft(duration);
    setHasWarned(false);
  }, [duration]);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / duration;
  const strokeDashoffset = circumference * (1 - progress);

  const getColor = () => {
    if (timeLeft <= 5) return '#ef4444'; // red
    if (timeLeft <= 10) return '#f97316'; // orange
    return '#10b981'; // green
  };

  return (
    <div className="fixed top-4 right-4 z-40">
      <div className="relative w-32 h-32">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 120 120"
        >
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="rgba(100, 116, 139, 0.3)"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="3"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'all 0.1s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div
              className="text-3xl font-bold"
              style={{ color: getColor() }}
            >
              {timeLeft}
            </div>
            <div className="text-xs text-slate-400">seconds</div>
          </div>
        </div>
      </div>
    </div>
  );
};
