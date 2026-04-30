import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Heart, Users } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import Section from './Section';

type Entry = {
  id: string;
  name: string;
  attendance: 'hadir' | 'tidak' | 'ragu';
  guests: number;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = 'rsvp-entries-v1';

const loadEntries = (): Entry[] => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

const formatRelative = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'baru saja';
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  const d = Math.floor(h / 24);
  return `${d} hari lalu`;
};

export default function RSVP() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<Entry['attendance']>('hadir');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [entries, setEntries] = useState<Entry[]>(() => loadEntries());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);

    const entry: Entry = {
      id: crypto.randomUUID(),
      name: name.trim(),
      attendance,
      guests,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    if (weddingConfig.rsvpEndpoint) {
      try {
        await fetch(weddingConfig.rsvpEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
      } catch {
        // fall back to local
      }
    }

    const next = [entry, ...entries].slice(0, 50);
    setEntries(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));

    setName('');
    setMessage('');
    setGuests(1);
    setAttendance('hadir');
    setSubmitting(false);
  };

  const opts: { value: Entry['attendance']; label: string }[] = [
    { value: 'hadir', label: 'Hadir' },
    { value: 'ragu', label: 'Masih Ragu' },
    { value: 'tidak', label: 'Berhalangan' },
  ];

  return (
    <Section id="rsvp" eyebrow="Konfirmasi Kehadiran" title="RSVP & Ucapan">
      <div className="grid gap-8 lg:grid-cols-5">
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="card lg:col-span-3"
        >
          <div className="grid gap-4">
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">
                Nama
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap Anda"
                className="mt-1 w-full rounded-xl border border-rose-100 bg-white/80 px-4 py-3 text-sm outline-none ring-rose-200 placeholder:text-ink/40 focus:ring-2"
              />
            </label>

            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">
                Kehadiran
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {opts.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setAttendance(o.value)}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      attendance === o.value
                        ? 'border-rose-400 bg-rose-50 text-rose-500'
                        : 'border-rose-100 bg-white/70 text-ink/70 hover:border-rose-200'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">
                Jumlah Tamu
              </span>
              <input
                type="number"
                min={1}
                max={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-rose-100 bg-white/80 px-4 py-3 text-sm outline-none ring-rose-200 focus:ring-2"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">
                Ucapan & Doa
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan doa terbaik untuk kami…"
                className="mt-1 w-full resize-none rounded-xl border border-rose-100 bg-white/80 px-4 py-3 text-sm outline-none ring-rose-200 placeholder:text-ink/40 focus:ring-2"
              />
            </label>

            <button type="submit" className="btn-primary" disabled={submitting}>
              <Send size={16} /> {submitting ? 'Mengirim…' : 'Kirim Ucapan'}
            </button>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="card flex items-center gap-3">
            <Users size={18} className="text-rose-500" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-ink/60">
                Total Ucapan
              </p>
              <p className="font-display text-2xl text-rose-500">
                {entries.length}
              </p>
            </div>
          </div>

          <div className="mt-4 max-h-[480px] space-y-3 overflow-y-auto pr-1">
            {entries.length === 0 ? (
              <p className="card text-center text-sm text-ink/60">
                Belum ada ucapan. Jadilah yang pertama!
              </p>
            ) : (
              entries.map((e) => (
                <div key={e.id} className="card">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg text-ink">{e.name}</p>
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] ${
                        e.attendance === 'hadir'
                          ? 'text-emerald-600'
                          : e.attendance === 'tidak'
                          ? 'text-rose-500'
                          : 'text-amber-600'
                      }`}
                    >
                      <Heart size={10} className="mr-1 inline" />
                      {e.attendance}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    {e.message}
                  </p>
                  <p className="mt-2 text-xs text-ink/40">
                    {formatRelative(e.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
