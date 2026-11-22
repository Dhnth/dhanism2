import { useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';

type RevealVariant = 'up' | 'fade';

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: 0 | 1 | 2;
  /** Animasikan anak-anak langsung dengan stagger ringan. */
  stagger?: boolean;
  /** `up` = fade + naik sedikit, `fade` = opacity saja (aman untuk elemen besar). */
  variant?: RevealVariant;
}

type RevealEntry = {
  targets: HTMLElement[];
};

/**
 * Satu IntersectionObserver dipakai bersama oleh semua Reveal.
 * Ini menghindari puluhan observer terpisah saat halaman punya banyak section.
 */
const registry = new Map<Element, RevealEntry>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined') return null;

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const item = registry.get(entry.target);
          if (!item) continue;

          item.targets.forEach((target) => target.classList.add('is-visible'));
          registry.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -53px 0px' },
    );
  }

  return sharedObserver;
}

/**
 * Progressive enhancement: elemen tetap terlihat jika JS gagal.
 * Class reveal-init baru dipasang lewat JS sebelum paint.
 *
 * `stagger` cocok untuk grup kecil (header, stats, form fields) supaya
 * objek muncul berurutan tanpa menambah banyak wrapper manual.
 */
export function Reveal({
  children,
  className = '',
  as,
  delay = 0,
  stagger = false,
  variant = 'up',
}: RevealProps) {
  const Tag = as ?? 'div';
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    const targets = stagger
      ? Array.from(element.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        )
      : [element];

    if (!targets.length) return;

    targets.forEach((target, index) => {
      target.classList.add('reveal-init');
      if (stagger && index > 0) {
        target.style.setProperty(
          '--reveal-delay',
          `${Math.min(index, 8) * 55}ms`,
        );
      }
    });

    const observer = getSharedObserver();
    if (observer) {
      registry.set(element, { targets });
      observer.observe(element);
    }

    return () => {
      registry.delete(element);
      observer?.unobserve(element);
      targets.forEach((target) => {
        target.classList.remove('reveal-init', 'is-visible');
        target.style.removeProperty('--reveal-delay');
      });
    };
  }, [reducedMotion, stagger]);

  const variantClass = variant === 'fade' ? ' reveal-fade' : '';
  const delayClass = delay === 0 ? '' : ` reveal-delay-${delay}`;

  return (
    <Tag ref={ref} className={`${className}${variantClass}${delayClass}`.trim()}>
      {children}
    </Tag>
  );
}
