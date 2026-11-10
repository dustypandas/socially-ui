import type { CommunityAvatar, CommunityBasic, CommunityEventsSummary } from './community.ts';
import type { EventAttendeesSummary, EventBasic, EventComplete } from './event.ts';
import type { FeedInterest, InterestBasic, InterestFollowerRole, InterestLabel } from './interest.ts';
import type { CommunityMemberWithCommunityAvatar, FeedMember, MemberAvatar, MemberFollower, MemberProfile, MemberQuestionAnswer } from './member.ts';
import type { CommunityViewerStatus, EventViewerStatus, Link, MapLocation } from './primitives.ts';

// landing
export type LandingPageData = {
  landingInterests: InterestBasic[];
  landingEvents: EventBasic[];
};

export type LandingMapLocation = {
  name: string;
  lat: number;
  lng: number;
};

export type LandingInterest = InterestLabel & {
  imageUrl: string; // every interest has an image
  locationCounts: Record<string, number>; // count of members in each location for this interest
};

export type LandingPageV2Data = {
  mapLocations: LandingMapLocation[];
  interests: LandingInterest[];
  events: EventBasic[];
};

// home
export type FeedSectionId =
  | 'feed-events'
  | 'feed-communities'
  | 'feed-members'
  | 'feed-interests';

export type FeedEventsScope = 'eventIdsForMe' | 'eventIdsAttending' | 'eventIdsDiscover';

export type HomePageData = {
  firstName: string;
  events: {
    items: EventBasic[];
    keysByScope: Record<FeedEventsScope, string[]>;
    seenKeys: string[];
  };
  communities: {
    items: CommunityBasic[];
    seenKeys: string[];
  };
  members: {
    items: FeedMember[];
    seenKeys: string[];
  };
  interests: {
    items: FeedInterest[];
    seenKeys: string[];
  };
};

export type InterestsPageData = {
  filteredInterests: InterestBasic[];
  followedInterests: InterestBasic[];
  otherFollowersOfMyInterests: MemberFollower[];
  maxFollowedInterestsCount: number;
};

export type InterestPageData = {
  interestLabel: string;
  memberFollowers: MemberFollower[];
  memberFollowersCount: number;
  relatedEvents: EventBasic[];
  relatedCommunities: CommunityBasic[];
  externalLinks?: Link[];
};

export type EventsPageData = {
  filteredEvents: EventBasic[];
};

export type EventPageData =
& EventComplete
& {
  community: CommunityAvatar;
  attendeesSummary: EventAttendeesSummary;
  viewerStatus: EventViewerStatus;
  isHost: boolean;
  hasBeenReviewed: boolean;
  hasJoinQuestions?: boolean;
};

export type CommunitiesPageData = {
  filteredCommunities: CommunityBasic[];
};

export type CommunityPageData =
& CommunityBasic
& {
  organisers: MemberAvatar[];
  eventsSummary: CommunityEventsSummary;
  recentLocations: MapLocation[];
  viewerStatus: CommunityViewerStatus;
  isOrganiser: boolean;
  hasJoinQuestions?: boolean;
};

export type MemberPageData =
& MemberProfile
& {
  questionAnswers: Pick<MemberQuestionAnswer, 'question' | 'answer'>[];
  interests: InterestFollowerRole[];
  communities: CommunityMemberWithCommunityAvatar[];
};
