import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { ArrowUpRight } from '../../components/ui/icons';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import certificatesRaw from '../../data/certificates.summary.json';
import type { Certificate } from '../../data/types';

const certificates: Certificate[] = certificatesRaw as Certificate[];

const THUMB_WIDTH = 426;
const THUMB_HEIGHT = 293;

export function SummaryCertificates() {
  const containerRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Floating preview mengikuti mouse di area sertifikat.
  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    const thumb = thumbRef.current;
    if (!container || !thumb) return;
    if (window.innerWidth < 768) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    gsap.set(thumb, { xPercent: -50, yPercent: -50, scale: 0, force3D: true });

    const xTo = gsap.quickTo(thumb, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(thumb, 'y', { duration: 0.35, ease: 'power3.out' });
    let hasPosition = false;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (!hasPosition) {
        gsap.set(thumb, { x, y });
        hasPosition = true;
      } else {
        xTo(x);
        yTo(y);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  // Pop-up preview + posisi slider sesuai baris yang di-hover.
  useEffect(() => {
    if (reducedMotion) return;
    const thumb = thumbRef.current;
    const slider = sliderRef.current;
    if (!thumb || !slider) return;

    if (hovered !== null) {
      gsap.to(thumb, {
        scale: 1,
        opacity: 1,
        visibility: 'visible',
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(slider, {
        y: -hovered * THUMB_HEIGHT,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    } else {
      gsap.to(thumb, {
        scale: 0,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        overwrite: 'auto',
        onComplete: () => gsap.set(thumb, { visibility: 'hidden' }),
      });
    }
  }, [hovered, reducedMotion]);

  return (
    <section className="bg-black py-20 md:py-28" aria-labelledby="summary-certs-title">
      <div className="hairline" style={{ background: 'rgba(251,249,249,0.08)' }} />
      <div className="container-page pt-20 md:pt-28">
        <Reveal stagger>
          <SectionLabel index="03" label="CERTIFICATES" tone="paper" />
          <h2
            id="summary-certs-title"
            className="mt-4 font-serif leading-tight tracking-tight text-paper"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 400 }}
          >
            15 credentials.
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative mt-14">
          <p className="label-mono-sm mb-5 text-paper/55">
            {certificates.length} credentials — hover to preview
          </p>

          <Reveal stagger as="ul" className="flex flex-col border-t border-paper/10">
            {certificates.map((cert, i) => (
              <li key={cert.id}>
                <div
                  className="group flex flex-col gap-3 border-b border-paper/10 py-5 transition-colors duration-200 hover:bg-paper/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="flex min-w-0 items-center gap-5">
                    <span className="label-mono shrink-0 text-paper/60">{cert.id}</span>

                    <div className="hidden h-12 w-20 shrink-0 overflow-hidden rounded border border-paper/10 bg-paper/5 sm:block">
                      <img
                        src={cert.preview}
                        alt=""
                        width={106}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="label-mono-sm text-paper/60">{cert.year}</span>
                        <span className="label-mono-sm truncate text-paper/60">{cert.issuer}</span>
                      </div>
                      <h3 className="mt-1 truncate font-serif text-lg text-paper transition-colors group-hover:underline">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-paper/60">
                        Skills: {cert.skills}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 self-start sm:self-center">
                    <a
                      href={cert.preview}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono-sm flex cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                      aria-label={`Preview: ${cert.title}`}
                    >
                      Preview <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono-sm flex cursor-pointer items-center gap-1 text-paper/55 transition-colors duration-150 hover:text-paper"
                      aria-label={`PDF: ${cert.title}`}
                    >
                      PDF <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </Reveal>

          {/* Floating preview (mengikuti mouse) */}
          {!reducedMotion && (
            <div
              ref={thumbRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-40 hidden overflow-hidden rounded-lg border border-paper/20 opacity-0 md:block"
              style={{
                width: THUMB_WIDTH,
                height: THUMB_HEIGHT,
                visibility: 'hidden',
              }}
            >
              <div
                ref={sliderRef}
                className="relative w-full"
                style={{ height: THUMB_HEIGHT * certificates.length }}
              >
                {certificates.map((item, index) => (
                  <div
                    key={item.id}
                    className="absolute left-0 flex w-full items-center justify-center bg-black"
                    style={{
                      top: index * THUMB_HEIGHT,
                      width: THUMB_WIDTH,
                      height: THUMB_HEIGHT,
                    }}
                  >
                    <img
                      src={item.preview}
                      alt=""
                      width={THUMB_WIDTH}
                      height={THUMB_HEIGHT}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
