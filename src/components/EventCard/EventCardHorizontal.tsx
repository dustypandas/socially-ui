import IconMapMarker from '@src/assets/icon-map-marker-outline.svg?react';
import IconStar from '@src/assets/icon-star.svg?react';
import type { EventBasic, MemberAvatar } from '@src/common-libs/types';
import { getAttendeesLabel, getEventTimeLabel } from '@src/helpers/labelHelpers.js';
import './event-card-horizontal.css';

type EventCardHorizontalProps = {
  event: EventBasic,
};

export function EventCardHorizontal({ event }: EventCardHorizontalProps) {
  const timeLabel = getEventTimeLabel(event.startTime);
  const ratingLabel = `${event.ratingValue} (${event.ratingsCount} ratings)`;
  const attendeesLabel = getAttendeesLabel(event.attendeesSummary);

  return (
    <a href="#/one-event-ui" className="event-card-horizontal" target="_blank">
      <img className="event-card-horizontal__image" src={event.imageUrl} alt="" />
      <div className="event-card-horizontal__body">
        <div className="event-card-horizontal__meta">
          <div className="event-card-horizontal__meta-left">
            <div className="event-card-horizontal__time">
              {timeLabel}
            </div>
          </div>
          <div className="event-card-horizontal__meta-right">
            <div className="event-card-horizontal__row">
              <IconStar className="event-card-horizontal__icon event-card-horizontal__icon--rating" />
              <span className="event-card-horizontal__text">
                {ratingLabel}
              </span>
            </div>
          </div>
        </div>
        <h3 className="event-card-horizontal__title">
          {event.title}
        </h3>
        <div className="event-card-horizontal__meta">
          <div className="event-card-horizontal__meta-left">
            <div className="event-card-horizontal__row">
              <IconMapMarker className="event-card-horizontal__icon event-card-horizontal__icon--location" />
              <span className="event-card-horizontal__text">
                {event.mapLocation.label}
              </span>
            </div>
          </div>
          <div className="event-card-horizontal__meta-right">
            {event.attendeesSummary.visibleAttendees.length > 0 && (
              <div className="event-card-horizontal__attendees">
                <div className="event-card-horizontal__attendees-img-container">
                  {event.attendeesSummary.visibleAttendees.map((avatar: MemberAvatar, index: number) => (
                    <img
                      key={avatar.id}
                      className="event-card-horizontal__attendee-img"
                      src={avatar.imageUrl}
                      alt=""
                      style={{ zIndex: event.attendeesSummary.visibleAttendees.length - index }}
                    />
                  ))}
                </div>
                <div className="event-card-horizontal__attendees-label">
                  {attendeesLabel}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="event-card-horizontal__description">
          {event.descriptionText}
        </div>
      </div>
    </a>
  );
}
