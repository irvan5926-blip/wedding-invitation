// =====================================================================
//  Wedding Configuration
//  Edit this file to customize the entire invitation. No code changes
//  needed — names, dates, locations, story, gifts, RSVP, gallery, etc.
// =====================================================================

export type WeddingEvent = {
  id: string;
  name: string;
  /** ISO 8601 datetime with timezone, e.g. "2026-09-12T08:00:00+07:00" */
  start: string;
  /** ISO 8601 datetime end, optional but recommended for calendar reminders */
  end: string;
  venue: string;
  address: string;
  /** Google Maps embed URL (use the long src= URL from Google Maps "Embed a map") */
  mapEmbed: string;
  /** Direct link for "Open in Maps" */
  mapLink: string;
  dressCode?: string;
};

export type StoryItem = {
  date: string;
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export type GiftAccount = {
  type: 'bank' | 'ewallet';
  bank: string;
  number: string;
  holder: string;
  logo?: string;
};

export const weddingConfig = {
  // ---------------- Couple ----------------
  bride: {
    name: 'Aisyah Putri',
    fullName: 'Aisyah Putri Maharani, S.Ikom',
    parents: 'Putri dari Bapak H. Maharani & Ibu Hj. Sari Wulandari',
    instagram: 'aisyah.putri',
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
  },
  groom: {
    name: 'Rangga Aditya',
    fullName: 'Rangga Aditya Pratama, S.T.',
    parents: 'Putra dari Bapak Ir. Pratama & Ibu Diana Kusuma',
    instagram: 'rangga.aditya',
    photo:
      'https://images.unsplash.com/photo-1507081323647-4d250478b919?auto=format&fit=crop&w=900&q=80',
  },

  // ---------------- Date ----------------
  // Master date used for hero countdown & calendar reminder
  weddingDate: '2026-09-12T08:00:00+07:00',
  weddingDateLabel: 'Sabtu, 12 September 2026',

  // ---------------- Events ----------------
  events: [
    {
      id: 'akad',
      name: 'Akad Nikah',
      start: '2026-09-12T08:00:00+07:00',
      end: '2026-09-12T10:00:00+07:00',
      venue: 'Masjid Istiqlal',
      address: 'Jl. Taman Wijaya Kusuma, Jakarta Pusat',
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.234!2d106.831!3d-6.170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMasjid+Istiqlal!5e0!3m2!1sen!2sid!4v1700000000000',
      mapLink: 'https://maps.google.com/?q=Masjid+Istiqlal+Jakarta',
      dressCode: 'Formal — nuansa cream & gold',
    },
    {
      id: 'resepsi',
      name: 'Resepsi',
      start: '2026-09-12T18:00:00+07:00',
      end: '2026-09-12T22:00:00+07:00',
      venue: 'The Ritz-Carlton Ballroom',
      address: 'Jl. Mega Kuningan, Jakarta Selatan',
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.500!2d106.830!3d-6.224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRitz+Carlton+Mega+Kuningan!5e0!3m2!1sen!2sid!4v1700000000000',
      mapLink: 'https://maps.google.com/?q=Ritz+Carlton+Mega+Kuningan',
      dressCode: 'Cocktail attire — rose & gold',
    },
  ] as WeddingEvent[],

  // ---------------- Story ----------------
  story: [
    {
      date: 'Maret 2019',
      title: 'Pertama Bertemu',
      description:
        'Kami dipertemukan di sebuah acara kampus. Sebuah perkenalan singkat yang ternyata adalah awal dari segalanya.',
    },
    {
      date: 'Agustus 2021',
      title: 'Resmi Berpacaran',
      description:
        'Setelah dua tahun saling mengenal sebagai sahabat, kami memutuskan untuk melangkah lebih serius bersama.',
    },
    {
      date: 'Februari 2026',
      title: 'Lamaran',
      description:
        'Di hadapan keluarga besar, sebuah cincin disematkan. Janji untuk melengkapi separuh agama satu sama lain.',
    },
    {
      date: '12 September 2026',
      title: 'Hari Bahagia Kami',
      description:
        'Insya Allah, hari yang kami nantikan akan tiba. Doakan kami menjadi keluarga sakinah, mawaddah, warahmah.',
    },
  ] as StoryItem[],

  // ---------------- Gallery ----------------
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      alt: 'Pasangan saat senja',
    },
    {
      src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=80',
      alt: 'Cincin pernikahan',
    },
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      alt: 'Bouquet bunga',
    },
    {
      src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80',
      alt: 'Pre-wedding momen',
    },
    {
      src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      alt: 'Genggaman tangan',
    },
    {
      src: 'https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=1200&q=80',
      alt: 'Dekorasi pernikahan',
    },
  ] as GalleryItem[],

  // ---------------- Quote ----------------
  quote: {
    text: '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
    source: 'QS. Ar-Rum: 21',
  },

  // ---------------- Gifts ----------------
  gifts: [
    {
      type: 'bank',
      bank: 'BCA',
      number: '1234567890',
      holder: 'Aisyah Putri Maharani',
    },
    {
      type: 'bank',
      bank: 'Mandiri',
      number: '9876543210',
      holder: 'Rangga Aditya Pratama',
    },
    {
      type: 'ewallet',
      bank: 'GoPay / OVO',
      number: '081234567890',
      holder: 'Aisyah Putri',
    },
  ] as GiftAccount[],

  // ---------------- RSVP ----------------
  // Set rsvpEndpoint to e.g. a Formspree or Google Forms POST URL.
  // If empty, the form just stores entries to localStorage as a demo.
  rsvpEndpoint: '',

  // ---------------- Music ----------------
  // A royalty-free instrumental that plays softly on first interaction.
  musicUrl:
    'https://cdn.pixabay.com/audio/2022/10/30/audio_347111d654.mp3',

  // ---------------- Misc ----------------
  hashtag: '#RanggaMeminangAisyah',
  coverImage:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
};

export type WeddingConfig = typeof weddingConfig;
