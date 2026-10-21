import { useCallback, useEffect, useRef, useState } from 'react';
import { PageLayout } from '@src/components';
import { getLandingPageData, SESSION_SEEDS } from '@src/data';
import type { LandingPageData } from '@src/common-libs/types';
import { useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { getShouldPlayEntry } from '@src/helpers/shouldPlayEntry';
import { useSessionSeed } from '@src/providers/SessionProvider';
import {
  LandingHero,
  LandingInterests,
  LandingEvents,
  LandingWhySocially,
} from './components';
import './landing-page.css';

export function LandingPage() {
  useSessionSeed(SESSION_SEEDS.loggedOut);
  // data state
  const [landingPageData, setLandingPageData] = useState<LandingPageData | null>(null);
  // ui-orchestration states
  const [shouldPlayEntry] = useState(() => getShouldPlayEntry());
  const [isEntryRevealed, setIsEntryRevealed] = useState(!shouldPlayEntry);
  // const [isEntryCarouselStarted, setIsEntryCarouselStarted] = useState(!shouldPlayEntry);
  const [isEntryContentShown, setIsEntryContentShown] = useState(!shouldPlayEntry);
  const [isHeroMediaLoaded, setIsHeroMediaLoaded] = useState(false);
  const handleHeroMediaLoaded = useCallback(() => {
    setIsHeroMediaLoaded(true);
  }, []);
  const heroRef = useRef<HTMLElement>(null);
  const shouldShowHeader = useScrolledPastDistance({
    ref: heroRef,
    getDistance: (hero) => hero.offsetHeight,
  });

  useEffect(() => {
    getLandingPageData().then(setLandingPageData);
  }, []);

  useEffect(() => {
    if (!shouldPlayEntry) return;

    const timer1EntryReveal = setTimeout(() => setIsEntryRevealed(true), 1400); // 1.2s reveal
    // const timer2CarouselStart = setTimeout(() => setIsEntryCarouselStarted(true), 2000);
    const timer3ContentShow = setTimeout(() => setIsEntryContentShown(true), 2600);

    return () => {
      clearTimeout(timer1EntryReveal);
      // clearTimeout(timer2CarouselStart);
      clearTimeout(timer3ContentShow);
    };
  }, [shouldPlayEntry]);

  if (!landingPageData) {
    return null;
  }

  return (
    <PageLayout
      isLanding
      shouldShowLandingPageHeader={shouldShowHeader}
      shouldShowLandingPageFooter={isEntryContentShown}
    >
      <div className={[
        'landing__entry-cover',
        isHeroMediaLoaded && isEntryRevealed && 'landing-page--entry1-slide-cover',
        isHeroMediaLoaded && isEntryContentShown && 'landing-page--entry3-hide-cover',
      ].filter(Boolean).join(' ')}>
        <div className="landing__entry-logo-image" />
      </div>
      <div id="home-top" />
      <LandingHero
        ref={heroRef}
        // isCarouselEnabled={isEntryCarouselStarted}
        // syncInitialDelayWithEntry={shouldPlayEntry}
        onMediaLoaded={handleHeroMediaLoaded}
      />
      <main className="layout__main">
        <section className={[
          'landing-page',
          isHeroMediaLoaded && isEntryRevealed && 'landing-page--entry1-slide-cover',
          isHeroMediaLoaded && isEntryContentShown && 'landing-page--entry2-show-content',
        ].filter(Boolean).join(' ')}>
          <LandingInterests popularInterests={landingPageData.popularInterests} />
          <LandingEvents upcomingEvents={landingPageData.upcomingEvents} />
          <LandingWhySocially />
          {/* <HomeAbout /> */}
        </section>
      </main>
    </PageLayout>
  );
}
