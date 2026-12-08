import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import iconQuote from '../../assets/icon-quote.svg';
import { NAV_LINKS } from '../../data/portfolio';
import { BlurText } from '../reactbits/BlurText';
import { FadeContent } from '../reactbits/FadeContent';
import { Magnet } from '../reactbits/Magnet';
import { SpotlightCard } from '../reactbits/SpotlightCard';

const CONTACT_EMAIL = 'hello@cokvrinda.com';

export function QuoteFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <footer
      id="quote"
      className="flex w-full flex-col gap-16 overflow-hidden rounded-[20px] bg-[#0f0f0f] pt-14 pb-10 text-white sm:rounded-[24px] sm:pt-16 lg:gap-[88px] lg:pt-[80px] lg:pb-[48px]"
    >
      {/* Part 1: Clean Photo-Free Bordered Quote Card (exact latest Figma edit) */}
      <div className="w-full px-5 sm:px-10 lg:px-[80px]">
        <FadeContent>
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.08)"
            radius={420}
            className="mx-auto flex max-w-[1346px] flex-col gap-7 rounded-[24px] border border-white/16 bg-transparent px-6 py-10 sm:px-12 sm:py-12 lg:px-[64px] lg:py-[56px]"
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

      {/* Part 2: Centered Contact CTA Block */}
      <div
        id="contact"
        className="flex w-full flex-col items-center justify-center gap-6 px-5 py-4 text-center sm:px-10 lg:px-[80px]"
      >
        <FadeContent className="flex flex-col items-center gap-6">
          <h2
            data-cursor="text"
            className="text-[32px] leading-[1.18] font-semibold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[66px]"
          >
            That’s All About Me, Feel
            <br />
            Free to Say Hi!
          </h2>

          <p className="max-w-[540px] text-[14px] leading-[24px] text-[#999999] sm:text-[15px]">
            Just send your amazing idea to my email or reach out anytime.
            <br className="hidden sm:inline" /> I’m open for collaboration, web
            projects, and new opportunities.
          </p>

          <Magnet strength={0.22}>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy contact email hello@cokvrinda.com"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-[14px] text-[15px] leading-[20px] font-medium text-[#0f0f0f] transition-colors duration-200 hover:bg-[#e5e5e5]"
            >
              {copied ? (
                <>
                  <Check className="size-4" />
                  <span>Copied {CONTACT_EMAIL}</span>
                </>
              ) : (
                <>
                  <span>{CONTACT_EMAIL}</span>
                  <Copy className="size-3.5 opacity-60" />
                </>
              )}
            </button>
          </Magnet>
        </FadeContent>
      </div>

      {/* Part 3: Edge-to-Edge Wordmark + Bottom Footer Bar */}
      <div className="flex w-full flex-col gap-8 lg:gap-9">
        <div
          className="flex w-full items-center justify-center overflow-hidden px-3 sm:px-5"
          style={{ containerType: 'inline-size' }}
        >
          <p
            data-cursor="text"
            className="w-full text-center text-[clamp(1.25rem,8.0cqi,10.5rem)] leading-[1.03] font-medium tracking-[-0.03em] whitespace-nowrap text-white select-none"
          >
            CokVrindaChandraDasa
          </p>
        </div>

        <div className="w-full px-5 sm:px-10 lg:px-[80px]">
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
        </div>
      </div>
    </footer>
  );
}
