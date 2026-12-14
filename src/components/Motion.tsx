import { animate } from 'motion/mini';
import { Fragment, useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';

const media =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
function subscribe(update: () => void) {
  media?.addEventListener('change', update);
  return () => media?.removeEventListener('change', update);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => media?.matches ?? true,
    () => true,
  );
}

// Keep normal word wrapping and selectable, server-rendered text. Words on
// the same visual line share a start time, including on narrow screens.
export function Headline({
  children,
  level = 1,
  className,
}: {
  children: string;
  level?: 1 | 2;
  className?: string;
}) {
  const Tag = level === 1 ? 'h1' : 'h2';
  return (
    <Tag className={className ?? (level === 1 ? 'crop page-heading' : undefined)} data-headline="">
      {level === 1 && <span className="headline-pattern" aria-hidden="true" />}
      {children.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {line.split(' ').map((word, j) => (
            <Fragment key={j}>
              {j > 0 && ' '}
              <span className="headline-word">{word}</span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}

const rules = '.service-index .row, .service-short, .service + .service, .sequence li, .steps > div';
const frames = 'picture.crop, .showcase-frame';
const ease = 'easeOut' as const;

// Run inside the route's Suspense boundary, once its actual content exists.
export function PageEffects() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const navigating = pathname !== previous.current;
    previous.current = pathname;
    if (reduced || !('IntersectionObserver' in window)) return;
    const animations = new Set<ReturnType<typeof animate>>();
    function track(animation: ReturnType<typeof animate>, targets: HTMLElement[] = []) {
      animations.add(animation);
      animation.then(() => {
        animations.delete(animation);
        for (const target of targets) {
          target.style.removeProperty('clip-path');
          target.style.removeProperty('transform');
        }
      });
    }
    const main = document.getElementById('main')!;
    // Older browsers can reveal the new page without taking an outgoing snapshot.
    if (navigating && !document.startViewTransition) {
      track(
        animate(
          main,
          { clipPath: ['inset(32vh 0 calc(100% - 32vh) 0)', 'inset(0vh 0 calc(0% - 0vh) 0)'] },
          { duration: 0.24, ease },
        ),
        [main],
      );
    }
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.hasAttribute('data-headline')) {
          const lines = new Map<number, HTMLElement[]>();
          target.querySelectorAll<HTMLElement>('.headline-word').forEach((word) => {
            const y = word.offsetTop;
            if (!lines.has(y)) lines.set(y, []);
            lines.get(y)!.push(word);
          });
          [...lines.values()].forEach((line, i) => {
            track(
              animate(
                line,
                {
                  transform: ['translateY(0.42em)', 'translateY(0)'],
                  clipPath: ['inset(-15% -20% 48%)', 'inset(-15% -20% -15%)'],
                },
                { duration: 0.3, delay: Math.min(i * 0.06, 0.18), ease },
              ),
              line,
            );
          });
        } else target.classList.add('revealed');
      }
    });
    const watch = (node: Element) => {
      if (node.matches(frames)) observer.observe(node);
      node.querySelectorAll(frames).forEach((frame) => observer.observe(frame));
    };
    main
      .querySelectorAll('[data-headline], ' + rules + ', ' + frames)
      .forEach((el) => observer.observe(el));
    // New portfolio results can enter after the initial route render.
    const updates = new MutationObserver((records) =>
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) watch(node);
        }),
      ),
    );
    if (pathname === '/portfolio') updates.observe(main, { childList: true, subtree: true });
    return () => {
      updates.disconnect();
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname, reduced]);
  return null;
}
