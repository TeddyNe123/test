import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavigationDrawer({ isOpen, onClose }: NavigationDrawerProps) {
  const menuItems = [
    { label: 'EXHIBITIONS', path: '/' },
    { label: 'ARCHIVE', path: '#' },
    { label: 'MANIFESTO', path: '#' },
    { label: 'STORY', path: '#' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[60] bg-surface flex flex-col justify-center items-start px-12 w-full h-full"
        >
          <button
            onClick={onClose}
            className="absolute top-8 right-8 text-primary hover:opacity-70 transition-opacity"
          >
            <X size={32} />
          </button>

          <div className="space-y-10 w-full max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-stone-500 font-sans text-[10px] tracking-[0.4em] mb-8 uppercase">NAVIGATION</p>
            </motion.div>

            <nav className="flex flex-col gap-6">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className="font-serif text-5xl md:text-7xl italic text-primary hover:text-on-surface transition-colors leading-tight block"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-24 w-full grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/20 pt-12"
            >
              <div className="flex flex-col gap-4">
                <p className="text-stone-500 font-sans text-[10px] tracking-[0.2em] uppercase">CONTACT</p>
                <p className="text-primary font-serif text-xl">hello@thecurator.digital</p>
                <p className="text-primary font-serif text-xl">+44 (0) 20 7946 0123</p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-stone-500 font-sans text-[10px] tracking-[0.2em] uppercase">OFFICE</p>
                <p className="text-primary font-serif text-xl">12 Bruton Street<br />Mayfair, London</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
