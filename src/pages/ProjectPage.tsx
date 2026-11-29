import { useParams } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import RouteMeta from '../components/layout/RouteMeta';
import { TransitionLink } from '../components/ui/TransitionLink';
import { Reveal } from '../components/ui/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ArrowLeft, ArrowUpRight } from '../components/ui/icons';
import { SiteFooter } from '../sections/SiteFooter';
import { SITE_NAME, SITE_URL } from '../data/profile';
import type { ProjectDetail, ProjectDetailsFile } from '../data/types';

// Synchronous load setelah chunk tersedia (Vite inline JSON)
import detailsRaw from '../data/projectDetails.json';
const allProjects: ProjectDetail[] = (detailsRaw as ProjectDetailsFile).projects;

function getProject(id: string): ProjectDetail | undefined {
  const padded = id.padStart(2, '0');
  return allProjects.find((p) => p.id === padded);
}

function getAdjacentProjects(id: string): { prev?: ProjectDetail; next?: ProjectDetail } {
  const idx = allProjects.findIndex((p) => p.id === id.padStart(2, '0'));
  return {
    prev: idx > 0 ? allProjects[idx - 1] : undefined,
    next: idx < allProjects.length - 1 ? allProjects[idx + 1] : undefined,
  };
}

/** Nomor daftar bernomor */
function NumberedList({ items }: { items: string[] }) {
  return (
    <Reveal stagger as="ol" className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4">
          <span className="label-mono shrink-0 text-paper/60">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="text-sm leading-relaxed text-paper/65">{item}</span>
        </li>
      ))}
    </Reveal>
  );
}

export default function ProjectPage() {
  const { id = '' } = useParams<{ id: string }>();
  const project = getProject(id);

  if (!project) {
    // Lazy-import NotFoundPage saat tidak ada data
    const NotFoundPage = lazy(() => import('./NotFoundPage'));
    return (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <NotFoundPage />
      </Suspense>
    );
  }

  const { prev, next } = getAdjacentProjects(id);
  const isTeam = project.type === 'team';
  const paddedId = project.id;

  return (
    <>
      <RouteMeta
        title={`${project.title} — ${SITE_NAME}`}
        description={project.overview.slice(0, 160)}
        path={`/projects/${paddedId}`}
        image={project.image}
        imageAlt={`${project.title} — project screenshot`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
            {
              '@type': 'ListItem',
              position: 3,
              name: project.title,
              item: `${SITE_URL}/projects/${paddedId}`,
            },
          ],
        }}
      />

      <div className="bg-black text-paper">
        {/* Hero case study */}
        <section
          className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden"
          aria-labelledby="project-title"
        >
          {/* Watermark id */}
          <div className="watermark" aria-hidden="true">
            <span
              className="font-serif font-bold text-white"
              style={{
                fontSize: 'clamp(8rem, 25vw, 20rem)',
                opacity: 0.03,
                letterSpacing: '-0.05em',
              }}
            >
              {paddedId}
            </span>
          </div>

          <div className="container-page relative z-10">
            {/* Back */}
            <Reveal stagger>
              <TransitionLink
                to="/about"
                className="group interactive-hover label-mono-sm mb-10 flex cursor-pointer items-center gap-2 text-paper/55 transition-colors duration-150 hover:text-paper"
              >
                <ArrowLeft className="btn-arrow-left h-3.5 w-3.5" />
                Back to projects
              </TransitionLink>

              <SectionLabel
                index="04 / CASE STUDY"
                label={isTeam ? 'TEAM PROJECT' : 'SOLO PROJECT'}
                tone="paper"
              />
            </Reveal>

            <Reveal>
              <h1
                id="project-title"
                className="mt-6 font-serif leading-[0.92] tracking-[-0.04em] text-paper"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)', fontWeight: 400 }}
              >
                {project.title}
              </h1>
            </Reveal>

            {/* Meta role */}
            <Reveal delay={1}>
              <p className="mt-4 text-sm text-paper/60">
                {isTeam && project.teamRole
                  ? `${project.teamRole}${project.contribution ? ` — ${project.contribution}` : ''}`
                  : project.role}
              </p>
            </Reveal>

            {/* CTA buttons */}
            <Reveal delay={2}>
              <div className="mt-8 flex flex-wrap gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost interactive-hover inline-flex cursor-pointer items-center gap-2"
                  >
                    Source Code <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
                  </a>
                )}
                {project.deploy && (
                  <a
                    href={project.deploy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light interactive-hover inline-flex cursor-pointer items-center gap-2"
                  >
                    View Live <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>

            {/* Gambar utama */}
            <Reveal>
              <div className="mt-12 overflow-hidden border border-paper/10" style={{ aspectRatio: '16/9' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  width={1200}
                  height={675}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 md:py-20" aria-label="Overview">
          <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
          <div className="container-page pt-16 md:pt-20">
            <Reveal stagger className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="label-mono text-paper/55 mb-4">01 / OVERVIEW</h2>
                <p className="text-sm leading-relaxed text-paper/65">{project.overview}</p>
              </div>

              {/* Tech stack tags */}
              <div>
                <h3 className="label-mono text-paper/55 mb-4">TECH STACK</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="label-mono-sm border border-paper/15 px-3 py-1.5 text-paper/55"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="py-16 md:py-20" aria-label="Problem and Solution">
          <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
          <div className="container-page pt-16 md:pt-20">
            <Reveal stagger className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <h2 className="label-mono text-paper/55 mb-4">02 / PROBLEM</h2>
                <p className="text-sm leading-relaxed text-paper/65">{project.problem}</p>
              </div>
              <div>
                <h2 className="label-mono text-paper/55 mb-4">03 / SOLUTION</h2>
                <p className="text-sm leading-relaxed text-paper/65">{project.solution}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-16 md:py-20" aria-labelledby="features-title">
          <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
          <div className="container-page pt-16 md:pt-20">
            <Reveal>
              <h2 id="features-title" className="label-mono text-paper/55 mb-8">04 / KEY FEATURES</h2>
            </Reveal>
            <NumberedList items={project.keyFeatures} />
          </div>
        </section>

        {/* Tech Decisions + Challenges */}
        <section className="py-16 md:py-20" aria-label="Tech decisions and challenges">
          <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
          <div className="container-page pt-16 md:pt-20">
            <div className="grid gap-12 md:grid-cols-2 md:gap-16">
              <div>
                <Reveal>
                  <h2 className="label-mono text-paper/55 mb-6">05 / TECH DECISIONS</h2>
                </Reveal>
                <NumberedList items={project.techDecisions} />
              </div>
              <div>
                <Reveal delay={1}>
                  <h2 className="label-mono text-paper/55 mb-6">06 / CHALLENGES</h2>
                </Reveal>
                <NumberedList items={project.challenges} />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-16 md:py-20" aria-labelledby="highlights-title">
          <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
          <div className="container-page pt-16 md:pt-20">
            <Reveal>
              <h2 id="highlights-title" className="label-mono text-paper/55 mb-6">07 / HIGHLIGHTS</h2>
            </Reveal>
            <Reveal stagger as="ul" className="flex flex-wrap gap-3">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="border border-paper/15 bg-paper/5 px-4 py-2 text-sm text-paper/70"
                >
                  {h}
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Prev / Next */}
        {(prev || next) && (
          <section className="py-16 md:py-20" aria-label="Previous and next projects">
            <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
            <div className="container-page pt-16 md:pt-20">
              <Reveal stagger className="grid gap-4 sm:grid-cols-2">
                {prev && (
                  <TransitionLink
                    to={`/projects/${prev.id}`}
                    className="group flex cursor-pointer flex-col gap-2 border border-paper/10 p-6 transition-colors duration-150 hover:border-paper/30"
                  >
                    <span className="label-mono-sm text-paper/60">← Previous</span>
                    <span className="font-serif text-lg text-paper leading-tight">
                      {prev.title}
                    </span>
                  </TransitionLink>
                )}
                {next && (
                  <TransitionLink
                    to={`/projects/${next.id}`}
                    className="group flex cursor-pointer flex-col gap-2 border border-paper/10 p-6 text-right transition-colors duration-150 hover:border-paper/30 sm:col-start-2"
                  >
                    <span className="label-mono-sm text-paper/60">Next →</span>
                    <span className="font-serif text-lg text-paper leading-tight">
                      {next.title}
                    </span>
                  </TransitionLink>
                )}
              </Reveal>
            </div>
          </section>
        )}
      </div>

      <SiteFooter tone="dark" />
    </>
  );
}
