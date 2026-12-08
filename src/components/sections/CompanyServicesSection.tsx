import { useState } from 'react';
import { motion } from 'motion/react';
import ambientGlowFloor from '../../assets/ambient-glow-floor.svg';
import ambientGlowMobile from '../../assets/ambient-glow-mobile.svg';
import ambientGlowWeb from '../../assets/ambient-glow-web.svg';
import iconCheck from '../../assets/icon-check.svg';
import iconChevronRight from '../../assets/icon-chevron-right.svg';
import iconLayers from '../../assets/icon-layers.svg';
import liveIndicator from '../../assets/live-indicator.svg';
import monochromeSparkline from '../../assets/monochrome-sparkline.svg';
import statusDot from '../../assets/status-dot.svg';
import windowControls from '../../assets/window-controls.svg';
import { ERP_TABS, type ErpTabId } from '../../data/portfolio';
import { CountUp } from '../reactbits/CountUp';
import { FadeContent } from '../reactbits/FadeContent';
import { Magnet } from '../reactbits/Magnet';
import { ShinyText } from '../reactbits/ShinyText';
import { SpotlightCard } from '../reactbits/SpotlightCard';

const ERP_NAV_ITEMS: ErpTabId[] = ['Overview', 'Modules', 'Clients', 'Analytics'];

export function CompanyServicesSection() {
  const [activeTab, setActiveTab] = useState<ErpTabId>('Overview');
  const currentTab = ERP_TABS[activeTab];

  return (
    <section
      id="service"
      className="w-full overflow-hidden rounded-[20px] bg-[#0f0f0f] px-5 py-14 text-white sm:rounded-[24px] sm:px-10 sm:py-16 lg:px-[80px] lg:py-[80px]"
    >
      <div className="mx-auto flex max-w-[1346px] flex-col gap-10 lg:gap-[56px]">
        {/* Top Header */}
        <FadeContent className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2
            data-cursor="text"
            className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[44px] lg:text-[56px] lg:leading-[66px]"
          >
            Digital solutions,
            <br />
            software, and innovation.
          </h2>

          <Magnet strength={0.2} className="shrink-0">
            <a
              href="#works"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/32 px-6 py-3 text-[14px] leading-[20px] font-medium text-white transition-all duration-200 hover:border-white/75 hover:bg-white/5 lg:px-7 lg:py-[14px] lg:text-[15px]"
            >
              View all services
            </a>
          </Magnet>
        </FadeContent>

        {/* Asymmetric 3-Column Bento Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,614fr)_minmax(0,326fr)_minmax(0,358fr)]">
          {/* Column 1: Featured Service Card + Title */}
          <FadeContent className="flex flex-col gap-5">
            <SpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.10)"
              radius={380}
              className="relative flex min-h-[430px] w-full flex-col justify-between rounded-[24px] border border-white/16 bg-[#131313] p-3.5 sm:min-h-[480px] sm:p-5"
            >
              {/* Ambient Glows */}
              <img
                src={ambientGlowWeb}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-[90px] right-[-30px] h-[380px] w-[380px] max-w-none opacity-90"
              />
              <img
                src={ambientGlowFloor}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[20px] -left-[40px] h-[180px] w-[320px] max-w-none opacity-80"
              />

              {/* Floating White Category Pill */}
              <div className="relative z-20 self-start rounded-full bg-white px-4 py-2">
                <ShinyText
                  text="WEB & CUSTOM APPS"
                  className="text-[11px] leading-[16px] font-semibold tracking-[0.04em]"
                />
              </div>

              {/* Interactive Dark Red ERP Window */}
              <div className="relative z-20 mt-5 w-full overflow-hidden rounded-[16px] border border-white/14 bg-[#0c0c0c] shadow-[0_24px_48px_rgba(0,0,0,0.65)] sm:mx-auto sm:max-w-[530px]">
                {/* Window Top Bar */}
                <div className="flex h-[42px] items-center justify-between bg-[#111111] px-3.5 sm:px-4">
                  <img
                    src={windowControls}
                    alt=""
                    aria-hidden="true"
                    width={36}
                    height={8}
                    className="h-[8px] w-[36px] shrink-0"
                  />
                  <div className="rounded-full border border-white/8 bg-[#1a1a1a] px-3 py-1 text-[10px] leading-[14px] text-[#a3a3a3] sm:px-3.5 sm:text-[11px]">
                    erp.redsystem.id
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[#1c1c1c] px-2.5 py-1 text-[10px] leading-[14px] font-medium text-[#d4d4d4]">
                    <img
                      src={liveIndicator}
                      alt=""
                      aria-hidden="true"
                      width={5}
                      height={5}
                      className="size-[5px] shrink-0"
                    />
                    <span>v2.4</span>
                  </div>
                </div>

                <div className="h-px w-full bg-white/8" />

                {/* Window Body */}
                <div className="flex flex-col sm:min-h-[330px] sm:flex-row">
                  {/* Interactive Sidebar */}
                  <div className="flex shrink-0 flex-col border-b border-white/7 bg-[#101010] px-2.5 py-2.5 sm:w-[132px] sm:items-stretch sm:gap-3.5 sm:border-r sm:border-b-0 sm:px-3 sm:py-[18px]">
                    <div className="hidden items-center gap-2 sm:flex">
                      <span className="inline-flex size-[22px] items-center justify-center rounded-[6px] bg-white text-[11px] font-bold text-[#0f0f0f]">
                        R
                      </span>
                      <span className="text-[12px] font-semibold text-white">Red ERP</span>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Red ERP preview modules"
                      className="grid w-full grid-cols-4 gap-1 [scrollbar-width:none] sm:flex sm:flex-col [&::-webkit-scrollbar]:hidden"
                    >
                      {ERP_NAV_ITEMS.map((tab) => {
                        const isActive = activeTab === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveTab(tab)}
                            className={`truncate rounded-[8px] px-1.5 py-1.5 text-center text-[10px] leading-[16px] transition-colors sm:px-2.5 sm:text-left sm:text-[11px] ${
                              isActive
                                ? 'bg-[#1f1f1f] font-medium text-white'
                                : 'font-normal text-[#737373] hover:bg-white/5 hover:text-[#cccccc]'
                            }`}
                          >
                            {tab}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Main Dashboard Area */}
                  <div className="flex flex-1 flex-col gap-3 bg-[#0b0b0b] p-3 sm:gap-3.5 sm:px-5 sm:py-[18px]">
                    {/* KPI Row */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <div className="flex min-w-0 flex-col gap-1.5 rounded-[12px] border border-white/8 bg-[#151515] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
                        <span className="truncate text-[10px] leading-[14px] text-[#808080]">
                          {currentTab.kpi1Label}
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.01em] text-white sm:text-[22px] sm:leading-[26px]">
                            <CountUp
                              key={`${activeTab}-k1`}
                              to={currentTab.kpi1Value}
                              decimals={currentTab.kpi1Decimals ?? 0}
                              suffix={currentTab.kpi1Suffix ?? ''}
                              duration={0.75}
                            />
                          </span>
                          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] leading-[14px] font-medium text-[#e6e6e6] sm:px-2 sm:text-[10px]">
                            {currentTab.kpi1Tag}
                          </span>
                        </div>
                      </div>

                      <div className="flex min-w-0 flex-col gap-1.5 rounded-[12px] border border-white/8 bg-[#151515] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
                        <span className="truncate text-[10px] leading-[14px] text-[#808080]">
                          {currentTab.kpi2Label}
                        </span>
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[17px] leading-[22px] font-semibold tracking-[-0.01em] text-white sm:text-[22px] sm:leading-[26px]">
                            <CountUp
                              key={`${activeTab}-k2`}
                              to={currentTab.kpi2Value}
                              decimals={currentTab.kpi2Decimals ?? 0}
                              suffix={currentTab.kpi2Suffix ?? ''}
                              duration={0.75}
                            />
                          </span>
                          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] leading-[14px] font-medium text-[#e6e6e6] sm:px-2 sm:text-[10px]">
                            {currentTab.kpi2Tag}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Monochrome Bar Chart Card */}
                    <div className="flex flex-col gap-3 rounded-[12px] border border-white/8 bg-[#151515] px-4 py-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] leading-[16px] font-medium text-[#e0e0e0]">
                          {currentTab.chartTitle}
                        </span>
                        <span className="text-[10px] leading-[14px] text-[#737373]">
                          {currentTab.chartPeriod}
                        </span>
                      </div>

                      <div className="flex h-[84px] items-end gap-1.5 sm:gap-2">
                        {currentTab.bars.map((heightPx, idx) => {
                          const isPeak = idx === currentTab.peakIndex;
                          const isSecondary = currentTab.secondaryIndices.includes(idx);
                          return (
                            <motion.div
                              key={idx}
                              initial={false}
                              animate={{ height: heightPx }}
                              transition={{
                                duration: 0.45,
                                delay: idx * 0.02,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={`flex-1 rounded-t-[4px] transition-colors ${
                                isPeak
                                  ? 'bg-white'
                                  : isSecondary
                                    ? 'bg-[#8c8c8c] hover:bg-white'
                                    : 'bg-[#2b2b2b] hover:bg-[#525252]'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Status Strip */}
                    <div className="flex items-center justify-between rounded-[10px] border border-white/8 bg-[#151515] px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <img
                          src={statusDot}
                          alt=""
                          aria-hidden="true"
                          width={6}
                          height={6}
                          className="size-[6px] shrink-0"
                        />
                        <span className="text-[11px] leading-[16px] font-medium text-[#e6e6e6]">
                          {currentTab.statusText}
                        </span>
                      </div>
                      <span className="text-[10px] leading-[14px] text-[#878787]">
                        {currentTab.statusRight}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <p className="max-w-[410px] text-[20px] leading-[30px] font-medium tracking-[-0.01em] text-white sm:text-[24px] sm:leading-[32px]">
              Custom web platforms &amp; ERP built to scale operations.
            </p>
          </FadeContent>

          {/* Column 2: Bottom-Aligned Pure White Highlight Stat Card */}
          <FadeContent delay={0.1} className="flex flex-col justify-end lg:h-[480px]">
            <div className="flex h-[220px] w-full flex-col justify-between rounded-[24px] bg-white p-7 text-[#0f0f0f] transition-transform duration-300 hover:-translate-y-1 sm:h-[248px]">
              <p className="text-[64px] leading-[70px] font-medium tracking-[-0.03em] sm:text-[76px] sm:leading-[80px]">
                <CountUp to={4} duration={1.1} />
                <span className="text-[#737373]">+</span>
              </p>

              <div className="flex items-center justify-between">
                <img
                  src={iconLayers}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="size-[20px] shrink-0"
                />
                <span className="text-[14px] leading-[20px] text-[#666666]">
                  Core IT services
                </span>
              </div>
            </div>
          </FadeContent>

          {/* Column 3: Secondary Service Card (Mobile & SaaS) + Circle Action Button */}
          <FadeContent
            delay={0.18}
            className="flex flex-col items-end justify-between gap-6 lg:h-[480px]"
          >
            <SpotlightCard
              spotlightColor="rgba(255, 255, 255, 0.12)"
              radius={260}
              className="relative flex h-[240px] w-full flex-col overflow-hidden rounded-[24px] border border-white/16 bg-[#131313] p-3.5"
            >
              <img
                src={ambientGlowMobile}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[65px] left-[55px] h-[220px] w-[260px] max-w-none"
              />

              {/* Floating Pill Badge */}
              <div className="relative z-20 self-start rounded-full bg-white px-4 py-2">
                <ShinyText
                  text="MOBILE & SAAS"
                  className="text-[11px] leading-[16px] font-semibold tracking-[0.04em]"
                />
              </div>

              {/* Responsive Non-Overlapping Forstaff + Akunta Lockup */}
              <div className="relative z-20 mt-4 grid flex-1 grid-cols-[1.2fr_1fr] items-start gap-2.5">
                {/* Forstaff Mobile App Frame (Left) */}
                <div className="flex min-w-0 flex-col gap-2 overflow-hidden rounded-t-[20px] border-[1.5px] border-white/22 bg-[#0b0b0b] px-3 pt-2.5 pb-4 shadow-[0_16px_36px_rgba(0,0,0,0.6)]">
                  <div className="flex justify-center">
                    <div className="h-[7px] w-[42px] rounded-full bg-[#1f1f1f]" />
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-[11px] leading-[16px] font-semibold text-white xl:text-[12px]">
                      Forstaff
                    </span>
                    <span className="shrink-0 rounded-full bg-[#1e1e1e] px-1.5 py-0.5 text-[8px] leading-[12px] font-medium text-[#b8b8b8] xl:px-2 xl:text-[9px]">
                      HR SaaS
                    </span>
                  </div>

                  <div className="flex flex-col gap-0.5 rounded-[12px] bg-white px-2.5 py-2 xl:px-3 xl:py-2.5">
                    <span className="truncate text-[8px] leading-[12px] text-[#666666] xl:text-[9px]">
                      Team Attendance
                    </span>
                    <span className="text-[18px] leading-[22px] font-semibold tracking-[-0.015em] text-[#0f0f0f] xl:text-[22px] xl:leading-[26px]">
                      <CountUp to={98.4} decimals={1} suffix="%" duration={1.3} />
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-1 rounded-[10px] border border-white/8 bg-[#161616] px-2 py-1.5 xl:px-2.5 xl:py-2">
                    <span className="truncate text-[9px] leading-[14px] font-medium text-[#d4d4d4] xl:text-[10px]">
                      Payroll Synced
                    </span>
                    <img
                      src={iconCheck}
                      alt=""
                      aria-hidden="true"
                      width={12}
                      height={12}
                      className="size-[11px] shrink-0 xl:size-[12px]"
                    />
                  </div>
                </div>

                {/* Akunta SaaS Card (Right, staggered +12px lower) */}
                <div className="mt-3 flex min-w-0 flex-col gap-1.5 overflow-hidden rounded-[16px] border border-white/12 bg-[#181818] p-3">
                  <span className="text-[9px] leading-[12px] font-semibold tracking-[0.06em] text-[#8a8a8a]">
                    AKUNTA
                  </span>
                  <span className="truncate text-[15px] leading-[20px] font-semibold tracking-[-0.01em] text-[#f0f0f0] xl:text-[18px] xl:leading-[22px]">
                    Rp 48.2M
                  </span>
                  <span className="truncate text-[9px] leading-[13px] text-[#737373] xl:text-[10px]">
                    Monthly cashflow
                  </span>
                  <img
                    src={monochromeSparkline}
                    alt=""
                    aria-hidden="true"
                    width={124}
                    height={36}
                    className="mt-0.5 h-auto w-full"
                  />
                </div>
              </div>
            </SpotlightCard>

            {/* Circular Arrow CTA */}
            <Magnet strength={0.3}>
              <a
                href="#works"
                aria-label="Explore projects"
                className="group inline-flex size-[56px] items-center justify-center rounded-full bg-white transition-transform duration-200 hover:scale-105"
              >
                <img
                  src={iconChevronRight}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="size-[20px] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </Magnet>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}
