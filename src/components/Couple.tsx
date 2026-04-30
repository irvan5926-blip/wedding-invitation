import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import Section from './Section';

export default function Couple() {
  const { bride, groom } = weddingConfig;
  const cards = [
    { ...bride, role: 'The Bride' },
    { ...groom, role: 'The Groom' },
  ];

  return (
    <Section id="mempelai" eyebrow="The Happy Couple" title="Mempelai">
      <p className="mx-auto mb-12 max-w-xl text-center text-ink/70">
        Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
        menyelenggarakan pernikahan putra-putri kami:
      </p>

      <div className="grid gap-8 md:grid-cols-2">
        {cards.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            className="card group flex flex-col items-center text-center"
          >
            <div className="relative h-48 w-48 overflow-hidden rounded-full ring-4 ring-rose-100 ring-offset-4 ring-offset-ivory">
              <img
                src={p.photo}
                alt={p.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.4em] text-gold-500">
              {p.role}
            </p>
            <h3 className="mt-2 font-script text-5xl text-rose-500">{p.name}</h3>
            <p className="mt-3 font-display text-lg text-ink">{p.fullName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70">
              {p.parents}
            </p>

            <a
              href={`https://instagram.com/${p.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-rose-400 hover:text-rose-500"
            >
              <Camera size={16} /> @{p.instagram}
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
