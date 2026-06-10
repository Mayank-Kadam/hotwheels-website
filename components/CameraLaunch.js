import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';

export default function CameraLaunch() {
  const { camera } = useThree();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    // Store original camera position
    const originalPos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    
    // Zoom in quickly, then shake, then return
    const tl = gsap.timeline();
    
    // Step 1: Zoom in (0.2 seconds)
    tl.to(camera.position, {
      z: 1.5,
      duration: 0.2,
      ease: "power2.in",
    }, 0)
    // Step 2: Camera shake (multiple small movements)
    .to(camera.position, {
      x: "+=0.1",
      y: "+=0.05",
      duration: 0.03,
      repeat: 6,
      yoyo: true,
      ease: "none",
    }, 0.2)
    // Step 3: Return to original position
    .to(camera.position, {
      x: originalPos.x,
      y: originalPos.y,
      z: originalPos.z,
      duration: 0.4,
      ease: "back.out(1.2)",
    }, 0.35);
  }, [camera]);

  return null;
}