import { Outlet } from 'react-router-dom';
import { Suspense } from 'react';
import { UIProvider } from './UIProvider';
import { TransitionProvider } from './TransitionProvider';
import SiteHeader from './SiteHeader';
import Menu from './Menu';
import PageTransition from './PageTransition';
import SmoothScroll from './SmoothScroll';
import CursorCircle from './CursorCircle';
export default function AppShell() {
  return (
    <UIProvider>
      <TransitionProvider>
        <SmoothScroll />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[400] -translate-y-[200%] bg-paper px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <Menu />
        <CursorCircle />
        <PageTransition />
        <main id="main" tabIndex={-1} className="min-h-screen">
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <Outlet />
          </Suspense>
        </main>
      </TransitionProvider>
    </UIProvider>
  );
}
