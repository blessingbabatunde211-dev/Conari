import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Vision from './components/Vision';
import Community from './components/Community';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#0a0a0a]">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Collection />
        <Vision />
        <Community />
      </main>
      <Footer />
    </div>
  );
}
