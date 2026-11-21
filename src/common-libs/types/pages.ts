import type { CommunityAvatar, CommunityBasic, CommunityEventsSummary } from './community.ts';
import type { EventAttendeesSummary, EventBasic, EventComplete } from './event.ts';
import type { FeedInterest, InterestBasic, InterestFollowerRole } from './interest.ts';
import type { CommunityMemberWithCommunityAvatar, FeedMember, MemberAvatar, MemberFollower, MemberProfile, MemberQuestionAnswer } from './member.ts';
import type { CommunityViewerStatus, EventViewerStatus, MapLocation } from './primitives.ts';

export type FeedSectionId =
  | 'feed-events'
  | 'feed-communities'
  | 'feed-members'
  | 'feed-interests';

export type FeedEventsScope = 'eventIdsForMe' | 'eventIdsAttending' | 'eventIdsDiscover';

export type LandingPageData = {
  landingInterests: InterestBasic[];
  landingEvents: EventBasic[];
};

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
  isFollowing: boolean;
  relatedEvents: EventBasic[];
  relatedCommunities: CommunityBasic[];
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
  areaLocation?: MapLocation;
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
