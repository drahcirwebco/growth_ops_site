
import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 9000;

const BackgroundScene: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(window.scrollY / maxScroll);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const [positions, stepSizes, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const steps = new Float32Array(PARTICLE_COUNT);
    const cols = new Float32Array(PARTICLE_COUNT * 3);
    const color = new THREE.Color();
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Dispersão mais ampla em Z para maior profundidade
      pos[i * 3] = (Math.random() - 0.5) * 70;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      
      steps[i] = Math.random() * 0.4 + 0.3; // Velocidade mais constante e lenta

      // Distribuição de cores: 85% Azul Naval/Slate, 15% Verde Neon
      const isNeon = Math.random() > 0.85;
      const mixedColor = isNeon ? "#22c55e" : "#1e293b";
      color.set(mixedColor);
      
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    return [pos, steps, cols];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const offset = scrollY; 
    const mouseX = state.mouse.x * 1.5;
    const mouseY = state.mouse.y * 1.5;

    if (pointsRef.current) {
      // Rotação orbital mais lenta (0.02 vs 0.05 anterior)
      pointsRef.current.rotation.y = time * 0.02;
      
      const positionsArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        const orderFactor = Math.pow(offset, 1.2); // Curva de aceleração do scroll
        
        // Túnel central mais suave
        const targetX = Math.sin(time * 0.3 + positionsArray[i3 + 1] * 0.08) * 3.5;
        const targetZ = Math.cos(time * 0.3 + positionsArray[i3 + 1] * 0.08) * 3.5;

        // Subida suave (Data Stream)
        positionsArray[i3 + 1] += 0.025 * stepSizes[i];

        // Interpolação Caos -> Ordem
        // Reduzido o impacto do mouse para ser menos intrusivo
        positionsArray[i3] += (targetX - positionsArray[i3]) * 0.015 * orderFactor + mouseX * 0.001;
        positionsArray[i3 + 2] += (targetZ - positionsArray[i3 + 2]) * 0.015 * orderFactor + mouseY * 0.001;

        // Loop infinito
        if (positionsArray[i3 + 1] > 30) {
          positionsArray[i3 + 1] = -30;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      <Points ref={pointsRef} positions={positions} colors={colors} stride={3}>
        <PointMaterial
          transparent
          vertexColors
          size={0.12} // Reduzido (0.18 -> 0.12) para ser mais discreto
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.45} // Reduzido (0.6 -> 0.45)
        />
      </Points>

      {/* Luzes de acento reduzidas */}
      <pointLight position={[10, 15, 10]} color="#22c55e" intensity={0.8} />
      <pointLight position={[-15, -10, -5]} color="#1e293b" intensity={0.5} />
      
      {/* Fog mais próximo para suavizar as bordas da cena */}
      <fog attach="fog" args={['#020617', 5, 40]} />
    </group>
  );
};

export default BackgroundScene;
