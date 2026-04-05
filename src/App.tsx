import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import NavigationDrawer from './components/NavigationDrawer';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-surface flex items-center justify-center pointer-events-none"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        className="flex flex-col items-center"
      >
        <span className="font-serif text-primary text-2xl tracking-[0.4em] font-light">THE CURATOR</span>
        <div className="w-12 h-[1px] bg-primary/30 mt-4"></div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-surface min-h-screen selection:bg-primary selection:text-on-primary">
        <AnimatePresence>
          {isLoading && <Preloader />}
        </AnimatePresence>

        <Navbar onMenuClick={() => setIsMenuOpen(true)} />
        <NavigationDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>

        {/* Mobile Navigation Bar (Bottom) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-stone-950/90 backdrop-blur-2xl z-50 flex justify-around items-center px-6 py-4 border-t border-outline-variant/10">
          <div className="flex flex-col items-center gap-1 text-primary font-medium">
            <div className="w-5 h-5 bg-primary/20 rounded-sm flex items-center justify-center">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </div>
            <span className="text-[8px] tracking-widest">EXHIBITIONS</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-stone-500">
            <span className="text-[8px] tracking-widest">ARCHIVE</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-stone-500">
            <span className="text-[8px] tracking-widest">MANIFESTO</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-stone-500">
            <span className="text-[8px] tracking-widest">STORY</span>
          </div>
        </nav>
      </div>
    </Router>
  );
}
