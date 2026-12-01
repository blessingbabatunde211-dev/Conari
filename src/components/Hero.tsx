import ConariMotion from "./ConariMotion";
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="animate-rise text-[11px] uppercase tracking-widest-xl text-[#0a0a0a]/45">
        Conari — Collection I
      </p>

      <h1 className="animate-rise delay-100 mt-10 max-w-4xl font-display text-4xl font-light leading-[1.2] sm:text-5xl md:text-6xl lg:text-7xl">
        The bridge between
        <span className="block italic text-[#0a0a0a]/70">art, philosophy,</span>
        and clothing
      </h1>

      <div className="animate-fade delay-300 mt-10 h-px w-16 bg-[#0a0a0a]/25" />

      <p className="animate-rise delay-200 mt-10 max-w-md text-sm leading-relaxed text-[#0a0a0a]/55">
        Garments composed like quiet arguments — reduced to their essential
        line, worn as a way of thinking.
      </p>

      <a
        href="#shop"
        className="animate-rise delay-500 group mt-16 inline-flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-[#0a0a0a]/60 transition-colors duration-300 hover:text-[#0a0a0a]"
      >
        View the collection
        <span className="block h-10 w-px overflow-hidden bg-[#0a0a0a]/15">
          <span className="block h-full w-full origin-top animate-pulse bg-[#0a0a0a]/60" />
        </span>
      </a>
            <div className="pointer-events-none mt-8 w-full max-w-lg opacity-80">
        <ConariMotion variant="hero" />
      </div>
    </section>
  );
}
