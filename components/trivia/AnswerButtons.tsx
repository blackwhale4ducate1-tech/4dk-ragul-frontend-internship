'use client';

import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Text } from '@react-three/drei';

interface AnswerButtonProps {
  answer: string;
  index: number;
  onClick: (answer: string) => void;
  isSelected: boolean;
  isCorrect: boolean | null;
  showResult: boolean;
  disabled: boolean;
}

export const AnswerButton: React.FC<AnswerButtonProps> = ({
  answer,
  index,
  onClick,
  isSelected,
  isCorrect,
  showResult,
  disabled,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovering, setHovering] = useState(false);
  const { raycaster, mouse } = useThree();

  const getColor = () => {
    if (!showResult) {
      return hovering && !disabled ? '#818cf8' : '#4f46e5';
    }
    if (isSelected && isCorrect) return '#10b981'; // green
    if (isSelected && !isCorrect) return '#ef4444'; // red
    if (isCorrect) return '#10b981'; // show correct answer
    return '#4f46e5';
  };

  const getEmissive = () => {
    if (!showResult) return hovering ? '#4f46e5' : '#000000';
    if (isSelected && isCorrect) return '#059669';
    if (isSelected && !isCorrect) return '#dc2626';
    return '#000000';
  };

  useFrame(() => {
    if (meshRef.current) {
      if (hovering && !disabled) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.05, 1.05, 1.05), 0.1);
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      }
    }
  });

  const positions = [
    [-2.5, 2.5],
    [2.5, 2.5],
    [-2.5, -2.5],
    [2.5, -2.5],
  ];

  const pos = positions[index] || [0, 0];

  return (
    <group position={[pos[0], pos[1], 0]}>
      <mesh
        ref={meshRef}
        onClick={() => !disabled && onClick(answer)}
        onPointerEnter={() => !disabled && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        <boxGeometry args={[2.2, 1.2, 0.2]} />
        <meshStandardMaterial
          color={getColor()}
          emissive={getEmissive()}
          emissiveIntensity={hovering ? 0.5 : 0.2}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      {/* Button label */}
      <Text
        position={[0, 0, 0.15]}
        fontSize={0.35}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {answer.substring(0, 40)}
      </Text>

      {/* Selection indicator */}
      {isSelected && (
        <mesh position={[0, 0, 0.11]}>
          <boxGeometry args={[2.3, 1.3, 0.01]} />
          <meshBasicMaterial
            color={isCorrect ? '#10b981' : '#ef4444'}
            transparent
            opacity={0.5}
          />
        </mesh>
      )}

      {/* Glow on correct answer when showing result */}
      {showResult && isCorrect && !isSelected && (
        <mesh position={[0, 0, 0.11]}>
          <boxGeometry args={[2.3, 1.3, 0.01]} />
          <meshBasicMaterial
            color="#10b981"
            transparent
            opacity={0.3}
          />
        </mesh>
      )}
    </group>
  );
};

interface AnswerButtonsProps {
  answers: string[];
  onSelect: (answer: string) => void;
  selectedAnswer: string | null;
  correctAnswer: string | null;
  showResult: boolean;
  disabled: boolean;
}

export const AnswerButtons: React.FC<AnswerButtonsProps> = ({
  answers,
  onSelect,
  selectedAnswer,
  correctAnswer,
  showResult,
  disabled,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0001;
    }
  });

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      {answers.map((answer, i) => (
        <AnswerButton
          key={i}
          answer={answer}
          index={i}
          onClick={onSelect}
          isSelected={selectedAnswer === answer}
          isCorrect={showResult ? answer === correctAnswer : null}
          showResult={showResult}
          disabled={disabled}
        />
      ))}
    </group>
  );
};
