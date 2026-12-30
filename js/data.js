/* =====================================================================
   DATA PORTFOLIO — MUHAMMAD ARKAN AL MUTAWALLY
   ---------------------------------------------------------------------
   Cukup edit file ini untuk menambah atau mengubah isi website:
   - Profil & foto
   - Kontak & sosial media
   - Keahlian
   - Project
   - Sertifikat Dicoding

   Foto profil       -> assets/foto-arkan.jpg (bisa .png / .jpeg / .webp)
   Gambar project    -> assets/project/
   Gambar sertifikat -> assets/sertifikat/
   ===================================================================== */

window.PORTFOLIO_DATA = {
  // ===== 1. PROFIL =====
  profile: {
    brandName: "Arkan",
    fullName: "Muhammad Arkan Al Mutawally",
    firstLineName: "Muhammad Arkan",
    highlightName: "Al Mutawally",
    majorShort: "PPLG",
    majorFull: "PPLG — Pengembangan Perangkat Lunak dan Gim",
    familyInfo: "Anak ke-1 dari 5 bersaudara",
    focus: "Front-End Web & Game Development",
    status: "Terbuka untuk Belajar & Kolaborasi",
    tagline:
      "Pelajar PPLG yang fokus di pengembangan front-end web dan gim. Lulus uji kompetensi industri Junior Front-End Engineer dari Dicoding dengan predikat Kompeten.",
    bio:
      "Saya Muhammad Arkan Al Mutawally, pelajar jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Sebagai anak ke-1 dari 5 bersaudara, saya terbiasa mengambil tanggung jawab dan belajar secara mandiri. Saat ini saya aktif mengasah kemampuan HTML, CSS, JavaScript, dan pengembangan front-end web — dibuktikan melalui berbagai kelas dan uji kompetensi industri di Dicoding Indonesia.",
    photo: "assets/foto-arkan.jpg",
    photoCandidates: [
      "assets/foto-arkan.jpg",
      "assets/foto-arkan.jpeg",
      "assets/foto-arkan.png",
      "assets/foto-arkan.webp"
    ]
  },

  // ===== 2. KONTAK & SOSIAL MEDIA =====
  // Kosongkan ("") jika belum ingin ditampilkan.
  contacts: {
    email: "muhammadarkan2310@gmail.com",
    github: "https://github.com/muhammadarkan2310-max",
    dicoding: "https://www.dicoding.com/users/muhammad_arkan2223/academies",
    linkedin: "",
    instagram: "https://www.instagram.com/arkn_kkk",
    tiktok: "https://www.tiktok.com/@arkn_kk"
  },

  // ===== 3. KEAHLIAN (disesuaikan dari kompetensi Dicoding) =====
  skills: [
    {
      title: "Front-End Web",
      subtitle: "Struktur semantik, tampilan responsif & interaktif",
      items: ["HTML5 Semantik", "CSS3", "Tailwind CSS", "Alpine.js", "Flexbox", "DOM & Web Storage"]
    },
    {
      title: "Back-End & Framework",
      subtitle: "Pengembangan aplikasi web full-stack & basis data",
      items: ["Laravel", "PHP", "Blade", "Vite", "SQLite / MySQL", "DomPDF"]
    },
    {
      title: "JavaScript & Logika",
      subtitle: "Dasar pemrograman terstruktur hingga asynchronous",
      items: [
        "JavaScript",
        "OOP",
        "Functional Programming",
        "Async / Promise",
        "ES Modules",
        "Unit Testing"
      ]
    },
    {
      title: "Tools & Gim PPLG",
      subtitle: "Perangkat kerja harian & minat pengembangan gim",
      items: ["VS Code", "Git & GitHub", "Browser DevTools", "Game Design", "UI/UX Dasar", "Dicoding"]
    }
  ],

  // ===== 4. PROJECT =====
  // Salin satu blok { ... } untuk menambah project baru.
  // Hapus `isTemplate: true` saat sudah diisi project asli.
  projects: [
    {
      title: "Website Kebudayaan Bali",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Website informatif tentang kebudayaan Bali yang menampilkan tari tradisional, makanan khas, alat musik, pakaian adat, dan rumah adat.",
      description:
        "Website statis bertema Kebudayaan Bali yang dibangun menggunakan HTML5 dan CSS3 dengan navigasi antarbagian serta tata letak kartu (card layout) yang rapi dan mudah dibaca.",
      tech: ["HTML", "CSS", "Web Design"],
      image: "",
      gradient: "linear-gradient(135deg, #eceef3 0%, #dcd4f5 62%, #b8a3f0 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "Paskibra App",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Aplikasi web manajemen organisasi dan kegiatan Paskibra yang dibangun menggunakan Laravel, Tailwind CSS, dan Alpine.js.",
      description:
        "Aplikasi web full-stack berbasis Laravel (PHP) dengan autentikasi Laravel Breeze, Blade templates, Vite, Tailwind CSS, dan Alpine.js untuk mengelola data anggota serta aktivitas Paskibra.",
      tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js"],
      image: "assets/project/paskibra-app.jpg",
      gradient: "linear-gradient(135deg, #e7e9ef 0%, #d5d8e4 55%, #cfc2f1 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "Portal Fakultas",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Portal web informasi dan layanan akademik fakultas yang dibangun menggunakan Laravel, Tailwind CSS, dan Alpine.js.",
      description:
        "Aplikasi web berbasis Laravel (PHP) dengan antarmuka modern menggunakan Tailwind CSS, Vite, dan Alpine.js untuk menyajikan informasi fakultas, berita, serta layanan akademik.",
      tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js"],
      image: "assets/project/portal-fakultas.png",
      gradient: "linear-gradient(135deg, #eceef3 0%, #d7e2f8 62%, #9ebcf0 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "SIRA RT/RW",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Sistem Informasi RT/RW untuk pengelolaan data warga, administrasi surat, dan pelaporan lingkungan berbasis web.",
      description:
        "Aplikasi web full-stack berbasis Laravel dengan fitur autentikasi, manajemen data warga, serta cetak dokumen/laporan PDF (DomPDF) yang dirancang menggunakan Tailwind CSS dan Alpine.js.",
      tech: ["Laravel", "PHP", "Tailwind CSS", "DomPDF"],
      image: "assets/project/sira-rtrw.jpg",
      gradient: "linear-gradient(135deg, #e9f2ee 0%, #d0e8dc 58%, #9fd3ba 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "Inventaris IT",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Aplikasi web manajemen aset dan inventaris perangkat IT untuk pencatatan, pemantauan kondisi, dan pelacakan barang.",
      description:
        "Sistem inventaris perangkat IT berbasis Laravel (PHP) dengan Laravel Breeze, Tailwind CSS, dan Alpine.js untuk memudahkan pendataan aset, status pemakaian, dan riwayat perangkat.",
      tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js"],
      image: "assets/project/inventaris-it.jpg",
      gradient: "linear-gradient(135deg, #eef0f5 0%, #dadff0 58%, #aebbe6 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    },
    {
      title: "Toko Kita",
      category: "Web",
      year: "2026",
      status: "Selesai",
      summary:
        "Aplikasi web toko dan manajemen produk untuk pengelolaan katalog, stok barang, serta transaksi penjualan.",
      description:
        "Aplikasi web berbasis Laravel (PHP) dengan Tailwind CSS, Vite, dan Alpine.js yang mendukung pengelolaan data produk, stok, serta alur transaksi toko secara terstruktur.",
      tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js"],
      image: "",
      gradient: "linear-gradient(135deg, #f3ece9 0%, #ecd6cd 58%, #e2b2a0 100%)",
      lightText: false,
      demoUrl: "",
      repoUrl: ""
    }
  ],

  // ===== 5. SERTIFIKAT DICODING =====
  // Urutan dari yang terbaru.
  certificates: [
    {
      title: "Sertifikat Industri: Junior Front-End Engineer",
      issuer: "Dicoding Indonesia · Predikat Kompeten",
      date: "7 Oktober 2026",
      credentialId: "DCD-SMK/2026/X/047",
      image: "assets/sertifikat/dicoding-sertifikat-industri-frontend.png",
      verifyUrl: "",
      description:
        "Lulus Uji Kompetensi Keahlian Junior Front-End Engineer dengan predikat Kompeten (berlaku 3 tahun) pada penugasan 'Mengenal, Memahami, dan Menelaah Dasar-Dasar Pemrograman Berstandar Industri'. Mencakup 8 unit kompetensi SKKNI Bidang Programmer Komputer.",
      isTemplate: false
    },
    {
      title: "Belajar Membuat Front-End Web untuk Pemula",
      issuer: "Dicoding Indonesia",
      date: "22 September 2026",
      credentialId: "53XEM4GQ0PRN",
      image: "assets/sertifikat/dicoding-frontend-pemula.png",
      verifyUrl: "https://www.dicoding.com/certificates/53XEM4GQ0PRN",
      description:
        "Total 45 jam belajar (berlaku hingga 22 September 2029). Mempelajari BOM & DOM manipulation dengan JavaScript, interaktivitas menggunakan Event, penyimpanan data via Web Storage, serta submission proyek akhir aplikasi web interaktif.",
      isTemplate: false
    },
    {
      title: "Belajar Dasar Pemrograman JavaScript",
      issuer: "Dicoding Indonesia",
      date: "21 September 2026",
      credentialId: "NVP7W86WRZR0",
      image: "assets/sertifikat/dicoding-dasar-javascript.png",
      verifyUrl: "https://www.dicoding.com/certificates/NVP7W86WRZR0",
      description:
        "Total 46 jam belajar (divalidasi AWS, berlaku hingga 21 September 2029). Mencakup sintaksis dasar JavaScript, function, struktur data (Object, Array, Map, Set), ES Modules, OOP, Functional Programming, Asynchronous Process, dan Code Quality.",
      isTemplate: false
    },
    {
      title: "Belajar Dasar Pemrograman Web",
      issuer: "Dicoding Indonesia",
      date: "31 Agustus 2026",
      credentialId: "L4PQW87W7PO1",
      image: "assets/sertifikat/dicoding-dasar-pemrograman-web.png",
      verifyUrl: "https://www.dicoding.com/certificates/L4PQW87W7PO1",
      description:
        "Total 41 jam belajar (Google Developers Authorized Training Partner, berlaku hingga 31 Agustus 2029). Mempelajari dasar HTML semantik, CSS, box model, media query, layout responsif Flexbox, dan submission proyek akhir website.",
      isTemplate: false
    }
  ]
};
