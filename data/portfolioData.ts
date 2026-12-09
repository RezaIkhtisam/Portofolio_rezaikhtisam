export interface ProjectScreenImage {
  src: string;
  label: string;
  caption: string;
  aspect?: "landscape" | "portrait";
}

export interface ProjectPreviewScreen {
  label: string;
  title: string;
  description: string;
  badges: string[];
  images?: ProjectScreenImage[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  filterGroup: "Web Developer" | "Mobile Developer" | "Sistem & Jaringan";
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  coverImage?: string;
  coverAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  repoLabel?: string;
  hasViewModal?: boolean;
  previewScreens?: ProjectPreviewScreen[];
  accentColor?: string;
}

export interface SkillItem {
  name: string;
  tag?: string;
  githubUrl?: string;
  repoLabel?: string;
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: "Pengalaman Kerja" | "PKL / Magang" | "Projek" | "Pendidikan";
  description: string;
  responsibilities: string[];
  technologies: string[];
  githubUrl?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "REZA IKHTISAM",
    photoUrl: "/profile.jpeg",
    cvUrl: "https://drive.google.com/file/d/1IEqi28ibJvpVgtMHLiVEd6eZouXgm0tY/view?usp=sharing",
    role: "Web, Mobile Developer & Mahasiswa Teknik Informatika",
    subrole: "Junior Web & Mobile Developer",
    status: {
      available: true,
      label: "TERBUKA UNTUK PELUANG KERJA & MAGANG",
      location: "Subang, Jawa Barat — Indonesia",
      timezone: "WIB (UTC+7)",
    },
    hero: {
      greeting: "Hi, I'm",
      headline: "REZA IKHTISAM",
      identity: "Web & Mo Developer · Mahasiswa Teknik Informatika",
      tagline:
        "Transforming creative ideas into innovative websites and mobile applications that make a difference.",
      ctaPrimary: "Lihat Projek & GitHub",
      ctaSecondary: "View CV",
    },
    about: {
      headline: "ABOUT ME",
      subheadline: "PROFIL SINGKAT & LATAR BELAKANG",
      lead: "Saya adalah seorang Web Developer yang memiliki kemampuan dalam membangun dan mengembangkan aplikasi berbasis web menggunakan HTML, CSS, JavaScript, PHP, dan MySQL.",
      paragraphs: [
        "Memiliki pemahaman mengenai pengembangan Front-End dan Back-End, pengelolaan database, serta integrasi API. Saya terbiasa menggunakan berbagai tools pengembangan dan memanfaatkan teknologi untuk menciptakan aplikasi web & Mobile yang fungsional, responsif, dan user-friendly.",
        "Memiliki semangat belajar yang tinggi, mampu memecahkan masalah secara terstruktur, serta selalu berusaha mengembangkan keterampilan di bidang teknologi web dan pengembangan aplikasi mobile.",
      ],
      education: {
        degree: "S1 Teknik Informatika",
        institution: "Universitas Teknologi Bandung",
        period: "2024 — Sekarang",
        status: "Mahasiswa Aktif",
      },
      languages: [
        { name: "Bahasa Indonesia", note: "Aktif" },
        { name: "Bahasa Inggris", note: "Aktif" },
      ],
      interests: [
        {
          label: "Junior Web Developer",
          desc: "Membangun aplikasi web responsif dengan HTML, CSS, JavaScript, PHP & Laravel",
        },
        {
          label: "Junior Mobile Developer",
          desc: "Pengembangan antarmuka dan logika aplikasi mobile — lihat repo toko_ku di GitHub",
        },
        {
          label: "Database & API Integration",
          desc: "Pengelolaan basis data MySQL, login Google OAuth & integrasi Payment Gateway",
        },
        {
          label: "Server & System Monitoring",
          desc: "Monitoring kesehatan server, baterai backup, topologi jaringan & stok gudang",
        },
      ],
    },
    contact: {
      headline: "HUBUNGI SAYA",
      subtext:
        "Tertarik berdiskusi mengenai pengembangan web, kolaborasi projek, atau peluang kerja dan magang? Jangan ragu untuk menghubungi saya.",
      email: "rezaikhtisam933@gmail.com",
      phone: "0822-9569-5201",
      whatsappUrl: "https://wa.me/6282295695201",
      location: "Subang, Jawa Barat",
      github: "https://github.com/RezaIkhtisam",
      linkedin: "",
      instagram: "https://www.instagram.com/ikhtisamreza",
      instagramHandle: "@ikhtisamreza",
    },
  },

  skills: [
    {
      name: "Web Development",
      description: "Teknologi pengembangan Front-End & Back-End untuk aplikasi web yang responsif.",
      skills: [
        { name: "HTML", tag: "Front-End" },
        { name: "CSS", tag: "Styling" },
        { name: "JavaScript", tag: "Interactive" },
        { name: "PHP", tag: "Back-End" },
        {
          name: "Laravel",
          tag: "Framework",
          // Tambahkan link repo Laravel Anda jika sudah diupload ke GitHub:
          // githubUrl: "https://github.com/RezaIkhtisam/nama-repo-laravel",
        },
        { name: "Junior Web Developer", tag: "Kompetensi" },
      ],
    },
    {
      name: "Mobile & Programming",
      description: "Bahasa pemrograman dan pengembangan aplikasi mobile beserta tautan GitHub per poin.",
      skills: [
        {
          name: "Junior Mobile Developer",
          tag: "Projek GitHub",
          githubUrl: "https://github.com/RezaIkhtisam/toko_ku",
          repoLabel: "RezaIkhtisam/toko_ku",
        },
        { name: "Java", tag: "OOP / Mobile" },
        { name: "PHP", tag: "Server-Side" },
        { name: "JavaScript", tag: "Web Logic" },
      ],
    },
    {
      name: "Database & Integrasi",
      description: "Pengelolaan basis data relasional, autentikasi, dan integrasi API.",
      skills: [
        { name: "MySQL", tag: "Database" },
        { name: "Integrasi API", tag: "Back-End" },
        { name: "Google OAuth Login", tag: "Autentikasi" },
        { name: "Payment Gateway", tag: "Transaksi Digital" },
      ],
    },
    {
      name: "Design & Operasional",
      description: "Perancangan antarmuka serta monitoring sistem jaringan dan inventori.",
      skills: [
        { name: "Figma", tag: "UI/UX Design" },
        { name: "Topologi Jaringan Web", tag: "Networking" },
        { name: "Monitoring Server & Baterai", tag: "Infrastruktur" },
        { name: "Sistem Barcode Gudang", tag: "Inventori" },
      ],
    },
  ] as SkillCategory[],

  experiences: [
    {
      id: "exp-01",
      title: "PKL — ICON Plus Bandung",
      organization: "PT Indonesia Comnets Plus (ICON+) Bandung",
      period: "Praktik Kerja Lapangan",
      category: "PKL / Magang",
      description:
        "Terlibat langsung dalam operasional jaringan dan pemantauan infrastruktur server untuk menjaga ketersediaan layanan tetap stabil.",
      responsibilities: [
        "Merancang topologi jaringan menggunakan aplikasi web dari perusahaan",
        "Melakukan monitoring server secara berkala agar tidak down",
        "Melakukan monitoring baterai server ketika terjadi pemadaman listrik",
      ],
      technologies: ["Web Topologi", "Server Monitoring", "Infrastruktur Jaringan"],
    },
    {
      id: "exp-02",
      title: "PT Piranti Teknik Indonesia",
      organization: "PT Piranti Teknik Indonesia",
      period: "Pengalaman Kerja",
      category: "Pengalaman Kerja",
      description:
        "Mengelola pencatatan inventori gudang berbasis barcode serta memastikan akurasi data antara sistem dan stok fisik.",
      responsibilities: [
        "Membuat barcode untuk keperluan identifikasi stok gudang",
        "Memonitoring pergerakan barang masuk dan barang keluar",
        "Melakukan monitoring aktual barang agar tidak terjadi deviasi stok",
      ],
      technologies: ["Sistem Barcode", "Inventory Monitoring", "Audit Stok"],
    },
    {
      id: "exp-03",
      title: "Projek Website Produk Digital",
      organization: "Projek Laravel (Wenvitation)",
      period: "Pengembangan Web",
      category: "Projek",
      description:
        "Membangun platform web bertema produk digital dengan sistem autentikasi modern dan alur pembayaran otomatis.",
      responsibilities: [
        "Membuat website menggunakan framework Laravel dengan tema produk digital",
        "Mengimplementasikan fitur login menggunakan akun Google (OAuth)",
        "Mengintegrasikan sistem Payment Gateway untuk transaksi produk",
      ],
      technologies: ["Laravel", "PHP", "MySQL", "Google Login", "Payment Gateway"],
    },
    {
      id: "exp-04",
      title: "S1 Teknik Informatika",
      organization: "Universitas Teknologi Bandung",
      period: "2024 — Sekarang",
      category: "Pendidikan",
      description:
        "Menempuh pendidikan tinggi di bidang Teknik Informatika untuk memperdalam rekayasa perangkat lunak, basis data, dan pengembangan sistem.",
      responsibilities: [
        "Mempelajari fondasi pemrograman, algoritma, dan struktur data",
        "Mengembangkan keterampilan Web Development dan Mobile Development",
      ],
      technologies: ["Teknik Informatika", "Java", "Web Engineering", "MySQL"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "project-01",
      title: "Wenvitation — Website Produk Digital (Laravel)",
      category: "Web Developer · Laravel",
      filterGroup: "Web Developer",
      year: "Projek Laravel",
      tagline: "Platform undangan digital berbasis Laravel dengan autentikasi Google & Payment Gateway.",
      description:
        "Website produk digital (Wenvitation) yang dibangun menggunakan framework Laravel. Dilengkapi halaman beranda responsif, katalog template undangan digital, sistem login akun Google, serta integrasi Payment Gateway Midtrans.",
      highlights: [
        "Dibangun dengan framework Laravel & manajemen database MySQL",
        "Mendukung login menggunakan akun Google (Masuk dengan Google)",
        "Terintegrasi dengan Payment Gateway (Midtrans: Virtual Account, Kartu, QRIS, E-Wallet)",
      ],
      technologies: ["Laravel", "PHP", "MySQL", "HTML/CSS", "JavaScript", "Google OAuth", "Payment Gateway"],
      coverImage: "/images/wenvitation/Home.png",
      coverAlt: "Tampilan Beranda Desktop Wenvitation",
      hasViewModal: true,
      previewScreens: [
        {
          label: "Home",
          title: "Halaman Beranda Desktop & Mobile (Home.png / Home1.png)",
          description:
            "Halaman utama Wenvitation menampilkan hero undangan digital, mockup preview undangan di smartphone, navigasi (Beranda, Paket Harga, Katalog Template, Artikel, FAQ, Fitur Unggulan, Dashboard), serta tampilan responsif di perangkat mobile lengkap dengan kategori undangan.",
          badges: ["Home.png (Desktop)", "Home1.png (Mobile)", "Responsive UI"],
          images: [
            {
              src: "/images/wenvitation/Home.png",
              label: "Home.png",
              caption: "Tampilan Beranda Desktop Wenvitation",
              aspect: "landscape",
            },
            {
              src: "/images/wenvitation/Home1.png",
              label: "Home1.png",
              caption: "Tampilan Beranda Mobile Responsif & Kategori Undangan",
              aspect: "portrait",
            },
          ],
        },
        {
          label: "Login",
          title: "Halaman Autentikasi & Google Login (Login.png)",
          description:
            "Halaman masuk pengguna dengan form Email & Password serta integrasi tombol Masuk dengan Google untuk akses cepat ke dashboard pengelolaan undangan digital.",
          badges: ["Login.png", "Email & Password", "Masuk dengan Google"],
          images: [
            {
              src: "/images/wenvitation/Login.png",
              label: "Login.png",
              caption: "Halaman Login dengan Email/Password & Opsi Masuk dengan Google",
              aspect: "landscape",
            },
          ],
        },
        {
          label: "Tamplate",
          title: "Katalog Template & Preview Undangan (Tamplate.png / Tamplate1.png / Tamplate2.png)",
          description:
            "Katalog berbagai pilihan template undangan digital (Royal Elegance, Rustic Floral, Modern Glassmorphism, Satin Ivory Champagne, Sunda Luxe Estetik, Simple Elegan) beserta tampilan sampul undangan (Tamplate1.png) dan isi halaman undangan ketika dibuka (Tamplate2.png).",
          badges: ["Tamplate.png", "Tamplate1.png", "Tamplate2.png"],
          images: [
            {
              src: "/images/wenvitation/Tamplate.png",
              label: "Tamplate.png",
              caption: "Katalog Template Populer Wenvitation",
              aspect: "landscape",
            },
            {
              src: "/images/wenvitation/Tamplate1.png",
              label: "Tamplate1.png",
              caption: "Tampilan Cover Undangan Digital (Buka Undangan)",
              aspect: "portrait",
            },
            {
              src: "/images/wenvitation/Tamplate2.png",
              label: "Tamplate2.png",
              caption: "Tampilan Isi Undangan Digital & Pemutar Musik",
              aspect: "portrait",
            },
          ],
        },
        {
          label: "Pembayaran",
          title: "Konfirmasi Pesanan & Payment Gateway Midtrans (Pembayaran1.png / Pembayaran2.png)",
          description:
            "Alur pemesanan paket Basic / Premium serta penentuan link domain undangan (Pembayaran1.png), dilanjutkan dengan pembayaran otomatis melalui Payment Gateway Midtrans yang mendukung Virtual Account bank, Kartu Kredit/Debit, ShopeePay QRIS, OVO, Dana, dan QRIS (Pembayaran2.png).",
          badges: ["Pembayaran1.png", "Pembayaran2.png", "Midtrans Payment Gateway"],
          images: [
            {
              src: "/images/wenvitation/Pembayaran1.png",
              label: "Pembayaran1.png",
              caption: "Konfirmasi Pesanan Template, Pilih Paket & Domain Undangan",
              aspect: "landscape",
            },
            {
              src: "/images/wenvitation/Pembayaran2.png",
              label: "Pembayaran2.png",
              caption: "Pembayaran Melalui Payment Gateway Midtrans",
              aspect: "landscape",
            },
          ],
        },
      ],
      accentColor: "#00F0FF",
    },
    {
      id: "project-02",
      title: "Toko Ku — Projek Mobile Developer",
      category: "Mobile Developer · GitHub Repo",
      filterGroup: "Mobile Developer",
      year: "GitHub Repository",
      tagline: "Repositori projek Mobile Developer yang tersimpan di GitHub (RezaIkhtisam/toko_ku).",
      description:
        "Projek pengembangan aplikasi mobile Toko Ku yang dapat dilihat dan ditinjau langsung kode sumbernya melalui repositori GitHub resmi.",
      highlights: [
        "Kode sumber tersedia publik di GitHub: RezaIkhtisam/toko_ku",
        "Bagian dari portofolio keahlian Junior Mobile Developer",
      ],
      technologies: ["Mobile Development", "GitHub", "toko_ku"],
      // Simpan foto projek mobile ke folder public/images/mobile/ lalu aktifkan baris di bawah ini:
      // coverImage: "/images/mobile/nama-foto.png",
      githubUrl: "https://github.com/RezaIkhtisam/toko_ku",
      repoLabel: "RezaIkhtisam/toko_ku",
      hasViewModal: true,
      previewScreens: [
        {
          label: "01 // Repositori GitHub",
          title: "RezaIkhtisam / toko_ku",
          description:
            "Repositori kode sumber projek Mobile Developer. Klik tombol Buka di GitHub untuk melihat struktur folder, commit, dan kode program secara langsung.",
          badges: ["GitHub Public Repo", "Mobile Developer", "toko_ku"],
        },
      ],
      accentColor: "#34D399",
    },
    {
      id: "project-03",
      title: "Sistem Barcode & Monitoring Stok Gudang",
      category: "Inventory & Monitoring System",
      filterGroup: "Sistem & Jaringan",
      year: "PT Piranti Teknik Indonesia",
      tagline: "Pelacakan barcode serta monitoring barang masuk, keluar, dan aktual stok.",
      description:
        "Penerapan sistem barcode untuk pelabelan stok gudang guna memantau arus barang masuk dan barang keluar secara akurat serta mencegah deviasi antara catatan dan kondisi aktual barang.",
      highlights: [
        "Pembuatan barcode untuk seluruh stok gudang",
        "Monitoring alur barang masuk dan barang keluar",
        "Monitoring aktual barang agar tidak terjadi deviasi",
      ],
      technologies: ["Barcode System", "Inventory Tracking", "Stock Monitoring"],
      coverImage: "/images/projects/barcode-warehouse.jpg",
      coverAlt: "Pemindaian Barcode Stok Gudang",
      hasViewModal: true,
      // Catatan: modal view projek ini sengaja tetap tulisan saja sesuai permintaan
      previewScreens: [
        {
          label: "01 // Pelabelan Stok",
          title: "Pembuatan & Identifikasi Barcode Gudang",
          description:
            "Pembuatan barcode untuk setiap item stok gudang guna mempercepat pencatatan dan meminimalisir kesalahan input manual.",
          badges: ["Barcode Labeling", "Warehouse Inventory"],
        },
        {
          label: "02 // Audit & Monitoring",
          title: "Monitoring Barang Masuk, Keluar & Aktual",
          description:
            "Pemantauan pergerakan barang masuk/keluar serta pencocokan dengan kondisi aktual barang di gudang agar tidak terjadi deviasi stok.",
          badges: ["In/Out Log", "Anti-Deviation Audit"],
        },
      ],
      accentColor: "#38BDF8",
    },
    {
      id: "project-04",
      title: "Topologi Jaringan & Monitoring Server",
      category: "Network & Infrastructure",
      filterGroup: "Sistem & Jaringan",
      year: "PKL — ICON Plus Bandung",
      tagline: "Perancangan topologi jaringan berbasis web dan pemantauan uptime serta daya server.",
      description:
        "Perancangan topologi jaringan menggunakan platform web perusahaan serta pemantauan aktif kondisi server dan daya baterai cadangan saat terjadi pemadaman listrik guna mencegah downtime.",
      highlights: [
        "Merancang topologi jaringan menggunakan web perusahaan",
        "Monitoring kondisi server agar tetap aktif dan tidak down",
        "Monitoring baterai server saat terjadi pemadaman listrik",
      ],
      technologies: ["Web Network Topology", "Server Uptime Monitoring", "Power Battery Monitoring"],
      coverImage: "/images/projects/network-server.jpg",
      coverAlt: "Infrastruktur Rak Server dan Jaringan Data Center",
      hasViewModal: true,
      // Catatan: modal view projek ini sengaja tetap tulisan saja sesuai permintaan
      previewScreens: [
        {
          label: "01 // Topologi Web",
          title: "Perancangan Topologi Jaringan",
          description:
            "Pemetaan rute dan koneksi jaringan menggunakan aplikasi web dari perusahaan di ICON+ Bandung.",
          badges: ["Network Topology", "Web Tooling"],
        },
        {
          label: "02 // Server & Baterai",
          title: "Monitoring Server & Baterai Pemadaman",
          description:
            "Pemantauan server agar tidak down dan pengecekan kondisi baterai server saat terjadi pemadaman listrik.",
          badges: ["Uptime Check", "Battery Backup Monitoring"],
        },
      ],
      accentColor: "#818CF8",
    },
  ] as Project[],
};
