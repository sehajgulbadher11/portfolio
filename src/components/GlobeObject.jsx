import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Points, PointMaterial } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

export default function GlobeObject() {
  const meshRef = useRef();
  
  // Create random points for the atmosphere
  const [sphereData] = useState(() => {
    const points = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.2 + Math.random() * 0.2; // slightly outside the globe
      
      points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      points[i * 3 + 2] = r * Math.cos(phi);
    }
    return points;
  });

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#00f0ff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#003cff" />
      
      <group ref={meshRef}>
        {/* Core Wireframe Globe */}
        <Sphere args={[2, 32, 32]}>
          <meshStandardMaterial 
            color="#001a1a" 
            emissive="#00f0ff"
            emissiveIntensity={0.2}
            wireframe 
            wireframeLinewidth={1}
            transparent
            opacity={0.3}
          />
        </Sphere>
        
        {/* Inner Solid Core */}
        <Sphere args={[1.98, 32, 32]}>
          <meshStandardMaterial 
            color="#050505" 
            roughness={0.8}
          />
        </Sphere>

        {/* Orbiting Points */}
        <Points positions={sphereData} stride={3}>
          <PointMaterial transparent color="#00f0ff" size={0.02} sizeAttenuation={true} depthWrite={false} />
        </Points>

        {/* Rings */}
        <mesh rotation={[Math.PI/2.5, 0, 0]}>
          <ringGeometry args={[2.5, 2.52, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[-Math.PI/4, Math.PI/4, 0]}>
          <ringGeometry args={[2.8, 2.82, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <EffectComposer disableNormalPass multisampling={0}>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} />
      </EffectComposer>
    </group>
  );
}
