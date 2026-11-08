import { useMemo, useState } from 'react';
import { ButtonsGroup, EventTimeline, SectionTitle } from '@src/components';
import type { EventBasic, FeedEventsScope } from '@src/common-libs/types';
import './feed-events.css';

const FEED_EVENT_SCOPE_OPTIONS = [
  { value: 'eventIdsForMe', label: 'For me' },
  { value: 'eventIdsAttending', label: 'Attending' },
  { value: 'eventIdsDiscover', label: 'Discover' },
] as const satisfies { value: FeedEventsScope; label: string }[];

type FeedEventsProps = {
  events: EventBasic[];
  eventScopeIds: Record<FeedEventsScope, string[]>;
};

export function FeedEvents({ events, eventScopeIds }: FeedEventsProps) {
  const [eventScope, setEventScope] = useState<FeedEventsScope>(() => (
    initialEventScope(eventScopeIds)
  ));

  const filteredEvents = useMemo(
    () => events.filter(event => eventScopeIds[eventScope].includes(event.id)),
    [events, eventScope, eventScopeIds],
  );

  return (
    <section id="feed-events" className="feed-events">
      <SectionTitle
        title="Upcoming Events"
        exploreLink={{ href: '#/events-ui', labelHtml: 'more events →' }}
      />
      <div className="feed-events__filters">
        {FEED_EVENT_SCOPE_OPTIONS.map(option => {
          const count = eventScopeIds[option.value].length;
          const isDisabled = option.value !== 'eventIdsForMe' && count === 0;

          return (
            <ButtonsGroup
              key={option.value}
              isSelected={eventScope === option.value}
              isDisabled={isDisabled}
              onClick={() => setEventScope(option.value)}
            >
              {option.label}{count > 0 && ` (${count})`}
            </ButtonsGroup>
          );
        })}
      </div>
      {filteredEvents.length === 0 ? (
        <div className="feed-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={filteredEvents} isHomeFeed />
      )}
    </section>
  );
}

function initialEventScope(
  eventScopeIds: Record<FeedEventsScope, string[]>,
): FeedEventsScope {
  if (eventScopeIds.eventIdsForMe.length > 0) return 'eventIdsForMe';
  if (eventScopeIds.eventIdsDiscover.length > 0) return 'eventIdsDiscover';

  return 'eventIdsForMe';
}
