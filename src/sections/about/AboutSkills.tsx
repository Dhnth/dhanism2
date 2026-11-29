import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { TransitionLink } from '../../components/ui/TransitionLink';
import { ArrowUpRight } from '../../components/ui/icons';
import {
  SKILLS,
  CORE_STACK,
  QUOTE,
  APPROACH,
  ABOUT,
} from '../../data/profile';

export function AboutSkills() {
  return (
    <section className="bg-black py-20 md:py-28" aria-labelledby="about-skills-title">
      <div className="hairline mb-0" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page">
        <div className="grid gap-16 py-20 md:grid-cols-2 md:gap-24 md:py-28">
          {/* Kiri sticky */}
          <div className="md:sticky md:top-28 md:self-start">
            <Reveal stagger>
              <SectionLabel index="04" label="SKILLS & PHILOSOPHY" tone="paper" />
              <h2
                id="about-skills-title"
                className="mt-4 font-serif leading-tight tracking-tight text-paper"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
              >
                How I work.
              </h2>
            </Reveal>
          </div>

          {/* Kanan */}
          <div className="flex flex-col gap-10">
            {/* Quote */}
            <Reveal>
              <blockquote className="font-serif text-xl italic leading-snug text-paper/60 tracking-tight">
                &ldquo;{ABOUT.skillsQuote}&rdquo;
              </blockquote>
            </Reveal>

            {/* Approach */}
            <Reveal delay={1}>
              <div className="flex flex-col gap-4">
                {APPROACH.map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed text-paper/60">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Core Stack */}
            <Reveal delay={2}>
              <div>
                <p className="label-mono text-paper/55 mb-4">04.1 / CORE STACK</p>
                <div className="grid grid-cols-2 gap-3">
                  {CORE_STACK.map((block) => (
                    <div key={block.label} className="border border-paper/10 p-4">
                      <p className="label-mono-sm text-paper/55 mb-2">{block.label}</p>
                      <p className="text-sm text-paper/65">{block.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Semua 14 skill — baris muncul berurutan, satu observer */}
            <div>
              <Reveal>
                <p className="label-mono text-paper/55 mb-4">
                  04.2 / TECHNICAL SKILLS & DOCUMENTATION
                </p>
              </Reveal>
              <Reveal stagger as="ul" className="flex flex-col divide-y divide-paper/8">
                  {SKILLS.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-start justify-between gap-4 py-3"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-paper">{skill.name}</span>
                        <span className="label-mono-sm text-paper/60">{skill.level} · {skill.status}</span>
                        <span className="text-xs text-paper/55 mt-1 max-w-xs">{skill.desc}</span>
                      </div>
                      <a
                        href={skill.doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group interactive-hover label-mono-sm mt-1 flex shrink-0 cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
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

export function AboutTrajectory() {
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="hairline mb-0" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-16 md:pt-24">
        <Reveal stagger className="border border-paper/15 bg-paper/5 p-8 md:p-12">
          <SectionLabel index="05" label="CURRENT TRAJECTORY" tone="paper" />
          <p className="mt-6 font-serif text-2xl leading-snug tracking-tight text-paper md:text-3xl">
            {ABOUT.trajectoryTitle}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/55">
            {ABOUT.trajectoryBody}
          </p>
          <TransitionLink
            to="/summary"
            className="btn-light interactive-hover mt-8 inline-flex cursor-pointer items-center gap-2"
          >
            Go to Summary <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
          </TransitionLink>
        </Reveal>
      </div>
    </section>
  );
}
