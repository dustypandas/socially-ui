import type { EventBasic } from '@src/common-libs/types';
import { EventTimeline, SectionExploreLink, SectionTitle } from '@src/components';
import { getUpcomingEventsSectionTitle } from '@src/helpers/labelHelpers';
import './community-section-events.css';

const MAX_DISPLAYED_COMMUNITY_EVENTS = 3;

type CommunitySectionEventsProps = {
  events: EventBasic[];
  onMoreEventsClick?: () => void;
};

export function CommunitySectionEvents({ events, onMoreEventsClick }: CommunitySectionEventsProps) {
  const isEmpty = events.length === 0;
  const displayedEvents = events.slice(0, MAX_DISPLAYED_COMMUNITY_EVENTS);
  const hasMoreEvents = events.length > MAX_DISPLAYED_COMMUNITY_EVENTS;

  return (
    <section className="community-section-events">
      <SectionTitle
        title={getUpcomingEventsSectionTitle(events.length)}
        exploreLink={hasMoreEvents ? {
          href: '#events',
          labelHtml: 'more events&thinsp;→',
          onClick: (event) => {
            event.preventDefault();
            onMoreEventsClick?.();
          },
        } : undefined}
      />
      {isEmpty ? (
        <div className="community-section-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={displayedEvents} />
      )}
      {!isEmpty && (
        <div className="community-section-events__footer">
          <SectionExploreLink
            href="#events"
            labelHtml="more events&thinsp;→"
            variant="footer"
            onClick={(event) => {
              event.preventDefault();
              onMoreEventsClick?.();
            }}
          />
        </div>
      )}
    </section>
  );
}
