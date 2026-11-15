import type { EventBasic } from '@src/common-libs/types';
import { EventCard } from '@src/components';
import './events-grid.css';

const SKELETON_CARD_COUNT = 6;

type EventsGridProps = {
  events: EventBasic[];
  isLoading?: boolean;
};

export function EventsGrid({ events, isLoading = false }: EventsGridProps) {
  if (isLoading) {
    return (
      <div className="events-grid">
        {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
          <div key={index} className="events-grid__skeleton">
            <div className="events-grid__skeleton-image" />
            <div className="events-grid__skeleton-body" />
          </div>
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="events-grid__empty">No events match your filters.</div>
    );
  }

  return (
    <div className="events-grid">
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
