import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#mempelai', label: 'Mempelai' },
  { href: '#kisah', label: 'Kisah' },
  { href: '#acara', label: 'Acara' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#amplop', label: 'Amplop' },
  { href: '#rsvp', label: 'RSVP' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition ${
        scrolled
          ? 'bg-white/80 shadow-sm backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex items-center justify-between py-3">
        <a href="#home" className="font-script text-2xl text-rose-500">
          A &amp; R
        </a>
        <ul className="hidden gap-1 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-ink/70 transition hover:bg-rose-50 hover:text-rose-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
