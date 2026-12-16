import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { readNavigationState, saveNavigationState } from '../lib/portfolioNavigation';

type Position = { x: number; y: number };
const storageKey = 'nox-studio:scroll-positions';
const portfolioKey = 'nox-studio:portfolio-position';
function readPositions(): Record<string, Position> {
  try { return JSON.parse(readNavigationState(storageKey) ?? '{}'); } catch { return {}; }
}

// Run inside Suspense, once the destination's content is ready to measure.
export function RouteScroll() {
  const location = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(readPositions());
  const current = useRef({ key: location.key, pathname: location.pathname });

  useEffect(() => {
    const previousMode = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const save = () => {
      const position = { x: window.scrollX, y: window.scrollY };
      positions.current[current.current.key] = position;
      if (current.current.pathname === '/portfolio') saveNavigationState(portfolioKey, JSON.stringify(position));
    };
    const persist = () => {
      save();
      saveNavigationState(storageKey, JSON.stringify(positions.current));
    };
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', persist);
    document.addEventListener('click', persist, true);
    return () => {
      history.scrollRestoration = previousMode;
      window.removeEventListener('scroll', save);
      window.removeEventListener('pagehide', persist);
      document.removeEventListener('click', persist, true);
    };
  }, []);

  useLayoutEffect(() => {
    saveNavigationState(storageKey, JSON.stringify(positions.current));
    current.current = { key: location.key, pathname: location.pathname };
    let position = navigation === 'POP' ? positions.current[location.key] : undefined;
    if (location.pathname === '/portfolio' && location.state?.restorePortfolio) {
      try { position ??= JSON.parse(readNavigationState(portfolioKey) ?? 'null') ?? undefined; } catch { /* Use top. */ }
    }
    const destination = position ?? { x: 0, y: 0 };
    let cancelled = false;
    const restore = () => {
      if (cancelled) return;
      const anchor = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (anchor) {
        anchor.focus({ preventScroll: true });
        anchor.scrollIntoView();
      } else {
        window.scrollTo({ left: destination.x, top: destination.y, behavior: 'instant' });
      }
    };
    const stop = () => { cancelled = true; observer?.disconnect(); };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(restore);
    const main = document.getElementById('main');
    if (main) observer?.observe(main);
    restore();
    const frame = requestAnimationFrame(restore);
    document.fonts?.ready.then(restore);
    const timeout = window.setTimeout(stop, 1200);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('pointerdown', stop, { passive: true });
    window.addEventListener('keydown', stop);
    if (!position && !location.hash) main?.focus({ preventScroll: true });
    return () => {
      stop();
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', stop);
    };
  }, [location.key, location.pathname, location.hash, location.state, navigation]);

  return null;
}
