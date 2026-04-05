import { motion } from 'motion/react';
import { Share2, Quote } from 'lucide-react';
import Footer from '../components/Footer';

export default function ProjectDetail() {
  return (
    <main className="relative w-full pt-24">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1449156001935-d2863fb72690?q=80&w=2070&auto=format&fit=crop"
          alt="Silent Monoliths"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
        <div className="absolute bottom-12 left-0 w-full px-8 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-[10px] tracking-[0.3rem] text-primary uppercase mb-2 font-sans">EXHIBITION 04</span>
            <h1 className="font-serif text-5xl md:text-7xl italic leading-none tracking-tighter text-on-surface">
              Silent<br />Monoliths
            </h1>
          </motion.div>
        </div>
        <button className="absolute bottom-12 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 active:scale-90 transition-transform duration-300">
          <Share2 size={24} />
        </button>
      </section>

      {/* Project Intro */}
      <section className="py-24 px-8 bg-surface">
        <div className="flex flex-col gap-16">
          <div className="w-full">
            <p className="text-[10px] tracking-[0.2rem] text-stone-500 uppercase mb-8 font-sans">ABSTRACT / 2024</p>
            <h2 className="font-serif text-3xl leading-snug text-primary max-w-xs">
              An exploration of brutalist forms in natural landscapes.
            </h2>
          </div>
          <div className="self-end w-full md:w-4/5 text-right">
            <p className="font-sans text-on-surface-variant text-sm leading-relaxed mb-6 max-w-md ml-auto">
              Captured over seven months in the high deserts of Atacama, this series documents the interaction between man-made permanence and the shifting sands of time. Each frame is a meditation on silence and scale.
            </p>
            <div className="flex justify-end gap-8">
              <div className="text-left">
                <span className="block text-[8px] text-stone-500 uppercase font-sans">LOCATION</span>
                <span className="text-xs text-on-surface">CHILE</span>
              </div>
              <div className="text-left">
                <span className="block text-[8px] text-stone-500 uppercase font-sans">MEDIUM</span>
                <span className="text-xs text-on-surface">35MM FILM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-4 py-12 bg-stone-900/20">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 aspect-[4/5] overflow-hidden rounded-sm">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1518005020250-675f0448f4e7?q=80&w=2070&auto=format&fit=crop"
              alt="Detail"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-sm">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop"
              alt="Landscape"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-sm">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1444464666168-49d633b86747?q=80&w=2070&auto=format&fit=crop"
              alt="Texture"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-sm">
            <img
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
              alt="Wide"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Middle Quote */}
      <section className="py-32 px-8 flex flex-col items-center text-center bg-surface">
        <Quote size={32} className="text-primary mb-8" />
        <blockquote className="font-serif italic text-3xl text-on-surface leading-tight tracking-tight max-w-sm">
          "The void is not empty; it is a weight we have yet to measure."
        </blockquote>
        <p className="mt-8 text-[10px] tracking-[0.2rem] text-stone-500 uppercase font-sans">— CURATOR'S NOTE</p>
      </section>

      {/* Technical Details */}
      <section className="py-20 px-8 border-t border-outline-variant/15 bg-surface">
        <div className="space-y-12 max-w-2xl mx-auto">
          {[
            { label: 'DIMENSIONS', value: '2400 x 3600 PX' },
            { label: 'EQUIPMENT', value: 'LEICA M6 / 35MM' },
            { label: 'EDITION', value: '1 OF 5' },
          ].map((item) => (
            <div key={item.label} className="flex justify-between items-baseline border-b border-outline-variant/10 pb-4">
              <span className="font-sans text-[10px] text-stone-500 tracking-widest uppercase">{item.label}</span>
              <span className="font-sans text-sm text-on-surface">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="relative w-full h-[707px] flex flex-col justify-center items-center px-8 text-center bg-stone-950 overflow-hidden group">
        <div className="absolute inset-0 opacity-30">
          <img
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Next project"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 flex flex-col gap-6">
          <p className="text-[10px] tracking-[0.4rem] text-primary uppercase font-sans">NEXT PROJECT</p>
          <h3 className="font-serif text-6xl italic text-primary tracking-tighter cursor-pointer hover:opacity-70 transition-opacity">
            Vortex<br />City
          </h3>
          <div className="mt-8">
            <button className="px-8 py-3 bg-primary text-on-primary font-sans text-[10px] tracking-[0.2rem] uppercase rounded-md transition-all hover:bg-primary/80 active:scale-95 duration-300">
              VIEW EXHIBITION
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
