import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

export default function SkillsAbstractObject() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} color="#00f0ff" intensity={4} />
      <directionalLight position={[-2, -2, -2]} color="#003cff" intensity={2} />

      <Icosahedron ref={meshRef} args={[1.5, 4]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#050505"
          emissive="#003cff"
          emissiveIntensity={0.5}
          distort={0.4}
          speed={2}
          wireframe={false}
          roughness={0.2}
          metalness={0.8}
        />
      </Icosahedron>
      
      {/* Outer Wireframe Box for structural layout feel */}
      <mesh rotation={[Math.PI/4, Math.PI/4, 0]}>
        <boxGeometry args={[3, 3, 3]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.1} />
      </mesh>

      <EffectComposer disableNormalPass multisampling={0}>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2} />
      </EffectComposer>
    </group>
  );
}
