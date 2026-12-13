/**
 * Data konten halaman Project Preview untuk setiap proyek studi kasus (Lummora Villa, Sepatu Store, & Koskosan Ngekos).
 * Menyimpan aset gambar mockup hero, pernyataan pengantar, URL live opsional,
 * bab penjelasan teknis opsional (Integrasi Front-End, Back-End, Integrasi Filament),
 * galeri preview, serta registry routing berbasis path.
 */
import koskosanHeroLaptop from '../assets/koskosan-hero-laptop.jpg';
import koskosanHeroMobile from '../assets/koskosan-hero-mobile.jpg';
import koskosanHeroTablet from '../assets/koskosan-hero-tablet.jpg';
import lummoraBeMigration from '../assets/lummora-be-migration.png';
import lummoraFeCss from '../assets/lummora-fe-css.png';
import lummoraFeJs from '../assets/lummora-fe-js.png';
import lummoraFeStructure from '../assets/lummora-fe-structure.png';
import lummoraFilamentInstall from '../assets/lummora-filament-install.png';
import lummoraFilamentResource from '../assets/lummora-filament-resource.png';
import lummoraFilamentTable from '../assets/lummora-filament-table.png';
import lummoraFilamentUser from '../assets/lummora-filament-user.png';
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

// Struktur data satu langkah pada bab penjelasan teknis (Front-End, Back-End, Filament)
export interface MvcStepItem {
  stepNumber: string;
  roleLabel: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

// Struktur satu bab penjelasan teknis pada halaman Project Preview (mis. Integrasi Front-End, Back-End, Integrasi Filament)
export interface ProjectProcessSection {
  id: string;
  heading: string;
  subtitle: string;
  steps: MvcStepItem[];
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
  // Daftar bab penjelasan teknis opsional yang ditampilkan berurutan sebelum galeri preview
  processSections?: ProjectProcessSection[];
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
  processSections: [
    {
      id: 'integrasi-frontend',
      heading: 'Integrasi Front-End.',
      subtitle:
        'File Blade, CSS, dan JavaScript dipisah per section lalu dirangkai di index.blade.php agar tampilan rapi, responsif, dan siap terhubung dengan data database.',
      steps: [
        {
          stepNumber: '01',
          roleLabel: 'STRUKTUR FILE',
          title: 'Struktur File Front-End',
          description:
            'File Blade, CSS, dan JavaScript dipisah per section lalu dirangkai berurutan di index.blade.php agar perbaikan satu bagian tidak mengganggu bagian lainnya.',
          image: lummoraFeStructure,
          imageAlt: 'Gambar 3.11 Struktur File front-end pada proyek Lummora Villa',
        },
        {
          stepNumber: '02',
          roleLabel: 'BLADE',
          title: 'Template Section Blade',
          description:
            'Setiap section dibangun ke template Blade sesuai referensi agar daftar kamar, fasilitas, harga, dan info vila tersusun rapi serta siap menerima data dinamis.',
          image: lummoraMvcBlade,
          imageAlt: 'Gambar 3.13 Contoh kode Blade pada proyek Lummora Villa',
        },
        {
          stepNumber: '03',
          roleLabel: 'CSS',
          title: 'Styling & Tata Letak CSS',
          description:
            'Tampilan website dirancang dengan CSS untuk mengatur warna, tata letak estetis, responsivitas di komputer maupun ponsel, serta animasi dan transisi halus.',
          image: lummoraFeCss,
          imageAlt: 'Gambar 3.14 Contoh kode CSS pada proyek Lummora Villa',
        },
        {
          stepNumber: '04',
          roleLabel: 'JAVASCRIPT',
          title: 'Interaktivitas JavaScript',
          description:
            'JavaScript menambah interaktivitas website, seperti slider Swiper untuk menggeser konten, buka-tutup menu dan FAQ, animasi angka, serta hamburger menu.',
          image: lummoraFeJs,
          imageAlt: 'Gambar 3.15 Contoh kode JavaScript pada proyek Lummora Villa',
        },
      ],
    },
    {
      id: 'back-end',
      heading: 'Back-End.',
      subtitle:
        'Arsitektur MVC (Model–View–Controller) memisahkan pengolahan data (Model), logika penghubung (Controller), dan tampilan (View) agar kode terstruktur dan mudah dikembangkan.',
      steps: [
        {
          stepNumber: '01',
          roleLabel: 'MIGRATION',
          title: 'Migrasi Database',
          description:
            'Fitur migration digunakan untuk membuat struktur tabel database secara langsung melalui baris kode agar skema data konsisten.',
          image: lummoraBeMigration,
          imageAlt: 'Gambar 3.17 Kode migrasi tabel kamar pada proyek Lummora Villa',
        },
        {
          stepNumber: '02',
          roleLabel: 'MODEL',
          title: 'Model (Eloquent ORM)',
          description:
            'Model berperan menghubungkan tabel database dengan logika program untuk pengolahan data menggunakan Eloquent ORM.',
          image: lummoraMvcModel,
          imageAlt: 'Gambar 3.18 Kode model Kamar pada proyek Lummora Villa',
        },
        {
          stepNumber: '03',
          roleLabel: 'CONTROLLER',
          title: 'Controller (LandingController)',
          description:
            'Controller menjadi perantara untuk mengambil data yang tersimpan di database melalui model lalu meneruskannya ke tampilan front-end.',
          image: lummoraMvcController,
          imageAlt: 'Gambar 3.24 Contoh kode Controller pada proyek Lummora Villa',
        },
        {
          stepNumber: '04',
          roleLabel: 'ROUTE',
          title: 'Route & Pengiriman Data',
          description:
            'Saat URL diakses melalui route, permintaan diteruskan ke controller untuk mengambil data lewat model lalu mengirimkannya ke tampilan Blade.',
          image: lummoraMvcRoute,
          imageAlt: 'Gambar 3.25 Contoh kode Route pada proyek Lummora Villa',
        },
      ],
    },
    {
      id: 'integrasi-filament',
      heading: 'Integrasi Filament.',
      subtitle:
        'Filament 5 diintegrasikan agar admin vila dapat mengelola dan mengedit konten website dengan mudah tanpa harus mengubah database secara manual.',
      steps: [
        {
          stepNumber: '01',
          roleLabel: 'INSTALASI',
          title: 'Instalasi Filament 5',
          description:
            'Perintah Composer dan Artisan dijalankan untuk menginstal seluruh dependensi Filament 5 beserta panel admin secara otomatis.',
          image: lummoraFilamentInstall,
          imageAlt: 'Gambar 3.19 Instalasi Filament 5 pada proyek Lummora Villa',
        },
        {
          stepNumber: '02',
          roleLabel: 'ADMIN USER',
          title: 'Pembuatan Akun Admin',
          description:
            'Setelah instalasi selesai, pengembang membuat akun email dan password melalui Artisan untuk login ke panel admin Filament.',
          image: lummoraFilamentUser,
          imageAlt: 'Gambar 3.20 Membuat akun user admin Filament pada proyek Lummora Villa',
        },
        {
          stepNumber: '03',
          roleLabel: 'CRUD RESOURCE',
          title: 'Pembuatan CRUD Resource',
          description:
            'Resource CRUD dibuat otomatis lewat perintah Artisan untuk mengelola data dengan antarmuka admin yang rapi.',
          image: lummoraFilamentResource,
          imageAlt: 'Gambar 3.21 Membuat CRUD Resource Kamar di Filament',
        },
        {
          stepNumber: '04',
          roleLabel: 'TABEL ADMIN',
          title: 'Konfigurasi Tabel Resource',
          description:
            'Kode CRUD Resource mengatur tabel data kamar di panel admin lengkap dengan pemilihan kolom, pencarian, pengurutan, serta tombol edit dan hapus.',
          image: lummoraFilamentTable,
          imageAlt: 'Gambar 3.22 Contoh kode CRUD Resource tabel kamar di Filament',
        },
      ],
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
