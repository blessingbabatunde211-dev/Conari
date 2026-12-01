import { ConariMark } from './ConariMark';

export default function Community() {
  return (
    <section id="community" className="border-t border-[#0a0a0a]/10">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center sm:px-10 md:py-40">
        <ConariMark className="h-7 w-7 text-[#0a0a0a]/40" />
        <p className="mt-10 text-[11px] uppercase tracking-widest-xl text-[#0a0a0a]/45">
          Community
        </p>
        <div className="mt-10 h-px w-16 bg-[#0a0a0a]/25" />
        <p className="mt-12 font-display text-3xl font-light leading-[1.35] sm:text-4xl md:text-[2.75rem]">
          You help shape Conari.
          <span className="block italic text-[#0a0a0a]/60">
            Every wearer is part of the story.
          </span>
        </p>
        <p className="mt-12 max-w-md text-sm leading-relaxed text-[#0a0a0a]/55">
          Pieces are worn, mended, and passed on — each one carrying a little
          of the person who chose it.
        </p>
      </div>
    </section>
  );
}
