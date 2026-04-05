import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const exhibitions = [
  {
    id: 'ethereal-void',
    title: 'The Ethereal Void',
    subtitle: 'Exhibition 01',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop',
    size: 'large',
  },
  {
    id: 'liquid-gold',
    title: 'Liquid Gold',
    subtitle: '',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 'concrete-poetry',
    title: 'Concrete Poetry',
    subtitle: '',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    size: 'small',
  },
];

export default function Manifest() {
  return (
    <section className="bg-surface px-6 py-24 space-y-12">
      <div className="flex flex-col gap-4">
        <h2 className="font-serif text-4xl text-primary tracking-tight">The Manifest</h2>
        <div className="w-12 h-[1px] bg-outline-variant/30"></div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Large Featured Card */}
        <Link to="/project/ethereal-void" className="group relative aspect-[4/5] bg-stone-900 overflow-hidden rounded-sm">
          <img
            className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            src={exhibitions[0].image}
            alt={exhibitions[0].title}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-surface to-transparent">
            <span className="text-[10px] font-sans tracking-[0.2em] text-primary uppercase mb-2">
              {exhibitions[0].subtitle}
            </span>
            <h3 className="font-serif text-2xl text-on-surface italic">{exhibitions[0].title}</h3>
          </div>
        </Link>

        <div className="grid grid-cols-2 gap-6">
          {exhibitions.slice(1).map((ex) => (
            <Link
              key={ex.id}
              to={`/project/${ex.id}`}
              className="group relative aspect-square bg-stone-900 overflow-hidden rounded-sm"
            >
              <img
                className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                src={ex.image}
                alt={ex.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-surface/80 to-transparent">
                <h3 className="font-serif text-lg text-on-surface">{ex.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
