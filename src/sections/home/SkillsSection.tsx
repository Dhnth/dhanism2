import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { ArrowUpRight } from '../../components/ui/icons';
import { SKILLS, CORE_STACK, QUOTE, APPROACH, HOME_SECTIONS } from '../../data/profile';

export function SkillsSection() {
  const displaySkills = SKILLS.slice(0, 10);

  return (
    <section className="bg-black" aria-labelledby="about-title">
      <div className="hairline-dark" />
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          {/* Kiri sticky — label, judul ABOUT ME, dan paragraf ikut menempel */}
          <div className="md:sticky md:top-28 md:self-start">
            <Reveal stagger>
              <SectionLabel index="03" label={HOME_SECTIONS.aboutLabel} tone="paper" />
              <h2
                id="about-title"
                className="mt-3 font-serif leading-tight tracking-tight text-paper"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400 }}
              >
                {HOME_SECTIONS.aboutTitle}
              </h2>
              <div className="hairline-dark mt-6" />
              <p className="mt-5 text-sm leading-relaxed text-paper/60">
                {HOME_SECTIONS.aboutDescription}
              </p>
            </Reveal>

            {/* Quote — tampil di kiri pada desktop */}
            <Reveal>
              <blockquote className="mt-8 border-l-2 border-paper/15 pl-4 font-serif text-lg italic leading-snug text-paper/60 tracking-tight">
                &ldquo;{QUOTE}&rdquo;
              </blockquote>
            </Reveal>

            {/* Approach */}
            <Reveal delay={1}>
              <div className="mt-6 flex flex-col gap-4">
                {APPROACH.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed text-paper/55">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Kanan */}
          <div className="flex flex-col gap-8">
            {/* Core Stack */}
            <Reveal>
              <div>
                <p className="label-mono text-paper/55 mb-4">01.1 / CORE STACK</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {CORE_STACK.map((block) => (
                    <div key={block.label} className="border border-paper/10 bg-paper/5 p-4">
                      <p className="label-mono-sm text-paper/55 mb-1.5">{block.label}</p>
                      <p className="text-sm text-paper/70">{block.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Skills list — tiap baris muncul berurutan, satu observer untuk semua */}
            <div>
              <Reveal>
                <p className="label-mono text-paper/55 mb-4">01.2 / TECHNICAL SKILLS</p>
              </Reveal>
              <Reveal stagger as="ul" className="flex flex-col">
                {displaySkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="skill-row flex items-center justify-between gap-3 border-t border-paper/10 py-2.5 first:border-t-0"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-paper">{skill.name}</span>
                      <span className="label-mono-sm text-paper/55">{skill.level}</span>
                    </div>
                    <a
                      href={skill.doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group interactive-hover label-mono-sm flex shrink-0 cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                      aria-label={`${skill.name} documentation`}
                    >
                      Docs <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                    </a>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
