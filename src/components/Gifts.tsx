import { motion } from 'framer-motion';
import { Copy, Check, Gift } from 'lucide-react';
import { useState } from 'react';
import { weddingConfig } from '../config/wedding';
import Section from './Section';

export default function Gifts() {
  const { gifts } = weddingConfig;
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (n: string) => {
    try {
      await navigator.clipboard.writeText(n);
      setCopied(n);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <Section id="amplop" eyebrow="Wedding Gift" title="Amplop Digital">
      <p className="mx-auto mb-10 max-w-xl text-center text-ink/70">
        Doa restu Anda adalah hadiah yang paling berharga. Namun bila ingin
        memberikan tanda kasih, kami menyediakan amplop digital di bawah ini.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gifts.map((g, i) => (
          <motion.div
            key={`${g.bank}-${g.number}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="card relative overflow-hidden"
          >
            <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-rose-200 to-gold-200 opacity-60 blur-xl" />
            <div className="relative">
              <div className="flex items-center gap-2 text-rose-500">
                <Gift size={16} />
                <span className="text-xs uppercase tracking-[0.3em]">
                  {g.type === 'bank' ? 'Bank Transfer' : 'E-Wallet'}
                </span>
              </div>
              <p className="mt-3 font-display text-2xl text-ink">{g.bank}</p>
              <p className="mt-2 font-mono text-lg tracking-wider text-rose-500">
                {g.number}
              </p>
              <p className="mt-1 text-sm text-ink/70">a.n. {g.holder}</p>

              <button
                type="button"
                onClick={() => copy(g.number)}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-500 transition hover:bg-rose-100"
              >
                {copied === g.number ? (
                  <>
                    <Check size={14} /> Tersalin
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Salin Nomor
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
