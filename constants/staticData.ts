export interface StaticNewsItem {
  id: number;
  title: string;
  slug: string;
  content: string;
  image_url: string | null;
  author: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string | null;
  status: string;
  views: number;
  published_at: string | null;
  created_at: string;
  updated_at?: string;
  project_url?: string;
}

export const staticNews: StaticNewsItem[] = [
  {
    id: 1,
    title: "SIM Ormawa UMPKU — Sistem Informasi Manajemen Organisasi Mahasiswa",
    slug: "sim-ormawa-umpku",
    content: "TubaTechno merancang dan mengembangkan SIM Ormawa UMPKU (ormawa.umpku.ac.id), portal digital terpadu untuk tata kelola kegiatan organisasi kemahasiswaan di Universitas Muhammadiyah PKU Surakarta.\n\nPlatform ini mendukung lebih dari 22 Ormawa aktif dengan layanan 100% digital, fitur pelacakan berkas pengajuan kegiatan secara transparan, direktori panduan administrasi, portal login pengurus, serta dukungan antarmuka dwibahasa (Indonesia / Inggris).\n\nKunjungi portal utama: https://ormawa.umpku.ac.id\nPanel backend & administrasi: https://admin-ormawa.umpku.ac.id/",
    image_url: "/assets/projects/ormawa.png",
    author: "TubaTechno Studio",
    seo_title: "SIM Ormawa UMPKU | Studi Kasus TubaTechno",
    seo_description: "Sistem Informasi Manajemen Ormawa UMPKU Surakarta dengan 22 organisasi aktif, pelacakan berkas, dan layanan 100% digital.",
    seo_keywords: "sim ormawa, umpku, sistem informasi kampus, tubatechno",
    status: "published",
    published_at: "2026-12-10T09:00:00.000Z",
    created_at: "2026-12-10T09:00:00.000Z",
    views: 124,
    project_url: "https://ormawa.umpku.ac.id"
  },
  {
    id: 2,
    title: "Website Resmi Program Studi S1 Informatika UMPKU",
    slug: "informatika-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Informatika Universitas Muhammadiyah PKU Surakarta (informatika.umpku.ac.id) dengan fokus pada kecepatan akses, struktur informasi akademik yang rapi, dan tampilan profesional.\n\nWebsite ini menyajikan informasi lengkap seputar profil dan akreditasi program studi, visi dan misi, sejarah, struktur organisasi, direktori dosen dan tenaga kependidikan, fasilitas laboratorium, kalender akademik, profil lulusan, hingga kurikulum terbaru.\n\nKunjungi proyek langsung: https://informatika.umpku.ac.id/",
    image_url: "/assets/projects/informatika.png",
    author: "TubaTechno Studio",
    seo_title: "S1 Informatika UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Informatika UMPKU dengan informasi akreditasi, kurikulum, dosen, dan fasilitas laboratorium.",
    seo_keywords: "informatika umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-11-28T09:00:00.000Z",
    created_at: "2026-11-28T09:00:00.000Z",
    views: 98,
    project_url: "https://informatika.umpku.ac.id/"
  },
  {
    id: 3,
    title: "DISCOUNTAGO — Platform Kode Promo & Panduan Hotel 67 Kota",
    slug: "discountago-tubatechno",
    content: "DISCOUNTAGO (discountago.tubatechno.web.id) adalah platform kurasi kode promo hotel dan panduan pemesanan liburan yang dikembangkan oleh TubaTechno untuk memudahkan wisatawan menemukan akomodasi terbaik.\n\nDilengkapi fitur salin kode promo sekali klik, katalog 67 kota tujuan di Indonesia maupun mancanegara, panduan pemesanan praktis, serta integrasi langsung ke halaman situs mitra (Agoda).\n\nKunjungi proyek langsung: https://discountago.tubatechno.web.id/",
    image_url: "/assets/projects/discountago.png",
    author: "TubaTechno Studio",
    seo_title: "DISCOUNTAGO | Studi Kasus TubaTechno",
    seo_description: "Kode promo hotel, panduan memesan, dan 67 kota tujuan di Indonesia serta mancanegara terintegrasi situs mitra.",
    seo_keywords: "discountago, promo hotel, agoda, web travel, tubatechno",
    status: "published",
    published_at: "2026-11-15T09:00:00.000Z",
    created_at: "2026-11-15T09:00:00.000Z",
    views: 87,
    project_url: "https://discountago.tubatechno.web.id/"
  },
  {
    id: 4,
    title: "EduApp UMPKU — Sistem Informasi & Manajemen Sekolah Terintegrasi",
    slug: "eduapp-umpku",
    content: "EduApp (eduapp.umpku.ac.id) merupakan sistem informasi dan manajemen pendidikan terintegrasi yang dibangun oleh TubaTechno menggunakan arsitektur modern berbasis Laravel.\n\nPlatform ini membantu institusi pendidikan mengelola administrasi akademik, data siswa dan tenaga pengajar, serta pelaporan operasional secara terpusat, aman, dan efisien.\n\nKunjungi proyek langsung: https://eduapp.umpku.ac.id",
    image_url: "/assets/projects/eduapp.png",
    author: "TubaTechno Studio",
    seo_title: "EduApp UMPKU | Studi Kasus TubaTechno",
    seo_description: "Sistem Informasi dan Manajemen Sekolah Terintegrasi berbasis web untuk efisiensi operasional institusi pendidikan.",
    seo_keywords: "eduapp, manajemen sekolah, sistem akademik, laravel, tubatechno",
    status: "published",
    published_at: "2026-11-02T09:00:00.000Z",
    created_at: "2026-11-02T09:00:00.000Z",
    views: 76,
    project_url: "https://eduapp.umpku.ac.id"
  },
  {
    id: 5,
    title: "Himatif UMPKU — Portal Festival Teknologi Jawa Tengah (FTJ 2026)",
    slug: "himatif-ftj-2026",
    content: "Portal event resmi Festival Teknologi Jawa Tengah (FTJ 2026) yang diselenggarakan oleh Permikomnas Jateng dengan tuan rumah Himatif UMPKU (himatif.tubatechno.web.id).\n\nMengusung tema 'Beyond Code: Empowering Digital Talents', situs ini menampilkan informasi lengkap kompetisi Web Development dan Game Development, jadwal kegiatan, peta lokasi acara, FAQ peserta, serta alur pendaftaran online.\n\nKunjungi proyek langsung: https://himatif.tubatechno.web.id/",
    image_url: "/assets/projects/himatif.png",
    author: "TubaTechno Studio",
    seo_title: "Himatif UMPKU — FTJ 2026 | Studi Kasus TubaTechno",
    seo_description: "Portal kompetisi Web Development & Game Development Festival Teknologi Jawa Tengah (FTJ 2026) bersama Permikomnas Jateng.",
    seo_keywords: "himatif umpku, ftj 2026, permikomnas jateng, web event, tubatechno",
    status: "published",
    published_at: "2026-10-20T09:00:00.000Z",
    created_at: "2026-10-20T09:00:00.000Z",
    views: 112,
    project_url: "https://himatif.tubatechno.web.id/"
  },
  {
    id: 6,
    title: "SEHATI — Sistem Informasi & Layanan Kesehatan Digital",
    slug: "sehati-tubatechno",
    content: "SEHATI (sehati.tubatechno.web.id) adalah aplikasi layanan kesehatan digital yang dirancang oleh TubaTechno untuk mendukung digitalisasi pengelolaan data, monitoring, dan pelayanan kesehatan secara terpadu.\n\nDirancang dengan antarmuka bersih, responsif, dan mudah dioperasikan baik di perangkat desktop maupun mobile untuk meningkatkan kualitas layanan kepada masyarakat.\n\nKunjungi proyek langsung: https://sehati.tubatechno.web.id/",
    image_url: "/assets/projects/sehati.png",
    author: "TubaTechno Studio",
    seo_title: "SEHATI | Studi Kasus TubaTechno",
    seo_description: "Aplikasi layanan kesehatan digital terpadu yang dikembangkan TubaTechno untuk efisiensi pengelolaan dan pelayanan kesehatan.",
    seo_keywords: "sehati, kesehatan digital, aplikasi web, tubatechno",
    status: "published",
    published_at: "2026-10-05T09:00:00.000Z",
    created_at: "2026-10-05T09:00:00.000Z",
    views: 69,
    project_url: "https://sehati.tubatechno.web.id/"
  },
  {
    id: 7,
    title: "Website Resmi Program Studi S1 Keperawatan UMPKU",
    slug: "keperawatan-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Keperawatan Universitas Muhammadiyah PKU Surakarta (keperawatan.umpku.ac.id) dengan navigasi akademik yang bersih, responsif, dan informasi lengkap seputar profil, akreditasi, kurikulum, dosen, dan fasilitas.\n\nKunjungi proyek langsung: https://keperawatan.umpku.ac.id/",
    image_url: "/assets/projects/keperawatan.png",
    author: "TubaTechno",
    seo_title: "S1 Keperawatan UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Keperawatan UMPKU Surakarta dengan informasi akademik, kurikulum, dan layanan mahasiswa.",
    seo_keywords: "keperawatan umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-28T09:00:00.000Z",
    created_at: "2026-09-28T09:00:00.000Z",
    views: 64,
    project_url: "https://keperawatan.umpku.ac.id/"
  },
  {
    id: 8,
    title: "Website Resmi Program Studi S1 Kebidanan UMPKU",
    slug: "kebidanan-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Kebidanan Universitas Muhammadiyah PKU Surakarta (kebidanan.umpku.ac.id) yang menyajikan informasi profil program studi, akreditasi, visi misi, fasilitas laboratorium, serta layanan akademik mahasiswa.\n\nKunjungi proyek langsung: https://kebidanan.umpku.ac.id/",
    image_url: "/assets/projects/kebidanan.png",
    author: "TubaTechno",
    seo_title: "S1 Kebidanan UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Kebidanan UMPKU Surakarta dengan informasi akademik, akreditasi, dan fasilitas pendidikan.",
    seo_keywords: "kebidanan umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-25T09:00:00.000Z",
    created_at: "2026-09-25T09:00:00.000Z",
    views: 58,
    project_url: "https://kebidanan.umpku.ac.id/"
  },
  {
    id: 9,
    title: "Website Resmi Program Studi D4 Anestesiologi UMPKU",
    slug: "anestesi-umpku",
    content: "Pengembangan portal resmi Program Studi D4 Anestesiologi Universitas Muhammadiyah PKU Surakarta (anestesi.umpku.ac.id) dengan tampilan modern, cepat, dan mudah diakses di berbagai perangkat.\n\nKunjungi proyek langsung: https://anestesi.umpku.ac.id/",
    image_url: "/assets/projects/anestesi.png",
    author: "TubaTechno",
    seo_title: "D4 Anestesi UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi D4 Anestesiologi UMPKU Surakarta yang menyajikan profil, kurikulum, dan informasi akademik.",
    seo_keywords: "anestesi umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-22T09:00:00.000Z",
    created_at: "2026-09-22T09:00:00.000Z",
    views: 55,
    project_url: "https://anestesi.umpku.ac.id/"
  },
  {
    id: 10,
    title: "Website Resmi Program Studi S1 Gizi UMPKU",
    slug: "gizi-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Gizi Universitas Muhammadiyah PKU Surakarta (gizi.umpku.ac.id) yang menampilkan profil prodi, struktur organisasi, tenaga pengajar, kurikulum, dan informasi akademik.\n\nKunjungi proyek langsung: https://gizi.umpku.ac.id/",
    image_url: "/assets/projects/gizi.png",
    author: "TubaTechno",
    seo_title: "S1 Gizi UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Gizi UMPKU Surakarta dengan informasi akademik, dosen, dan fasilitas laboratorium.",
    seo_keywords: "gizi umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-19T09:00:00.000Z",
    created_at: "2026-09-19T09:00:00.000Z",
    views: 52,
    project_url: "https://gizi.umpku.ac.id/"
  },
  {
    id: 11,
    title: "Website Resmi Program Studi D3 Keperawatan UMPKU",
    slug: "d3-keperawatan-umpku",
    content: "Pengembangan portal resmi Program Studi D3 Keperawatan Universitas Muhammadiyah PKU Surakarta (d3keperawatan.umpku.ac.id) dengan arsitektur web ringan dan informasi akademik terstruktur.\n\nKunjungi proyek langsung: https://d3keperawatan.umpku.ac.id/",
    image_url: "/assets/projects/d3keperawatan.png",
    author: "TubaTechno",
    seo_title: "D3 Keperawatan UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi D3 Keperawatan UMPKU Surakarta untuk informasi akademik, akreditasi, dan layanan mahasiswa.",
    seo_keywords: "d3 keperawatan umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-16T09:00:00.000Z",
    created_at: "2026-09-16T09:00:00.000Z",
    views: 49,
    project_url: "https://d3keperawatan.umpku.ac.id/"
  },
  {
    id: 12,
    title: "Website Resmi Program Studi D4 Elektromedis UMPKU",
    slug: "elektromedis-umpku",
    content: "Pengembangan portal resmi Program Studi D4 Elektromedis Universitas Muhammadiyah PKU Surakarta (elektromedis.umpku.ac.id) yang menyajikan informasi akademik, laboratorium, dan profil lulusan.\n\nKunjungi proyek langsung: https://elektromedis.umpku.ac.id/",
    image_url: "/assets/projects/elektromedis.png",
    author: "TubaTechno",
    seo_title: "D4 Elektromedis UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi D4 Elektromedis UMPKU Surakarta dengan informasi kurikulum, dosen, dan fasilitas.",
    seo_keywords: "elektromedis umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-13T09:00:00.000Z",
    created_at: "2026-09-13T09:00:00.000Z",
    views: 47,
    project_url: "https://elektromedis.umpku.ac.id/"
  },
  {
    id: 13,
    title: "Website Resmi Program Studi S1 Hukum UMPKU",
    slug: "hukum-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Hukum Universitas Muhammadiyah PKU Surakarta (hukum.umpku.ac.id) dengan desain editorial modern untuk memudahkan akses informasi akademik dan profil program studi.\n\nKunjungi proyek langsung: https://hukum.umpku.ac.id/",
    image_url: "/assets/projects/hukum.png",
    author: "TubaTechno",
    seo_title: "S1 Hukum UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Hukum UMPKU Surakarta yang menyajikan profil, kurikulum, dan layanan akademik.",
    seo_keywords: "hukum umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-10T09:00:00.000Z",
    created_at: "2026-09-10T09:00:00.000Z",
    views: 45,
    project_url: "https://hukum.umpku.ac.id/"
  },
  {
    id: 14,
    title: "Website Resmi Program Studi S1 Manajemen UMPKU",
    slug: "manajemen-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Manajemen Universitas Muhammadiyah PKU Surakarta (manajemen.umpku.ac.id) yang memuat profil prodi, struktur organisasi, kurikulum, dan informasi perkuliahan.\n\nKunjungi proyek langsung: https://manajemen.umpku.ac.id/",
    image_url: "/assets/projects/manajemen.png",
    author: "TubaTechno",
    seo_title: "S1 Manajemen UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Manajemen UMPKU Surakarta dengan informasi akademik, kurikulum, dan dosen.",
    seo_keywords: "manajemen umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-07T09:00:00.000Z",
    created_at: "2026-09-07T09:00:00.000Z",
    views: 44,
    project_url: "https://manajemen.umpku.ac.id/"
  },
  {
    id: 15,
    title: "Website Resmi Program Studi S1 Psikologi UMPKU",
    slug: "psikologi-umpku",
    content: "Pengembangan portal resmi Program Studi S1 Psikologi Universitas Muhammadiyah PKU Surakarta (psikologi.umpku.ac.id) dengan tampilan responsif, bersih, dan terstruktur.\n\nKunjungi proyek langsung: https://psikologi.umpku.ac.id/",
    image_url: "/assets/projects/psikologi.png",
    author: "TubaTechno",
    seo_title: "S1 Psikologi UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Program Studi S1 Psikologi UMPKU Surakarta dengan informasi profil, kurikulum, dan kegiatan akademik.",
    seo_keywords: "psikologi umpku, website kampus, portal akademik, tubatechno",
    status: "published",
    published_at: "2026-09-04T09:00:00.000Z",
    created_at: "2026-09-04T09:00:00.000Z",
    views: 42,
    project_url: "https://psikologi.umpku.ac.id/"
  },
  {
    id: 16,
    title: "Website Resmi Fakultas Sains dan Teknologi (FST) UMPKU",
    slug: "fst-umpku",
    content: "Pengembangan portal resmi Fakultas Sains dan Teknologi Universitas Muhammadiyah PKU Surakarta (fst.umpku.ac.id) sebagai pusat informasi fakultas, program studi di bawah naungan FST, riset, dan layanan akademik.\n\nKunjungi proyek langsung: https://fst.umpku.ac.id/",
    image_url: "/assets/projects/fst.png",
    author: "TubaTechno",
    seo_title: "FST UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Fakultas Sains dan Teknologi Universitas Muhammadiyah PKU Surakarta.",
    seo_keywords: "fst umpku, fakultas sains teknologi, website kampus, tubatechno",
    status: "published",
    published_at: "2026-09-01T09:00:00.000Z",
    created_at: "2026-09-01T09:00:00.000Z",
    views: 53,
    project_url: "https://fst.umpku.ac.id/"
  },
  {
    id: 17,
    title: "Website Resmi Fakultas Ekonomi, Sosial dan Humaniora (FESH) UMPKU",
    slug: "fesh-umpku",
    content: "Pengembangan portal resmi Fakultas Ekonomi, Sosial dan Humaniora Universitas Muhammadiyah PKU Surakarta (fesh.umpku.ac.id) untuk mengintegrasikan informasi fakultas, program studi, dan berita akademik.\n\nKunjungi proyek langsung: https://fesh.umpku.ac.id/",
    image_url: "/assets/projects/fesh.png",
    author: "TubaTechno",
    seo_title: "FESH UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Fakultas Ekonomi, Sosial dan Humaniora Universitas Muhammadiyah PKU Surakarta.",
    seo_keywords: "fesh umpku, fakultas ekonomi sosial humaniora, website kampus, tubatechno",
    status: "published",
    published_at: "2026-08-29T09:00:00.000Z",
    created_at: "2026-08-29T09:00:00.000Z",
    views: 50,
    project_url: "https://fesh.umpku.ac.id/"
  },
  {
    id: 18,
    title: "Website Resmi Fakultas Ilmu Kesehatan (FIK) UMPKU",
    slug: "fik-umpku",
    content: "Pengembangan portal resmi Fakultas Ilmu Kesehatan Universitas Muhammadiyah PKU Surakarta (fik.umpku.ac.id) sebagai pusat informasi akademik, program studi kesehatan, dosen, dan publikasi fakultas.\n\nKunjungi proyek langsung: https://fik.umpku.ac.id/",
    image_url: "/assets/projects/fik.png",
    author: "TubaTechno",
    seo_title: "FIK UMPKU | Studi Kasus TubaTechno",
    seo_description: "Portal resmi Fakultas Ilmu Kesehatan Universitas Muhammadiyah PKU Surakarta.",
    seo_keywords: "fik umpku, fakultas ilmu kesehatan, website kampus, tubatechno",
    status: "published",
    published_at: "2026-08-26T09:00:00.000Z",
    created_at: "2026-08-26T09:00:00.000Z",
    views: 57,
    project_url: "https://fik.umpku.ac.id/"
  },
  {
    id: 19,
    title: "Backend & Panel Admin SIM Ormawa UMPKU",
    slug: "admin-ormawa-umpku",
    content: "Pengembangan sistem backend dan panel administrasi SIM Ormawa UMPKU (admin-ormawa.umpku.ac.id) yang menjadi pusat pengelolaan data, verifikasi berkas, manajemen akun pengurus, dan kontrol operasional dari portal utama ormawa.umpku.ac.id.\n\nDirancang agar aman, cepat, dan mudah digunakan oleh admin kemahasiswaan maupun pengurus organisasi dalam memantau seluruh alur pengajuan kegiatan secara terpusat.\n\nPanel backend: https://admin-ormawa.umpku.ac.id/\nPortal utama: https://ormawa.umpku.ac.id",
    image_url: "/assets/projects/admin-ormawa.png",
    author: "TubaTechno",
    seo_title: "Backend SIM Ormawa UMPKU | Studi Kasus TubaTechno",
    seo_description: "Sistem backend dan panel administrasi terpusat untuk mengelola data, verifikasi berkas, dan operasional SIM Ormawa UMPKU.",
    seo_keywords: "admin ormawa, backend sim ormawa, umpku, panel admin, tubatechno",
    status: "published",
    published_at: "2026-12-11T09:00:00.000Z",
    created_at: "2026-12-11T09:00:00.000Z",
    views: 118,
    project_url: "https://admin-ormawa.umpku.ac.id/"
  }
];

export interface StaticTestimonial {
  id: number;
  name: string;
  title: string;
  content: string;
  avatar: string;
  rating: number;
  approved?: number;
  created_at: string;
}

export const staticTestimonials: StaticTestimonial[] = [
  {
    id: 1,
    name: "Dr. H. Ahmad Fauzi",
    title: "Ketua Koperasi Mitra Surakarta",
    content: "Layanan web development TubaTechno sangat responsif. Web kustom kami membantu digitalisasi transaksi koperasi dengan sangat cepat dan mudah dipahami anggota.",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=AhmadFauzi",
    rating: 5,
    approved: 1,
    created_at: "2026-07-07T07:00:13.000Z"
  },
  {
    id: 3,
    name: "Budi Prasetyo, M.T.",
    title: "Direktur PT Tekno Inovasi",
    content: "Desain UI/UX aplikasi mobile yang dibuat sangat modern dan elegan. Pengguna kami sangat menyukai navigasinya yang intuitif dan estetik.",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=BudiPrasetyo",
    rating: 5,
    approved: 1,
    created_at: "2026-07-07T07:00:13.000Z"
  },
  {
    id: 12,
    name: "ZAIM",
    title: "CEO",
    content: "MANTAP BETUL SANGAT KEREN DAN RESPONSIF, SANGAT GEN Z ABLE SEKALI, PENGERJAANNYA CEPAT DAN TERSTRUKTUR",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=ZAIM",
    rating: 5,
    approved: 1,
    created_at: "2026-07-07T13:24:55.000Z"
  },
  {
    id: 13,
    name: "Khumaidi",
    title: "BOS KATUL",
    content: "Pelayanan luar biasa, tim yang kompeten, dan hasil kerja yang sangat memuaskan. TubaTechno adalah mitra terbaik untuk segala kebutuhan inovasi digital. Sangat puas dengan hasilnya!",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Khumaidi",
    rating: 4,
    approved: 1,
    created_at: "2026-07-07T13:33:05.000Z"
  },
  {
    id: 14,
    name: "SUSI",
    title: "SEKRETARIS JENDERAL",
    content: "OMAIGATTT SOO GOOD BANGETTT PRODUCTNYA, PENGERJAAN CEPAT UI MANTAP DAN EXPERIENCE YANG DIDAPET SERUU BANGETTT",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=SUSI",
    rating: 4,
    approved: 1,
    created_at: "2026-07-07T13:38:11.000Z"
  },
  {
    id: 15,
    name: "Muhammad Hanif Prabowo",
    title: "CEO MF.KONVEKSI",
    content: "Keren dan sangat membantu untuk digitalisasi sistem bisnis dan operasional kami.",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=MuhammadHanifPrabowo",
    rating: 5,
    approved: 1,
    created_at: "2026-07-07T14:24:48.000Z"
  }
];

export interface StaticPricingPackage {
  id: number;
  name: string;
  price: string;
  original_price: string;
  period: string;
  billing_type: "monthly" | "annual" | "lifetime";
  features: string[];
  is_popular: number | boolean;
}

export const staticPricingPackages: StaticPricingPackage[] = [
  {
    id: 1,
    name: "Starter",
    price: "Rp199.000",
    original_price: "",
    period: "/bulan",
    billing_type: "monthly",
    features: [
      "Website / Landing Page Siap Pakai",
      "1 Admin Dashboard",
      "Cloud Hosting & SSL Gratis",
      "Backup Data Berkala",
      "Update Keamanan & Support",
    ],
    is_popular: 0,
  },
  {
    id: 2,
    name: "Business",
    price: "Rp499.000",
    original_price: "Rp650.000",
    period: "/bulan",
    billing_type: "monthly",
    features: [
      "Website & Sistem Informasi Bisnis",
      "Multi Admin & Role Access",
      "Domain .com / .id Gratis",
      "Cloud Hosting NVMe & SSL",
      "Backup Harian & API Ready",
      "Prioritas Support",
    ],
    is_popular: 1,
  },
  {
    id: 3,
    name: "Enterprise",
    price: "Custom",
    original_price: "",
    period: "",
    billing_type: "monthly",
    features: [
      "Unlimited User & Cabang",
      "Dedicated Server / VPS",
      "Fitur & Modul Kustom",
      "Integrasi API / Payment Gateway",
      "Training Tim & Dokumentasi",
      "SLA Support 24/7",
    ],
    is_popular: 0,
  },
  {
    id: 7,
    name: "Starter",
    price: "Rp1.990.000",
    original_price: "Rp2.388.000",
    period: "/tahun",
    billing_type: "annual",
    features: [
      "Website / Landing Page Siap Pakai",
      "1 Admin Dashboard",
      "Domain .com Gratis Tahun Pertama",
      "Cloud Hosting & SSL Gratis",
      "Backup Berkala & Support",
    ],
    is_popular: 0,
  },
  {
    id: 8,
    name: "Business",
    price: "Rp4.990.000",
    original_price: "Rp5.988.000",
    period: "/tahun",
    billing_type: "annual",
    features: [
      "Website & Sistem Informasi Bisnis",
      "Multi Admin & Role Access",
      "Domain .com / .id Gratis",
      "Cloud Hosting NVMe & SSL",
      "Backup Harian & API Ready",
      "Prioritas Support",
    ],
    is_popular: 1,
  },
  {
    id: 9,
    name: "Enterprise",
    price: "Custom",
    original_price: "",
    period: "",
    billing_type: "annual",
    features: [
      "Unlimited User & Cabang",
      "Private Cloud / Dedicated Server",
      "Integrasi Sistem Kustom",
      "Audit Keamanan & Maintenance",
      "SLA Uptime 99.9%",
    ],
    is_popular: 0,
  },
  {
    id: 4,
    name: "Landing Page",
    price: "Rp2.500.000",
    original_price: "",
    period: "/sekali bayar",
    billing_type: "lifetime",
    features: [
      "Desain Kustom Responsif",
      "Full Source Code",
      "Gratis Domain .com & SSL (1 Thn)",
      "SEO On-Page Dasar",
      "Garansi & Support 3 Bulan",
    ],
    is_popular: 0,
  },
  {
    id: 5,
    name: "Website & Sistem",
    price: "Rp7.500.000",
    original_price: "",
    period: "/sekali bayar",
    billing_type: "lifetime",
    features: [
      "Full Source Code (100% Milik Klien)",
      "Dashboard Admin & Database Kustom",
      "Desain UI/UX Editorial Modern",
      "Instalasi Server & Dokumentasi",
      "Garansi & Support 6 Bulan",
    ],
    is_popular: 1,
  },
  {
    id: 6,
    name: "Custom Enterprise",
    price: "Custom",
    original_price: "",
    period: "/proyek",
    billing_type: "lifetime",
    features: [
      "Arsitektur Web / Mobile Skala Besar",
      "Integrasi API, AI & IoT",
      "Full IP & Source Code Ownership",
      "Training Tim & Handover Lengkap",
      "SLA Maintenance Jangka Panjang",
    ],
    is_popular: 0,
  },
];
