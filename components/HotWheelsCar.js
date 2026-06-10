import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { carVariants } from './carVariants';

export default function HotWheelsCar({ scrollProgress = 0, carVariant = carVariants[0] }) {
  const carRef = useRef();
  const [particles, setParticles] = useState([]);

  // Car moves along Z axis based on scrollProgress
  const targetZ = -3 + scrollProgress * 6;

  useFrame(() => {
    if (carRef.current) {
      carRef.current.position.z += (targetZ - carRef.current.position.z) * 0.1;
      carRef.current.position.y = Math.sin(Date.now() * 0.008) * 0.03;
    }
    // Update particles
    setParticles(prev => prev.map(p => ({
      ...p,
      position: p.position.clone().add(p.velocity),
      life: p.life - 0.02,
    })).filter(p => p.life > 0));
  });

  const spawnFlame = () => {
    const newParticles = [];
    for (let i = 0; i < 15; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 0.4,
        Math.random() * 0.2,
        -1.1
      );
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.1,
        Math.random() * 0.1,
        -0.3 - Math.random() * 0.2
      );
      newParticles.push({
        position,
        velocity,
        life: 0.6,
        size: 0.08 + Math.random() * 0.05,
        color: Math.random() > 0.5 ? '#F15A24' : '#FFCD00',
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  const handleCarClick = (event) => {
    event.stopPropagation();
    spawnFlame();
    if (carRef.current) {
      carRef.current.scale.set(1.05, 1.05, 1.05);
      setTimeout(() => {
        if (carRef.current) carRef.current.scale.set(1, 1, 1);
      }, 100);
    }
  };

  return (
    <>
      <OrbitControls makeDefault />
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 5, 3]} intensity={1.5} />
      <directionalLight position={[-2, 2, -3]} intensity={0.8} color="#FFCD00" />
      <pointLight position={[1, 1, 2]} intensity={0.5} />

      <group ref={carRef} position={[0, 0, 0]} onClick={handleCarClick} onTouchStart={handleCarClick}>
        {/* Car body with variant color */}
        <Box args={[1.2, 0.4, 2]} position={[0, 0.2, 0]} castShadow>
          <meshStandardMaterial color={carVariant.bodyColor} metalness={0.8} roughness={0.2} />
        </Box>
        {/* Roof with variant roof color */}
        <Box args={[0.8, 0.3, 1.2]} position={[0, 0.45, 0.1]} castShadow>
          <meshStandardMaterial color={carVariant.roofColor} metalness={0.5} />
        </Box>
        {/* Wheels with variant wheel color */}
        <Cylinder args={[0.25, 0.25, 0.2, 24]} rotation={[0, 0, Math.PI/2]} position={[-0.7, 0.05, 0.8]}>
          <meshStandardMaterial color={carVariant.wheelColor} />
        </Cylinder>
        <Cylinder args={[0.25, 0.25, 0.2, 24]} rotation={[0, 0, Math.PI/2]} position={[0.7, 0.05, 0.8]}>
          <meshStandardMaterial color={carVariant.wheelColor} />
        </Cylinder>
        <Cylinder args={[0.25, 0.25, 0.2, 24]} rotation={[0, 0, Math.PI/2]} position={[-0.7, 0.05, -0.8]}>
          <meshStandardMaterial color={carVariant.wheelColor} />
        </Cylinder>
        <Cylinder args={[0.25, 0.25, 0.2, 24]} rotation={[0, 0, Math.PI/2]} position={[0.7, 0.05, -0.8]}>
          <meshStandardMaterial color={carVariant.wheelColor} />
        </Cylinder>
        {/* Extended track */}
        <Box args={[1.5, 0.05, 8]} position={[0, -0.25, 0]} color="#F15A24" />
      </group>

      {particles.map((p, idx) => (
        <Box key={idx} args={[p.size, p.size, p.size]} position={p.position}>
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.8} />
        </Box>
      ))}

      <Grid args={[10, 10]} cellSize={0.5} cellThickness={1} cellColor="#888888" sectionSize={1} sectionThickness={1.5} sectionColor="#00A3E0" fadeDistance={30} infiniteGrid />
    </>
  );
}