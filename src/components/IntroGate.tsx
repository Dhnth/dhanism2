import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Phase = 'stacking' | 'entering' | 'ready';

type IntroGateProps = {
  /** Halaman/konten yang dibuka setelah intro. */
  children: ReactNode;
  /** Kata besar di tengah. */
  text?: string;
  /** Foto yang bertumpuk satu per satu di atas kata (maks 10 dipakai). */
  images: string[];
  /** Warna layar intro. */
  bgColor?: string;
  /** Warna kata besar. */
  wordColor?: string;
  /** Warna tombol Skip, cue, dan counter. */
  uiColor?: string;
  /** Class Tailwind untuk background halaman di bawah intro (samakan dengan bg section Anda). */
  shopClassName?: string;
  /** Hanya tampil sekali per sesi browser. Set false saat testing. */
  once?: boolean;
  storageKey?: string;
  /** Dipanggil ketika halaman mulai naik (mulai animasi hero di sini). */
  onEnter?: () => void;
  /** Dipanggil ketika intro selesai total. */
  onComplete?: () => void;
};

// Posisi tiap foto dalam satuan em (offset dari tengah), sama pola dengan referensi
const OFFSETS: Array<[number, number]> = [
  [-0.08, 0.03],
  [0.06, 0.05],
  [0.1, -0.08],
  [-0.07, 0.02],
  [0.04, 0.07],
  [0.09, 0.03],
  [0.05, -0.06],
  [-0.04, 0.07],
  [-0.07, -0.04],
  [0, 0],
];

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function IntroGate({
  children,
  text = 'DHANIS',
  images,
  bgColor = '#ffffff',
  wordColor = '#0a0a0a',
  uiColor = '#0a0a0a',
  shopClassName = 'bg-paper',
  once = true,
  storageKey = 'intro-gate-seen',
  onEnter,
  onComplete,
}: IntroGateProps) {
  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === 'undefined') return 'ready';
    if (reducedMotion()) return 'ready';
    if (once) {
      try {
        if (sessionStorage.getItem(storageKey) === '1') return 'ready';
      } catch {
        /* abaikan */
      }
    }
    return 'stacking';
  });
  const active = phase !== 'ready';

  const stageRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const cb = useRef({ onEnter, onComplete });
  cb.current = { onEnter, onComplete };

  const looks = images.length
    ? Array.from({ length: Math.min(10, Math.max(images.length, 6)) }, (_, i) => images[i % images.length])
    : [];

  function finish() {
    if (once) {
      try {
        sessionStorage.setItem(storageKey, '1');
      } catch {
        /* abaikan */
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setPhase('ready');
  }

  // Setelah intro hilang: ukur ulang layout (ScrollTrigger / grid) dan beri tahu parent
  useLayoutEffect(() => {
    if (phase !== 'ready') return;
    // Revert GSAP sebelum halaman diukur ulang. Ini juga mengembalikan
    // overflow html dan mematikan observer/keydown dari fase intro.
    cleanupRef.current?.();
    cleanupRef.current = null;
    window.dispatchEvent(new Event('resize'));
    requestAnimationFrame(() => ScrollTrigger.refresh());
    cb.current.onComplete?.();
  }, [phase]);

  useLayoutEffect(() => {
    if (phase !== 'stacking') return;
    const curtain = curtainRef.current;
    const outer = outerRef.current;
    const inner = innerRef.current;
    const shop = shopRef.current;
    if (!curtain || !outer || !inner || !shop) return;

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    let cleaned = false;

    const ctx = gsap.context(() => {
      const glyphs = curtain.querySelectorAll('[data-glyph-ink]');
      const faces = curtain.querySelectorAll('[data-face]');
      const word = curtain.querySelector('[data-word]');
      const count = curtain.querySelector('[data-count]');
      const counter = { value: 0 };
      let requested = false;
      let done = false;

      // Fase 2: halaman naik sebagai panel, intro ikut bergeser sedikit (parallax)
      const arrival = gsap
        .timeline({
          paused: true,
          defaults: { duration: 1.05, ease: 'power1.inOut' },
          onStart: () => {
            setPhase('entering');
            cb.current.onEnter?.();
          },
          onComplete: () => {
            if (done) return;
            done = true;
            finish();
          },
        })
        .set(outer, { autoAlpha: 1 }, 0)
        .fromTo(
          [outer, inner],
          { yPercent: (i: number) => (i ? -100 : 100) },
          { yPercent: 0, immediateRender: false },
          0,
        )
        .fromTo(shop, { y: () => window.innerHeight * 0.15 }, { y: 0, immediateRender: false }, 0)
        .to(curtain, { yPercent: -15 }, 0);

      // Fase 1: huruf naik dari bawah + foto menumpuk satu per satu (steps = potong, tanpa fade)
      const stack = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            if (requested) stack.reverse();
          },
          onReverseComplete: () => {
            arrival.play();
          },
        })
        .fromTo(
          faces,
          { autoAlpha: 0, scale: 0.96 },
          { autoAlpha: 1, scale: 1, duration: 0.04, stagger: 0.125, ease: 'steps(1)' },
          0.16,
        )
        .fromTo(
          glyphs,
          { yPercent: 112 },
          { yPercent: 0, stagger: { amount: 1.08 }, duration: 0.42, ease: 'expo.out' },
          0,
        )
        // Sesaat huruf menutupi foto; saat reverse, tumpang tindih ini ikut diputar balik
        .set(word, { zIndex: 2 }, 1.08)
        .set(word, { zIndex: 0 }, 1.3);

      gsap.set(word, { visibility: 'visible' });
      gsap.to(counter, {
        value: 100,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: () => {
          if (count) count.textContent = String(Math.floor(counter.value)).padStart(3, '0');
        },
      });

      const enterShop = () => {
        if (requested || done) return;
        requested = true;
        // Gestur lebih awal menunggu foto terakhir, lalu timeline dibalik
        if (stack.progress() === 1) stack.reverse();
      };

      const observer = ScrollTrigger.observe({
        target: curtain,
        type: 'wheel,touch,pointer',
        wheelSpeed: -1,
        onUp: enterShop,
        tolerance: 10,
        lockAxis: true,
        preventDefault: true,
        allowClicks: true,
        ignore: curtain.querySelectorAll('button'),
      });

      const keyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          finish();
          return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        if (e.target instanceof Element && e.target.closest('button, a, input, textarea')) return;
        if (['ArrowDown', 'PageDown', ' ', 'End'].includes(e.key)) {
          e.preventDefault();
          enterShop();
        }
      };
      window.addEventListener('keydown', keyDown);

      stack.play();

      return () => {
        observer.kill();
        window.removeEventListener('keydown', keyDown);
      };
    }, curtain);

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      ctx.revert();
      html.style.overflow = prevOverflow;
    };

    cleanupRef.current = cleanup;

    return () => {
      cleanupRef.current = null;
      cleanup();
    };
    // Setup intro cukup sekali. Jangan di-cleanup saat phase berubah ke
    // 'entering', karena itu akan mematikan timeline arrival di tengah jalan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={stageRef}
      className={active ? 'h-dvh overflow-clip' : undefined}
    >
      {/* Halaman asli. Saat intro aktif: panel tetap, tersembunyi, menunggu naik. */}
      <div
        ref={outerRef}
        className={active ? 'invisible fixed inset-0 z-[26] h-dvh overflow-hidden' : undefined}
      >
        <div ref={innerRef} className={active ? 'h-full overflow-hidden' : undefined}>
          <div ref={shopRef} className={active ? `min-h-dvh ${shopClassName}` : undefined}>
            {children}
          </div>
        </div>
      </div>

      {active && (
        <section
          ref={curtainRef}
          aria-label="Introduction"
          className="fixed inset-0 z-[25] grid h-dvh place-items-center overflow-clip"
          style={{ background: bgColor, color: wordColor }}
        >
          <button
            ref={skipRef}
            type="button"
            onClick={finish}
            className="absolute bottom-4 right-4 z-[3] min-h-11 text-xs font-extrabold transition-opacity duration-200 hover:opacity-60 hover:underline md:bottom-8 md:right-8"
            style={{ color: uiColor }}
          >
            Skip intro ↗
          </button>

          <div
            className="relative isolate grid place-items-center leading-[.92]"
            style={{ fontSize: 'clamp(2rem, min(18vw, 30svh), 18rem)' }}
          >
            {/* Kata besar: tiap huruf di dalam kotak overflow-clip, naik dari bawah */}
            <div
              data-word
              className="pointer-events-none relative z-0 invisible"
              style={{ transform: 'scaleX(1.15)' }}
              aria-hidden="true"
            >
              <span className="inline-flex w-max items-end font-extrabold tracking-[-0.075em]">
                {Array.from(text).map((letter, i) => (
                  <span key={i} className="block overflow-clip">
                    <span data-glyph-ink className="block pb-[.095em] pl-0 pr-[.028em] pt-[.055em]">
                      {letter}
                    </span>
                  </span>
                ))}
              </span>
            </div>

            {/* Tumpukan foto persegi di tengah */}
            <div className="pointer-events-none absolute inset-0 z-[1] text-[.84em]" aria-hidden="true">
              {looks.map((src, i) => {
                const [x, y] = OFFSETS[i % OFFSETS.length];
                return (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 aspect-video w-[1.35em]"
                    style={
                      {
                        transform: `translate(calc(-50% + ${x}em), calc(-50% + ${y}em))`,
                        zIndex: i + 1,
                      } as CSSProperties
                    }
                  >
                    <span
                      data-face
                      className="invisible block h-full w-full overflow-hidden bg-white/10 opacity-0"
                    >
                      <img
                        src={src}
                        alt=""
                        width={640}
                        height={360}
                        draggable={false}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover"
                      />
                    </span>
                  </span>
                );
              })}
            </div>

            <span
              data-count
              aria-hidden="true"
              className="absolute z-[2] left-[calc(107.5%+.46rem)] top-[-.28em] font-mono font-semibold leading-none tabular-nums md:left-[calc(107.5%+.9rem)]"
              style={{ fontSize: 'clamp(.67rem, 1.1vw, 1rem)' }}
            >
              000
            </span>
          </div>

          <span
            className="absolute bottom-5 inline-flex items-center gap-1.5 text-xs font-bold md:bottom-8"
            style={{ color: uiColor }}
          >
            Scroll to enter ↓
          </span>
        </section>
      )}
    </div>
  );
}

export default IntroGate;
