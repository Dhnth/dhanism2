import { useLocation } from 'react-router-dom';
import { Reveal } from '../components/ui/Reveal';
import { TransitionLink } from '../components/ui/TransitionLink';
import { ArrowUpRight } from '../components/ui/icons';
import { scrollToTopSmooth } from '../lib/smoothScroll';
import { SOCIALS, HOME_SECTIONS } from '../data/profile';

interface SiteFooterProps {
  tone?: 'dark' | 'light';
}

export function SiteFooter({ tone = 'dark' }: SiteFooterProps) {
  const { pathname } = useLocation();
  const isDark = tone === 'dark';
  const border  = isDark ? 'border-paper/8'  : 'border-ink/8';
  const text    = isDark ? 'text-paper/55'   : 'text-ink/55';
  const hover   = isDark ? 'hover:text-paper' : 'hover:text-ink';
  const divider = isDark ? 'bg-paper/8'       : 'bg-ink/8';
  const active  = isDark ? 'aria-[current=page]:text-paper' : 'aria-[current=page]:text-ink';

  return (
    <footer className={`border-t ${border}`}>
      <Reveal stagger className="container-page py-10 md:py-12">
        {/* Top row */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Wordmark */}
          <p
            className={`font-serif font-bold leading-none tracking-[-0.05em] ${text} select-none`}
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
            aria-hidden="true"
          >
            DHANIS
          </p>

          {/* Nav + socials */}
          <div className="flex flex-col gap-5 sm:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-5">
                {[
                  { label: 'Home',    to: '/'        },
                  { label: 'About',   to: '/about'   },
                  { label: 'Summary', to: '/summary' },
                ].map((item) => (
                  <li key={item.to}>
                    <TransitionLink
                      to={item.to}
                      current={pathname === item.to}
                      className={`label-mono-sm ${text} underline-offset-4 transition-colors duration-150 ${hover} ${active} aria-[current=page]:underline`}
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex gap-4">
              {[
                { label: 'Instagram', href: SOCIALS.instagram },
                { label: 'GitHub',    href: SOCIALS.github    },
                { label: 'LinkedIn',  href: SOCIALS.linkedin  },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className={`label-mono-sm ${text} transition-colors duration-150 ${hover}`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className={`mt-8 h-px w-full ${divider}`} aria-hidden="true" />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className={`label-mono-sm ${text}`}>{HOME_SECTIONS.footerNote}</p>
          <button
            type="button"
            onClick={scrollToTopSmooth}
            className={`label-mono-sm inline-flex cursor-pointer items-center gap-2 ${text} transition-colors duration-150 ${hover}`}
            aria-label="Back to top"
          >
            Back to top
            <ArrowUpRight className="h-3 w-3 -rotate-45" />
          </button>
        </div>
      </Reveal>
    </footer>
  );
}
