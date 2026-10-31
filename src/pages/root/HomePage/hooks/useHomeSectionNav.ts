import { useEffect, useRef, useState } from 'react';
import type { HomeSectionId } from '@src/common-libs/types';

export function useHomeSectionNav(sectionIds: HomeSectionId[]) {
  const [activeSectionId, setActiveSectionId] = useState<string>(sectionIds[0] ?? '');
  const isProgrammaticScrollRef = useRef(false);
  const cancelScrollEndWaitRef = useRef<(() => void) | null>(null);
  const sectionKey = sectionIds.join('|');

  useEffect(() => () => {
    cancelScrollEndWaitRef.current?.();
  }, []);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const visibleSections = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (visibleSections.size === 0) return;

        const nextActive = [...visibleSections.entries()]
          .sort((a, b) => b[1] - a[1])[0]?.[0];

        if (nextActive) setActiveSectionId(nextActive);
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sectionIds.forEach((id) => {
      const sectionEl = document.getElementById(id);
      if (sectionEl) observer.observe(sectionEl);
    });

    return () => observer.disconnect();
  }, [sectionKey, sectionIds]);

  return {
    activeSectionId: sectionIds.includes(activeSectionId as HomeSectionId)
      ? activeSectionId
      : (sectionIds[0] ?? ''),
    navigateToSection,
  };

  function navigateToSection(sectionId: string) {
    cancelScrollEndWaitRef.current?.();
    cancelScrollEndWaitRef.current = null;

    isProgrammaticScrollRef.current = true;
    setActiveSectionId(sectionId);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    cancelScrollEndWaitRef.current = waitForScrollEnd(() => {
      isProgrammaticScrollRef.current = false;
      cancelScrollEndWaitRef.current = null;
    });
  }
}

function waitForScrollEnd(onEnd: () => void): () => void {
  const scrollRoot: Window = window;

  if ('ScrollEndEvent' in globalThis) {
    const handler = () => {
      scrollRoot.removeEventListener('scrollend', handler);
      onEnd();
    };
    scrollRoot.addEventListener('scrollend', handler);
    return () => scrollRoot.removeEventListener('scrollend', handler);
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const handler = () => {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      scrollRoot.removeEventListener('scroll', handler);
      onEnd();
    }, 100);
  };

  scrollRoot.addEventListener('scroll', handler, { passive: true });

  return () => {
    if (timeoutId !== undefined) clearTimeout(timeoutId);
    scrollRoot.removeEventListener('scroll', handler);
  };
}
