'use client';

import React, { useState, useEffect } from 'react';
import { audioManager } from '@/lib/trivia/audioManager';
import gsap from 'gsap';

interface CountdownAnimationProps {
  onComplete: () => void;
}

export const CountdownAnimation: React.FC<CountdownAnimationProps> = ({
  onComplete,
}) => {
  const [count, setCount] = useState<number>(3);
  const [showGo, setShowGo] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev - 1;
        if (next === 0) {
          audioManager.playCountdown();
        } else if (next > 0) {
          audioManager.playCountdown();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count === 0) {
      setShowGo(true);
      const timer = setTimeout(() => {
        onComplete();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [count, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-40 h-40">
        {!showGo && (
          <div
            className="absolute inset-0 flex items-center justify-center text-8xl font-black"
            style={{
              background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              animation: 'pulse 1s ease-in-out infinite',
            }}
          >
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent animate-bounce">
              {count > 0 ? count : ''}
            </span>
          </div>
        )}
        {showGo && (
          <div
            className="absolute inset-0 flex items-center justify-center text-6xl font-black text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text animate-bounce"
            style={{
              animation: 'scaleIn 0.6s ease-out forwards',
            }}
          >
            GO!
          </div>
        )}
      </div>
      <style>{`
        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
