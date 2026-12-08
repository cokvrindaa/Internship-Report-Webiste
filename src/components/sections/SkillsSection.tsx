import { SKILLS_LIST } from '../../data/portfolio';
import { FadeContent } from '../reactbits/FadeContent';
import { SplitText } from '../reactbits/SplitText';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="w-full px-5 py-20 sm:px-10 sm:py-28 lg:px-[80px] lg:py-[160px]"
    >
      <div className="mx-auto grid max-w-[1346px] grid-cols-1 items-start gap-10 lg:grid-cols-[129px_minmax(0,410px)_minmax(0,476px)] lg:justify-between lg:gap-12">
        {/* Column 1: Horizontal on Mobile/Tablet, Vertical Rotated -90deg on Desktop */}
        <div className="flex items-start lg:justify-center">
          {/* Mobile / Tablet Horizontal Heading */}
          <h2
            data-cursor="text"
            className="w-fit text-[52px] leading-none font-bold tracking-[-0.03em] text-[#0f0f0f] sm:text-[68px] lg:hidden"
          >
            <SplitText text="SKILLS." stagger={0.04} />
          </h2>

          {/* Desktop Sideways Vertical Heading */}
          <FadeContent className="hidden lg:flex lg:h-[501px] lg:w-[129px] lg:items-center lg:justify-center">
            <div data-cursor="text" className="-rotate-90 select-none">
              <span
                aria-hidden="true"
                className="block whitespace-nowrap text-[142px] leading-[112px] font-bold tracking-[-3px] text-[#0f0f0f] xl:text-[150px]"
              >
                SKILLS.
              </span>
            </div>
          </FadeContent>
        </div>

        {/* Column 2: Internship Intro Narrative */}
        <FadeContent delay={0.08} className="flex flex-col gap-5">
          <p className="text-[18px] leading-[27px] font-normal text-[#262626] sm:text-[20px] sm:leading-[28px]">
            During my internship at Red System, I gained hands-on experience
            working as a full-stack web developer across real production
            workflows.
          </p>
          <p className="text-[15px] leading-[25px] font-normal text-[#262626] sm:text-[16px]">
            Here are the core engineering, design, and quality assurance skills
            I learned and practiced throughout the program.
          </p>
        </FadeContent>

        {/* Column 3: 3 Skill Detail Blocks */}
        <div className="flex flex-col gap-9">
          {SKILLS_LIST.map((skill, index) => (
            <FadeContent key={skill.title} delay={0.1 + index * 0.08}>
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
