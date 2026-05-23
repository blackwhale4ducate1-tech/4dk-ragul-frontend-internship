'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

interface ScoreDisplayProps {
  score: number;
  streak: number;
  questionNumber: number;
  totalQuestions: number;
  position: [number, number, number];
}

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  streak,
  questionNumber,
  totalQuestions,
  position,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Background glow */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[3.5, 3.5]} />
        <meshBasicMaterial
          color="#4f46e5"
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Rotating ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.8, 0.05, 32, 100]} />
        <meshBasicMaterial color="#6366f1" wireframe />
      </mesh>

      {/* Score text */}
      <Text
        position={[0, 0.6, 0.1]}
        fontSize={0.5}
        color="#fbbf24"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {score}
      </Text>

      {/* Score label */}
      <Text
        position={[0, 0.2, 0.1]}
        fontSize={0.25}
        color="#a0aec0"
        anchorX="center"
        anchorY="middle"
      >
        SCORE
      </Text>

      {/* Streak display */}
      {streak > 0 && (
        <>
          <Text
            position={[0, -0.4, 0.1]}
            fontSize={0.35}
            color="#10b981"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            🔥 {streak}
          </Text>
          <Text
            position={[0, -0.8, 0.1]}
            fontSize={0.2}
            color="#10b981"
            anchorX="center"
            anchorY="middle"
          >
            STREAK
          </Text>
        </>
      )}

      {/* Question counter - bottom right */}
      <Text
        position={[1.2, -1.5, 0.1]}
        fontSize={0.2}
        color="#cbd5e1"
        anchorX="center"
        anchorY="middle"
      >
        {questionNumber}/{totalQuestions}
      </Text>
    </group>
  );
};
