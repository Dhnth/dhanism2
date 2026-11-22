import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Reveal } from '../../components/ui/Reveal';
import { SectionLabel } from '../../components/ui/SectionLabel';
import { MoveRight } from '../../components/ui/icons';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';
import certificatesRaw from '../../data/certificates.home.json';
import type { Certificate } from '../../data/types';
import { HOME_SECTIONS } from '../../data/profile';

const certificates: Certificate[] = certificatesRaw as Certificate[];

const THUMB_WIDTH = 426;
const THUMB_HEIGHT = 293;

export function CertificatesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  // Floating preview mengikuti mouse (pola HomeContent lama).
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

  // Pop-up + posisi slider sesuai sertifikat yang di-hover.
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
    <section className="bg-black" aria-labelledby="certs-title">
      <div className="hairline-dark" />
      <div className="container-page py-16 md:py-24">
        <Reveal stagger className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="04" label={HOME_SECTIONS.certificatesLabel} tone="paper" />
            <h2
              id="certs-title"
              className="mt-3 font-serif leading-tight tracking-tight text-paper"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 400 }}
            >
              {HOME_SECTIONS.certificatesTitle}
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/60">
            {HOME_SECTIONS.certificatesDescription}
          </p>
        </Reveal>

        <div ref={containerRef} className="relative">
          <Reveal stagger as="ul" className="flex w-full flex-col border-t border-paper/10">
            {certificates.map((cert, i) => (
              <li key={cert.id}>
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="group block border-b border-paper/10 px-4 py-8 transition-colors duration-200 hover:bg-paper/5 sm:-mx-4 sm:px-4"
                  aria-label={`View credential: ${cert.title}`}
                >
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <span className="label-mono text-paper/55">{cert.id}</span>
                    <span className="label-mono text-paper/55">{cert.year}</span>
                  </div>

                  <h3 className="font-serif text-xl leading-tight text-paper transition-colors group-hover:underline md:text-2xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-paper/60">{cert.issuer}</p>
                  <p className="mt-3 text-xs leading-relaxed text-paper/60">
                    <span className="font-mono text-paper/60">Skills:</span> {cert.skills}
                  </p>

                  <span className="label-mono-sm mt-4 inline-flex items-center gap-2 text-paper">
                    VIEW CREDENTIAL (PDF) <MoveRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </Reveal>

          {/* Floating thumbnail preview */}
          {!reducedMotion && (
            <div
              ref={thumbRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-40 hidden overflow-hidden rounded-lg border border-paper/20 opacity-0 shadow-2xl md:block"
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
