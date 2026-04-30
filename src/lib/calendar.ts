import type { WeddingEvent } from '../config/wedding';

const toICSDate = (iso: string) => {
  // Convert ISO datetime to UTC YYYYMMDDTHHMMSSZ format
  const d = new Date(iso);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
};

const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

export const buildGoogleCalendarUrl = (event: WeddingEvent) => {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.name,
    dates: `${toICSDate(event.start)}/${toICSDate(event.end)}`,
    details: `${event.name} — ${event.venue}`,
    location: `${event.venue}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export const buildICS = (events: WeddingEvent[], title = 'Undangan Pernikahan') => {
  const now = toICSDate(new Date().toISOString());
  const body = events
    .map((e, i) =>
      [
        'BEGIN:VEVENT',
        `UID:${e.id}-${i}@wedding-invite`,
        `DTSTAMP:${now}`,
        `DTSTART:${toICSDate(e.start)}`,
        `DTEND:${toICSDate(e.end)}`,
        `SUMMARY:${escapeText(e.name)}`,
        `LOCATION:${escapeText(`${e.venue}, ${e.address}`)}`,
        `DESCRIPTION:${escapeText(`${title} — ${e.name}`)}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:Pengingat ${escapeText(e.name)}`,
        'TRIGGER:-P1D',
        'END:VALARM',
        'END:VEVENT',
      ].join('\r\n'),
    )
    .join('\r\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//Reminder//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    body,
    'END:VCALENDAR',
  ].join('\r\n');
};

export const downloadICS = (events: WeddingEvent[], filename = 'undangan-pernikahan.ics') => {
  const data = buildICS(events);
  const blob = new Blob([data], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
