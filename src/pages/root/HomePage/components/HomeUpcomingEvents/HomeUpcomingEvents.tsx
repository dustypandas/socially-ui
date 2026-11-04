import { useMemo, useState } from 'react';
import { ButtonsGroup, EventTimeline, SectionTitle } from '@src/components';
import type { EventBasic, HomeEventsScope } from '@src/common-libs/types';
import './home-upcoming-events.css';

const HOME_PROFILE_EVENT_SCOPE_OPTIONS = [
  { value: 'eventIdsForMe', label: 'For me' },
  { value: 'eventIdsAttending', label: 'Attending' },
  { value: 'eventIdsDiscover', label: 'Discover' },
] as const satisfies { value: HomeEventsScope; label: string }[];

type HomeUpcomingEventsProps = {
  events: EventBasic[];
  eventScopeIds: Record<HomeEventsScope, string[]>;
};

export function HomeUpcomingEvents({ events, eventScopeIds }: HomeUpcomingEventsProps) {
  const [eventScope, setEventScope] = useState<HomeEventsScope>(() => (
    initialEventScope(eventScopeIds)
  ));

  const filteredEvents = useMemo(
    () => events.filter(event => eventScopeIds[eventScope].includes(event.id)),
    [events, eventScope, eventScopeIds],
  );

  return (
    <section id="upcoming-events" className="home-upcoming-events">
      <SectionTitle
        title="Upcoming Events"
        moreHref="#/events-ui"
        moreLabel="more events →"
      />
      <div className="home-upcoming-events__filters">
        {HOME_PROFILE_EVENT_SCOPE_OPTIONS.map(option => {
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
        <div className="home-upcoming-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={filteredEvents} isHomeFeed />
      )}
    </section>
  );
}

function initialEventScope(
  eventScopeIds: Record<HomeEventsScope, string[]>,
): HomeEventsScope {
  if (eventScopeIds.eventIdsForMe.length > 0) return 'eventIdsForMe';
  if (eventScopeIds.eventIdsDiscover.length > 0) return 'eventIdsDiscover';

  return 'eventIdsForMe';
}
