import { useMemo, useState } from 'react';
import { ButtonsGroup, EventTimeline, LoadMoreLink, SectionTitle } from '@src/components';
import type { EventBasic, FeedEventsScope } from '@src/common-libs/types';
import './feed-events.css';

const FEED_EVENTS_PAGE_SIZE = 6;
const FEED_EVENTS_INITIAL_COUNT = FEED_EVENTS_PAGE_SIZE;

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
  const [displayedCount, setDisplayedCount] = useState(FEED_EVENTS_INITIAL_COUNT);

  const filteredEvents = useMemo(
    () => events.filter(event => eventScopeIds[eventScope].includes(event.id)),
    [events, eventScope, eventScopeIds],
  );
  const displayedEvents = filteredEvents.slice(0, displayedCount);
  const hasMoreEvents = filteredEvents.length > displayedEvents.length;

  return (
    <section id="feed-events" className="feed-events">
      <SectionTitle title="Upcoming Events" />
      <div className="feed-events__filters">
        {FEED_EVENT_SCOPE_OPTIONS.map(option => {
          const count = eventScopeIds[option.value].length;
          const isDisabled = option.value !== 'eventIdsForMe' && count === 0;

          return (
            <ButtonsGroup
              key={option.value}
              isSelected={eventScope === option.value}
              isDisabled={isDisabled}
              onClick={() => handleScopeChange(option.value)}
            >
              {option.label}{count > 0 && ` (${count})`}
            </ButtonsGroup>
          );
        })}
      </div>
      {filteredEvents.length === 0 ? (
        <div className="feed-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={displayedEvents} isHomeFeed />
      )}
      {hasMoreEvents && (
        <LoadMoreLink onClick={handleMoreEvents} />
      )}
    </section>
  );

  function handleScopeChange(nextScope: FeedEventsScope) {
    setEventScope(nextScope);
    setDisplayedCount(FEED_EVENTS_INITIAL_COUNT);
  }

  function handleMoreEvents() {
    setDisplayedCount(count => count + FEED_EVENTS_PAGE_SIZE);
  }
}

function initialEventScope(
  eventScopeIds: Record<FeedEventsScope, string[]>,
): FeedEventsScope {
  if (eventScopeIds.eventIdsForMe.length > 0) return 'eventIdsForMe';
  if (eventScopeIds.eventIdsDiscover.length > 0) return 'eventIdsDiscover';

  return 'eventIdsForMe';
}
