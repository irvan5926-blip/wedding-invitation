# 💍 Undangan Pernikahan Digital

Website undangan pernikahan digital yang modern & interaktif, dibangun dengan
**Vite + React + TypeScript + Tailwind CSS + Framer Motion**.

## ✨ Fitur

- 💌 **Cover** dengan parameter tamu via URL (`?to=Nama+Tamu`)
- ⏳ **Live countdown** ke hari H (hari/jam/menit/detik)
- 👰🤵 **Profil mempelai** dengan foto & sosmed
- 📖 **Timeline kisah cinta** interaktif
- 📅 **Detail acara** + Google Maps embed
- 🔔 **Pengingat tanggal**: tombol "Add to Google Calendar" + unduh file `.ics`
  (otomatis menyertakan VALARM untuk pengingat 1 hari sebelum acara)
- 🖼️ **Galeri** dengan lightbox + navigasi keyboard
- 💰 **Amplop digital** dengan tombol salin nomor rekening
- ✍️ **RSVP & ucapan** (tersimpan di `localStorage` atau dikirim ke endpoint
  Formspree/Google Forms bila dikonfigurasi)
- 🎵 **Background music** toggle
- 🌸 Animasi kelopak bunga jatuh & efek scroll reveal

## 🛠️ Cara Customize

Semua data ada di **satu file**: [`src/config/wedding.ts`](src/config/wedding.ts).

Edit nama, tanggal, lokasi, foto galeri, rekening, dsb. langsung di file itu —
tidak perlu menyentuh kode komponen.

## 🚀 Menjalankan Lokal

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # output ke dist/
pnpm preview  # preview hasil build
```

## 📝 Mengarahkan ke Tamu Tertentu

Tambahkan parameter `?to=` di URL:

```
https://your-domain.com/?to=Bapak+Budi
```

Nama akan muncul otomatis di halaman cover.

## 🎨 Stack

- **Vite 8** — bundler
- **React 19** + **TypeScript**
- **Tailwind CSS 3** — styling
- **Framer Motion** — animasi
- **lucide-react** — ikon

## 📅 Fitur Pengingat (.ics)

File `.ics` yang di-generate menyertakan blok `VALARM` sehingga akan otomatis
memunculkan notifikasi pengingat **1 hari sebelum** acara di kalender tamu
(Google Calendar, Apple Calendar, Outlook, dll).
