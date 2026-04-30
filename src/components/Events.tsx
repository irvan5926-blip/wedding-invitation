import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Download, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import Section from './Section';
import {
  buildGoogleCalendarUrl,
  downloadICS,
} from '../lib/calendar';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });

const formatTimeRange = (start: string, end: string) => {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    });
  return `${fmt(start)} – ${fmt(end)} WIB`;
};

export default function Events() {
  const { events } = weddingConfig;

  return (
    <Section id="acara" eyebrow="Save The Date" title="Detail Acara">
      <div className="grid gap-8 md:grid-cols-2">
        {events.map((e, i) => (
          <motion.article
            key={e.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="card flex flex-col"
          >
            <header className="flex items-center justify-between">
              <h3 className="font-display text-3xl text-rose-500">{e.name}</h3>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-rose-50 text-rose-500">
                <Sparkles size={18} />
              </span>
            </header>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Calendar size={16} className="mt-0.5 text-gold-500" />
                <span>{formatDate(e.start)}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 text-gold-500" />
                <span>{formatTimeRange(e.start, e.end)}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-gold-500" />
                <span>
                  <strong className="block text-ink">{e.venue}</strong>
                  <span className="text-ink/70">{e.address}</span>
                </span>
              </div>
              {e.dressCode && (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-block h-3 w-3 rounded-full bg-gradient-to-br from-rose-300 to-gold-400" />
                  <span>
                    <strong className="text-ink">Dress code:</strong>{' '}
                    <span className="text-ink/70">{e.dressCode}</span>
                  </span>
                </div>
              )}
            </dl>

            <div className="mt-5 aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-rose-100">
              <iframe
                title={`Map ${e.venue}`}
                src={e.mapEmbed}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                className="btn-primary"
                href={buildGoogleCalendarUrl(e)}
                target="_blank"
                rel="noreferrer"
              >
                <Calendar size={16} /> Google Calendar
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => downloadICS([e], `${e.id}.ics`)}
              >
                <Download size={16} /> Unduh .ics
              </button>
              <a
                className="btn-ghost"
                href={e.mapLink}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} /> Buka Peta
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          type="button"
          className="btn-primary"
          onClick={() => downloadICS(events)}
        >
          <Download size={16} /> Simpan Semua Acara ke Kalender (.ics)
        </button>
        <p className="mt-3 text-xs text-ink/60">
          File .ics akan otomatis menambahkan pengingat 1 hari sebelum acara.
        </p>
      </div>
    </Section>
  );
}
