import Navbar from '../components/Navbar';
import Image from 'next/image';
import { useState } from 'react';

// Sample car data (replace with real data later)
const sampleCars = [
  { id: 1, name: 'F1 Racer', series: 'Speed Demons', year: 2024, price: 29.99, thumbnail: '/images/car1.jpg' },
  { id: 2, name: 'Twin Mill', series: 'Classics', year: 2023, price: 24.99, thumbnail: '/images/car2.jpg' },
  { id: 3, name: 'Bone Shaker', series: 'Muscle Mania', year: 2024, price: 34.99, thumbnail: '/images/car3.jpg' },
  { id: 4, name: 'Deora II', series: 'HW Roadsters', year: 2022, price: 19.99, thumbnail: '/images/car4.jpg' },
  { id: 5, name: 'Rip Rod', series: 'Off-Road', year: 2024, price: 27.99, thumbnail: '/images/car5.jpg' },
  { id: 6, name: 'MST Suzuka', series: 'J-Imports', year: 2023, price: 31.99, thumbnail: '/images/car6.jpg' },
];

export default function Gallery() {
  const [cart, setCart] = useState([]);

  const addToCart = (car) => {
    alert(`Added ${car.name} to cart! (Demo)`);
    setCart([...cart, car]);
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-20 pb-10">
      <Navbar />
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-hotwheels-red text-center mb-8">🔥 Diecast Collection 🔥</h1>
        <p className="text-center text-hotwheels-yellow mb-12">Premium Hot Wheels models – Click "Add to Cart" to demo</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sampleCars.map((car) => (
            <div key={car.id} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
              {/* Placeholder image – we'll use a colored div with emoji because we don't have real images yet */}
              <div className="h-48 bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center">
                <span className="text-6xl">🚗</span>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-white">{car.name}</h3>
                <p className="text-gray-400">{car.series} • {car.year}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-hotwheels-yellow text-2xl font-bold">${car.price}</span>
                  <button
                    onClick={() => addToCart(car)}
                    className="bg-hotwheels-red hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple cart summary (demo) */}
        {cart.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-black/90 text-white p-4 rounded-xl shadow-lg">
            <p className="text-hotwheels-yellow">🛒 Cart: {cart.length} item(s)</p>
          </div>
        )}
      </div>
    </div>
  );
}