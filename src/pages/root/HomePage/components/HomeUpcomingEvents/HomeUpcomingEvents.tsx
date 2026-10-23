import { useMemo, useState } from 'react';
import { ButtonsGroup, EventTimeline, SectionTitle } from '@src/components';
import type { EventBasic, HomeEventIdsMap, HomeEventsScope } from '@src/common-libs/types';
import './home-upcoming-events.css';

const HOME_EVENT_SCOPE_OPTIONS = [
  { value: 'myInterests', label: 'My interests' },
  { value: 'attending', label: 'Attending' },
  { value: 'discover', label: 'Discover' },
] as const satisfies { value: HomeEventsScope; label: string }[];

type HomeUpcomingEventsProps = {
  events: EventBasic[];
  eventScopeIds: Record<HomeEventsScope, HomeEventIdsMap>;
};

export function HomeUpcomingEvents({ events, eventScopeIds }: HomeUpcomingEventsProps) {
  const [eventScope, setEventScope] = useState<HomeEventsScope>(() => (
    initialEventScope(eventScopeIds)
  ));

  const filteredEvents = useMemo(
    () => filterHomeEvents(events, eventScope, eventScopeIds),
    [events, eventScope, eventScopeIds],
  );

  const isEmpty = filteredEvents.length === 0;

  return (
    <section id="upcoming-events" className="home-upcoming-events">
      <SectionTitle
        title="Upcoming Events"
        moreHref="#/events-ui"
        moreLabel="more events →"
      />
      <div className="home-upcoming-events__filters">
        {HOME_EVENT_SCOPE_OPTIONS.map(option => (
          <ButtonsGroup
            key={option.value}
            isSelected={eventScope === option.value}
            onClick={() => setEventScope(option.value)}
          >
            {option.label} ({Object.keys(eventScopeIds[option.value]).length})
          </ButtonsGroup>
        ))}
      </div>
      {isEmpty ? (
        <div className="home-upcoming-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={filteredEvents} isHomeFeed />
      )}
      <div
        className="home-section__end"
        data-section-id="upcoming-events"
      />
    </section>
  );
}

function filterHomeEvents(
  events: EventBasic[],
  scope: HomeEventsScope,
  eventScopeIds: Record<HomeEventsScope, HomeEventIdsMap>,
): EventBasic[] {
  const ids = eventScopeIds[scope];
  return events.filter(event => event.id in ids);
}

function initialEventScope(
  eventScopeIds: Record<HomeEventsScope, HomeEventIdsMap>,
): HomeEventsScope {
  if (Object.keys(eventScopeIds.attending).length > 0) return 'attending';
  if (Object.keys(eventScopeIds.myInterests).length > 0) return 'myInterests';
  return 'discover';
}