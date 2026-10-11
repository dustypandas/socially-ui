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
  eventIdsByScope: Record<HomeEventsScope, HomeEventIdsMap>;
};

export function HomeUpcomingEvents({ events, eventIdsByScope }: HomeUpcomingEventsProps) {
  const [eventScope, setEventScope] = useState<HomeEventsScope>('attending');

  const filteredEvents = useMemo(
    () => filterHomeEvents(events, eventScope, eventIdsByScope),
    [events, eventScope, eventIdsByScope],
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
            selected={eventScope === option.value}
            onClick={() => setEventScope(option.value)}
          >
            {option.label} ({Object.keys(eventIdsByScope[option.value]).length})
          </ButtonsGroup>
        ))}
      </div>
      {isEmpty ? (
        <div className="home-upcoming-events__empty">No upcoming events</div>
      ) : (
        <EventTimeline events={filteredEvents} />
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
  eventIdsByScope: Record<HomeEventsScope, HomeEventIdsMap>,
): EventBasic[] {
  const ids = eventIdsByScope[scope];
  return events.filter(event => event.id in ids);
}