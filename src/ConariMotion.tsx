
type ConariMotionProps = {
  variant?: "hero" | "large";
};

export default function ConariMotion({
  variant = "hero",
}: ConariMotionProps) {
  const isLarge = variant === "large";

  const words = [
    "ART IS EXPRESSION",
    "PHILOSOPHY IN EVERY THREAD",
    "COMFORT MEETS CREATIVITY",
    "WEAR YOUR PERSPECTIVE",
    "THE ART OF BEING",
    "CONARI",
  ];

  return (
    <div
      className={`conari-motion relative flex w-full items-center justify-center overflow-hidden ${
        isLarge ? "h-[420px] sm:h-[520px]" : "h-[190px] sm:h-[230px]"
      }`}
      aria-hidden="true"
    >
      <style>{`
        .conari-orbit {
          animation: conari-spin 28s linear infinite;
          transform-origin: center;
        }

        .conari-marquee {
          animation: conari-scroll 24s linear infinite;
        }

        .conari-wave span {
          display: block;
          width: 3px;
          border-radius: 999px;
          background: #f5f2eb;
          animation: conari-wave 1s ease-in-out infinite alternate;
        }

        .conari-wave span:nth-child(2n) { animation-delay: .2s; }
        .conari-wave span:nth-child(3n) { animation-delay: .4s; }
        .conari-wave span:nth-child(4n) { animation-delay: .6s; }

        @keyframes conari-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes conari-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes conari-wave {
          from { transform: scaleY(.25); }
          to { transform: scaleY(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .conari-orbit, .conari-marquee, .conari-wave span {
            animation: none !important;
          }
        }
      `}</style>

      <div
        className={`absolute rounded-full border border-[#0a0a0a]/10 ${
          isLarge ? "h-[330px] w-[330px] sm:h-[430px] sm:w-[430px]" : "h-[155px] w-[155px] sm:h-[185px] sm:w-[185px]"
        }`}
      />

      <svg
        viewBox="0 0 400 400"
        className={`conari-orbit absolute ${
          isLarge ? "h-[360px] w-[360px] sm:h-[460px] sm:w-[460px]" : "h-[180px] w-[180px] sm:h-[210px] sm:w-[210px]"
        }`}
      >
        <defs>
          <path
            id={isLarge ? "conari-large-circle" : "conari-hero-circle"}
            d="M 200,200 m -145,0 a 145,145 0 1,1 290,0 a 145,145 0 1,1 -290,0"
          />
        </defs>
        <text
          fill="#0a0a0a"
          fillOpacity=".48"
          fontSize={isLarge ? "12" : "10"}
          letterSpacing="5"
        >
          <textPath
            href={isLarge ? "#conari-large-circle" : "#conari-hero-circle"}
          >
            {Array(3).fill(words.join("  ✳  ")).join("  ✳  ")}
          </textPath>
        </text>
      </svg>

      <div
        className={`relative z-10 flex items-center overflow-hidden rounded-full bg-[#0a0a0a] ${
          isLarge ? "w-[85%] max-w-2xl px-5 py-5 sm:px-8" : "w-[88%] max-w-sm px-4 py-3"
        }`}
      >
        <div className="conari-wave mr-4 flex shrink-0 items-center gap-[3px]">
          {Array.from({ length: isLarge ? 24 : 16 }).map((_, i) => (
            <span
              key={i}
              style={{
                height: `${10 + ((i * 7) % 22)}px`,
              }}
            />
          ))}
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="conari-marquee flex w-max items-center whitespace-nowrap text-[10px] uppercase tracking-[0.25em] text-[#f5f2eb] sm:text-xs">
            {[...words, ...words].map((word, i) => (
              <span key={i} className="mx-5">
                {word} <span className="ml-5 text-white/40">✳</span>
              </span>
            ))}
          </div>
        </div>

        <span className="ml-4 shrink-0 text-[9px] tracking-[0.2em] text-white/50">
          CNRI
        </span>
      </div>
    </div>
  );
}
