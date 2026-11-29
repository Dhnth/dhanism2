import { lazy, Suspense } from 'react';
import { Reveal } from '../../components/ui/Reveal';
import { HeroMeta, type HeroMetaRow } from '../../components/ui/HeroMeta';
import { ArrowUpRight } from '../../components/ui/icons';
import { HERO, SOCIALS, LOCATION } from '../../data/profile';

/** Info singkat hero — dekorasi, bukan link (redup → terang saat hover). */
const META_ROWS: HeroMetaRow[] = [
  { label: 'Based in', value: LOCATION.replace(', Indonesia', ' / ID') },
  { label: 'Focus', value: 'Full-Stack Web & Systems' },
  { label: 'Status', value: 'Open for internships', dot: true },
];

const FluidCanvas = lazy(() => import('../../components/fluid/FluidCanvas'));

export function Hero() {
  return (
    <section
      className="relative flex h-[100svh] min-h-[585px] flex-col bg-black text-paper overflow-hidden"
      aria-label="Hero"
    >
      {/* Fluid / fallback */}
      <Reveal variant="fade" className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 bg-black" />}>
          <FluidCanvas />
        </Suspense>
      </Reveal>

      {/* Watermark */}
      <div className="watermark pointer-events-none select-none" aria-hidden="true">
        <span
          className="font-serif font-bold text-white"
          style={{ fontSize: 'clamp(8rem, 25vw, 20rem)', opacity: 0.04, letterSpacing: '-0.05em' }}
        >
          {HERO.watermark}
        </span>
      </div>

      {/* Konten utama — left-bottom */}
      <Reveal stagger className="container-page hero-pad relative z-10 mt-auto">
        <p className="label-mono mb-5 text-paper/60">{HERO.label}</p>

        <h1
          className="font-serif text-paper"
          style={{
            fontSize: 'clamp(3rem, 9vw, 7.5rem)',
            fontWeight: 400,
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
          }}
        >
          {HERO.name[0]}
          <br />
          {HERO.name[1]}
        </h1>

        <p className="mt-5 max-w-[372px] font-mono text-xs font-medium uppercase tracking-[0.14em] text-paper/60 sm:max-w-xs">
          {HERO.role}
        </p>

        {/* Deskripsi — sembunyikan di mobile kecil */}
        <p className="mt-4 hidden max-w-sm text-sm leading-relaxed text-paper/60 sm:block md:max-w-md">
          {HERO.description}
        </p>

        {/* CTA row */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${SOCIALS.email}`}
            className="group interactive-hover label-mono-sm inline-flex cursor-pointer items-center gap-2 border border-paper/25 px-5 py-2.5 text-paper/70 transition-[background-color,border-color,color] duration-200 hover:border-paper hover:bg-paper/10 hover:text-paper"
          >
            GET IN TOUCH
            <ArrowUpRight className="btn-arrow-diagonal h-3.5 w-3.5" />
          </a>
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group interactive-hover label-mono-sm cursor-pointer text-paper/55 transition-colors duration-200 hover:text-paper"
          >
            GitHub{' '}
            <span className="btn-arrow-diagonal inline-block" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </Reveal>

      {/* Meta singkat — kanan bawah (desktop), interaktif seperti socials sidebar */}
      <HeroMeta
        rows={META_ROWS}
        className="absolute bottom-24 right-6 z-10 hidden w-[346px] md:block md:right-16"
      />

      {/* Meta singkat — atas (mobile), mengisi ruang atas yang kosong */}
      <Reveal
        stagger
        className="absolute inset-x-0 top-24 z-10 px-6 md:hidden"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="label-mono-sm text-paper/50">{HERO.sideLeft}</span>
          <span className="label-mono-sm flex items-center gap-2 text-paper/70">
            <span className="h-1 w-1 shrink-0 bg-paper/70" aria-hidden="true" />
            {META_ROWS[2].value}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-paper/15 pt-4">
          {META_ROWS.slice(0, 2).map((fact) => (
            <div key={fact.label}>
              <p className="label-mono-sm text-paper/50">{fact.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/75">{fact.value}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Sisi kiri vertikal — desktop */}
      <div
        className="absolute bottom-20 left-6 hidden rotate-180 md:flex"
        aria-hidden="true"
        style={{ writingMode: 'vertical-rl', zIndex: 1 }}
      >
        <span className="label-mono-sm text-paper/60">{HERO.sideLeft}</span>
      </div>

      {/* Sisi kanan: SCROLL — desktop */}
      <div
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        <div className="h-16 w-px bg-paper/15" />
        <span
          className="label-mono-sm text-paper/60"
          style={{ writingMode: 'vertical-rl', letterSpacing: '0.3em' }}
        >
          {HERO.sideRight}
        </span>
        <div className="h-16 w-px bg-paper/15" />
      </div>
    </section>
  );
}
