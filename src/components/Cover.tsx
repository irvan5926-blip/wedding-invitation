import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

type Props = { onOpen: () => void; guest: string };

export default function Cover({ onOpen, guest }: Props) {
  const { bride, groom, weddingDateLabel, coverImage } = weddingConfig;
  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={coverImage}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-xs uppercase tracking-[0.4em] text-white/80"
        >
          The Wedding of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-6 font-script text-6xl text-white drop-shadow-lg sm:text-7xl md:text-8xl"
        >
          {bride.name}
          <span className="mx-3 text-rose-200">&amp;</span>
          {groom.name}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-6 h-px w-32 bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 font-display text-lg italic text-white/90 sm:text-xl"
        >
          {weddingDateLabel}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">Kepada Yth.</p>
          <p className="mt-2 font-display text-2xl text-white sm:text-3xl">
            {guest || 'Tamu Undangan'}
          </p>

          <button
            type="button"
            onClick={onOpen}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-medium text-rose-500 shadow-2xl shadow-rose-900/30 transition hover:scale-[1.03]"
          >
            <Mail size={16} /> Buka Undangan
          </button>
        </motion.div>
      </div>
    </div>
  );
}
