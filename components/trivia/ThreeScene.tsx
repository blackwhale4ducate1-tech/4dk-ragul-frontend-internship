'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export const Planet: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0002;
      meshRef.current.rotation.x += 0.00005;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -15]} scale={3}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshPhongMaterial
        color="#4f46e5"
        emissive="#312e81"
        shininess={30}
        wireframe={false}
      />
    </mesh>
  );
};

export const Stars: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.00002;
    }
  });

  const stars = Array.from({ length: 200 }, () => ({
    x: (Math.random() - 0.5) * 100,
    y: (Math.random() - 0.5) * 100,
    z: (Math.random() - 0.5) * 100,
  }));

  return (
    <group ref={groupRef}>
      {stars.map((star, i) => (
        <mesh key={i} position={[star.x, star.y, star.z]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
};

export const ParticleExplosion: React.FC<{
  position: [number, number, number];
  color: THREE.ColorRepresentation;
  trigger: boolean;
  onComplete?: () => void;
}> = ({ position, color, trigger, onComplete }) => {
  const particlesRef = useRef<THREE.Points>(null);
  const particlesData = useRef<{
    positions: number[];
    velocities: number[];
  }>({
    positions: [],
    velocities: [],
  });

  useEffect(() => {
    if (trigger && particlesRef.current) {
      const count = 50;
      const positions = new Float32Array(count * 3);
      const velocities: number[] = [];

      for (let i = 0; i < count * 3; i += 3) {
        positions[i] = position[0] + (Math.random() - 0.5) * 0.5;
        positions[i + 1] = position[1] + (Math.random() - 0.5) * 0.5;
        positions[i + 2] = position[2] + (Math.random() - 0.5) * 0.5;

        velocities.push(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5
        );
      }

      particlesData.current = { positions: Array.from(positions), velocities };
      particlesRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
      );

      const timeout = setTimeout(() => onComplete?.(), 600);
      return () => clearTimeout(timeout);
    }
  }, [trigger, position, onComplete]);

  useFrame(() => {
    if (trigger && particlesRef.current && particlesData.current.positions.length > 0) {
      const positions = particlesData.current.positions;
      const velocities = particlesData.current.velocities;

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += velocities[i] * 0.1;
        positions[i + 1] += velocities[i + 1] * 0.1;
        positions[i + 2] += velocities[i + 2] * 0.1;

        velocities[i] *= 0.95;
        velocities[i + 1] *= 0.95;
        velocities[i + 2] *= 0.95;
      }

      const attr = particlesRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      attr.array = new Float32Array(positions);
      attr.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={50}
          array={new Float32Array(50 * 3)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.3} sizeAttenuation />
    </points>
  );
};

export const GlowRing: React.FC<{ radius: number; color: string }> = ({
  radius,
  color,
}) => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.01;
    }
  });

  return (
    <mesh ref={ringRef} position={[0, 0, 0]}>
      <torusGeometry args={[radius, 0.1, 32, 100]} />
      <meshBasicMaterial color={color} wireframe />
    </mesh>
  );
};
