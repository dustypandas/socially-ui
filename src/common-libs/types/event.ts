import type { MemberAvatar } from './member.ts';
import type { EventAttendeeStatus, EventVisibilityOption, MapLocation, Venue } from './primitives.ts';

export type EventLink = {
  id: string;
  slug: string;
  title: string;
};

export type EventAttendeesSummary = {
  attendeesCount: number;
  visibleAttendees: MemberAvatar[];
};

export type EventBasic =
& EventLink
& {
  imageUrl: string;
  mapLocation: MapLocation;
  startTime: Date;
  endTime?: Date;
  visibility: EventVisibilityOption;
  descriptionText: string;
  attendeesSummary: EventAttendeesSummary;
  ratingValue: number;
  ratingsCount: number;
  attendeeStatus?: Extract<EventAttendeeStatus, 'attending' | 'late' | 'waitlisted'>;
};

export type EventComplete = EventBasic & {
  description: string;
  interests: string[];
  communityId: string;
  venue: Venue;
  hosts: MemberAvatar[];
  reviews?: EventReview[];
};

export type EventReview = {
  event: EventLink;
  member: MemberAvatar;
  communityId: string;
  ratingValue: number;
  content?: string;
  createdAt: Date;
  updatedAt: Date;
};
