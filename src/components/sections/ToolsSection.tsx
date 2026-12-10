/**
 * Section daftar teknologi "Tools." (#tools) di halaman beranda.
 * Memetakan TOOLS_LIST dengan ikon Lucide masing-masing lalu merendernya memakai
 * komponen interaktif FlowingMenu yang memunculkan tirai marquee saat di-hover/ketuk.
 */
import { type ReactNode } from 'react';
import {
  Code2,
  Database,
  GitBranch,
  Layers,
  Sparkles,
} from 'lucide-react';
import { TOOLS_LIST, type ToolIconKey } from '../../data/portfolio';
import { FadeContent } from '../reactbits/FadeContent';
import { FlowingMenu, type FlowingMenuItemData } from '../reactbits/FlowingMenu';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitText } from '../reactbits/SplitText';

// Pemetaan kunci ikon dari data tools ke komponen ikon Lucide
const TOOL_ICON_MAP: Record<ToolIconKey, ReactNode> = {
  laravel: <Code2 className="size-4" />,
  frontend: <Layers className="size-4" />,
  editor: <Sparkles className="size-4" />,
  database: <Database className="size-4" />,
  deploy: <GitBranch className="size-4" />,
};

// Ubah data TOOLS_LIST menjadi format item yang diterima oleh FlowingMenu
const FLOWING_TOOL_ITEMS: FlowingMenuItemData[] = TOOLS_LIST.map((tool) => ({
  id: tool.id,
  label: tool.label,
  subtitle: tool.subtitle,
  tags: tool.tags,
  icon: TOOL_ICON_MAP[tool.iconKey],
}));

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="w-full overflow-hidden rounded-[20px] bg-[#0f0f0f] px-4 py-11 text-white sm:rounded-[24px] sm:px-10 sm:py-20 lg:px-[80px] lg:py-[96px]"
    >
      <div className="mx-auto flex max-w-[1346px] flex-col gap-7 sm:gap-10 lg:gap-14">
        {/* Header Editorial & Pill Instruksi Hover */}
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-3">
            <h2
              data-cursor="text"
              className="w-fit text-[44px] leading-[1.06] font-semibold tracking-[-0.03em] text-white sm:text-[56px] lg:text-[68px] lg:leading-[74px]"
            >
              <SplitText text="Tools." stagger={0.045} yOffset={38} />
            </h2>
            <FadeContent blur delay={0.06} yOffset={24}>
              <p className="max-w-[520px] text-[15px] leading-[24px] text-[#999999] sm:text-[16px]">
                Perangkat pengembangan, framework, basis data, serta alur publikasi dan
                pengujian yang digunakan selama PKL di Red System.
              </p>
            </FadeContent>
          </div>

          <FadeContent delay={0.14} yOffset={20} className="shrink-0">
            <div className="inline-flex items-center rounded-full border border-white/18 bg-white px-4 py-2">
              <ShinyText
                text="HOVER TO EXPLORE"
                className="text-[11px] leading-[16px] font-semibold tracking-[0.05em]"
              />
            </div>
          </FadeContent>
        </div>

        {/* Daftar Interaktif FlowingMenu (React Bits) */}
        <FadeContent delay={0.08}>
          <FlowingMenu items={FLOWING_TOOL_ITEMS} speedSeconds={18} />
        </FadeContent>
      </div>
    </section>
  );
}
