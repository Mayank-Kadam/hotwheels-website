import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere, Cone } from '@react-three/drei';
import * as THREE from 'three';

export default function F1Car({ carVariant, scrollProgress = 0, onCarClick }) {
  const carRef = useRef();
  const [particles, setParticles] = useState([]);

  const targetZ = -3 + scrollProgress * 6;

  useFrame(() => {
    if (carRef.current) {
      carRef.current.position.z += (targetZ - carRef.current.position.z) * 0.1;
      carRef.current.position.y = Math.sin(Date.now() * 0.008) * 0.02; // slight bounce
    }
    // Update flame particles (same as before)
    setParticles(prev => prev.map(p => ({
      ...p,
      position: p.position.clone().add(p.velocity),
      life: p.life - 0.02,
    })).filter(p => p.life > 0));
  });

  const spawnFlame = (e) => {
    e.stopPropagation();
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 0.5,
        Math.random() * 0.3,
        -1.4
      );
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.15,
        Math.random() * 0.2,
        -0.4 - Math.random() * 0.3
      );
      newParticles.push({
        position,
        velocity,
        life: 0.5,
        size: 0.07 + Math.random() * 0.06,
        color: Math.random() > 0.5 ? '#F15A24' : '#FFCD00',
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    if (onCarClick) onCarClick();
  };

  // Colors from carVariant
  const bodyColor = carVariant.bodyColor;
  const wingColor = carVariant.accentColor || '#FFCD00';
  const wheelColor = carVariant.wheelColor;

  return (
    <group ref={carRef} position={[0, 0, 0]} onClick={spawnFlame} onTouchStart={spawnFlame}>
      
      {/* Main body (low, wedge shape) */}
      <Box args={[1.0, 0.25, 2.2]} position={[0, 0.1, 0]} castShadow>
        <meshStandardMaterial color={bodyColor} metalness={0.9} roughness={0.2} />
      </Box>
      
      {/* Nose cone (pointy front) */}
      <Cone args={[0.4, 0.6, 8]} position={[0, 0.15, 1.1]} rotation={[0, 0, 0]} castShadow>
        <meshStandardMaterial color={bodyColor} metalness={0.9} />
      </Cone>
      
      {/* Cockpit (driver area) */}
      <Box args={[0.6, 0.2, 0.8]} position={[0, 0.35, 0.1]} castShadow>
        <meshStandardMaterial color="#222222" metalness={0.3} />
      </Box>
      <Sphere args={[0.25, 16, 16]} position={[0, 0.45, 0.2]}>
        <meshStandardMaterial color="#FFDDAA" metalness={0.1} roughness={0.4} /> {/* helmet */}
      </Sphere>
      
      {/* Engine cover (rear hump) */}
      <Box args={[0.8, 0.35, 0.7]} position={[0, 0.25, -0.7]} castShadow>
        <meshStandardMaterial color={bodyColor} metalness={0.8} />
      </Box>
      
      {/* Rear wing */}
      <Box args={[1.2, 0.08, 0.15]} position={[0, 0.45, -1.15]} castShadow>
        <meshStandardMaterial color={wingColor} metalness={0.5} />
      </Box>
      <Box args={[0.08, 0.3, 0.6]} position={[-0.55, 0.25, -1.1]} castShadow>
        <meshStandardMaterial color={wingColor} />
      </Box>
      <Box args={[0.08, 0.3, 0.6]} position={[0.55, 0.25, -1.1]} castShadow>
        <meshStandardMaterial color={wingColor} />
      </Box>
      
      {/* Front wing */}
      <Box args={[1.0, 0.06, 0.2]} position={[0, 0.08, 1.25]} castShadow>
        <meshStandardMaterial color={wingColor} />
      </Box>
      <Box args={[0.1, 0.1, 0.3]} position={[-0.45, 0.05, 1.25]} castShadow>
        <meshStandardMaterial color={wingColor} />
      </Box>
      <Box args={[0.1, 0.1, 0.3]} position={[0.45, 0.05, 1.25]} castShadow>
        <meshStandardMaterial color={wingColor} />
      </Box>
      
      {/* Wheels (rear bigger) */}
      {/* Rear left */}
      <Cylinder args={[0.3, 0.3, 0.4, 24]} rotation={[0, 0, Math.PI/2]} position={[-0.8, 0.1, -0.8]}>
        <meshStandardMaterial color={wheelColor} metalness={0.3} />
      </Cylinder>
      {/* Rear right */}
      <Cylinder args={[0.3, 0.3, 0.4, 24]} rotation={[0, 0, Math.PI/2]} position={[0.8, 0.1, -0.8]}>
        <meshStandardMaterial color={wheelColor} />
      </Cylinder>
      {/* Front left */}
      <Cylinder args={[0.22, 0.22, 0.35, 24]} rotation={[0, 0, Math.PI/2]} position={[-0.7, 0.1, 0.9]}>
        <meshStandardMaterial color={wheelColor} />
      </Cylinder>
      {/* Front right */}
      <Cylinder args={[0.22, 0.22, 0.35, 24]} rotation={[0, 0, Math.PI/2]} position={[0.7, 0.1, 0.9]}>
        <meshStandardMaterial color={wheelColor} />
      </Cylinder>
      
      {/* Wheel rims (optional shiny) */}
      <Cylinder args={[0.18, 0.18, 0.05, 8]} rotation={[0, 0, Math.PI/2]} position={[-0.8, 0.1, -0.8]}>
        <meshStandardMaterial color="#CCCCCC" metalness={0.9} />
      </Cylinder>
      <Cylinder args={[0.18, 0.18, 0.05, 8]} rotation={[0, 0, Math.PI/2]} position={[0.8, 0.1, -0.8]}>
        <meshStandardMaterial color="#CCCCCC" metalness={0.9} />
      </Cylinder>
      <Cylinder args={[0.14, 0.14, 0.05, 8]} rotation={[0, 0, Math.PI/2]} position={[-0.7, 0.1, 0.9]}>
        <meshStandardMaterial color="#CCCCCC" metalness={0.9} />
      </Cylinder>
      <Cylinder args={[0.14, 0.14, 0.05, 8]} rotation={[0, 0, Math.PI/2]} position={[0.7, 0.1, 0.9]}>
        <meshStandardMaterial color="#CCCCCC" metalness={0.9} />
      </Cylinder>

      {/* Track (orange strip under car) */}
      <Box args={[2.5, 0.05, 4]} position={[0, -0.2, 0]} color="#F15A24" />

      {/* Flame particles */}
      {particles.map((p, idx) => (
        <Box key={idx} args={[p.size, p.size, p.size]} position={p.position}>
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.8} />
        </Box>
      ))}
    </group>
  );
}