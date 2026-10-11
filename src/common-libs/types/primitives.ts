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

export type AuthIntentId =
  | 'fresh'
  | 'exploreCommunity'
  | 'joinCommunity'
  | 'seeEventAttendees'
  | 'seeEventReviews'
  | 'attendEvent';

export type AuthIntent = {
  intent: AuthIntentId;
  intentLabel?: string;
  actionLabel?: string;
  targetAction?: () => void;
};
