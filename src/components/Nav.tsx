import { useEffect, useState } from 'react';
import { ConariMark } from './ConariMark';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Vision', href: '#vision' },
  { label: 'Community', href: '#community' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = ['shop', 'vision', 'community'];
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = `#${id}`;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#fafaf8]/90 backdrop-blur-sm border-b border-[#0a0a0a]/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 md:py-6">
        <a href="#home" aria-label="Conari home">
          <ConariMark className="h-6 w-6 text-[#0a0a0a]" />
        </a>

        <ul className="flex items-center gap-8 sm:gap-12">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative text-[11px] uppercase tracking-[0.25em] transition-colors duration-300 ${
                  active === link.href
                    ? 'text-[#0a0a0a]'
                    : 'text-[#0a0a0a]/50 hover:text-[#0a0a0a]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-[#0a0a0a] transition-transform duration-300 ${
                    active === link.href
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
