import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-stone-950/70 backdrop-blur-xl flex justify-between items-center px-8 py-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-primary hover:opacity-70 transition-opacity duration-300"
        >
          <Menu size={24} />
        </button>
      </div>
      <Link to="/" className="text-xl font-bold tracking-[0.2em] text-primary uppercase font-serif">
        THE CURATOR
      </Link>
      <button className="text-primary font-medium hover:opacity-70 transition-opacity duration-300 text-[10px] tracking-[0.2rem] uppercase font-sans">
        CONTACT
      </button>
    </nav>
  );
}
