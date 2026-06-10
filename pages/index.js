import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import F1Car from '../components/F1Car';
import { carVariants } from '../components/carVariants';
import Navbar from '../components/Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedCar, setSelectedCar] = useState(carVariants[0]);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <div className="relative bg-dark-bg">
      <Navbar />
      
      {/* Fixed 3D Canvas */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [2.8, 1.4, 4.5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} />
          <directionalLight position={[-2, 3, -2]} intensity={0.8} color="#FFCD00" />
          <pointLight position={[0, 2, 0]} intensity={0.4} />
          <F1Car carVariant={selectedCar} scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      {/* Scrollable content */}
      <div className="relative z-10 pointer-events-none">
        <div className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="bg-black/70 text-white p-6 rounded-xl text-center">
            <h1 className="text-4xl font-bold text-hotwheels-red">🔥 HOT WHEELS F1 🔥</h1>
            <p className="text-hotwheels-yellow mt-2">Scroll to race • Click the car for flames • Swap colors below</p>
          </div>
        </div>
        <div className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="bg-black/70 text-white p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">Keep scrolling →</h2>
            <p className="mt-2">The F1 car moves with your scroll!</p>
          </div>
        </div>
        <div className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="bg-black/70 text-white p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold">🏁 Full throttle! 🏁</h2>
            <p className="mt-2">You control the race.</p>
          </div>
        </div>
      </div>

      {/* Car Swapping UI */}
      <div className="fixed bottom-6 left-0 right-0 z-20 flex justify-center gap-4 flex-wrap pointer-events-auto">
        {carVariants.map((car) => (
          <button
            key={car.id}
            onClick={() => setSelectedCar(car)}
            className={`px-5 py-2 rounded-full font-bold transition-all transform hover:scale-110 ${
              selectedCar.id === car.id
                ? 'bg-hotwheels-red text-white ring-4 ring-hotwheels-yellow'
                : 'bg-gray-800 text-white hover:bg-gray-700'
            }`}
          >
            <span className="mr-1">{car.thumbnail}</span> {car.name}
          </button>
        ))}
      </div>
    </div>
  );
}