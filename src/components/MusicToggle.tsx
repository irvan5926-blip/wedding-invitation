import { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';

type Props = { src: string };

export default function MusicToggle({ src }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        // autoplay blocked — user already interacted, this should rarely fail
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-rose-500 shadow-lg shadow-rose-200/70 ring-1 ring-rose-200 backdrop-blur transition hover:scale-110"
    >
      {playing ? <Pause size={18} /> : <Music size={18} className="animate-pulse-slow" />}
    </button>
  );
}
