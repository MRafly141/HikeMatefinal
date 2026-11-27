# HikeMate — Open Trip

Website eksplorasi gunung, tour guide 3D, Open Trip, dan Private Trip. HTML5 + CSS3 + JavaScript klasik (tanpa framework, tanpa ES Modules), berjalan langsung dari folder tanpa server.

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka `index.html` di browser (klik dua kali), atau pakai ekstensi **Live Server** di VS Code.
3. Butuh internet hanya untuk font Google (Bricolage Grotesque, Figtree). Tanpa internet, font cadangan sistem dipakai dan semua fitur tetap jalan.

## Yang WAJIB Anda ganti
| Apa | Di mana |
|---|---|
| Nomor WhatsApp (`628xxxxxxxxxx`) | `js/config.js` → `whatsappNumber` (satu-satunya tempat). Nomor khusus per penyelenggara: `organizerWhatsapp`. |
| Email, Instagram, alamat | `js/config.js` |
| Data gunung | `js/data/mountains-data.js` |
| Profil guide & penyelenggara (contoh) | `js/data/guides-data.js` |
| Harga, kuota, jadwal Open Trip (contoh) | `js/data/trips-data.js` |
| Cerita pengalaman (contoh tulisan, bukan testimoni nyata) | `js/data/experiences-data.js` |

Selama nomor WhatsApp masih mengandung `x`, tombol pesan menampilkan **pratinjau pesan + tombol salin** (bukan membuka WhatsApp). Setelah diganti angka yang valid, tombol langsung membuka `wa.me`.

## Foto yang perlu diganti
Semua gambar sekarang **placeholder berlabel** (bukan foto asli). Ganti dengan foto Anda memakai nama file yang sama (format JPG):

| Folder | File |
|---|---|
| `assets/images/mountains/` | `<id>-cover.jpg`, `<id>-gallery-01..03.jpg` untuk id: ciremai, gede, prau, papandayan, merbabu, semeru, bromo, sindoro |
| `assets/images/guides/` | `guide-01.jpg` (Raka), `guide-02.jpg` (Nadia), `guide-03.jpg` (Bima) |
| `assets/images/trips/` | `trip-01-cover.jpg` … `trip-06-cover.jpg` |
| `assets/images/gallery/` | `trip-documentation-01.jpg` … `-06.jpg` |
| `assets/images/icons/` | `logo.svg`, `favicon.svg`, `contour.svg` |

`assets/models/` disiapkan untuk model 3D jika kelak ingin memakai Three.js.

## 10 halaman
`index.html` (Home) dan di `pages/`: `gunung`, `detail-gunung` (`?m=ciremai`), `tour-guide` (tab Tour Guide / Penyelenggara, `#penyelenggara`), `open-trip`, `detail-open-trip` (`?id=t1`), `private-trip`, `pengalaman`, `kontak`, `dashboard`.

## Karakter 3D
Tiga guide (Raka, Nadia, Bima) dibuat dari CSS 3D + JavaScript (`js/character-animation.js`, `css/3d-scene.css`), tanpa gambar. Karakter mengikuti arah kursor, bereaksi saat diklik (berbicara, melompat, membuka profil), dan bisa diakses keyboard.

Delapan pose dan lokasinya:
`wave` (Beranda), `walk` (Beranda, berjalan mengikuti scroll), `phone` (Kontak), `point` (Gunung & Detail Gunung), `rest` (Pengalaman), `openTrip` (Open Trip & Detail), `privateTrip` (Private Trip), `farewell` (Dashboard & jendela pesan).

Viewer gunung 3D (`js/3d-viewer.js`) berupa lapisan kontur CSS 3D yang bisa diputar dengan drag. Three.js tidak dipakai agar tidak bergantung CDN.
**Fallback:** jika CSS 3D tidak didukung, karakter tampil datar dan viewer menjadi siluet SVG; halaman tetap bisa dipakai.

## Struktur
```
Open-Trip/
├─ index.html
├─ pages/            (9 halaman lain)
├─ css/              style.css, components.css, 3d-scene.css, responsive.css
├─ js/               config.js, utils.js, header.js, footer.js, main.js,
│                    character-animation.js, 3d-viewer.js, mountains.js,
│                    trips.js, guides.js, experiences.js, booking.js, dashboard.js
│  └─ data/          mountains-data.js, guides-data.js, trips-data.js, experiences-data.js
└─ assets/           images/{mountains,guides,trips,gallery,icons}, models/
```
Header dan footer dibuat lewat `header.js` / `footer.js`. Tiap halaman menandai dirinya lewat `data-page` dan `data-root` pada `<body>`.

## Catatan penting
- Tidak ada pembayaran dan tidak ada klaim reservasi. Tombol hanya menyiapkan pesan WhatsApp; kursi dikonfirmasi penyelenggara.
- Dashboard, favorit, dan riwayat disimpan di `localStorage` browser (tanpa backend). Tombol "Hapus data demo" ada di Dashboard.
- Ringkasan jalur gunung bersifat umum. Pastikan aturan, kuota, dan status buka/tutup jalur dicek ke pengelola resmi (mis. Semeru dan Gede memakai sistem izin/kuota).
- Bagian lama (HikeMate v1) yang dipertahankan: palet hijau-krem-emas, nama brand, struktur halaman Beranda/Gunung/Open Trip/Pengalaman/Dashboard, filter pencarian, favorit trip, modal cerita, dan stepper peserta. Halaman `penyelenggara.html` kini menjadi tab di `tour-guide.html`.
