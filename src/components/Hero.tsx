import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[884px] w-full flex flex-col justify-end px-6 pb-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover scale-110 brightness-[0.3] contrast-[1.1]"
          src="https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=2070&auto=format&fit=crop"
          alt="Monochrome portrait"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
      </div>

      {/* Hero Typography */}
      <div className="relative z-10 space-y-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <span className="h-[1px] w-8 bg-primary"></span>
          <span className="text-[10px] font-sans tracking-[0.3em] text-primary uppercase">Volume IV — Exhibition</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-[14vw] leading-[0.9] text-primary tracking-tight italic"
        >
          Silent <br />
          <span className="text-stroke">Visions</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="pt-8 max-w-[280px]"
        >
          <p className="text-sm text-on-surface-variant font-sans leading-relaxed opacity-80">
            An immersive exploration of digital stillness and the architectural geometry of light. Curated for the modern eye.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-12 flex items-center gap-6"
        >
          <button className="bg-primary text-on-primary px-8 py-4 rounded-md text-xs font-sans tracking-widest uppercase transition-all duration-500 hover:bg-primary/80">
            Explore Gallery
          </button>
          <button className="text-primary flex items-center gap-2 group">
            <Play size={16} className="transition-transform group-hover:translate-x-1" />
            <span className="text-[10px] font-sans tracking-widest uppercase underline underline-offset-4">Watch Story</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Right Metadata */}
      <div className="absolute bottom-8 right-6 text-right">
        <div className="text-[9px] font-sans tracking-[0.2em] text-stone-500 uppercase">Est. 2024</div>
        <div className="text-[9px] font-sans tracking-[0.2em] text-primary uppercase mt-1">Stockholm / Global</div>
      </div>
    </section>
  );
}
