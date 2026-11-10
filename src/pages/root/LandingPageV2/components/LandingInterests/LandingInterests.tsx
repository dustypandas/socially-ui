import { useRef } from 'react';
import type { LandingMapLocation, LandingInterest } from '@src/common-libs/types';
import { getLandingInterestTotalCount } from '@src/data';
import { useLandingInterestMotion } from '../../hooks/useLandingInterestMotion';
import { LandingMap } from './LandingMap/LandingMap';
import { LandingSectionTitle } from '../LandingSectionTitle/LandingSectionTitle';
import './landing-interests.css';

type LandingInterestsProps = {
  interests: LandingInterest[];
  mapLocations: LandingMapLocation[];
  isMapReady?: boolean; // Wait until the section is visible so Leaflet does not mount in a display:none, zero-size box.
  isAutoplayReady?: boolean;
};

export function LandingInterests({
  interests,
  mapLocations,
  isMapReady = true,
  isAutoplayReady = true,
}: LandingInterestsProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const {
    visibleLabel,
    markerViews,
    captionLabel,
    outgoingCaptionLabel,
    setIsHovering,
    setIsFocusWithin,
    previewInterest,
    clearPreview,
    commitInterest,
  } = useLandingInterestMotion({
    interests,
    mapLocations: mapLocations,
    isAutoplayReady,
    rowRef,
  });

  return (
    <section className="landing-interests" id="landing-interests">
      <div className="width-container">
        <div
          className="landing-interests__row"
          ref={rowRef}
          onPointerEnter={event => {
            if (event.pointerType === 'mouse') setIsHovering(true);
          }}
          onPointerLeave={() => {
            setIsHovering(false);
            clearPreview();
          }}
          onFocus={() => setIsFocusWithin(true)}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocusWithin(false);
            }
          }}
        >
          <div className="landing-interests__selector">
            <LandingSectionTitle title={'Find Your People <span class="text--full-color">🏕️<span>'} />
            <div className="landing-interests__intro">
              {/* <div>From improv-theatre to drone-racing, poetry recitals to punk-rock jams...</div> */}
              <div>Discover and connect with a community through the specific things you love to do..</div>
            </div>
            <div className="landing-interests__tags">
              {interests.map(interest => (
                <a
                  key={interest.label}
                  href="#/one-interest-ui"
                  className={[
                    'landing-interests__tag',
                    interest.label === visibleLabel && 'landing-interests__tag--active',
                  ].filter(Boolean).join(' ')}
                  target="_blank"
                  onPointerEnter={event => {
                    if (event.pointerType === 'mouse') previewInterest(interest.label);
                  }}
                  onClick={() => commitInterest(interest.label)}
                >
                  <span className="landing-interests__tag-label">#{interest.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="landing-interests__map-col">
            <div className="landing-interests__scene">
              <div className="landing-interests__photos">
                {interests.map(interest => (
                  <img
                    key={interest.label}
                    className={[
                      'landing-interests__photo',
                      interest.label === visibleLabel && 'landing-interests__photo--current',
                    ].filter(Boolean).join(' ')}
                    src={interest.imageUrl}
                  />
                ))}
              </div>
              <div className="landing-interests__map">
                {isMapReady ? (
                  <LandingMap
                    locations={mapLocations}
                    markers={markerViews}
                  />
                ) : (
                  <div className="landing-map landing-interests__map-placeholder" />
                )}
                <div className="landing-interests__map-cover" />
              </div>
            </div>
            <div className="landing-interests__captions">
              {interests.map(interest => (
                <div
                  key={interest.label}
                  className={[
                    'landing-interests__caption',
                    interest.label === captionLabel && 'landing-interests__caption--current',
                    interest.label === outgoingCaptionLabel && 'landing-interests__caption--outgoing',
                  ].filter(Boolean).join(' ')}
                >
                  <strong className="landing-interests__caption-count">
                    {getLandingInterestTotalCount(interest)} members
                  </strong>
                  {' '}in Madrid share a love for{' '}
                  <a
                    href="#/one-interest-ui"
                    className="landing-interests__caption-link"
                    target="_blank"
                  >
                    #{interest.label}
                  </a>
                  .
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
