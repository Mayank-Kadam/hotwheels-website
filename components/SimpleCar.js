import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';

export default function SimpleCar() {
  const meshRef = useRef();

  // Rotate the car slowly
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <>
      <OrbitControls />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      {/* A simple red box as a placeholder car */}
      <Box ref={meshRef} args={[1, 0.5, 2]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#E32636" />
      </Box>
      {/* Orange track underneath */}
      <Box args={[3, 0.1, 0.5]} position={[0, -0.4, 0]} color="#F15A24" />
    </>
  );
}