// import IconCheckOutline from '@src/assets/icon-check-outline.svg?react';
import IconTime from '@src/assets/icon-time-outline.svg?react';
import IconMapMarker from '@src/assets/icon-map-marker-outline.svg?react';
import IconStar from '@src/assets/icon-star.svg?react';
import type { EventAttendeeStatus, EventBasic, MemberAvatar } from '@src/common-libs/types';
import { getAttendeesLabel, getDateAndTimeLabels, getRatingCountsLabel } from '@src/helpers/labelHelpers.js';
import './event-card-horizontal.css';

type EventCardHorizontalProps = {
  event: EventBasic,
};

export function EventCardHorizontal({ event }: EventCardHorizontalProps) {
  const { timeLabel } = getDateAndTimeLabels(event.startTime);
  const statusLabel = getEventStatusLabel(event.attendeeStatus);
  const ratingLabel = `${event.ratingValue} (${getRatingCountsLabel(event.ratingsCount)})`;
  const attendeesLabel = getAttendeesLabel(event.attendeesSummary);

  return (
    <a href="#/one-event-ui" className="event-card-horizontal" target="_blank">
      <div className="event-card-horizontal__body">
        <div className="event-card-horizontal__row">
          <h3 className="event-card-horizontal__title">
            {event.title}
          </h3>
          {statusLabel && (
            <span className={`event-card-horizontal__text-right event-card-horizontal__status event-card-horizontal__status--${event.attendeeStatus}`}>
              {statusLabel}
            </span>
          )}
        </div>
        <div className="event-card-horizontal__row">
          <IconTime className="event-card-horizontal__icon" />
          <span className="event-card-horizontal__text">
            {timeLabel}
          </span>
          <span className="event-card-horizontal__text-right">
            <IconStar className="event-card-horizontal__icon event-card-horizontal__icon--rating" />
            {ratingLabel}
          </span>
        </div>
        <div className="event-card-horizontal__row">
          <IconMapMarker className="event-card-horizontal__icon event-card-horizontal__icon--location" />
          <span className="event-card-horizontal__text">
            {event.mapLocation.label}
          </span>
        </div>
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
        {event.descriptionText && (
          <div className="event-card-horizontal__description">
            {event.descriptionText}
          </div>
        )}
      </div>
      <div className="event-card-horizontal__image-wrapper">
        <img className="event-card-horizontal__image" src={event.imageUrl} alt="" />
      </div>
    </a>
  );
}

function getEventStatusLabel(
  status: EventAttendeeStatus | null | undefined,
) {
  if (status !== 'waitlisted' && status !== 'attending' && status !== 'late') {
    return null;
  }

  const label = status === 'attending'
    ? 'I\'m going'
    : status === 'late'
      ? 'arriving late'
      : 'waitlisted';
  // const shouldShowStatusIcon = status === 'attending' || status === 'late';

  // return (
  //   <>
  //     {shouldShowStatusIcon && (
  //       <IconCheckOutline className="event-card-horizontal__icon event-card-horizontal__icon--status" />
  //     )}
  //     {label}
  //   </>
  // );
  return label;
}
