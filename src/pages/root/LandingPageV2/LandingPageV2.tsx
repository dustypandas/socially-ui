import { useCallback, useEffect, useRef, useState } from 'react';
import { PageLayout } from '@src/components';
import { getLandingPageV2Data, SESSION_SEEDS } from '@src/data';
import { getElementDocumentOffsetTop, useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { getShouldPlayEntry } from '@src/helpers/shouldPlayEntry';
import { useSessionSeed } from '@src/providers/SessionProvider';
import {
  LandingHero,
  LandingInterests,
  LandingEvents,
  LandingTestimonials,
} from './components';
import './landing-page.css';

export function LandingPageV2() {
  useSessionSeed(SESSION_SEEDS.loggedOut);
  const landingPageData = getLandingPageV2Data();
  const [shouldPlayEntry] = useState(() => getShouldPlayEntry());
  const [isEntryRevealed2, setIsEntryRevealed2] = useState(!shouldPlayEntry);
  const [isEntryRevealed3, setIsEntryRevealed3] = useState(!shouldPlayEntry);
  const [isHeroMediaLoaded, setIsHeroMediaLoaded] = useState(false);
  const isEntryRevealed1 = !shouldPlayEntry || isHeroMediaLoaded;
  const handleHeroMediaLoaded = useCallback(() => {
    setIsHeroMediaLoaded(true);
  }, []);
  const mainRef = useRef<HTMLElement>(null);
  const shouldShowHeader = useScrolledPastDistance({
    ref: mainRef,
    getDistance: getElementDocumentOffsetTop,
  });

  // Reveal the remaining landing sections after the hero media has loaded.
  useEffect(() => {
    if (!shouldPlayEntry || !isHeroMediaLoaded) return;

    const timer2 = setTimeout(() => setIsEntryRevealed2(true), 600);
    const timer3 = setTimeout(() => setIsEntryRevealed3(true), 1200);

    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [shouldPlayEntry, isHeroMediaLoaded]);

  return (
    <PageLayout
      isLanding
      shouldShowLandingPageHeader={shouldShowHeader}
      shouldShowLandingPageFooter={isEntryRevealed3}
    >
      <div className="landing-v2">
        <div className={[
          'landing__entry-cover',
          isHeroMediaLoaded && isEntryRevealed1 && 'landing-page--entry-revealed1',
          isHeroMediaLoaded && isEntryRevealed3 && 'landing-page--entry-revealed3',
        ].filter(Boolean).join(' ')}>
          <div className="landing__entry-logo-image" />
        </div>
        <div id="home-top" />
        <LandingHero
          isCarouselEnabled={false /*isHeroMediaLoaded && isEntryRevealed3*/}
          onMediaLoaded={handleHeroMediaLoaded}
        />
        <main className="layout__main" ref={mainRef}>
          <section className={[
            'landing-page',
            isHeroMediaLoaded && isEntryRevealed1 && 'landing-page--entry-revealed1',
            isHeroMediaLoaded && isEntryRevealed2 && 'landing-page--entry-revealed2',
          ].filter(Boolean).join(' ')}>
            <LandingInterests
              interests={landingPageData.interests}
              mapLocations={landingPageData.mapLocations}
              isMapReady={isHeroMediaLoaded && isEntryRevealed1}
              isAutoplayReady={isHeroMediaLoaded && isEntryRevealed3}
            />
            <LandingEvents events={landingPageData.events} />
            <LandingTestimonials />
          </section>
        </main>
      </div>
    </PageLayout>
  );
}
