import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({ id, eyebrow, title, className = '', children }: Props) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        {(eyebrow || title) && (
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            {eyebrow && (
              <p className="script text-3xl sm:text-4xl">{eyebrow}</p>
            )}
            {title && <h2 className="heading mt-1">{title}</h2>}
            <div className="divider-ornament" aria-hidden>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
              </svg>
            </div>
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}
