import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export type ProjectsGridItem = {
  text: string;
  link: string;
  image: string;
  year?: string;
};

/**
 * Ukuran dalam vw.
 * w   = lebar kartu (tinggi otomatis 16:9)
 * gap = jarak antar kartu (horizontal & vertikal)
 * "start" = baris di dasar layar (kecil, banyak gambar)
 * "end"   = baris di puncak layar (besar, sedikit gambar)
 */
type SizeConfig = {
  startW: number;
  endW: number;
  startGap: number;
  endGap: number;
};

type ProjectsGridProps = {
  items: ProjectsGridItem[];
  rows?: number;
  /**
   * Kartu per baris. Pakai angka GANJIL supaya kartu tengah tepat di tengah layar.
   * Harus cukup banyak agar baris selalu melebihi layar (tidak ada space kosong).
   */
  perRow?: number;
  /** Desktop: dasar = 5 kartu kecil, puncak = 3 kartu besar */
  desktop?: SizeConfig;
  /** Mobile: dasar = 3 kartu kecil, puncak = kartu membesar ~2x */
  mobile?: SizeConfig;
  /** Aktifkan Lenis internal. Biarkan false jika app sudah punya Lenis global. */
  smooth?: boolean;
  onItemClick?: (
    item: ProjectsGridItem,
    index: number,
    event: React.MouseEvent<HTMLElement>,
  ) => void;
  className?: string;
};

type Cell = ProjectsGridItem & { id: string; flatIndex: number };

// 5 * 17.6 + 4 * 3   = 100vw  -> 5 kartu pas memenuhi layar di dasar
// 3 * 32.5 + 2 * 1.2 = 99.9vw -> 3 kartu pas memenuhi layar di puncak
const DEFAULT_DESKTOP: SizeConfig = { startW: 17.6, endW: 32.5, startGap: 3, endGap: 1.2 };

// 3 * 30 + 2 * 4 = 98vw -> 3 kartu kecil di dasar.
// 3 * 30 + 2 * 4 = 98vw -> muat di 100vw dengan nyaman (tidak ada zoom di mobile)
const DEFAULT_MOBILE: SizeConfig = { startW: 30, endW: 30, startGap: 4, endGap: 4 };

// Progress maksimum saat baris sudah jauh di atas layar (tidak terlihat)
const MAX_PROGRESS = 2.2;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* -------------------------------------------------------------------------- */
/*                              MOBILE VERSION                                */
/* -------------------------------------------------------------------------- */

function MobileProjectsList({
  items,
  onItemClick,
  className = '',
}: {
  items: ProjectsGridItem[];
  onItemClick?: ProjectsGridProps['onItemClick'];
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-mobile-card]'));

    // IntersectionObserver = ringan, tidak ada scroll listener per frame.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';
            io.unobserve(el);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );

    cards.forEach((el, i) => {
      // stagger kecil agar munculnya tidak barengan, tapi tetap ringan
      el.style.transitionDelay = `${Math.min(i % 3, 2) * 60}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <div
      ref={rootRef}
      className={`w-full bg-black px-4 py-6 ${className}`}
    >
      <div className="mx-auto flex max-w-md flex-col gap-4">
        {items.map((item, i) => (
          <a
            key={`${item.link}-${i}`}
            href={item.link}
            data-mobile-card
            onClick={(e) => onItemClick?.(item, i, e)}
            className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-white/10"
            style={{
              opacity: 0,
              transform: 'translate3d(0, 24px, 0)',
              transition: 'opacity 500ms ease, transform 500ms ease',
              willChange: 'opacity, transform',
            }}
            aria-label={item.text}
          >
            <img
              src={item.image}
              alt={item.text}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-active:scale-105"
            />
            {/* overlay teks tipis di bawah supaya tetap ada konteks */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <p className="line-clamp-2 text-sm font-medium text-white">
                {item.text}
              </p>
              {item.year && (
                <p className="mt-0.5 text-xs text-white/60">{item.year}</p>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              DESKTOP VERSION                               */
/* -------------------------------------------------------------------------- */

function DesktopProjectsGrid({
  items,
  rows = 10,
  perRow = 15,
  desktop = DEFAULT_DESKTOP,
  mobile = DEFAULT_MOBILE,
  onItemClick,
  className = '',
}: ProjectsGridProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const grid = useMemo<Cell[][]>(() => {
    if (!items.length) return [];
    return Array.from({ length: rows }, (_, r) =>
      Array.from({ length: perRow }, (_, c) => {
        const flatIndex = r * 3 + c;
        const base = items[flatIndex % items.length];
        return { ...base, id: `${r}-${c}`, flatIndex };
      }),
    );
  }, [items, rows, perRow]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !grid.length) return;

    const wraps = Array.from(list.querySelectorAll<HTMLElement>('[data-pg-wrap]'));
    const cards = wraps.map((w) => Array.from(w.querySelectorAll<HTMLElement>('[data-pg-card]')));

    let vw = window.innerWidth / 100;
    let vwPx = window.innerWidth;
    let vh = window.innerHeight;
    let cfg = window.matchMedia('(min-width: 768px)').matches ? desktop : mobile;
    let listTop = 0;
    let baseW = 0;

    const lastY = new Array<number>(wraps.length).fill(-Infinity);
    const pState = new Array<number>(wraps.length).fill(Number.NaN);
    let lastTotal = -1;
    let lastHeightWrite = 0;

    const measure = () => {
      vw = window.innerWidth / 100;
      vwPx = window.innerWidth;
      vh = window.innerHeight;
      cfg = window.matchMedia('(min-width: 768px)').matches ? desktop : mobile;
      baseW = Math.max(1, cfg.startW * vw);
      list.style.setProperty('--pg-bw', `${baseW}px`);
      listTop = list.getBoundingClientRect().top + window.scrollY;
      for (let i = 0; i < lastY.length; i++) {
        lastY[i] = -Infinity;
        pState[i] = Number.NaN;
      }
      lastTotal = -1;
      lastHeightWrite = 0;
    };

    const update = () => {
      const scrollY = window.scrollY;
      let top = listTop;

      for (let i = 0; i < wraps.length; i++) {
        const ty = top - scrollY;
        let p = Math.min(MAX_PROGRESS, Math.max(0, (vh - ty) / vh));

        let w = lerp(cfg.startW, cfg.endW, p) * vw;
        let g = lerp(cfg.startGap, cfg.endGap, clamp01(p)) * vw;
        let h = (w * 9) / 16;

        if (ty + h + g < 0 && !Number.isNaN(pState[i])) {
          p = pState[i];
          w = lerp(cfg.startW, cfg.endW, p) * vw;
          g = lerp(cfg.startGap, cfg.endGap, clamp01(p)) * vw;
          h = (w * 9) / 16;
        }
        pState[i] = p;

        const rowH = h + g;
        const y = top - listTop;
        if (Math.abs(y - lastY[i]) >= 0.5) {
          wraps[i].style.transform = `translate3d(0, ${y}px, 0)`;
          lastY[i] = y;
        }

        if (ty + rowH > -vh && ty < vh * 2) {
          const s = w / baseW;
          const rowWidth = perRow * w + (perRow - 1) * g;
          const x0 = (vwPx - rowWidth) / 2;
          const els = cards[i];
          for (let j = 0; j < els.length; j++) {
            const x = x0 + j * (w + g);
            els[j].style.transform = `translate3d(${x}px, 0, 0) scale(${s})`;
          }
        }

        top += rowH;
      }

      const total = top - listTop;
      const now = performance.now();
      const gridBottomInViewport = listTop + total - scrollY;
      const nearViewport = gridBottomInViewport > -vh * 0.5 && gridBottomInViewport < vh * 1.5;
      if (
        Math.abs(total - lastTotal) >= 0.5 &&
        (lastTotal < 0 || nearViewport || now - lastHeightWrite > 120)
      ) {
        list.style.height = `${total}px`;
        lastTotal = total;
        lastHeightWrite = now;
      }
    };

    measure();
    update();

    let frame = 0;
    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    const refresh = () => {
      measure();
      update();
    };

    const st = ScrollTrigger.create({
      trigger: list,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: scheduleUpdate,
      onRefresh: refresh,
    });

    const onScroll = () => scheduleUpdate();
    const onResize = () => {
      measure();
      scheduleUpdate();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      st.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onLoad);
    };
  }, [grid, desktop, mobile, perRow]);

  return (
    <div ref={rootRef} className={`w-full overflow-x-clip bg-black py-[2vw] ${className}`}>
      <div ref={listRef} className="relative w-full" style={{ height: '19vw' }}>
        {grid.map((row, r) => (
          <div key={r} data-pg-wrap className="absolute inset-x-0 top-0">
            <div data-pg-row className="relative w-full">
              {row.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  data-pg-card
                  onClick={(e) => onItemClick?.(item, item.flatIndex, e)}
                  className="group absolute left-0 top-0 block aspect-video shrink-0 origin-top-left overflow-hidden rounded-sm bg-white/10"
                  style={{ width: 'var(--pg-bw, 17.6vw)' }}
                  aria-label={item.text}
                >
                  <img
                    src={item.image}
                    alt={item.text}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  WRAPPER                                   */
/* -------------------------------------------------------------------------- */

export function ProjectsGrid(props: ProjectsGridProps) {
  const { items, onItemClick, className } = props;

  // state isMobile, di-update saat resize melewati breakpoint
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false,
  );

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    // Safari lama
    if (mql.addEventListener) mql.addEventListener('change', onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener('change', onChange);
      else mql.removeListener(onChange);
    };
  }, []);

  if (!items.length) return null;

  if (isMobile) {
    return (
      <MobileProjectsList
        items={items}
        onItemClick={onItemClick}
        className={className}
      />
    );
  }

  return <DesktopProjectsGrid {...props} />;
}

export default ProjectsGrid;