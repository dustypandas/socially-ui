import type { EventBasic } from '@src/common-libs/types';
import { getEventTimelineDayKey, getEventTimelineLabel } from '@src/helpers/labelHelpers';
import { EventCardHorizontal } from '../EventCard/EventCardHorizontal';
import './event-timeline.css';

type EventTimelineProps = {
  events: EventBasic[];
  className?: string;
  isHomeFeed?: boolean;
};

export function EventTimeline({ events, className, isHomeFeed }: EventTimelineProps) {
  const dayGroups = groupEventsByDay(events);

  return (
    <div className={['event-timeline', className].filter(Boolean).join(' ')}>
      {dayGroups.map(dayEvents => {
        const firstEvent = dayEvents[0];
        const { primaryLabel, yearLabel } = getEventTimelineLabel(firstEvent.startTime);

        return (
          <div key={firstEvent.id} className="event-timeline__one-day">
            <div className="event-timeline__day-line" />
            {dayEvents.map((event, index) => (
              <div
                key={event.id}
                className="event-timeline__item"
                data-home-feed-type={isHomeFeed ? 'event' : undefined}
                data-home-feed-subject={isHomeFeed ? event.id : undefined}
              >
                {index === 0 && (
                  <div className="event-timeline__item-header">
                    <div className="event-timeline__item-datetime">
                      <span className="event-timeline__item-label-primary">
                        {primaryLabel}
                      </span>
                      <span className="event-timeline__item-year">
                        , {yearLabel}
                      </span>
                    </div>
                    <div className="event-timeline__item-dot-wrapper">
                      <div className="event-timeline__item-dot" />
                    </div>
                  </div>
                )}
                <EventCardHorizontal event={event} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function groupEventsByDay(events: EventBasic[]) {
  const groups: EventBasic[][] = [];

  for (const event of events) {
    const currentGroup = groups[groups.length - 1];
    const previousEvent = currentGroup?.[currentGroup.length - 1];
    const isSameDay = previousEvent != null
      && getEventTimelineDayKey(previousEvent.startTime) === getEventTimelineDayKey(event.startTime);

    if (isSameDay && currentGroup) {
      currentGroup.push(event);
      continue;
    }

    groups.push([event]);
  }

  return groups;
}
