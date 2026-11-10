import type { EventBasic } from '@src/common-libs/types';
import { EventCard, SectionExploreLink } from '@src/components';
import { LandingSectionTitle } from '../LandingSectionTitle/LandingSectionTitle';
import './landing-events.css';

type LandingEventsProps = {
  events: EventBasic[];
};

export function LandingEvents({ events }: LandingEventsProps) {
  const firstRowEvents = events.slice(0, 2);
  const remainingEvents = events.slice(2);

  return (
    <section className="landing-events" id="landing-events">
      <div className="width-container">
        <div className="landing-page__divider"></div>
        <div className="landing-events__grid">
          {firstRowEvents.map(event => {
            return (
              <EventCard
                key={event.id}
                event={event}
              />
            );
          })}
          <div className="landing-events__intro">
            <LandingSectionTitle title={'By Expats, For Expats <span class="text--full-color">🌍</span>'} />
            <div className="landing-events__intro-text">
              <div>How does it feel to be a resident in a foreign city, to be starting a new life from a fresh, blank canvas?</div>
              <div>Come join us in our little experiment - one event at a time - to build the kind of community we'd love to be a part of, in our shared new home. <span className="text--full-color">🧋</span></div>
              {/* <div>One event at a time - come join us to create the kind of community we'd love to be a part of, in our shared new home. <span className="text--full-color">🦖</span></div> */}
            </div>
          </div>
          {remainingEvents.map(event => {
            return (
              <EventCard
                key={event.id}
                event={event}
              />
            );
          })}
        </div>
        <SectionExploreLink href="#/events-ui" variant="footer" />
      </div>
    </section>
  );
}
