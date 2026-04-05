import { ArrowRight } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="bg-stone-900/30 py-32 px-6">
      <div className="max-w-md mx-auto text-center space-y-8">
        <span className="text-[10px] font-sans tracking-[0.4em] text-primary uppercase">Journal Access</span>
        <h2 className="font-serif text-5xl text-primary leading-tight italic">Curated Insights <br /> to your Inbox.</h2>
        <div className="relative pt-8">
          <input
            className="w-full bg-transparent border-b border-outline-variant py-4 text-xs font-sans tracking-widest text-on-surface focus:outline-none focus:border-primary transition-colors placeholder:text-stone-700"
            placeholder="YOUR EMAIL ADDRESS"
            type="email"
          />
          <button className="absolute right-0 bottom-4 text-primary hover:translate-x-1 transition-transform">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
