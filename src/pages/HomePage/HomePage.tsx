import { useEffect, useRef, useState } from 'react';
import { PageLayout } from '@src/components';
import { getHomePageData } from '@src/data';
import type { HomePageData } from '@src/common-libs/types';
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
  const [homePageData, setHomePageData] = useState<HomePageData | null>(null);
  // ui-orchestration states
  const [shouldPlayEntry] = useState(() => getShouldPlayEntry());
  const [isEntryRevealed, setIsEntryRevealed] = useState(!shouldPlayEntry);
  // const [isEntryCarouselStarted, setIsEntryCarouselStarted] = useState(!shouldPlayEntry);
  const [isEntryContentShown, setIsEntryContentShown] = useState(!shouldPlayEntry);
  const heroRef = useRef<HTMLElement>(null);
  const shouldShowHeader = useScrolledPastDistance({
    ref: heroRef,
    getDistance: (hero) => hero.offsetHeight,
  });

  useEffect(() => {
    getHomePageData().then(setHomePageData);
  }, []);

  useEffect(() => {
    if (!shouldPlayEntry) return;

    const timer1EntryyReveal = setTimeout(() => setIsEntryRevealed(true), 2200); // 1.2s reveal
    // const timer2CarouselStart = setTimeout(() => setIsEntryCarouselStarted(true), 2800);
    const timer3ContentShow = setTimeout(() => setIsEntryContentShown(true), 3400);

    return () => {
      clearTimeout(timer1EntryyReveal);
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
        isEntryRevealed && 'home-page--entry-revealed1',
        isEntryContentShown && 'home-page--entry-revealed3',
      ].filter(Boolean).join(' ')}>
        <div className="home__entry-logo-image" />
      </div>
      <div id="home-top" />
      <HomeHero
        ref={heroRef}
        // carouselEnabled={isEntryCarouselStarted}
        syncInitialDelayWithEntry={shouldPlayEntry}
      />
      <main className="layout__main">
        <section className={[
          'home-page',
          isEntryRevealed && 'home-page--entry-revealed1',
          isEntryContentShown && 'home-page--entry-revealed2',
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
