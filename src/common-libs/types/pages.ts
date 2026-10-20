import type { CommunityAvatar, CommunityBasic, CommunityEventsSummary } from './community.ts';
import type { EventAttendeesSummary, EventBasic, EventComplete } from './event.ts';
import type { HomeFeedInterest, InterestBasic, InterestFollowerRole } from './interest.ts';
import type { CommunityMemberWithCommunityAvatar, HomeFeedMember, MemberAvatar, MemberFollower, MemberProfile, MemberQuestionAnswer } from './member.ts';
import type { CommunityViewerStatus, EventViewerStatus, Link, MapLocation } from './primitives.ts';

export type HomeSectionId =
  | 'upcoming-events'
  | 'fresh-communities'
  | 'new-members'
  | 'popular-interests';

export type HomeEventsScope = 'myInterests' | 'attending' | 'discover';

export type HomeEventIdsMap = Record<string, true>;

export type LandingPageData = {
  popularInterests: InterestBasic[];
  upcomingEvents: EventBasic[];
};

export type HomePageData = {
  firstName: string;
  upcomingEvents: EventBasic[];
  eventIdsByScope: Record<HomeEventsScope, HomeEventIdsMap>;
  freshCommunities: CommunityBasic[];
  newMembers: HomeFeedMember[];
  popularInterests: HomeFeedInterest[];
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
