import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import DeveloperScene from './components/DeveloperScene';
import HeroOverlay from './components/HeroOverlay';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#0a0a0f' }}>
      {/* 3D Scene */}
      <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        <PerspectiveCamera makeDefault position={[5, 3, 7]} fov={50} />
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2.2}
          minDistance={3}
          maxDistance={15}
        />
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#4a9eff" />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#ff6b6b" />
        <DeveloperScene />
        <Environment preset="city" />
      </Canvas>

      {/* Overlay Content */}
      <HeroOverlay />
    </div>
  );
}

export default App;
