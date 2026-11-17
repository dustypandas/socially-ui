export type NavLink = {
  label: string;
  href: string;
};

export type MapLocation = {
  label?: string;
  lat: number;
  lng: number;
};

export type Link = {
  label: string;
  href: string;
};

export type Engagement = {
  attendedCount: number;
  hostedCount: number;
  createdAt: Date;
};

export type Venue =
& MapLocation
& {
  id: string;
  name: string;
  address: string;
  nearestMetro: string;
};

export type CommunityMemberStatus =
| 'pending'
| 'member'
| 'rejected'
| 'banned'
| 'former';

export type EventAttendeeStatus =
| 'attending'
| 'late'
| 'notAttending'
| 'waitlisted';

export type EventVisibilityOption = 'public' | 'member' | 'private';

export type CommunityViewerStatus =
| CommunityMemberStatus
| 'visitor'
| null;

export type EventViewerStatus =
| CommunityViewerStatus
| EventAttendeeStatus;

export const AUTH_INTENTS = {
  communityJoin: 'community-join',
  communityMoreEvents: 'community-more-events',
  communityMoreReviews: 'community-more-reviews',
  communityViewEvents: 'community-view-events',
  communityViewMembers: 'community-view-members',
  eventAttend: 'event-attend',
  eventViewAttendees: 'event-view-attendees',
  eventMoreReviews: 'event-more-reviews',
  interestFollow: 'interest-follow',
  interestSuggestActivity: 'interest-suggest-activity',
  interestCreateCommunity: 'interest-create-community',
} as const;

export type AuthIntent = (typeof AUTH_INTENTS)[keyof typeof AUTH_INTENTS];
