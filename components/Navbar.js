import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md text-white py-3 px-6 flex justify-between items-center">
      <div className="text-hotwheels-red font-bold text-xl">🔥 HOT WHEELS</div>
      <div className="space-x-6">
        <Link href="/" className="hover:text-hotwheels-yellow transition">3D Showroom</Link>
        <Link href="/gallery" className="hover:text-hotwheels-yellow transition">Gallery</Link>
      </div>
    </nav>
  );
}