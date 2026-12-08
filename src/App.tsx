import { MotionConfig } from 'motion/react';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { AboutCompanySection } from './components/sections/AboutCompanySection';
import { CompanyServicesSection } from './components/sections/CompanyServicesSection';
import { HeroSection } from './components/sections/HeroSection';
import { IntroSection } from './components/sections/IntroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { QuoteFooterSection } from './components/sections/QuoteFooterSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ToolsSection } from './components/sections/ToolsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <SmoothScroll />
      <Navbar />
      <div className="min-h-screen w-full bg-white text-[#0f0f0f]">
        <main className="flex w-full flex-col gap-4 p-3 sm:gap-[22px] sm:p-[22px]">
          <HeroSection />
          <IntroSection />
          <AboutCompanySection />
          <CompanyServicesSection />
          <SkillsSection />
          <ToolsSection />
          <ProjectsSection />
          <QuoteFooterSection />
        </main>
      </div>
    </MotionConfig>
  );
}
