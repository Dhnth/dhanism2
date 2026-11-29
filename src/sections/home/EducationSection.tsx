import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { ArrowUpRight } from '../../components/ui/icons';
import { EDUCATION, ACADEMIC_HIGHLIGHT, HOME_SECTIONS } from '../../data/profile';

export function EducationSection() {
  return (
    <section className="bg-black" aria-labelledby="edu-title">
      <div className="hairline-dark" />
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          {/* Kiri sticky */}
          <Reveal stagger className="md:sticky md:top-28 md:self-start">
            <SectionLabel index="05" label={HOME_SECTIONS.educationLabel} tone="paper" />
            <h2
              id="edu-title"
              className="mt-3 font-serif leading-tight tracking-tight text-paper"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400 }}
            >
              {HOME_SECTIONS.educationTitle}
            </h2>
            <div className="hairline-dark mt-6" />
            <p className="mt-5 text-sm leading-relaxed text-paper/55">
              {HOME_SECTIONS.educationDescription}
            </p>
          </Reveal>

          {/* Kanan */}
          <div className="flex flex-col gap-4">
            {EDUCATION.map((edu, i) => (
              <Reveal key={edu.institution} delay={(i % 3) as 0 | 1 | 2}>
                <div className="card-hover-dark border border-paper/10 p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="label-mono-sm text-paper/55">{edu.period}</p>
                      <h3 className="mt-1 font-sans text-base font-semibold text-paper">
                        {edu.institution}
                      </h3>
                      {edu.major && (
                        <p className="mt-0.5 text-xs text-paper/60">{edu.major}</p>
                      )}
                    </div>
                    <a
                      href={edu.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group interactive-hover label-mono-sm flex shrink-0 cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                      aria-label={`${edu.institution} maps`}
                    >
                      Maps <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                    </a>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-paper/55">
                    {edu.description}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Academic highlight */}
            <Reveal>
              <div className="border border-paper bg-paper p-5 text-black md:p-6">
                <p className="label-mono text-black/55 mb-3">03.1 / ACADEMIC HIGHLIGHTS</p>
                <h3 className="font-sans text-sm font-semibold text-black leading-snug md:text-base">
                  {ACADEMIC_HIGHLIGHT.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-black/60">
                  {ACADEMIC_HIGHLIGHT.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
