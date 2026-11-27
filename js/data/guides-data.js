/* Tiga karakter tour guide + penyelenggara. SEMUA ISI DI SINI ADALAH CONTOH (demo).
   Ganti nama, bio, angka, dan foto (assets/images/guides/guide-0X.jpg) dengan data asli. */
window.OT_GUIDES = [
  { id: "Mass", name: "Dimas Aditya", role: "Guide jalur Jawa Barat", photo: "guides/guide-01.jpg", organizer: "jelajah",
    colors: { shirt: "#2f6b4a", pants: "#3b4a3f", pack: "#d98a2b", hair: "#2a1d16", skin: "#c68a5e", hat: "#c9a24a", hatStyle: "bucket" },
    bio: "Terbiasa memandu pemula di jalur panjang. Gaya memandunya tenang: ritme jalan stabil, istirahat teratur.",
    quote: "Pelan tidak apa-apa, asal semua sampai.", stats: { trips: 48, years: 9, summits: 31 },
    mountains: ["ciremai", "gede", "papandayan"], specialties: ["Pendaki pemula", "Jalur panjang", "Navigasi hutan"],
    portfolio: ["Memandu rombongan pemula di Papandayan", "Open trip Ciremai via Apuy", "Pendakian Gede lewat Cibodas"] },
  { id: "Awwaa", name: "Nazwa Faradise", role: "Guide jalur Jawa Tengah", photo: "guides/guide-02.jpg", organizer: "langkah",
    colors: { shirt: "#c9a24a", pants: "#2d3b34", pack: "#2e8c86", hair: "#1c1411", skin: "#e0b08a", hat: "#f4efe2", hatStyle: "beanie" },
    bio: "Suka jalur sabana dan matahari terbit. Fokusnya kenyamanan kemah dan dokumentasi perjalanan peserta.",
    quote: "Jalur bagus itu yang bikin kamu ingin pulang lagi.", stats: { trips: 35, years: 6, summits: 24 },
    mountains: ["prau", "merbabu", "sindoro", "gede"], specialties: ["Sunrise trip", "Kemah dingin", "Foto perjalanan"],
    portfolio: ["Sunrise trip Prau", "Pendakian Merbabu via Selo", "Open trip Sindoro via Kledung"] },
  { id: "Viewss", name: "M. Rafly", role: "Guide pendakian jauh", photo: "guides/guide-03.jpg", organizer: "nusantara",
    colors: { shirt: "#3d5a80", pants: "#2c2f33", pack: "#b8473b", hair: "#15110f", skin: "#a8744f", hat: "#2c2f33", hatStyle: "cap" },
    bio: "Berpengalaman di pendakian multi-hari yang membutuhkan izin dan perencanaan logistik rapi.",
    quote: "Persiapan yang rapi membuat puncak terasa ringan.", stats: { trips: 52, years: 11, summits: 40 },
    mountains: ["semeru", "bromo", "ciremai", "sindoro"], specialties: ["Multi-hari", "Logistik & izin", "Medan pasir"],
    portfolio: ["Pendakian Semeru via Ranu Pani", "Paket sunrise Bromo", "Open trip Ciremai via Linggarjati"] }
];

window.OT_ORGANIZERS = [
  { id: "jelajah", name: "Jelajah Alam ID", base: "Bandung", focus: "Jawa Barat",
    desc: "Penyelenggara open trip dengan rombongan kecil dan itinerary jelas untuk pendaki pemula.",
    experience: "Contoh: 6 tahun menyelenggarakan trip gunung Jawa Barat.", guides: ["raka"], mountains: ["ciremai", "gede", "papandayan"] },
  { id: "langkah", name: "Langkah Pendaki", base: "Semarang", focus: "Jawa Tengah",
    desc: "Komunitas pendaki yang mengemas sunrise trip dan kemah santai di jalur Jawa Tengah.",
    experience: "Contoh: 4 tahun menjalankan trip Prau, Merbabu, dan Sindoro.", guides: ["nadia"], mountains: ["prau", "merbabu", "sindoro"] },
  { id: "nusantara", name: "Explore Nusantara", base: "Malang", focus: "Jawa Timur & pendakian jauh",
    desc: "Fokus pada perjalanan multi-hari dan pengurusan izin kawasan konservasi.",
    experience: "Contoh: 8 tahun memandu pendakian Semeru dan Bromo.", guides: ["bima"], mountains: ["semeru", "bromo", "ciremai"] }
];
