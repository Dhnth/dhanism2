import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { TransitionLink } from '../../components/ui/TransitionLink';
import { ArrowUpRight } from '../../components/ui/icons';
import summaryData from '../../data/projects.summary.json';
import type { ProjectSummary } from '../../data/types';

const projects: ProjectSummary[] = (summaryData as { projects: ProjectSummary[] }).projects;

export function SummaryProjects() {
  return (
    <section className="bg-black py-20 md:py-28" aria-labelledby="summary-projects-title">
      <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-20 md:pt-28">
        <Reveal stagger>
          <SectionLabel index="02" label="PROJECT HIGHLIGHTS" tone="paper" />
          <h2
            id="summary-projects-title"
            className="mt-4 font-serif leading-tight tracking-tight text-paper"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
          >
            Featured work.
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-10">
          {projects.map((project, i) => {
            const id = String(project.id).padStart(2, '0');
            return (
              <Reveal key={project.id} delay={(i % 3) as 0 | 1 | 2}>
                <article className="card-hover-dark group border border-paper/10 p-6 md:p-8">
                  <div className="flex flex-col gap-6 md:flex-row md:gap-12">
                    {/* Meta */}
                    <div className="shrink-0 md:w-48">
                      <span className="label-mono text-paper/60">{id}</span>
                      {project.role && (
                        <p className="mt-2 text-xs text-paper/60">{project.role}</p>
                      )}
                      {project.year && (
                        <p className="label-mono-sm mt-1 text-paper/60">{project.year}</p>
                      )}
                    </div>

                    {/* Konten */}
                    <div className="flex flex-1 flex-col gap-4">
                      <h3 className="font-serif text-2xl text-paper leading-tight tracking-tight group-hover:underline">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-paper/55">
                        {project.description}
                      </p>

                      {/* Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="label-mono-sm border border-paper/15 px-2 py-1 text-paper/55"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex flex-wrap gap-5 mt-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group interactive-hover label-mono-sm flex cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                          >
                            Source <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                          </a>
                        )}
                        {project.deploy && (
                          <a
                            href={project.deploy}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group interactive-hover label-mono-sm flex cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                          >
                            Live <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                          </a>
                        )}
                        <TransitionLink
                          to={`/projects/${id}`}
                          className="group interactive-hover label-mono-sm flex cursor-pointer items-center gap-1 border border-paper/25 px-3 py-1.5 text-paper/75 transition-[background-color,border-color,color] duration-150 hover:border-paper hover:bg-paper/10 hover:text-paper"
                        >
                          Case Study <ArrowUpRight className="btn-arrow-diagonal h-3 w-3" />
                        </TransitionLink>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
