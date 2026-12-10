/**
 * Data statis utama untuk halaman beranda Portofolio & Laporan PKL.
 * Berisi daftar menu navigasi, produk dan layanan Red System (Bab 2.5 laporan PKL),
 * daftar keahlian (skills), tools yang digunakan, serta daftar proyek pilihan.
 */
import koskosanHeroLaptop from "../assets/koskosan-hero-laptop.jpg";
import lummoraHeroMobile from "../assets/lummora-hero-mobile.png";
import redsystemAkunta from "../assets/redsystem-akunta.png";
import redsystemForstaff from "../assets/redsystem-forstaff.png";
import redsystemGtpos from "../assets/redsystem-gtpos.jpg";
import redsystemWebPortfolio from "../assets/redsystem-web-portfolio.png";
import sepatuHeroLaptop from "../assets/sepatu-hero-laptop.jpg";

// Struktur satu item tautan navigasi pada drawer menu
export interface NavLinkItem {
  label: string;
  href: string;
}

// Daftar tautan section yang ditampilkan pada menu hamburger
export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home" },
  { label: "Company", href: "#company" },
  { label: "Service", href: "#service" },
  { label: "Skills", href: "#skills" },
  { label: "Tools", href: "#tools" },
  { label: "Works", href: "#works" },
  { label: "Quote", href: "#quote" },
];

// Struktur satu item produk/jasa Red System untuk carousel CompanyServicesSection
export interface ServiceSlideItem {
  id: string;
  badge: string;
  sectionTag: string;
  image: string;
  imageAlt: string;
  title: string;
  caption: string;
}

// Daftar 4 produk & jasa Red System berdasarkan Bab 2.5 Laporan PKL
export const SERVICE_SLIDES: ServiceSlideItem[] = [
  {
    id: "web-development",
    badge: "WEBSITE DEVELOPMENT",
    sectionTag: "2.5.1 · Jasa Pembuatan Website",
    image: redsystemWebPortfolio,
    imageAlt:
      "Portofolio jasa pembuatan website Red System — My Kind of Beauty, Lingkar Medika, Diamond Journey Travel",
    title: "Jasa Pembuatan Website",
    caption:
      "Red System menawarkan layanan pengembangan website premium yang disesuaikan dengan kebutuhan bisnis, dilengkapi fitur spesifik serta teknologi dan framework modern.",
  },
  {
    id: "forstaff",
    badge: "DIGITAL PLATFORM · FORSTAFF",
    sectionTag: "2.5.2 · Platform Digital",
    image: redsystemForstaff,
    imageAlt: "Tampilan dashboard HRD platform digital Forstaff",
    title: "Forstaff — Platform HR Digital",
    caption:
      "Forstaff adalah platform HR digital serba ada yang menyederhanakan perjalanan tenaga kerja dari onboarding hingga offboarding, lengkap dengan presensi pengenalan wajah dan analitik KPI.",
  },
  {
    id: "akunta",
    badge: "DIGITAL PLATFORM · AKUNTA",
    sectionTag: "2.5.2 · Platform Digital",
    image: redsystemAkunta,
    imageAlt: "Tampilan dashboard akuntansi platform digital Akunta",
    title: "Akunta — Perangkat Lunak Akuntansi",
    caption:
      "Akunta adalah perangkat lunak akuntansi andal dan ramah pengguna untuk kendali penuh manajemen keuangan perusahaan melalui pelaporan yang akurat dan real-time.",
  },
  {
    id: "gt-pos",
    badge: "DIGITAL PLATFORM · GT-POS",
    sectionTag: "2.5.2 · Platform Digital",
    image: redsystemGtpos,
    imageAlt: "Tampilan dashboard sistem Point of Sale GT-POS",
    title: "GT-POS — Sistem Point of Sale",
    caption:
      "GT-POS adalah sistem Point of Sale yang andal, mudah digunakan, dan fleksibel untuk berbagai bisnis dari toko ritel hingga gerai F&B sesuai kebutuhan operasional.",
  },
];

// Struktur data satu keahlian yang dipelajari selama PKL
export interface SkillItem {
  title: string;
  description: string;
}

// Daftar 3 keahlian utama (Full-Stack, UI/UX Design, dan QA Testing)
export const SKILLS_LIST: SkillItem[] = [
  {
    title: "- Full-Stack Web Development",
    description:
      "Membangun aplikasi web dinamis dari perancangan tampilan front-end (Blade, CSS, JavaScript) hingga pengelolaan back-end, migrasi database MySQL, panel admin CRUD dengan Filament 5, serta penerapan arsitektur MVC di Laravel 13. ",
  },
  {
    title: "- Application Testing ",
    description:
      "Pembina memberikan saya tugas untuk mengecek webiste dengan metode blackbox testing. Ini berguna sebagai kritikan dan saran dari segi pengealaman pengguna dalam pengembangan webiste yang perusahaan sediakan.",
  },
];

// Kunci ikon yang dipetakan ke komponen SVG di ToolsSection
export type ToolIconKey = "laravel" | "frontend" | "editor" | "database" | "deploy";

// Struktur satu item teknologi/tool pada daftar FlowingMenu
export interface ToolItem {
  id: string;
  label: string;
  subtitle: string;
  tags: string[];
  iconKey: ToolIconKey;
}

// Daftar 5 perangkat dan teknologi utama yang digunakan selama PKL di Red System (Bab III)
export const TOOLS_LIST: ToolItem[] = [
  {
    id: "laravel-filament",
    label: "Laravel 13 & Filament 5",
    subtitle: "Framework Back-End MVC & Panel Admin",
    tags: ["Laravel 13", "Filament 5", "Arsitektur MVC", "Panel Admin CRUD"],
    iconKey: "laravel",
  },
  {
    id: "frontend",
    label: "Blade, CSS & JavaScript",
    subtitle: "Tampilan Front-End & Interaktivitas",
    tags: ["Template Blade", "Desain Responsif", "Slider Swiper", "Komponen Modular"],
    iconKey: "frontend",
  },
  {
    id: "vscode-antigravity",
    label: "VS Code & Antigravity",
    subtitle: "Editor Kode & Asisten AI Pengembangan",
    tags: ["Visual Studio Code", "Google Antigravity", "Pengkodean Cepat", "Debugging"],
    iconKey: "editor",
  },
  {
    id: "laragon-mysql",
    label: "Laragon & MySQL",
    subtitle: "Server Lokal & Manajemen Basis Data",
    tags: ["Laragon", "phpMyAdmin", "Migrasi Database", "Konfigurasi .env"],
    iconKey: "database",
  },
  {
    id: "github-hosting-qa",
    label: "GitHub, Hosting & QA",
    subtitle: "Publikasi Website & Uji Coba Aplikasi",
    tags: ["Repositori GitHub", "Deploy Hosting", "Referensi Dribbble", "Testing Forstaff"],
    iconKey: "deploy",
  },
];

// Kategori filter proyek di section Works
export type ProjectFilter = "All" | "Web" | "UI" | "QA";

// Struktur data lengkap satu kartu proyek (termasuk isi modal detail dan rute preview)
export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filter: Exclude<ProjectFilter, "All">;
  tallOnDesktop: boolean;
  year: string;
  badge?: string;
  previewPath?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

// Opsi tab filter yang tampil di pojok kanan atas section Projects
export const PROJECT_FILTERS: ProjectFilter[] = ["All", "Web", "UI", "QA"];

// Daftar proyek PKL dan studi kasus terpilih
export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "lummora-villa",
    title: "LUMMORA © VILLA",
    category: "Full-Stack, Laravel 13 · Filament 5",
    filter: "Web",
    tallOnDesktop: true,
    year: "2026",
    badge: "Main Project",
    previewPath: "/projects/lummora-villa",
    thumbnail: lummoraHeroMobile,
    thumbnailAlt: "Lummora Villa mobile booking interface preview",
    summary:
      "Minimalist luxury villa landing page and admin dashboard built with Laravel 13 and Filament 5, presenting services, facilities, room availability, and booking flows.",
    deliverables: [
      "Public luxury villa showcase & responsive mobile catalog",
      "Filament 5 admin dashboard for rooms, bookings & analytics",
      "Clean Laravel 13 MVC architecture & Eloquent ORM models",
    ],
    stack: ["Laravel 13", "Filament 5", "PHP 8", "MySQL", "Tailwind CSS"],
  },
  {
    id: "sepatu-store",
    title: "SEPATU © STORE",
    category: "Full-Stack, Laravel · Filament · E-Commerce",
    filter: "Web",
    tallOnDesktop: false,
    year: "2026",
    thumbnail: sepatuHeroLaptop,
    thumbnailAlt: "Tampilan halaman utama Sepatu Store pada mockup laptop MacBook Pro",
    previewPath: "/projects/sepatu-store",
    summary:
      "Platform e-commerce sepatu sneakers dengan katalog produk, pemilihan ukuran EU, pemesanan langsung berbasis Laravel, dan panel admin Filament yang terstruktur.",
    deliverables: [
      "Katalog produk, halaman detail sepatu & pemilih ukuran EU",
      "Alur checkout & pengecekan status pesanan pelanggan",
      "Panel admin Filament untuk pengelolaan stok & transaksi",
    ],
    stack: ["Laravel", "Filament", "Tailwind CSS", "MySQL", "Blade"],
  },
  {
    id: "koskosan",
    title: "KOSKOSAN © NGEKOS",
    category: "Full-Stack, Laravel · Filament · Property Booking",
    filter: "Web",
    tallOnDesktop: true,
    year: "2026",
    thumbnail: koskosanHeroLaptop,
    thumbnailAlt:
      "Tampilan halaman utama website pencarian kos-kosan Ngekos pada mockup laptop",
    previewPath: "/projects/koskosan",
    summary:
      "Platform pencarian dan pemesanan kamar kos-kosan (Ngekos) dengan filter berdasarkan kota serta kategori hunian, halaman detail kos lengkap dengan ulasan tamu, hingga formulir pemesanan dan perhitungan biaya sewa otomatis.",
    deliverables: [
      "Halaman beranda pencarian & jelajah kategori kos (Flats, Apartments, Villas, Studio)",
      "Halaman detail kamar kos lengkap dengan galeri, fasilitas & rating tamu",
      "Formulir pemesanan kamar dengan durasi sewa & tanggal masuk otomatis",
    ],
    stack: ["Laravel", "Filament", "Tailwind CSS", "MySQL", "Blade"],
  },
];
