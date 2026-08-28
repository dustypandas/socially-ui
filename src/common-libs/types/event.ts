import type { CommunityAvatar, CommunityViewerStatus } from './community.ts';
import type { InterestBasic } from './interest.ts';
import type { MemberAvatar } from './member.ts';
import type { AddressLocation, MapLocation } from './primitives.ts';

// export type EventPageCommunity = {
//   name: string;
//   img: string;
//   details: string;
// };

export type EventLink = {
  id: string;
  title: string;
  href: string;
};

export type EventOpenTo =
| 'public' // anyone can join
| 'selective' // only members can join 
| 'inviteOnly'; // only manually invited/approved members can join

export type EventBasic =
& EventLink
& {
  image: string;
  location: MapLocation;
  attendees: EventAttendees;
  rating: number;
  ratingCount: number;
  startTime: Date;
  // startTimeCardLabel: string;
  openTo: EventOpenTo;
  community: Pick<CommunityAvatar, 'name' | 'href'>;
  description: string;
};

export type Event =
& EventBasic
& {
  hosts: MemberAvatar[];
  addressLocation: AddressLocation;
  descriptionHtml: string;
  interests?: string[];
  reviews?: EventReview[];
};

export type EventAttendee =
& MemberAvatar
& {
  topInterests: InterestBasic[];
};

export type EventAttendees = {
  count: number;
  avatars: EventAttendee[];
};

export type EventReview = {
  event: EventLink;
  member: MemberAvatar;
  communityId: string;
  rating: number;
  content: string;
  date: Date;
};

export type EventViewerStatus =
| CommunityViewerStatus
| 'attending' // rsvp'd attending
| 'late' // rsvp'd will be late 
| 'notAttending' // rsvp'd not attending
| 'waitlisted'; // rsvp'd attending, but event is full (notify later)
