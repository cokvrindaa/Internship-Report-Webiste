/**
 * Data konten halaman Project Preview untuk setiap proyek studi kasus (Lummora Villa, Sepatu Store, & Koskosan Ngekos).
 * Menyimpan aset gambar mockup hero, pernyataan pengantar, URL live opsional,
 * diagram alur arsitektur MVC opsional, galeri preview, serta registry routing berbasis path.
 */
import koskosanHeroLaptop from '../assets/koskosan-hero-laptop.jpg';
import koskosanHeroMobile from '../assets/koskosan-hero-mobile.jpg';
import koskosanHeroTablet from '../assets/koskosan-hero-tablet.jpg';
import lummoraHeroDashboard from '../assets/lummora-hero-dashboard.png';
import lummoraHeroLanding from '../assets/lummora-hero-landing.png';
import lummoraHeroMobile from '../assets/lummora-hero-mobile.png';
import lummoraMvcBlade from '../assets/lummora-mvc-blade.png';
import lummoraMvcController from '../assets/lummora-mvc-controller.png';
import lummoraMvcModel from '../assets/lummora-mvc-model.png';
import lummoraMvcRoute from '../assets/lummora-mvc-route.png';
import lummoraSsAdvantages from '../assets/lummora-ss-advantages.jpg';
import lummoraSsDashboard from '../assets/lummora-ss-dashboard.png';
import lummoraSsFacilities from '../assets/lummora-ss-facilities.jpg';
import lummoraSsFaq from '../assets/lummora-ss-faq.png';
import lummoraSsHero from '../assets/lummora-ss-hero.jpg';
import lummoraSsHistory from '../assets/lummora-ss-history.jpg';
import lummoraSsRooms from '../assets/lummora-ss-rooms.jpg';
import lummoraSsServices from '../assets/lummora-ss-services.jpg';
import lummoraSsTestimonials from '../assets/lummora-ss-testimonials.png';
import sepatuHeroLaptop from '../assets/sepatu-hero-laptop.jpg';
import sepatuHeroMobile from '../assets/sepatu-hero-mobile.jpg';
import sepatuHeroTablet from '../assets/sepatu-hero-tablet.jpg';

// Struktur data satu langkah pada diagram How It Works (pola arsitektur MVC)
export interface MvcStepItem {
  stepNumber: string;
  roleLabel: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

// Struktur satu item foto/screenshot di section ProjectGallerySection
export interface ProjectGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  // Mode penyesuaian gambar di kartu galeri (default 'cover'; 'contain' mencegah terpotongnya teks UI)
  fit?: 'cover' | 'contain';
  // Warna latar khusus di belakang gambar agar menyatu mulus saat memakai mode 'contain'
  bgColor?: string;
}

// Struktur data slot gambar mockup hero dengan kelas crop opsional per proyek
export interface ProjectHeroImage {
  src: string;
  alt: string;
  imageClassName?: string;
}

// Struktur utama halaman preview proyek
export interface ProjectPreviewData {
  slug: string;
  badge?: string;
  titleTop: string;
  titleBottom: string;
  heroImages: {
    landing: ProjectHeroImage;
    dashboard: ProjectHeroImage;
    mobile: ProjectHeroImage;
  };
  introStatement: string;
  liveUrl?: string;
  mvcBadge?: string;
  mvcHeading?: string;
  mvcSubtitle?: string;
  mvcPatternLabel?: string;
  mvcSteps?: MvcStepItem[];
  galleryRow1: ProjectGalleryItem[];
  galleryRow2: ProjectGalleryItem[];
}

// Objek data lengkap halaman preview Lummora Villa (Laravel 13 + Filament 5)
export const LUMMORA_PREVIEW_DATA: ProjectPreviewData = {
  slug: 'lummora-villa',
  badge: 'Main Project',
  titleTop: 'Lummora',
  titleBottom: 'Villa',
  heroImages: {
    landing: {
      src: lummoraHeroLanding,
      alt: 'Lummora Villa minimalist landing page displayed on a laptop mockup',
      imageClassName:
        'pointer-events-none absolute top-[-18.83%] left-[-13.92%] h-[142.62%] w-[128.09%] max-w-none transition-transform duration-700 ease-out group-hover:scale-[1.03]',
    },
    dashboard: {
      src: lummoraHeroDashboard,
      alt: 'Lummora Villa Filament 5 admin dashboard displayed on a laptop mockup',
      imageClassName:
        'pointer-events-none absolute top-[-0.01%] left-[-9.87%] h-full w-[114.29%] max-w-none transition-transform duration-700 ease-out group-hover:scale-[1.03]',
    },
    mobile: {
      src: lummoraHeroMobile,
      alt: 'Lummora Villa mobile room availability preview held in hand',
      imageClassName:
        'pointer-events-none absolute top-[-31.98%] left-[-44.91%] h-[155.37%] w-[165.62%] max-w-none transition-transform duration-700 ease-out group-hover:scale-[1.03]',
    },
  },
  introStatement:
    '[Website landing page yang menampilkan informasi vila seperti layanan, fasilitas, kelebihan, kamar yang tersedia, hingga sejarah dengan desain minimalis serta integrasi teknologi Laravel 13 dan Filament 5]',
  liveUrl: 'https://lummora.sgp.dom.my.id/',
  mvcBadge: 'MVC ARCHITECTURE',
  mvcHeading: 'How It Works.',
  mvcSubtitle:
    'Pada proyek ini, arsitektur MVC (Model–View–Controller) diterapkan untuk memisahkan pengolahan data (Model), penghubung data dengan antarmuka serta logika (Controller), dan tampilan antarmuka (View) agar kode lebih terstruktur serta mudah dikembangkan.',
  mvcPatternLabel: 'Laravel · MVC Pattern',
  mvcSteps: [
    {
      stepNumber: '01',
      roleLabel: 'ROUTE',
      title: 'Route & Permintaan Pengguna',
      description:
        'Ketika pengguna mengakses alamat URL melalui route, permintaan diteruskan ke controller untuk mengambil data dari database melalui model menggunakan Eloquent ORM, kemudian data tersebut dikirimkan ke tampilan front-end (Blade).',
      image: lummoraMvcRoute,
      imageAlt: 'Gambar 3.25 Contoh kode Route pada proyek Lummora Villa',
    },
    {
      stepNumber: '02',
      roleLabel: 'CONTROLLER',
      title: 'Controller (LandingController)',
      description:
        'Data yang sudah disimpan dalam database akan ditampilkan ke front-end melalui perantara yang disebut controller.',
      image: lummoraMvcController,
      imageAlt: 'Gambar 3.24 Contoh kode Controller pada proyek Lummora Villa',
    },
    {
      stepNumber: '03',
      roleLabel: 'MODEL',
      title: 'Model & Migrasi Database',
      description:
        'Pada tahap pengembangan back-end, fitur migration digunakan untuk membuat struktur tabel database langsung melalui baris kode, sedangkan model berperan menghubungkan tabel tersebut dengan logika program.',
      image: lummoraMvcModel,
      imageAlt: 'Gambar 3.18 Kode model Kamar pada proyek Lummora Villa',
    },
    {
      stepNumber: '04',
      roleLabel: 'VIEW',
      title: 'Tampilan Front-End (Blade)',
      description:
        'Struktur tampilan setiap section diimplementasikan berdasarkan referensi tampilan yang telah dikumpulkan ke dalam template Blade agar komponen halaman seperti daftar kamar, fasilitas, harga, dan informasi vila tersusun rapi serta siap dihubungkan dengan data dinamis dari database pada tahap back-end.',
      image: lummoraMvcBlade,
      imageAlt: 'Gambar 3.13 Contoh kode Blade pada proyek Lummora Villa',
    },
  ],
  galleryRow1: [
    {
      id: 'gallery-r1-1',
      src: lummoraSsHero,
      alt: 'Tampilan Hero landing page Lummora Private Villa & Resort (SANCTUARY)',
      caption: 'Lummora Villa · Halaman Utama (Hero)',
      fit: 'cover',
    },
    {
      id: 'gallery-r1-2',
      src: lummoraSsServices,
      alt: 'Section layanan eksklusif Pengalaman yang Tak Terlupakan di Lummora Villa',
      caption: 'Lummora Villa · Layanan & Pengalaman',
      fit: 'contain',
      bgColor: '#f5f2eb',
    },
    {
      id: 'gallery-r1-3',
      src: lummoraSsFacilities,
      alt: 'Carousel fasilitas eksklusif Executive Lounge & Garden Lounge Lummora Villa',
      caption: 'Lummora Villa · Fasilitas Eksklusif',
      fit: 'contain',
      bgColor: '#3c2b23',
    },
    {
      id: 'gallery-r1-4',
      src: lummoraSsAdvantages,
      alt: 'Section keunggulan Alasan untuk Memilih Kami pada website Lummora Villa',
      caption: 'Lummora Villa · Keunggulan Villa',
      fit: 'contain',
      bgColor: '#f5f2eb',
    },
    {
      id: 'gallery-r1-5',
      src: lummoraSsRooms,
      alt: 'Daftar katalog Kamar & Villa Tersedia lengkap dengan harga dan status Lummora Villa',
      caption: 'Lummora Villa · Katalog Kamar & Villa',
      fit: 'contain',
      bgColor: '#f5f2eb',
    },
  ],
  galleryRow2: [
    {
      id: 'gallery-r2-1',
      src: lummoraSsDashboard,
      alt: 'Panel admin Filament 5 Lummora Villa menampilkan ringkasan kamar dan grafik',
      caption: 'Lummora Villa · Filament 5 Admin Dashboard',
      fit: 'contain',
      bgColor: '#09090b',
    },
    {
      id: 'gallery-r2-2',
      src: lummoraSsHistory,
      alt: 'Section timeline sejarah perjalanan Lummora Villa sejak 2005 hingga sekarang',
      caption: 'Lummora Villa · Sejarah & Perjalanan',
      fit: 'contain',
      bgColor: '#55674d',
    },
    {
      id: 'gallery-r2-3',
      src: lummoraSsTestimonials,
      alt: 'Section testimoni dan rating ulasan tamu Lummora Villa',
      caption: 'Lummora Villa · Ulasan & Testimoni Tamu',
      fit: 'contain',
      bgColor: '#ebe6dd',
    },
    {
      id: 'gallery-r2-4',
      src: lummoraSsFaq,
      alt: 'Section FAQ Pertanyaan Umum dengan akordeon dan tombol Chat WhatsApp',
      caption: 'Lummora Villa · Pertanyaan Umum (FAQ)',
      fit: 'contain',
      bgColor: '#ebe6dd',
    },
  ],
};

// Objek data lengkap halaman preview Sepatu Store (Laravel + Filament E-Commerce)
export const SEPATU_STORE_PREVIEW_DATA: ProjectPreviewData = {
  slug: 'sepatu-store',
  titleTop: 'Sepatu',
  titleBottom: 'Store',
  heroImages: {
    landing: {
      src: sepatuHeroLaptop,
      alt: 'Tampilan halaman beranda Sepatu Store pada mockup laptop MacBook Pro',
    },
    dashboard: {
      src: sepatuHeroTablet,
      alt: 'Halaman detail produk dan pemilihan ukuran EU Sepatu Store pada mockup tablet',
    },
    mobile: {
      src: sepatuHeroMobile,
      alt: 'Halaman form checkout dan ringkasan total Sepatu Store pada mockup iPhone',
    },
  },
  introStatement:
    '[Platform e-commerce penjualan sepatu sneakers yang menampilkan katalog produk unggulan, pemilihan ukuran EU secara interaktif, alur checkout dan pelacakan pesanan berbasis Laravel serta panel admin Filament]',
  galleryRow1: [
    {
      id: 'sepatu-gallery-r1-1',
      src: sepatuHeroLaptop,
      alt: 'Sepatu Store homepage hero & featured categories di laptop',
      caption: 'Sepatu Store · Beranda & Hero Banner',
    },
    {
      id: 'sepatu-gallery-r1-2',
      src: sepatuHeroTablet,
      alt: 'Sepatu Store halaman detail sepatu Kobe III Low Protro di tablet',
      caption: 'Sepatu Store · Detail Produk & Ukuran EU',
    },
    {
      id: 'sepatu-gallery-r1-3',
      src: sepatuHeroMobile,
      alt: 'Sepatu Store halaman form checkout mobile',
      caption: 'Sepatu Store · Checkout & Grand Total',
    },
    {
      id: 'sepatu-gallery-r1-4',
      src: sepatuHeroLaptop,
      alt: 'Sepatu Store navigasi katalog dan pencarian sneakers',
      caption: 'Sepatu Store · Navigasi & Pencarian',
    },
  ],
  galleryRow2: [
    {
      id: 'sepatu-gallery-r2-1',
      src: sepatuHeroMobile,
      alt: 'Sepatu Store pengalaman checkout responsif pada perangkat seluler',
      caption: 'Sepatu Store · Mobile Order Flow',
    },
    {
      id: 'sepatu-gallery-r2-2',
      src: sepatuHeroLaptop,
      alt: 'Sepatu Store etalase kategori pilihan dan CTA koleksi',
      caption: 'Sepatu Store · Etalase Kategori',
    },
    {
      id: 'sepatu-gallery-r2-3',
      src: sepatuHeroTablet,
      alt: 'Sepatu Store galeri gambar sepatu multi-sudut pandang',
      caption: 'Sepatu Store · Galeri Foto Produk',
    },
    {
      id: 'sepatu-gallery-r2-4',
      src: sepatuHeroMobile,
      alt: 'Sepatu Store kalkulasi total belanja real-time pada checkout',
      caption: 'Sepatu Store · Ringkasan Transaksi',
    },
  ],
};

// Objek data lengkap halaman preview Koskosan / Ngekos (Laravel + Filament Property Booking)
export const KOSKOSAN_PREVIEW_DATA: ProjectPreviewData = {
  slug: 'koskosan',
  titleTop: 'Koskosan',
  titleBottom: 'Ngekos',
  heroImages: {
    landing: {
      src: koskosanHeroLaptop,
      alt: 'Tampilan halaman beranda dan kategori Ngekos pada mockup laptop',
    },
    dashboard: {
      src: koskosanHeroTablet,
      alt: 'Halaman formulir pemesanan Customer Information & Book Now Koskosan pada mockup tablet',
    },
    mobile: {
      src: koskosanHeroMobile,
      alt: 'Halaman detail kamar Paviliun Asri Dago pada mockup ponsel',
    },
  },
  introStatement:
    '[Platform pencarian dan pemesanan kos-kosan (Ngekos) yang menampilkan filter hunian berdasarkan kota dan kategori, halaman detail kamar lengkap dengan rating ulasan, serta formulir pemesanan dan kalkulasi biaya sewa bulanan berbasis Laravel dan Filament]',
  galleryRow1: [
    {
      id: 'koskosan-gallery-r1-1',
      src: koskosanHeroLaptop,
      alt: 'Ngekos homepage hero Find Your Ideal & Cozy Living Space serta daftar kategori di laptop',
      caption: 'Koskosan Ngekos · Beranda & Kategori Hunian',
    },
    {
      id: 'koskosan-gallery-r1-2',
      src: koskosanHeroMobile,
      alt: 'Halaman detail kamar kos Paviliun Asri Dago dengan rating dan harga bulanan di ponsel',
      caption: 'Koskosan Ngekos · Detail Kamar & Fasilitas',
    },
    {
      id: 'koskosan-gallery-r1-3',
      src: koskosanHeroTablet,
      alt: 'Formulir Customer Information untuk durasi sewa, tanggal masuk, dan tombol Book Now di tablet',
      caption: 'Koskosan Ngekos · Formulir Pemesanan Kamar',
    },
    {
      id: 'koskosan-gallery-r1-4',
      src: koskosanHeroLaptop,
      alt: 'Fitur pencarian nama kos, pilihan kota, dan filter kategori pada beranda Ngekos',
      caption: 'Koskosan Ngekos · Pencarian & Filter Lokasi',
    },
  ],
  galleryRow2: [
    {
      id: 'koskosan-gallery-r2-1',
      src: koskosanHeroTablet,
      alt: 'Ringkasan biaya sewa Grand Total per bulan dan konfirmasi booking pada layar tablet',
      caption: 'Koskosan Ngekos · Ringkasan Booking & Biaya Sewa',
    },
    {
      id: 'koskosan-gallery-r2-2',
      src: koskosanHeroMobile,
      alt: 'Tampilan mobile detail Paviliun Asri Dago lengkap dengan deskripsi About The Kos',
      caption: 'Koskosan Ngekos · Pengalaman Mobile Detail Kos',
    },
    {
      id: 'koskosan-gallery-r2-3',
      src: koskosanHeroLaptop,
      alt: 'Etalase kategori Flats, Apartments, Hotels, Villas, hingga Studio Room pada Ngekos',
      caption: 'Koskosan Ngekos · Etalase Kategori Properti',
    },
    {
      id: 'koskosan-gallery-r2-4',
      src: koskosanHeroTablet,
      alt: 'Pilihan durasi sewa bulanan dan moving date pada halaman pemesanan Ngekos',
      caption: 'Koskosan Ngekos · Penjadwalan Tanggal Masuk',
    },
  ],
};

// Registry rute Project Preview berbasis URL path untuk lookup dinamis di router aplikasi
export const PROJECT_PREVIEWS_BY_PATH: Record<string, ProjectPreviewData> = {
  '/projects/lummora-villa': LUMMORA_PREVIEW_DATA,
  '/projects/sepatu-store': SEPATU_STORE_PREVIEW_DATA,
  '/projects/koskosan': KOSKOSAN_PREVIEW_DATA,
};
