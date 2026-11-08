import type { EventBasic } from '@src/common-libs/types';
import { EventCard, SectionExploreLink, SectionTitle } from '@src/components';
import './landing-events.css';

type LandingEventsProps = {
  events: EventBasic[];
};

export function LandingEvents({ events }: LandingEventsProps) {
  return (
    <section className="landing-events" id="landing-events">
      <div className="width-container">
        <div className="landing-page__divider"></div>
        <SectionTitle title="Upcoming Events" exploreLink={{ href: '#/events-ui' }} />
        <div className="landing-events__grid">
          {events.map(event => {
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
