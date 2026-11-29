import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { TransitionLink } from '../../components/ui/TransitionLink';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import aboutData from '../../data/projects.about.json';
import type { ProjectAbout, ProjectAboutFile } from '../../data/types';

gsap.registerPlugin(ScrollTrigger);

const { intro, projects, outro } = aboutData as ProjectAboutFile;

function ProjectRow({ project }: { project: ProjectAbout }) {
  const isTeam = project.type === 'team';

  return (
    <div className="group w-full">
      <Reveal
        stagger
        className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10"
      >
        {/* Kolom kiri — info lengkap */}
        <div className="w-full md:w-[55%]">
          <span className="font-serif text-[10vw] leading-none text-paper/15 md:text-[5rem]">
            ({project.id})
          </span>

          <h3 className="mt-2 flex flex-wrap items-center gap-4 font-serif text-2xl leading-tight tracking-tight text-paper md:text-4xl">
            {project.title}
            {isTeam && (
              <span className="shrink-0 border border-paper/30 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-paper/60">
                Team Project
              </span>
            )}
          </h3>

          <p className="mt-4 line-clamp-4 max-w-full text-sm leading-relaxed text-paper/60 md:line-clamp-none md:max-w-[85%] md:text-base">
            {project.description}
          </p>

          {/* Kontribusi (project tim) */}
          {project.role && project.contribution && (
            <div className="mt-6 max-w-full border-l-2 border-paper/30 pl-5 md:max-w-[85%]">
              <span className="label-mono-sm text-paper/55">
                My Role — {project.role}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">
                {project.contribution}
              </p>
            </div>
          )}

          {/* Seluruh tech stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="label-mono-sm border border-paper/20 px-2.5 py-1 text-paper/60"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-5 flex flex-wrap items-center gap-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-hover label-mono-sm inline-flex cursor-pointer items-center gap-2 border-b border-paper/40 pb-1 text-paper transition-colors duration-200 hover:border-paper/20 hover:text-paper/60"
              >
                Source{' '}
                <span className="btn-arrow-diagonal inline-block" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}
            {project.deploy && (
              <a
                href={project.deploy}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-hover label-mono-sm inline-flex cursor-pointer items-center gap-2 border-b border-paper/40 pb-1 text-paper transition-colors duration-200 hover:border-paper/20 hover:text-paper/60"
              >
                View Live{' '}
                <span className="btn-arrow-diagonal inline-block" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}
            <TransitionLink
              to={`/projects/${project.id}`}
              className="group interactive-hover label-mono-sm inline-flex cursor-pointer items-center gap-2 border border-paper/30 px-4 py-2 text-paper transition-[background-color,border-color] duration-200 hover:border-paper hover:bg-paper/10"
            >
              Case Study{' '}
              <span className="btn-arrow-diagonal inline-block" aria-hidden="true">
                ↗
              </span>
            </TransitionLink>
          </div>
        </div>

        {/* Kolom kanan — gambar */}
        <div className="w-full md:mt-0 md:flex md:w-[40%] md:items-center">
          <div className="relative h-[24vh] w-full overflow-hidden rounded border border-paper/10 md:h-[40vh]">
            <img
              src={project.image}
              alt={project.title}
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-90 transition-[opacity,transform] duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export function AboutProjects() {
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Efek pin + rotate yang sama seperti portfolio lama:
  // setiap project dipin di viewport, lalu project berikutnya mendorongnya
  // ke belakang (scale turun, rotasi X, dan overlay gelap).
  // Di mobile tetap stacked biasa supaya konten project tidak terpotong.
  useLayoutEffect(() => {
    const root = stackRef.current;
    if (!root || reducedMotion) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('[data-pin-rotate-section]'),
    );
    if (sections.length < 2) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, index) => {
        if (index >= sections.length - 1) return;

        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            endTrigger: sections[sections.length - 1],
            end: 'top top',
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          }),
        );

        triggers.push(
          ScrollTrigger.create({
            trigger: sections[index + 1],
            start: 'top bottom',
            end: 'top top',
            onUpdate: (self) => {
              const progress = self.progress;
              const overlay = section.querySelector<HTMLElement>('.pin-rotate-overlay');

              gsap.set(section, {
                scale: 1 - progress * 0.25,
                rotation: index % 2 === 0 ? progress * 5 : -progress * 5,
                rotationX: index % 2 === 0 ? progress * 40 : -progress * 40,
                transformOrigin: 'center center',
              });

              if (overlay) gsap.set(overlay, { opacity: progress * 0.4 });
            },
          }),
        );
      });

      // Layout baru selesai saat halaman masuk lewat transisi, jadi hitung
      // ulang setelah dua frame agar pin spacer tidak salah tinggi.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });

      return () => {
        cancelAnimationFrame(frame);
        triggers.forEach((trigger) => trigger.kill());
        sections.forEach((section) => {
          gsap.set(section, { clearProps: 'transform' });
          const overlay = section.querySelector<HTMLElement>('.pin-rotate-overlay');
          if (overlay) gsap.set(overlay, { clearProps: 'opacity' });
        });
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section className="bg-black" aria-labelledby="about-projects-title">
      <div className="container-page pt-20 md:pt-28">
        {/* Header */}
        <Reveal stagger className="mb-12">
          <SectionLabel index="03" label="MILESTONES & PROJECTS" tone="paper" />
          <h2
            id="about-projects-title"
            className="mt-4 max-w-2xl font-serif leading-tight tracking-tight text-paper"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
          >
            {intro.title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/55">
            {intro.subtitle}
          </p>
        </Reveal>

        <div className="hairline mb-12" style={{ background: 'rgba(251,249,249,0.1)' }} />
      </div>

      {/* Stack project — tiap section dipin & dirotasi seperti versi lama */}
      <div ref={stackRef} className="relative w-full">
        {projects.map((project, index) => (
          <section
            key={project.id}
            data-pin-rotate-section
            className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden border-b border-paper/10 bg-[#111111] py-12 [perspective:1000px] md:h-[100svh] md:min-h-0 md:py-[7vh]"
            style={{ transformStyle: 'preserve-3d' }}
            aria-label={`Project ${project.id}: ${project.title}`}
          >
            <div className="pin-rotate-overlay pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />

            <div className="container-page relative z-10 w-full">
              <ProjectRow project={project} />
            </div>

            <span
              className="pointer-events-none absolute bottom-6 right-5 z-10 font-mono text-[0.6875rem] uppercase tracking-[0.25em] text-paper/35 md:right-12"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </section>
        ))}
      </div>

      {/* Outro */}
      {outro && (
        <div className="container-page py-20 md:py-28">
          <Reveal>
            <div className="border-t border-paper/10 pt-12 text-center">
              <p className="font-serif text-2xl italic text-paper/60">{outro.title}</p>
              <p className="mt-2 text-sm text-paper/55">{outro.subtitle}</p>
            </div>
          </Reveal>
        </div>
      )}
    </section>
  );
}
