import { useEffect, useMemo, useState } from 'react';
import Cover from './components/Cover';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Couple from './components/Couple';
import Story from './components/Story';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Gifts from './components/Gifts';
import RSVP from './components/RSVP';
import Closing from './components/Closing';
import Petals from './components/Petals';
import MusicToggle from './components/MusicToggle';
import { weddingConfig } from './config/wedding';

export default function App() {
  const guest = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') || params.get('guest') || '';
    return raw.replace(/\+/g, ' ').trim();
  }, []);

  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
  }, [opened]);

  const open = () => {
    setOpened(true);
    setTimeout(() => {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <Petals />

      {!opened && <Cover guest={guest} onOpen={open} />}

      {opened && <Nav />}

      <main className="relative">
        <Hero />
        <Couple />
        <Story />
        <Events />
        <Gallery />
        <Gifts />
        <RSVP />
        <Closing />
      </main>

      {opened && <MusicToggle src={weddingConfig.musicUrl} />}
    </div>
  );
}
