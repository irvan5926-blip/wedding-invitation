import { motion } from 'framer-motion';
import { weddingConfig } from '../config/wedding';
import Section from './Section';

export default function Story() {
  const { story } = weddingConfig;

  return (
    <Section id="kisah" eyebrow="Our Love Story" title="Perjalanan Kami">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-rose-200 via-gold-300 to-transparent sm:left-1/2 sm:block" />

        <ul className="space-y-10">
          {story.map((s, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: left ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.05 * i }}
                className={`relative grid items-center gap-4 sm:grid-cols-2 ${
                  left ? '' : 'sm:[&>*:first-child]:order-2'
                }`}
              >
                <div className={`card ${left ? 'sm:text-right' : ''}`}>
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-500">
                    {s.date}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-rose-500">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {s.description}
                  </p>
                </div>

                <div
                  aria-hidden
                  className="hidden sm:flex sm:items-center sm:justify-center"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-rose-300 to-gold-400 text-white shadow-lg shadow-rose-200">
                    {i + 1}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
