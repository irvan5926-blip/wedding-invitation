import { motion } from 'framer-motion';
import { Calendar, Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { useCountdown } from '../lib/useCountdown';

export default function Hero() {
  const { bride, groom, weddingDate, weddingDateLabel, hashtag, quote } = weddingConfig;
  const c = useCountdown(weddingDate);

  const items = [
    { label: 'Hari', value: c.days },
    { label: 'Jam', value: c.hours },
    { label: 'Menit', value: c.minutes },
    { label: 'Detik', value: c.seconds },
  ];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-paper px-6 py-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 -z-10 bg-soft-radial"
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-xs uppercase tracking-[0.4em] text-rose-400"
      >
        We are getting married
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="mt-6 font-script text-6xl leading-none text-rose-500 sm:text-7xl md:text-8xl"
      >
        {bride.name}
        <span className="mx-3 inline-block align-middle text-gold-500">&amp;</span>
        {groom.name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="mt-6 flex items-center justify-center gap-3 text-gold-500"
      >
        <Heart size={18} className="animate-pulse-slow" />
        <span className="shimmer-text font-display text-xl tracking-wide">
          {hashtag}
        </span>
        <Heart size={18} className="animate-pulse-slow" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-5 py-2 text-sm font-medium text-rose-500 backdrop-blur"
      >
        <Calendar size={16} />
        {weddingDateLabel}
      </motion.p>

      {/* Countdown */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="mt-10 grid grid-cols-4 gap-3 sm:gap-5"
      >
        {items.map((it) => (
          <div
            key={it.label}
            className="card flex flex-col items-center justify-center px-3 py-4 sm:px-6 sm:py-5"
          >
            <span className="font-display text-3xl text-rose-500 tabular-nums sm:text-5xl">
              {it.value.toString().padStart(2, '0')}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ink/60 sm:text-xs">
              {it.label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Quote */}
      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="mt-14 max-w-2xl font-display text-lg italic leading-relaxed text-ink/80 sm:text-xl"
      >
        {quote.text}
        <footer className="mt-3 text-sm not-italic text-rose-400">— {quote.source}</footer>
      </motion.blockquote>

      <a
        href="#mempelai"
        className="mt-12 inline-flex flex-col items-center text-xs uppercase tracking-[0.3em] text-ink/60 hover:text-rose-500"
      >
        Geser ke bawah
        <span className="mt-2 h-8 w-px bg-rose-300" />
      </a>
    </section>
  );
}
