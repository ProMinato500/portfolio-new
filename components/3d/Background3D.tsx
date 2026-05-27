'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Suppress THREE.Clock deprecation warning from three.js/addons
if (typeof window !== 'undefined') {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (
      args[0] &&
      typeof args[0] === 'string' &&
      (args[0].includes('THREE.Clock: This module has been deprecated') ||
       args[0].includes('THREE.Clock: This class has been deprecated'))
    ) {
      return;
    }
    originalWarn(...args);
  };
}

function ParticleSystem() {
  const pointsRef = useRef<THREE.Points>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const timerRef = useRef<THREE.Timer | null>(null);

  if (!timerRef.current && typeof window !== 'undefined') {
    timerRef.current = new THREE.Timer();
  }

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate static random positions for particles
  const count = 1200;
  const [positions] = useState(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute particles in a spherical shell / cloud
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.5 + Math.random() * 4.0; // random radius between 2.5 and 6.5
      
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  });

  useFrame(() => {
    if (!pointsRef.current || !timerRef.current) return;

    // Slow orbital rotation
    timerRef.current.update();
    const time = timerRef.current.getElapsed();
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = time * 0.015;

    // Smooth lerp mouse tracking
    pointsRef.current.position.x += (mouse.x * 0.4 - pointsRef.current.position.x) * 0.05;
    pointsRef.current.position.y += (mouse.y * 0.4 - pointsRef.current.position.y) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00a3ff"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Background3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-[#020205]" />;
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Background gradients overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020205] via-[#020205]/40 to-[#020205] z-10" />
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full glow-spotlight-blue z-0 opacity-40 animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full glow-spotlight-purple z-0 opacity-30 animate-pulse-glow" />
      
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.4} />
        <ParticleSystem />
      </Canvas>
    </div>
  );
}
