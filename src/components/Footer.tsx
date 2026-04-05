export default function Footer() {
  return (
    <footer className="bg-stone-950 w-full py-20 px-8 flex flex-col gap-12">
      <div className="flex flex-col gap-12 max-w-[1440px] mx-auto w-full">
        <div className="text-4xl font-serif text-primary text-center tracking-widest">THE CURATOR</div>
        
        <div className="flex flex-wrap justify-center gap-8 border-y border-outline-variant/10 py-10">
          {['INSTAGRAM', 'BEHANCE', 'VIMEO', 'LINKEDIN'].map((social) => (
            <a
              key={social}
              className="text-stone-500 hover:text-primary transition-colors duration-300 font-sans text-[10px] tracking-[0.2rem] uppercase"
              href="#"
            >
              {social}
            </a>
          ))}
        </div>

        <div className="text-stone-600 font-sans text-[10px] tracking-[0.2rem] uppercase text-center leading-relaxed">
          © 2024 THE DIGITAL CURATOR. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
