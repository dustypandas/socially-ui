import { useCallback, useRef } from 'react';
import { smoothScrollToSection } from '@src/helpers/smoothScroll';
import { useHeroParallax } from '../../../LandingPage/hooks/useHeroParallax';
import { useWordCarousel } from '../../../LandingPage/hooks/useWordCarousel';
import './landing-hero.css';

const HERO_WORDS = [
  'meaningful ✨',
  'artistic 🎨',
  'philosophical 🎓',
  'wine-loving 🍷',
  'literary 📚',
  'musical 🎷',
  'enigmatic 🌀',
  'wild-camping ⛰️',
  'psychedelic 🍄',
  'culinary 🌮',
  'wizarding 🧙‍♂️',
]; // meaningful, intimate, enduring, nourishing, co-created, diverse, reflective 🧘‍♀️,

type LandingHeroProps = {
  isCarouselEnabled?: boolean;
  onMediaLoaded?: () => void;
};

export function LandingHero({
  isCarouselEnabled = false,
  onMediaLoaded,
}: LandingHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  useHeroParallax(heroRef);

  const setMediaRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete) handleMediaSettled();
  }, [handleMediaSettled]);

  const intervalMs = 3600;
  const exitMs = 1200;

  const { word, index, outgoingIndex, outgoingWord } = useWordCarousel(HERO_WORDS, {
    intervalMs,
    exitMs,
    initialDelayMs: intervalMs,
    isEnabled: isCarouselEnabled,
  });

  return (
    <>
      <section className="landing-hero" id="landing-hero" ref={heroRef}>
        <div className="landing-hero__media">
          <img
            ref={setMediaRef}
            className="landing-hero__media-image"
            src="/assets/hero-malasana-extended.jpg"
            onLoad={handleMediaSettled}
            onError={handleMediaSettled}
          />
          <div className="landing-hero__overlay" />
        </div>
        <div className="landing-hero__content width-container">
          <div className="landing-hero__copy">
            <div className="landing-hero__subtitle">
              Welcome to Socially,
            </div>
            <h1 className="landing-hero__title">
              A home of{' '}
              <span className="landing-hero__word-carousel">
                {outgoingIndex !== null && (
                  <span className="landing-hero__word-carousel-item landing-hero__word-carousel-item--exiting">
                    {outgoingWord}
                  </span>
                )}
                <span
                  key={index}
                  className="landing-hero__word-carousel-item landing-hero__word-carousel-item--entering"
                >
                  {word}
                </span>
              </span>{' '}
              communities and events
            </h1>
            <div className="landing-hero__subtitle">
              for international residents in Madrid
            </div>
          </div>
          <div className="landing-hero__cta-wrap">
            {/* <a
              href="#landing-events"
              className="landing-hero__cta landing-hero__cta--orange"
              onClick={event => {
                event.preventDefault();
                smoothScrollToSection('landing-events');
              }}
            >
              Join an event
            </a> */}
            <a
              href="#landing-interests"
              className="landing-hero__cta landing-hero__cta--orange"
              onClick={event => {
                event.preventDefault();
                smoothScrollToSection('landing-interests');
              }}
            >
              Find your people{/* &thinsp;→ */}
            </a>
          </div>
        </div>
      </section>
      <div className="landing-hero__spacer" />
    </>
  );

  function handleMediaSettled() {
    onMediaLoaded?.();
  }
}
