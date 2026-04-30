import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

export default function Closing() {
  const { bride, groom, hashtag } = weddingConfig;
  return (
    <footer className="relative overflow-hidden bg-paper py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
        className="container-x"
      >
        <p className="script text-3xl text-rose-400">Terima Kasih</p>
        <h3 className="heading mt-1">Atas Doa &amp; Restu</h3>
        <p className="mx-auto mt-6 max-w-xl text-ink/70">
          Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada
          kedua mempelai.
        </p>

        <p className="mt-10 font-script text-5xl text-rose-500 sm:text-6xl">
          {bride.name} <span className="text-gold-500">&amp;</span> {groom.name}
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-4 py-2 text-sm text-rose-500 backdrop-blur">
          <Heart size={14} /> {hashtag}
        </div>

        <p className="mt-12 text-xs text-ink/50">
          © {new Date().getFullYear()} • Made with{' '}
          <Heart size={10} className="inline text-rose-400" /> for{' '}
          {bride.name} &amp; {groom.name}
        </p>
      </motion.div>
    </footer>
  );
}
