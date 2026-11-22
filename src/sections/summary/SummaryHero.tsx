import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { HeroMeta, type HeroMetaRow } from '../../components/ui/HeroMeta';
import { SUMMARY, STATS, LOCATION } from '../../data/profile';

/** Info singkat hero — dekorasi, bukan link (redup → terang saat hover). */
const META_ROWS: HeroMetaRow[] = [
  { label: 'Based in', value: LOCATION.replace(', Indonesia', ' / ID') },
  { label: 'Focus', value: 'Systems & Interactive Web' },
  { label: 'Status', value: 'Open for internships', dot: true },
];

export function SummaryHero() {
  return (
    <section
      className="relative bg-black text-paper pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
      aria-labelledby="summary-title"
    >
      {/* Watermark */}
      <div className="watermark" aria-hidden="true">
        <span
          className="text-[22vw] font-bold text-white"
          style={{ opacity: 0.03, letterSpacing: '-0.05em' }}
        >
          {SUMMARY.watermark}
        </span>
      </div>

      <div className="container-page relative z-10">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_346px] md:items-start md:gap-16">
          <div>
            <Reveal>
              <SectionLabel
                index={SUMMARY.label.split(' / ')[0]}
                label={SUMMARY.label.split(' / ')[1]}
                tone="paper"
              />
            </Reveal>

            <Reveal delay={1}>
              <h1
                id="summary-title"
                className="mt-6 font-serif leading-[0.92] tracking-[-0.04em] text-paper max-w-2xl"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)', fontWeight: 400 }}
              >
                {SUMMARY.title}
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-8 max-w-lg text-sm leading-relaxed text-paper/60">
                {SUMMARY.description}
              </p>
            </Reveal>

            <Reveal>
              <p className="mt-6 label-mono text-paper/60">{SUMMARY.meta}</p>
            </Reveal>
          </div>

          {/* Meta singkat — kanan atas (desktop), interaktif seperti socials sidebar */}
          <HeroMeta rows={META_ROWS} className="hidden md:mt-2 md:block" />
        </div>

        {/* Stats */}
        <Reveal stagger className="mt-16 grid grid-cols-2 gap-px border border-paper/10 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-paper/5 p-6 transition-colors duration-300 hover:bg-paper/[0.09]"
            >
              <p
                className="font-serif text-5xl text-paper leading-none tracking-[-0.04em]"
              >
                {stat.value}
              </p>
              <p className="label-mono-sm mt-2 text-paper/55">{stat.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Profile — foto & ringkasan dari portfolio lama */}
        <Reveal>
          <div className="mt-14 grid gap-8 border border-paper/10 bg-paper/5 p-6 md:grid-cols-[293px_1fr] md:p-10">
            <img
              src="/img/dhanis.webp"
              alt="Dhanis Fathan Gunawan"
              width={760}
              height={760}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full max-w-[293px] border border-paper/10 object-cover grayscale"
            />
            <div>
              <p className="label-mono text-paper/55">Full-Stack Web Developer</p>
              <p className="mt-3 font-serif text-3xl leading-tight tracking-tight text-paper md:text-4xl">
                Dhanis Fathan Gunawan
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/60">
                Software engineering student crafting performant web applications,
                clean backend architectures, and thoughtful interfaces — with a growing
                interest in animation, design systems, and interactive experiences.
              </p>
              <div className="mt-6 flex flex-col gap-1.5">
                <p className="label-mono-sm text-paper/55">Banjar, West Java, Indonesia</p>
                <p className="label-mono-sm text-paper/55">Est. 2026 / Portfolio</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
