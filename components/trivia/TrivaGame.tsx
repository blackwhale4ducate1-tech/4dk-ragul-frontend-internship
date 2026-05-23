'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

import { fetchTrivia, getDisplayName } from '@/lib/trivia/api';
import {
  initializeGameState,
  nextQuestion,
  updateGameStateAfterAnswer,
  checkAnswer,
  applyFiftyFifty,
} from '@/lib/trivia/gameLogic';
import { GameState, GameQuestion, Difficulty } from '@/lib/trivia/types';
import { audioManager } from '@/lib/trivia/audioManager';

import { HomeScreen } from './HomeScreen';
import { CountdownAnimation } from './CountdownAnimation';
import { CircularTimer } from './CircularTimer';
import { EndScreen } from './EndScreen';
import { Lifelines } from './Lifelines';
import { Planet, Stars, ParticleExplosion, GlowRing } from './ThreeScene';
import { ScoreDisplay } from './ScoreDisplay';
import { AnswerButtons } from './AnswerButtons';
import { Card } from '@/components/ui/card';

export const TriviaGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    phase: 'home',
    currentQuestionIndex: 0,
    score: 0,
    streak: 0,
    totalTime: 0,
    questions: [],
    selectedAnswer: null,
    showResult: false,
    showCorrectAnswer: false,
    lifelineUsed: { fiftyFifty: false, skip: false },
    remainingAnswers: [],
    category: '',
    difficulty: 'easy',
    totalQuestions: 10,
    startTime: Date.now(),
  });

  const [isLoading, setIsLoading] = useState(false);
  const [particleEffect, setParticleEffect] = useState<{
    position: [number, number, number];
    color: THREE.ColorRepresentation;
    trigger: boolean;
  } | null>(null);

  const handleStartGame = useCallback(
    async (categoryId: number, difficulty: Difficulty, questionCount: number) => {
      setIsLoading(true);
      try {
        const questions = await fetchTrivia(categoryId, difficulty, questionCount);
        const categoryName = getDisplayName(categoryId);

        const newState = initializeGameState(questions, categoryName, difficulty);
        setGameState(newState);
        setIsLoading(false);
      } catch (error) {
        console.error('Failed to fetch questions:', error);
        setIsLoading(false);
      }
    },
    []
  );

  const handleCountdownComplete = useCallback(() => {
    setGameState((prev) => ({ ...prev, phase: 'playing' }));
  }, []);

  const handleTimeUp = useCallback(() => {
    if (gameState.phase !== 'playing') return;

    const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
    if (gameState.selectedAnswer === null) {
      audioManager.playWrong();
      const newState = updateGameStateAfterAnswer(
        gameState,
        '',
        false,
        0
      );
      setGameState({ ...newState, phase: 'result' });
    }
  }, [gameState]);

  const handleAnswerSelect = useCallback(
    (answer: string) => {
      if (gameState.phase !== 'playing' || gameState.selectedAnswer !== null) return;

      const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
      const isCorrect = checkAnswer(answer, currentQuestion.correct_answer);

      if (isCorrect) {
        audioManager.playCorrect();
        setParticleEffect({
          position: [Math.random() - 0.5, Math.random() - 0.5, 0],
          color: '#10b981',
          trigger: true,
        });
      } else {
        audioManager.playWrong();
        setParticleEffect({
          position: [0, 0, 0],
          color: '#ef4444',
          trigger: true,
        });
      }

      const newState = updateGameStateAfterAnswer(gameState, answer, isCorrect, 0);
      setGameState({ ...newState, phase: 'result' });
    },
    [gameState]
  );

  const handleFiftyFifty = useCallback(() => {
    if (gameState.lifelineUsed.fiftyFifty || gameState.phase !== 'playing') return;

    const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
    const remaining = applyFiftyFifty(
      currentQuestion,
      currentQuestion.correct_answer
    );

    setGameState((prev) => ({
      ...prev,
      remainingAnswers: remaining,
      lifelineUsed: { ...prev.lifelineUsed, fiftyFifty: true },
    }));
  }, [gameState]);

  const handleSkip = useCallback(() => {
    if (gameState.lifelineUsed.skip || gameState.phase !== 'playing') return;

    audioManager.playBeep();
    const newState = nextQuestion({
      ...gameState,
      lifelineUsed: { ...gameState.lifelineUsed, skip: true },
    });
    setGameState(newState);
  }, [gameState]);

  const handleNextQuestion = useCallback(() => {
    const newState = nextQuestion(gameState);
    setGameState(newState);
  }, [gameState]);

  const handleRestart = useCallback(() => {
    setGameState({
      phase: 'home',
      currentQuestionIndex: 0,
      score: 0,
      streak: 0,
      totalTime: 0,
      questions: [],
      selectedAnswer: null,
      showResult: false,
      showCorrectAnswer: false,
      lifelineUsed: { fiftyFifty: false, skip: false },
      remainingAnswers: [],
      category: '',
      difficulty: 'easy',
      totalQuestions: 10,
      startTime: Date.now(),
    });
  }, []);

  const currentQuestion =
    gameState.questions[gameState.currentQuestionIndex];

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      {/* Three.js Canvas */}
      {(gameState.phase === 'countdown' ||
        gameState.phase === 'playing' ||
        gameState.phase === 'result') && (
        <Canvas
          camera={{ position: [0, 0, 10], fov: 75 }}
          className="w-full h-full"
        >
          <color attach="background" args={['#000000']} />
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />

          <Stars />
          <Planet />
          <GlowRing radius={8} color="#4f46e5" />

          {particleEffect && (
            <ParticleExplosion
              position={particleEffect.position}
              color={particleEffect.color}
              trigger={particleEffect.trigger}
              onComplete={() => setParticleEffect(null)}
            />
          )}

          {gameState.phase !== 'result' && (
            <ScoreDisplay
              score={gameState.score}
              streak={gameState.streak}
              questionNumber={gameState.currentQuestionIndex + 1}
              totalQuestions={gameState.totalQuestions}
              position={[-6, 5, 0]}
            />
          )}

          {currentQuestion && gameState.phase !== 'result' && (
            <AnswerButtons
              answers={gameState.remainingAnswers}
              onSelect={handleAnswerSelect}
              selectedAnswer={gameState.selectedAnswer}
              correctAnswer={null}
              showResult={false}
              disabled={gameState.selectedAnswer !== null}
            />
          )}

          {currentQuestion && gameState.phase === 'result' && (
            <AnswerButtons
              answers={gameState.remainingAnswers}
              onSelect={() => {}}
              selectedAnswer={gameState.selectedAnswer}
              correctAnswer={currentQuestion.correct_answer}
              showResult={true}
              disabled={true}
            />
          )}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI * 0.6}
            minPolarAngle={Math.PI * 0.4}
          />
        </Canvas>
      )}

      {/* UI Overlays */}
      {gameState.phase === 'home' && (
        <HomeScreen onStart={handleStartGame} isLoading={isLoading} />
      )}

      {gameState.phase === 'countdown' && (
        <CountdownAnimation onComplete={handleCountdownComplete} />
      )}

      {(gameState.phase === 'playing' || gameState.phase === 'result') && (
        <>
          <CircularTimer
            duration={30}
            onTimeUp={handleTimeUp}
            isActive={gameState.phase === 'playing'}
          />

          <Lifelines
            fiftyFiftyUsed={gameState.lifelineUsed.fiftyFifty}
            skipUsed={gameState.lifelineUsed.skip}
            onFiftyFifty={handleFiftyFifty}
            onSkip={handleSkip}
            disabled={gameState.phase === 'result'}
          />

          {/* Question Text Overlay */}
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 z-30 w-3/4">
            <Card className="bg-slate-900/90 border-indigo-500 p-6">
              <h2 className="text-xl font-semibold text-white text-center">
                {currentQuestion?.question}
              </h2>
            </Card>
          </div>

          {/* Result Message */}
          {gameState.phase === 'result' && (
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40">
              <Card
                className={`px-8 py-4 font-bold text-lg ${
                  gameState.showCorrectAnswer
                    ? 'bg-green-900/90 text-green-200 border-green-500'
                    : 'bg-red-900/90 text-red-200 border-red-500'
                }`}
              >
                {gameState.showCorrectAnswer
                  ? '✓ Correct! Great job!'
                  : '✗ Wrong Answer'}
              </Card>
              <button
                onClick={handleNextQuestion}
                className="mt-4 block mx-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition"
              >
                Next Question
              </button>
            </div>
          )}
        </>
      )}

      {gameState.phase === 'end' && (
        <EndScreen
          score={gameState.score}
          streak={gameState.streak}
          totalQuestions={gameState.totalQuestions}
          totalTime={gameState.totalTime}
          category={gameState.category}
          difficulty={gameState.difficulty}
          onRestart={handleRestart}
          onHome={handleRestart}
        />
      )}
    </div>
  );
};
