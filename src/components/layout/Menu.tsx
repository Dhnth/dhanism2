import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLocation } from 'react-router-dom';
import { useUI } from './UIProvider';
import { TransitionLink } from '../ui/TransitionLink';
import { SOCIALS } from '../../data/profile';
import { DRAWER, drawerCover, drawerReset, drawerReveal } from '../../lib/motion';
import { usePrefersReducedMotion } from '../../lib/usePrefersReducedMotion';

const MENU_ITEMS = [
  { label: 'Home',    to: '/',        subtitle: 'Index',    image: '/img/menu/home.webp'    },
  { label: 'About',   to: '/about',   subtitle: 'Profile',  image: '/img/menu/about.webp'   },
  { label: 'Summary', to: '/summary', subtitle: 'Overview', image: '/img/menu/summary.webp' },
] as const;

const THUMB_WIDTH = 426;
const THUMB_HEIGHT = 240;

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Menu() {
  const { menuOpen, menuInstant, closeMenu } = useUI();
  const { pathname } = useLocation();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const inkRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const wasOpen = useRef(false);
  const hasOpened = useRef(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const getLayers = useCallback(
    () =>
      [paperRef.current, inkRef.current, panelRef.current].filter(
        (el): el is HTMLElement => el !== null,
      ),
    [],
  );

  // Idle awal: panel & prelayers di luar layar, tanpa animasi.
  useLayoutEffect(() => {
    drawerReset(getLayers());
    return () => {
      gsap.killTweensOf(getLayers());
    };
  }, [getLayers]);

  /* ---- Animasi: identik dengan PageTransition (lib/motion) ---- */
  useEffect(() => {
    const layers = getLayers();
    const panel = panelRef.current;
    if (!layers.length || !panel) return;

    const chars = Array.from(panel.querySelectorAll<HTMLElement>('.menu__char'));
    const extras = Array.from(panel.querySelectorAll<HTMLElement>('[data-menu-fade]'));
    const content = [...chars, ...extras];

    // Tutup instan saat overlay page transition sudah menutupi layar.
    if (menuInstant) {
      drawerReset(layers);
      gsap.set(content, { opacity: 0 });
      hasOpened.current = false;
      return;
    }

    if (reducedMotion) {
      gsap.killTweensOf(layers);
      gsap.set(layers, { xPercent: menuOpen ? 0 : 100 });
      gsap.set(content, { opacity: menuOpen ? 1 : 0, y: 0 });
      hasOpened.current = menuOpen;
      return;
    }

    if (menuOpen) {
      hasOpened.current = true;
      drawerCover(layers);
      gsap.fromTo(
        chars,
        { opacity: 0, y: -16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
          stagger: 0.015,
          delay: DRAWER.cover + 0.08,
          overwrite: true,
        },
      );
      gsap.fromTo(
        extras,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: 'power3.out',
          stagger: 0.04,
          delay: DRAWER.cover + 0.16,
          overwrite: true,
        },
      );
    } else if (hasOpened.current) {
      drawerReveal(layers);
      gsap.to(content, {
        opacity: 0,
        y: -10,
        duration: 0.14,
        ease: 'power2.in',
        overwrite: true,
      });
      hasOpened.current = false;
    }
  }, [menuOpen, menuInstant, reducedMotion, getLayers]);

  /* ---- Floating thumbnail preview (hover menu item) ---- */
  useEffect(() => {
    if (!menuOpen || reducedMotion) return;

    const panel = panelRef.current;
    const thumb = thumbRef.current;
    if (!panel || !thumb) return;
    if (window.innerWidth < 768) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    gsap.set(thumb, {
      xPercent: -50,
      yPercent: -50,
      scale: 0,
      opacity: 0,
      visibility: 'hidden',
      force3D: true,
    });

    const xTo = gsap.quickTo(thumb, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(thumb, 'y', { duration: 0.35, ease: 'power3.out' });
    let hasPosition = false;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = panel.getBoundingClientRect();
      // Jaga thumbnail tetap di dalam panel agar tidak memicu scroll horizontal.
      const halfW = THUMB_WIDTH / 2;
      const halfH = THUMB_HEIGHT / 2;
      const x = Math.min(Math.max(event.clientX - rect.left, halfW), rect.width - halfW);
      const y = Math.min(Math.max(event.clientY - rect.top, halfH), rect.height - halfH);

      if (!hasPosition) {
        gsap.set(thumb, { x, y });
        hasPosition = true;
      } else {
        xTo(x);
        yTo(y);
      }
    };

    panel.addEventListener('mousemove', handleMouseMove);
    return () => panel.removeEventListener('mousemove', handleMouseMove);
  }, [menuOpen, reducedMotion]);

  useEffect(() => {
    if (!menuOpen) {
      setHovered(null);
      const thumb = thumbRef.current;
      if (thumb) {
        gsap.set(thumb, { scale: 0, opacity: 0, visibility: 'hidden' });
      }
      return;
    }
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
  }, [hovered, menuOpen, reducedMotion]);

  /* ---- Focus management & keyboard trap ---- */
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current && !menuInstant) {
        document.getElementById('site-menu-toggle')?.focus();
      }
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;

    const panel = panelRef.current;
    if (!panel) return;

    // Fokus ke link menu pertama setelah panel selesai masuk.
    const focusTimer = window.setTimeout(() => {
      panel.querySelector<HTMLElement>('.menu__link')?.focus();
    }, 420);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
      if (e.key !== 'Tab') return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
        .filter((el) => el.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, menuInstant, closeMenu]);

  return (
    <div
      ref={rootRef}
      className={`menu${menuOpen ? ' menu-is-open' : ''}${menuInstant ? ' menu--instant' : ''}`}
      id="site-menu"
      aria-hidden={!menuOpen}
    >
      {/* Prelayers — sama seperti overlay page transition */}
      <div className="menu__prelayers" aria-hidden="true">
        <div ref={paperRef} className="menu__layer" data-layer="paper" />
        <div ref={inkRef} className="menu__layer" data-layer="ink" />
      </div>

      {/* Panel = layer hitam teratas */}
      <aside
        ref={panelRef}
        className="menu__panel"
        aria-label="Site menu"
        inert={!menuOpen ? true : undefined}
      >
        <span className="menu__edge" aria-hidden="true" />

        <button
          type="button"
          className="menu__close cursor-pointer"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <line x1="1" y1="1" x2="17" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="17" y1="1" x2="1"  y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="menu__panel-inner">
          <nav className="menu__nav" aria-label="Main navigation">
            <ul className="menu__list">
              {MENU_ITEMS.map((item, index) => (
                <li
                  key={item.to}
                  className="menu__item"
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <span className="menu__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <TransitionLink
                    to={item.to}
                    className="menu__link"
                    current={pathname === item.to}
                  >
                    <span className="menu__link-label">
                      {item.label.split('').map((char, ci) => (
                        <span key={`${item.label}-${ci}`} className="menu__char">
                          {char}
                        </span>
                      ))}
                    </span>
                    <span className="menu__subtitle" data-menu-fade>
                      {item.subtitle}
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu__footer" data-menu-fade>
            <div className="menu__socials" aria-label="Social links">
              {[
                { label: 'Instagram', href: SOCIALS.instagram },
                { label: 'GitHub',    href: SOCIALS.github    },
                { label: 'LinkedIn',  href: SOCIALS.linkedin  },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="me noopener noreferrer">
                  {label}
                </a>
              ))}
            </div>
            <span className="menu__meta">Portfolio 2026 / Digital Experience</span>
          </div>
        </div>

        {/* Floating page preview saat hover menu */}
        <div
          ref={thumbRef}
          className="menu__thumb"
          aria-hidden="true"
          style={{ width: THUMB_WIDTH, height: THUMB_HEIGHT }}
        >
          <div
            ref={sliderRef}
            className="menu__thumb-slider"
            style={{ height: THUMB_HEIGHT * MENU_ITEMS.length }}
          >
            {MENU_ITEMS.map((item, index) => (
              <div
                key={item.to}
                className="menu__thumb-frame"
                style={{
                  top: index * THUMB_HEIGHT,
                  width: THUMB_WIDTH,
                  height: THUMB_HEIGHT,
                }}
              >
                <img
                  src={item.image}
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
      </aside>
    </div>
  );
}
