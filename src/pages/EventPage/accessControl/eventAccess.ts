import type { EventViewerStatus } from '@src/common-libs/types';

export function isLoggedOut(viewerStatus: EventViewerStatus | null | undefined): viewerStatus is null {
  return !viewerStatus;
}

// An RSVP replaces the community status on this page, so a member who has responded
// is attending, late, waitlisted, or notAttending.
export function isMember(viewerStatus: EventViewerStatus | null | undefined): boolean {
  return viewerStatus === 'member' || hasRsvp(viewerStatus);
}

export function hasRsvp(viewerStatus: EventViewerStatus | null | undefined): boolean {
  return viewerStatus === 'attending'
    || viewerStatus === 'late'
    || viewerStatus === 'waitlisted'
    || viewerStatus === 'notAttending';
}

export function canViewEventAttendees(
  viewerStatus: EventViewerStatus | null | undefined,
): boolean {
  return isMember(viewerStatus) || hasRsvp(viewerStatus);
}

export function canAddReview(
  viewerStatus: EventViewerStatus | null | undefined,
  isHost: boolean,
  isPastEvent: boolean,
): boolean {
  return isPastEvent
    && !isHost
    && (viewerStatus === 'attending' || viewerStatus === 'late');
}
