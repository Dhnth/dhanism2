import type { MouseEvent, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePageTransition } from '../layout/TransitionProvider';
import { useUI } from '../layout/UIProvider';
import { prefetchRoute } from '../../lib/prefetch';
import { scrollToHash, scrollToTopSmooth } from '../../lib/smoothScroll';

interface TransitionLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  current?: boolean;
  onNavigate?: () => void;
}

export function TransitionLink({
  to,
  children,
  className,
  ariaLabel,
  current = false,
  onNavigate,
}: TransitionLinkProps) {
  const { beginRoute } = usePageTransition();
  const { closeMenu } = useUI();
  const location = useLocation();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const targetPath = pathPart.split('?')[0] || '/';
    const isSamePath = targetPath === location.pathname;

    if (isSamePath) {
      event.preventDefault();
      closeMenu();
      onNavigate?.();
      if (hashPart) {
        scrollToHash(hashPart);
      } else {
        scrollToTopSmooth();
      }
      return;
    }

    event.preventDefault();
    beginRoute(to);
    onNavigate?.();
  };

  return (
    <Link
      to={to}
      className={className}
      aria-label={ariaLabel}
      aria-current={current ? 'page' : undefined}
      onClick={handleClick}
      onPointerEnter={() => prefetchRoute(to)}
      onFocus={() => prefetchRoute(to)}
    >
      {children}
    </Link>
  );
}
