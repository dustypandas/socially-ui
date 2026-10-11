import { useCallback, useEffect, useRef, useState } from 'react';
import { PageLayout } from '@src/components';
import { getLandingPageData } from '@src/data';
import type { LandingPageData } from '@src/common-libs/types';
import { useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { getShouldPlayEntry } from '@src/helpers/shouldPlayEntry';
import {
  HomeHero,
  HomeInterests,
  HomeEvents,
  HomeWhySocially,
} from './components';
import './home-page.css';

export function HomePage() {
  // data state
  const [homePageData, setHomePageData] = useState<LandingPageData | null>(null);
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
    getLandingPageData().then(setHomePageData);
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

  if (!homePageData) {
    return null;
  }

  return (
    <PageLayout
      isHomePage
      shouldShowHomePageHeader={shouldShowHeader}
      shouldShowHomePageFooter={isEntryContentShown}
    >
      <div className={[
        'home__entry-cover',
        isHeroMediaLoaded && isEntryRevealed && 'home-page--entry1-slide-cover',
        isHeroMediaLoaded && isEntryContentShown && 'home-page--entry3-hide-cover',
      ].filter(Boolean).join(' ')}>
        <div className="home__entry-logo-image" />
      </div>
      <div id="home-top" />
      <HomeHero
        ref={heroRef}
        // isCarouselEnabled={isEntryCarouselStarted}
        // syncInitialDelayWithEntry={shouldPlayEntry}
        onMediaLoaded={handleHeroMediaLoaded}
      />
      <main className="layout__main">
        <section className={[
          'home-page',
          isHeroMediaLoaded && isEntryRevealed && 'home-page--entry1-slide-cover',
          isHeroMediaLoaded && isEntryContentShown && 'home-page--entry2-show-content',
        ].filter(Boolean).join(' ')}>
          <HomeInterests popularInterests={homePageData.popularInterests} />
          <HomeEvents upcomingEvents={homePageData.upcomingEvents} />
          <HomeWhySocially />
          {/* <HomeAbout /> */}
        </section>
      </main>
    </PageLayout>
  );
}
