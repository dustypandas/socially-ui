import { useCallback, useEffect, useRef, useState } from 'react';
import { getLandingPageData, SESSION_SEEDS } from '@src/data';
import type { LandingPageData } from '@src/common-libs/types';
import { getElementDocumentOffsetTop, useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { getShouldPlayEntry, markRouteLoaded } from '@src/helpers/shouldPlayEntry';
import { useSessionSeed } from '@src/providers/SessionProvider';
import { LayoutFooter } from '@src/components/layout/PageLayout/LayoutFooter/LayoutFooter';
import { LayoutHeader } from '@src/components/layout/PageLayout/LayoutHeader/LayoutHeader';
import {
  LandingHero,
  LandingInterests,
  LandingEvents,
  LandingWhySocially,
} from './components';
import '@src/components/layout/PageLayout/page-layout.css';
import './landing-page.css';

export function LandingPage() {
  useSessionSeed(SESSION_SEEDS.loggedOut);
  // data state
  const [landingPageData, setLandingPageData] = useState<LandingPageData | null>(null);
  // ui-orchestration states
  const [shouldPlayEntry] = useState(() => getShouldPlayEntry());
  const [isEntryRevealed1, setIsEntryRevealed1] = useState(!shouldPlayEntry);
  const [isEntryRevealed2, setIsEntryRevealed2] = useState(!shouldPlayEntry);
  const [isEntryRevealed3, setIsEntryRevealed3] = useState(!shouldPlayEntry);
  const [isHeroMediaLoaded, setIsHeroMediaLoaded] = useState(false);
  const handleHeroMediaLoaded = useCallback(() => {
    setIsHeroMediaLoaded(true);
  }, []);
  const mainRef = useRef<HTMLElement>(null);
  const shouldShowHeader = useScrolledPastDistance({
    ref: mainRef,
    getDistance: getElementDocumentOffsetTop,
  });

  // Load the landing page data once on mount.
  useEffect(() => {
    getLandingPageData().then(setLandingPageData);
  }, []);

  // Scroll to top and mark the landing route as loaded.
  useEffect(() => {
    window.scrollTo(0, 0);
    markRouteLoaded();
  }, []);

  // Reveal the entry cover in three timed steps.
  useEffect(() => {
    if (!shouldPlayEntry) return;

    const timer1 = setTimeout(() => setIsEntryRevealed1(true), 2200);
    const timer2 = setTimeout(() => setIsEntryRevealed2(true), 2800);
    const timer3 = setTimeout(() => setIsEntryRevealed3(true), 3400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [shouldPlayEntry]);

  return (
    <div className={[
      'page-layout',
      shouldShowHeader && 'layout--show-landing-page-header',
      isEntryRevealed3 && 'layout--show-landing-page-footer',
    ].filter(Boolean).join(' ')}>
      <LayoutHeader isHomePage variant="loggedOut" />
      <div className={[
        'landing__entry-cover',
        isHeroMediaLoaded && isEntryRevealed1 && 'landing-page--entry-revealed1',
        isHeroMediaLoaded && isEntryRevealed3 && 'landing-page--entry-revealed3',
      ].filter(Boolean).join(' ')}>
        <div className="landing__entry-logo-image" />
      </div>
      <div id="home-top" />
      <LandingHero
        isCarouselEnabled={isHeroMediaLoaded && isEntryRevealed3}
        onMediaLoaded={handleHeroMediaLoaded}
      />
      <main className="layout__main" ref={mainRef}>
        <section className={[
          'landing-page',
          isHeroMediaLoaded && isEntryRevealed1 && 'landing-page--entry-revealed1',
          isHeroMediaLoaded && isEntryRevealed2 && 'landing-page--entry-revealed2',
        ].filter(Boolean).join(' ')}>
          {landingPageData && (
            <>
              <LandingInterests interests={landingPageData.landingInterests} />
              <LandingEvents events={landingPageData.landingEvents} />
            </>
          )}
          <LandingWhySocially />
          {/* <HomeAbout /> */}
        </section>
      </main>
      <LayoutFooter />
    </div>
  );
}
