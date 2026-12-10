/**
 * Section penutup & footer utama ("Quote & Footer") (#quote dan #contact) di halaman beranda.
 * Terdiri dari 3 bagian: kartu kutipan interaktif (SpotlightCard + BlurText), blok teks penutup
 * ("Terimakasih | Apakah ada pertanyaan?"), serta wordmark raksasa "CokordaVrindavanChandraDasa".
 */
import { motion } from "motion/react";
import iconQuote from "../../assets/icon-quote.svg";
import { NAV_LINKS } from "../../data/portfolio";
import { BlurText } from "../reactbits/BlurText";
import { FadeContent } from "../reactbits/FadeContent";
import { SpotlightCard } from "../reactbits/SpotlightCard";

export function QuoteFooterSection() {
  return (
    <footer
      id="quote"
      className="flex w-full flex-col gap-10 overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-10 pb-8 text-white sm:gap-16 sm:rounded-[24px] sm:pt-16 sm:pb-10 lg:gap-[88px] lg:pt-[80px] lg:pb-[48px]"
    >
      {/* Bagian 1: Kartu Kutipan Berbingkai Minimalis */}
      <div className="w-full px-4 sm:px-10 lg:px-[80px]">
        <FadeContent>
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.08)"
            radius={420}
            className="mx-auto flex max-w-[1346px] flex-col gap-5 rounded-[24px] border border-white/16 bg-transparent px-5 py-7 sm:gap-7 sm:px-12 sm:py-12 lg:px-[64px] lg:py-[56px]"
          >
            <img
              src={iconQuote}
              alt=""
              aria-hidden="true"
              width={48}
              height={36}
              className="h-[28px] w-[38px] shrink-0 sm:h-[36px] sm:w-[48px]"
            />

            <blockquote
              data-cursor="text"
              className="max-w-[1120px] text-[21px] leading-[1.45] font-medium tracking-[-0.015em] text-white sm:text-[28px] sm:leading-[1.4] lg:text-[34px] lg:leading-[48px]"
            >
              <BlurText
                text="Great software isn’t just about writing code that works—it’s about crafting thoughtful digital experiences, staying curious through every challenge, and turning real problems into simple, lasting solutions."
                stagger={0.03}
                duration={0.5}
              />
            </blockquote>
          </SpotlightCard>
        </FadeContent>
      </div>

      {/* Bagian 2: Blok Teks Penutup */}
      <div
        id="contact"
        className="flex w-full flex-col items-center justify-center gap-6 px-5 py-4 text-center sm:px-10 lg:px-[80px]"
      >
        <FadeContent className="flex flex-col items-center gap-6">
          <h2
            data-cursor="text"
            className="text-[32px] leading-[1.18] font-semibold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[80px] lg:leading-[66px]"
          >
            <BlurText
              text="Terimakasih | Apakah ada pertanyaan?"
              stagger={0.05}
              duration={0.6}
              yOffset={22}
            />
          </h2>
        </FadeContent>
      </div>

      {/* Bagian 3: Wordmark Lebar Penuh + Baris Hak Cipta & Navigasi Bawah */}
      <div className="flex w-full flex-col gap-8 lg:gap-9">
        <div
          className="flex w-full items-center justify-center overflow-hidden px-3 sm:px-5"
          style={{ containerType: "inline-size" }}
        >
          <motion.p
            data-cursor="text"
            initial={{ opacity: 0, y: "55%" }}
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full text-center text-[clamp(1.25rem,8.0cqi,10.5rem)] leading-[1.03] font-medium tracking-[-0.03em] whitespace-nowrap text-white select-none"
          >
            CokordaVrindavanChandraDasa
          </motion.p>
        </div>

        <FadeContent delay={0.1} yOffset={16} viewportMargin="0px" className="w-full px-5 sm:px-10 lg:px-[80px]">
          <div className="mx-auto flex w-full max-w-[1346px] flex-col-reverse items-center justify-between gap-5 md:flex-row">
            <p className="text-center text-[13px] leading-[20px] text-[#999999] sm:text-[14px] md:text-left">
              Copyright © 2026 Cok Vrinda All Rights Reserved.
            </p>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:gap-x-9"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-[2px] py-1 text-[14px] leading-[24px] text-[#e8e8e8] transition-colors hover:text-white sm:text-[16px]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </FadeContent>
      </div>
    </footer>
  );
}
