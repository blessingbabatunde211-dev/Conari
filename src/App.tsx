
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Collection from './components/Collection';
import ConariMotion from './components/ConariMotion';
import Vision from './components/Vision';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#0a0a0a]">
      <Cursor />
      <Nav />
      <main>
        <Hero />
                {/* CONARI MOTION EXPERIENCE */}
        <section className="bg-[#fafafa] px-5 py-16 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#0a0a0a]/40">
                Art in Motion — Conari
              </p>
              <h2 className="mt-4 font-display text-3xl font-light tracking-wide md:text-5xl">
                Thought. Movement. Expression.
              </h2>
            </div>

            <ConariMotion variant="large" />
          </div>
        </section>

        {/* CONARI CINEMATIC VIDEO */}
        <section className="bg-[#0a0a0a] text-white px-5 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.35em] uppercase text-white/50 mb-4">
                The Conari Experience
              </p>
              <h2 className="text-3xl md:text-5xl font-light tracking-wide">
                The Art of Being.
              </h2>
              <p className="text-sm text-white/60 mt-4">
                A bridge between art, philosophy, and clothing.
              </p>
            </div>

            <div className="w-full bg-black overflow-hidden">
              <video
                className="w-full max-h-[750px] object-contain mx-auto"
                controls
                playsInline
                preload="metadata"
              >
                <source src="/conari-ad.mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        </section>

        <Collection />
        <Vision />
        <Community />
      </main>
      <Footer />
    </div>
  );
}
