import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function DeveloperScene() {
  const groupRef = useRef();
  const laptopRef = useRef();
  const screenRef = useRef();
  const personRef = useRef();

  // Sample code lines for the IDE screen
  const codeLines = [
    'function portfolio() {',
    '  const skills = [',
    '    "React", "Three.js",',
    '    "Node.js", "TypeScript"',
    '  ];',
    '',
    '  return (',
    '    <Developer>',
    '      <Passion />',
    '      <Creativity />',
    '    </Developer>',
    '  );',
    '}',
  ];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Subtle floating animation for the entire scene
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
    }

    // Gentle rotation for the laptop screen glow
    if (screenRef.current) {
      screenRef.current.material.opacity = 0.9 + Math.sin(time * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Desk */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[8, 0.3, 4]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Laptop Base */}
      <mesh ref={laptopRef} position={[0, -0.3, 0.5]} castShadow>
        <boxGeometry args={[2.5, 0.05, 1.8]} />
        <meshStandardMaterial color="#2d2d44" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Laptop Screen (back) */}
      <mesh position={[0, 0.8, 0.4]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[2.3, 1.4, 0.05]} />
        <meshStandardMaterial color="#2d2d44" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Laptop Screen (display with code) */}
      <mesh ref={screenRef} position={[0, 0.8, 0.43]} rotation={[-0.2, 0, 0]}>
        <planeGeometry args={[2, 1.2]} />
        <meshStandardMaterial 
          color="#0d1117" 
          emissive="#1a1f2e"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Code Lines on Screen */}
      {codeLines.map((line, index) => (
        <Text3D
          key={index}
          text={line}
          position={[-0.8, 0.5 - index * 0.09, 0.45]}
          rotation={[-0.2, 0, 0]}
          size={0.04}
          height={0.005}
          color="#58a6ff"
        />
      ))}

      {/* Person (simplified abstract figure) */}
      <group ref={personRef} position={[0, 0.5, -0.5]}>
        {/* Body/Torso */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.8, 16]} />
          <meshStandardMaterial color="#3d5afe" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* Head */}
        <mesh position={[0, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color="#ffcc80" roughness={0.5} metalness={0.3} />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 0.75, -0.05]} castShadow>
          <sphereGeometry args={[0.27, 16, 16]} />
          <meshStandardMaterial color="#2d2d2d" roughness={0.7} metalness={0.2} />
        </mesh>

        {/* Arms reaching to keyboard */}
        <mesh position={[0.35, -0.2, 0.3]} rotation={[0.3, 0, -0.2]} castShadow>
          <capsuleGeometry args={[0.08, 0.5, 4, 8]} />
          <meshStandardMaterial color="#ffcc80" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[-0.35, -0.2, 0.3]} rotation={[0.3, 0, 0.2]} castShadow>
          <capsuleGeometry args={[0.08, 0.5, 4, 8]} />
          <meshStandardMaterial color="#ffcc80" roughness={0.5} metalness={0.3} />
        </mesh>

        {/* Chair back */}
        <mesh position={[0, 0.2, -0.6]} castShadow>
          <boxGeometry args={[0.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#424242" roughness={0.6} metalness={0.5} />
        </mesh>
      </group>

      {/* Ambient particles/glow effects */}
      <Particles count={50} />

      {/* Screen glow effect */}
      <pointLight position={[0, 0.8, 1]} intensity={2} color="#4a9eff" distance={5} />
    </group>
  );
}

// Simple Text component using planes
function Text3D({ text, position, rotation, size, height, color }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[text.length * size * 0.6, size * 1.5]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

// Floating particles for atmosphere
function Particles({ count }) {
  const particlesRef = useRef();
  
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = Math.random() * 8 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#4a9eff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default DeveloperScene;
