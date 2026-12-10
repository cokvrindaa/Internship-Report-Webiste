/**
 * Section "ABOUT THE COMPANY" (#company) pada halaman utama.
 * Menampilkan foto tim Red System (efek monokrom -> berwarna saat hover),
 * profil singkat perusahaan Red System (R.E.D Group), serta tombol menuju situs resminya.
 */
import redSystemTeam from "../../assets/redsystem-team.png";
import { FadeContent } from "../reactbits/FadeContent";
import { Magnet } from "../reactbits/Magnet";

export function AboutCompanySection() {
  return (
    <section
      id="company"
      className="w-full px-4 pt-6 pb-14 sm:px-10 sm:pt-16 sm:pb-24 lg:px-[80px] lg:pt-[96px] lg:pb-[176px]"
    >
      <div className="mx-auto grid max-w-[1346px] grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-[80px]">
        {/* Kolom Kiri: Judul Section + Foto Tim Monokrom */}
        <FadeContent className="flex flex-col justify-between gap-5 sm:gap-8 lg:min-h-[628px]">
          <h2
            data-cursor="text"
            className="w-fit text-[clamp(1.85rem,3.1vw,3rem)] leading-[1.1] font-bold tracking-[0.02em] text-[#0f0f0f]"
          >
            ABOUT THE COMPANY
          </h2>

          <div
            data-cursor="media"
            className="group relative aspect-[560/380] w-full overflow-hidden rounded-[24px] bg-white"
          >
            <img
              src={redSystemTeam}
              alt="Red System Bali development team collaborating around laptops"
              loading="lazy"
              className="h-full w-full object-cover mix-blend-luminosity grayscale transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:mix-blend-normal group-hover:grayscale-0"
            />
          </div>
        </FadeContent>

        {/* Kolom Kanan: Deskripsi Perusahaan + Tombol Pill Kunjungi Web */}
        <FadeContent
          delay={0.12}
          className="flex flex-col justify-between gap-6 sm:gap-10 lg:min-h-[628px] lg:gap-16"
        >
          <p className="max-w-[660px] text-[16px] leading-[1.65] font-normal tracking-[-0.01em] text-[#0f0f0f] sm:text-[18px] sm:leading-[1.6] lg:text-[22px] lg:leading-[36px]">
            Red System merupakan salah satu perusahaan di bawah R.E.D Group yang
            bergerak sebagai software house, mitra TI, dan konsultan teknologi.
            Didirikan pada tahun 2019 yang memiliki visi menjadi perusahaan
            teknologi bersaing dan berkontribusi secara global dengan misi
            mengutamakan profesionalisme, kolaborasi serta menghadapi tantangan di bidang teknologi.
          </p>

          <div className="flex justify-start lg:justify-end">
            <Magnet strength={0.22}>
              <a
                href="https://www.redsystem.id/"
                className="inline-flex h-[50px] min-w-[195px] items-center justify-center rounded-full bg-[#1a1a1a] px-6 text-[14px] leading-[20px] font-medium text-white transition-all duration-200 hover:bg-[#0f0f0f] hover:shadow-[0_12px_28px_rgba(15,15,15,0.18)] sm:h-[62px] sm:px-7 sm:text-[15px]"
              >
                Kunjungi Web Perusahaan
              </a>
            </Magnet>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
