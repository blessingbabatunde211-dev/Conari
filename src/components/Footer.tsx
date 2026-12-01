import { ConariMark } from './ConariMark';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#fafaf8]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 md:py-28">
        <div className="flex flex-col items-center gap-10 text-center">
          <ConariMark className="h-8 w-8 text-[#fafaf8]/70" />
          <p className="font-display text-2xl font-light italic leading-snug text-[#fafaf8]/85 md:text-3xl">
            To wear is to think made visible.
          </p>
          <div className="h-px w-12 bg-[#fafaf8]/20" />
          <p className="max-w-sm text-xs leading-relaxed text-[#fafaf8]/40">
            Conari is an independent studio. Pieces are released in seasons of
            few, and only when the idea holds.
          </p>
          <a
            href="#home"
            className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#fafaf8]/50 transition-colors duration-300 hover:text-[#fafaf8]"
          >
            Back to top
          </a>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#fafaf8]/10 pt-8 text-[10px] uppercase tracking-[0.25em] text-[#fafaf8]/35 sm:flex-row">
          <p>Conari — MMXXVI</p>
          <p>Art — Philosophy — Clothing</p>
        </div>
      </div>
    </footer>
  );
}
