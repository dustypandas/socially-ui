import type { EventBasic } from '@src/common-libs/types';
import { EventCard, SectionTitle, SectionMoreLink } from '@src/components';
import './landing-events.css';

type LandingEventsProps = {
  upcomingEvents: EventBasic[];
};

export function LandingEvents({ upcomingEvents }: LandingEventsProps) {
  return (
    <section className="landing-events" id="landing-events">
      <div className="width-container">
        <div className="landing-page__divider"></div>
        <SectionTitle title="Upcoming Events" moreHref="#/events-ui" />
        <div className="landing-events__grid">
          {upcomingEvents.map(event => {
            return (
              <EventCard
                key={event.id}
                event={event}
              />
            );
          })}
        </div>
        <SectionMoreLink href="#/events-ui" variant="footer" />
      </div>
    </section>
  );
}
