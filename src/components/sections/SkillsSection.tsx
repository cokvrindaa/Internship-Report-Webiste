/**
 * Section keahlian "SKILLS." (#skills) pada halaman beranda.
 * Menyusun tata letak 3 kolom: judul vertikal miring (-90deg) di sisi kiri desktop,
 * narasi pengantar pengalaman magang di kolom tengah, serta 3 blok detail keahlian di kanan.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SKILLS_LIST } from "../../data/portfolio";
import { FadeContent } from "../reactbits/FadeContent";
import { SplitText } from "../reactbits/SplitText";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  // Pergerakan parallax ringan pada tipografi vertikal "SKILLS." saat scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const labelY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full px-4 py-12 sm:px-10 sm:py-20 lg:px-[80px] lg:py-[160px]"
    >
      <div className="mx-auto grid max-w-[1346px] grid-cols-1 items-start gap-7 sm:gap-10 lg:grid-cols-[129px_minmax(0,410px)_minmax(0,476px)] lg:justify-between lg:gap-12">
        {/* Kolom 1: Judul Horizontal di Mobile/Tablet, Vertikal Terputar -90deg di Desktop */}
        <div className="flex items-start lg:justify-center">
          {/* Judul Horizontal Mobile / Tablet */}
          <h2
            data-cursor="text"
            className="w-fit text-[52px] leading-none font-bold tracking-[-0.03em] text-[#0f0f0f] sm:text-[68px] lg:hidden"
          >
            <SplitText text="SKILLS." stagger={0.04} />
          </h2>

          {/* Judul Vertikal Samping Khusus Desktop */}
          <FadeContent className="hidden lg:flex lg:h-[501px] lg:w-[129px] lg:items-center lg:justify-center">
            <motion.div style={{ y: labelY }}>
              <div data-cursor="text" className="-rotate-90 select-none">
                <span
                  aria-hidden="true"
                  className="block whitespace-nowrap text-[142px] leading-[112px] font-bold tracking-[-3px] text-[#0f0f0f] xl:text-[150px]"
                >
                  SKILLS.
                </span>
              </div>
            </motion.div>
          </FadeContent>
        </div>

        {/* Kolom 2: Narasi Pengantar Pengalaman Magang */}
        <FadeContent blur yOffset={30} delay={0.08} className="flex flex-col gap-5">
          <p className="text-[18px] leading-[27px] font-normal text-[#262626] sm:text-[20px] sm:leading-[28px]">
            Selama melakukan kegiatan PKL di Red System saya diberikan proyek
            pengembangan web dan testing aplikasi. Di sini saya mempelajari framework 
            terkini bedasarkan studikasus yang diberikan oleh pembina industri.
          </p>

        </FadeContent>

        {/* Kolom 3: 3 Blok Rincian Keahlian */}
        <div className="flex flex-col gap-6 sm:gap-9">
          {SKILLS_LIST.map((skill, index) => (
            <FadeContent key={skill.title} blur yOffset={30} delay={0.1 + index * 0.08}>
              <article className="group flex flex-col gap-3">
                <h3
                  data-cursor="text"
                  className="w-fit text-[20px] leading-[28px] font-semibold tracking-[-0.005em] text-[#0f0f0f] sm:text-[24px] sm:leading-[28px]"
                >
                  {skill.title}
                </h3>
                <div className="border-l border-[#e5e5e5] py-[2px] pl-4 transition-colors duration-300 group-hover:border-[#0f0f0f]">
                  <p className="text-[15px] leading-[25px] font-normal text-[#262626]">
                    {skill.description}
                  </p>
                </div>
              </article>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
