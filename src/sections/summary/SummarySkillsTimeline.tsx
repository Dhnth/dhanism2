import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { TransitionLink } from '../../components/ui/TransitionLink';
import { ArrowUpRight } from '../../components/ui/icons';
import { SKILLS, TIMELINE, SUMMARY, SOCIALS } from '../../data/profile';

export function SummarySkills() {
  return (
    <section className="bg-black py-20 md:py-28" aria-labelledby="summary-skills-title">
      <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-20 md:pt-28">
        <Reveal stagger>
          <SectionLabel index="04" label="SKILLS" tone="paper" />
          <h2
            id="summary-skills-title"
            className="mt-4 font-serif leading-tight tracking-tight text-paper"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
          >
            14 tracked.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.name} delay={(i % 3) as 0 | 1 | 2}>
              <div className="card-hover-dark group border border-paper/10 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-paper group-hover:underline">{skill.name}</p>
                    <p className="label-mono-sm mt-1 text-paper/55">
                      {skill.level} · {skill.status}
                    </p>
                  </div>
                  <a
                    href={skill.doc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group interactive-hover label-mono-sm flex shrink-0 cursor-pointer items-center gap-1 text-paper/60 transition-colors duration-150 hover:text-paper"
                    aria-label={`${skill.name} docs`}
                  >
                    Docs <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                  </a>
                </div>
                <p className="mt-2 text-xs text-paper/55 leading-relaxed">{skill.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SummaryTimeline() {
  return (
    <section className="bg-black py-20 md:py-28" aria-labelledby="summary-timeline-title">
      <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-20 md:pt-28">
        <Reveal stagger>
          <SectionLabel index="05" label="TIMELINE" tone="paper" />
          <h2
            id="summary-timeline-title"
            className="mt-4 font-serif leading-tight tracking-tight text-paper"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
          >
            The road here.
          </h2>
        </Reveal>

        <Reveal stagger as="ol" className="mt-14 flex flex-col gap-8">
          {TIMELINE.map((item) => (
            <li key={item.year + item.title}>
              <div className="group flex gap-6 md:gap-10">
                <div className="flex shrink-0 items-start gap-3 pt-0.5">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-paper/40 transition-transform duration-300 group-hover:scale-150" />
                  <span className="label-mono text-paper/60">{item.year}</span>
                </div>
                <div className="flex flex-1 flex-col gap-1 border-t border-paper/10 pt-1">
                  <p className="font-sans text-sm font-semibold text-paper transition-transform duration-300 group-hover:translate-x-1">{item.title}</p>
                  <p className="text-xs text-paper/60 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function SummaryCTA() {
  return (
    <section className="bg-black py-20 md:py-28">
      <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-20 md:pt-28">
        <Reveal stagger className="border border-paper/15 bg-paper/5 p-8 md:p-12">
          <SectionLabel index="06" label="WANT MORE?" tone="paper" />
          <p className="mt-6 font-serif text-2xl leading-snug tracking-tight text-paper md:text-3xl">
            {SUMMARY.ctaTitle}
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/55">
            {SUMMARY.ctaBody}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <TransitionLink
              to="/about"
              className="btn-light interactive-hover inline-flex cursor-pointer items-center gap-2"
            >
              Full Profile <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
            </TransitionLink>
            <a
              href={`mailto:${SOCIALS.email}`}
              className="btn-ghost interactive-hover inline-flex cursor-pointer items-center gap-2"
            >
              {SUMMARY.ctaLabel} <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
