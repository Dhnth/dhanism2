import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { HeroMeta, type HeroMetaRow } from '../../components/ui/HeroMeta';
import { ABOUT, LOCATION } from '../../data/profile';

/** Info singkat hero — dekorasi, bukan link (redup → terang saat hover). */
const META_ROWS: HeroMetaRow[] = [
  { label: 'Based in', value: LOCATION.replace(', Indonesia', ' / ID') },
  { label: 'Currently', value: 'Software Engineering Student' },
  { label: 'Status', value: 'Open for internships', dot: true },
];

export function AboutHero() {
  return (
    <section
      className="relative bg-black text-paper pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
      aria-labelledby="about-hero-title"
    >
      {/* Watermark */}
      <div className="watermark" aria-hidden="true">
        <span
          className="text-[22vw] font-bold text-white"
          style={{ opacity: 0.03, letterSpacing: '-0.05em' }}
        >
          {ABOUT.watermark}
        </span>
      </div>

      <div className="container-page relative z-10">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_346px] md:items-start md:gap-16">
          <div>
            <Reveal>
              <SectionLabel index={ABOUT.label.split(' / ')[0]} label={ABOUT.label.split(' / ')[1]} tone="paper" />
            </Reveal>

            <Reveal delay={1}>
              <h1
                id="about-hero-title"
                className="mt-6 font-serif leading-[0.92] tracking-[-0.04em] text-paper max-w-3xl"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)', fontWeight: 400 }}
              >
                {ABOUT.title}
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-8 max-w-lg text-sm leading-relaxed text-paper/60">
                {ABOUT.description}
              </p>
            </Reveal>

            <Reveal>
              <p className="mt-10 label-mono text-paper/55">{ABOUT.location}</p>
            </Reveal>
          </div>

          {/* Meta singkat — kanan atas (desktop), interaktif seperti socials sidebar */}
          <HeroMeta rows={META_ROWS} className="hidden md:mt-2 md:block" />
        </div>

        {/* Parameters */}
        <Reveal stagger className="mt-16 grid grid-cols-1 gap-px border border-paper/10 sm:grid-cols-3">
          {/* Experience */}
          <div className="bg-paper/5 p-6">
            <p className="label-mono text-paper/55 mb-2">Experience</p>
            <p className="font-serif text-5xl text-paper leading-none tracking-tight">
              {ABOUT.parameters[0].value}
              <span className="ml-1 text-xl text-paper/60">{ABOUT.parameters[0].suffix}</span>
            </p>
          </div>
          {/* Core Stack */}
          <div className="bg-paper/5 p-6">
            <p className="label-mono text-paper/55 mb-2">Core Stack</p>
            <ul className="flex flex-wrap gap-2">
              {ABOUT.facts.coreStack.map((s) => (
                <li key={s} className="label-mono-sm border border-paper/15 px-2 py-1 text-paper/70">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {/* Focus Areas */}
          <div className="bg-paper/5 p-6">
            <p className="label-mono text-paper/55 mb-2">Focus Areas</p>
            <ul className="flex flex-wrap gap-2">
              {ABOUT.facts.focusAreas.map((s) => (
                <li key={s} className="label-mono-sm border border-paper/15 px-2 py-1 text-paper/70">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
