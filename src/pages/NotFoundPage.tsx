import RouteMeta from '../components/layout/RouteMeta';
import { Reveal } from '../components/ui/Reveal';
import { TransitionLink } from '../components/ui/TransitionLink';
import { ArrowUpRight } from '../components/ui/icons';
import { SiteFooter } from '../sections/SiteFooter';
import { SITE_NAME } from '../data/profile';

export default function NotFoundPage() {
  return (
    <>
      <RouteMeta
        title={`404 — ${SITE_NAME}`}
        description="Page not found."
        path="/404"
        noindex
      />

      <div className="flex min-h-[100svh] flex-col bg-black text-paper">
        <div className="flex flex-1 flex-col items-center justify-center container-page py-20 text-center">
          <p
            className="font-serif font-bold text-paper leading-none tracking-[-0.05em] select-none"
            style={{ fontSize: 'clamp(8rem, 25vw, 20rem)', opacity: 0.06 }}
            aria-hidden="true"
          >
            404
          </p>

          <Reveal stagger className="-mt-4 relative z-10">
            <h1 className="font-serif text-3xl font-normal tracking-tight text-paper md:text-4xl">
              Page not found.
            </h1>
            <p className="mt-4 text-sm text-paper/60">
              The page you're looking for doesn't exist or has been moved.
            </p>

            <nav className="mt-10 flex flex-wrap justify-center gap-4" aria-label="Recovery navigation">
              <TransitionLink to="/" className="btn-light interactive-hover cursor-pointer">
                Home <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
              </TransitionLink>
              <TransitionLink to="/about" className="btn-ghost interactive-hover cursor-pointer">
                About <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
              </TransitionLink>
              <TransitionLink to="/summary" className="btn-ghost interactive-hover cursor-pointer">
                Summary <ArrowUpRight className="btn-arrow-diagonal h-4 w-4" />
              </TransitionLink>
            </nav>
          </Reveal>
        </div>

        <SiteFooter tone="dark" />
      </div>
    </>
  );
}
