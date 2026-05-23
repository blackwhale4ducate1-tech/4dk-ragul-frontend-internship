'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GameQuestion } from '@/lib/trivia/types';

interface QuestionPanelProps {
  question: GameQuestion;
  position: [number, number, number];
  scale: number;
}

export const QuestionPanel: React.FC<QuestionPanelProps> = ({
  question,
  position,
  scale,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovering, setHovering] = useState(false);

  useFrame(() => {
    if (groupRef.current) {
      if (!hovering) {
        groupRef.current.rotation.y += 0.001;
        groupRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.0005;
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      {/* Panel background */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[6, 8]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.3}
          roughness={0.4}
          emissive="#312e81"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Glow border */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[6.2, 8.2]} />
        <meshBasicMaterial
          color="#6366f1"
          side={THREE.BackSide}
          transparent
          opacity={0.3}
          wireframe
        />
      </mesh>

      {/* Question text rendered as geometry - using a simple approach */}
      <mesh position={[0, 2, 0.02]}>
        <planeGeometry args={[5.5, 2]} />
        <meshBasicMaterial color="#e2e8f0" />
      </mesh>
    </group>
  );
};

export const QuestionText: React.FC<{
  text: string;
  position: [number, number, number];
}> = ({ text, position }) => {
  // This component will use HTML text overlay instead of Three.js text geometry
  // for better performance and readability
  return (
    <div className="absolute pointer-events-none text-center text-white text-xl font-semibold px-4 max-w-2xl">
      {text}
    </div>
  );
};
