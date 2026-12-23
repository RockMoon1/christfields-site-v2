'use client';

import { usePathname } from 'next/navigation';
import { EmberCursor } from './EmberCursor';
import { ScrollProgress } from './ScrollProgress';
import { ScrollToTop } from './ScrollToTop';

/** True on the app surfaces, where the marketing effects must not load. */
export function isAppPath(pathname: string | null): boolean {
  if (!pathname) return false;
  if (pathname === '/scholarflow/notes') return true;
  return pathname.startsWith('/dashboard') || pathname.startsWith('/r/') || pathname === '/forms' || pathname.startsWith('/forms/');
}

/**
 * The marketing site's ambient effects (ember cursor, scroll progress bar, the
 * Lenis-aware scroll-to-top manager), mounted only outside the dashboard. A
 * schedule someone opens for twenty seconds on a phone needs none of them.
 */
export function MarketingFx() {
  const pathname = usePathname();
  if (isAppPath(pathname)) return null;
  return (
    <>
      <ScrollToTop />
      {/* Articles own their reading indicator; avoid two competing bars. */}
      {!pathname.startsWith('/journal/') && <ScrollProgress />}
      <EmberCursor />
    </>
  );
}
