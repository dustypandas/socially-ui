import { EVENT_PAGE_HREF } from '@src/common-libs/helpers';
import type { EventBasic } from '@src/common-libs/types';
import IconCalendar from '@src/assets/icon-calendar-outline.svg?react';
import IconMapMarker from '@src/assets/icon-map-marker-outline.svg?react';
import IconGroup from '@src/assets/icon-group-outline.svg?react';
import IconStar from '@src/assets/icon-star.svg?react';
import { getDateAndTimeLabels, getRatingCountsLabel } from '@src/helpers/labelHelpers';
import './event-card.css';

type EventCardProps = {
  event: EventBasic;
};

export function EventCard({ event }: EventCardProps) {
  const { datetimeLabel } = getDateAndTimeLabels(event.startTime);

  return (
    <a href={EVENT_PAGE_HREF} className="event-card" target="_blank">
      <img className="event-card__image" src={event.imageUrl} alt="" />
      <div className="event-card__body">
        <h3 className="event-card__title">
          {event.title}
        </h3>
        <div className="event-card__row">
          <IconCalendar className="event-card__icon" />
          <span>
            {datetimeLabel}
          </span>
        </div>
        <div className="event-card__row">
          <IconMapMarker className="event-card__icon event-card__icon--location" />
          <span className="event-card__text">
            {event.mapLocation.label}
          </span>
        </div>
        <div className="event-card__row">
          <IconGroup className="event-card__icon event-card__icon--attendees" />
          <span className="event-card__text">
            {event.attendeesSummary.attendeesCount} going
          </span>
        </div>
        <div className="event-card__row">
          <IconStar className="event-card__icon event-card__icon--rating" />
          <span className="event-card__text">
            {event.ratingValue} ({getRatingCountsLabel(event.ratingsCount)})
          </span>
        </div>
      </div>
    </a>
  );
}
