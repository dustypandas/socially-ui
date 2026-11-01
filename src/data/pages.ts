import { ORGANISERS } from './stores/dummyData.ts'; // pages shouldn't import any data from dummyData directly, only through model apis
import type { CommunitiesPageData, CommunityPageData, EventPageData, EventsPageData, HomePageData, InterestPageData, InterestsPageData, LandingPageData, MemberPageData } from '@src/common-libs/types';
import type { CommunityScope } from '@src/common-libs/helpers';
import {
  homeAttendingEventStatuses,
  homeEventIdsAttending,
  homeEventIdsDiscover,
  homeEventIdsForMe,
  sessionUser,
  tempEventReviewedMap,
} from './stores/userData/index.ts';
import {
  getCommunitiesForOneInterest,
  getCommunityForOneEvent,
  getEntryConditionsForOneCommunity,
  getFilteredCommunities,
  getHomeFreshCommunities,
  getOneCommunity,
  getRecentLocationsForOneCommunity,
  getSessionCommunityStatus,
} from './queries/communities.ts';
import {
  getEventsForOneInterest,
  getFilteredEvents,
  getFutureEventsForOneCommunity,
  getHomeUpcomingEvents,
  getOneEvent,
  getPastEventsForOneCommunity,
  getSessionEventStatus,
  withAttendeeStatus,
} from './queries/events/index.ts';
import {
  getFilteredInterests,
  getFollowedInterests,
  getHomePopularInterests,
  getHomeProfilePopularInterests,
  getInterestExternalLinks,
  getInterestsMemberFollowers,
  getMaxFollowedInterests,
  getOneInterest,
} from './queries/interests.ts';
import { getHomeSeenKeys } from './queries/home.ts';
import { getAttendeesForOneEvent, getHomeNewMembers, getPageDataForOneMember } from './queries/members.ts';
import { getReviewsForOneEvent } from './queries/reviews.ts';

export async function getLandingPageData(): Promise<LandingPageData> {
  const [popularInterests, upcomingEvents] = await Promise.all([
    getHomePopularInterests(),
    getHomeUpcomingEvents(),
  ]);

  return { popularInterests, upcomingEvents };
}

export async function getHomePageData(): Promise<HomePageData> {
  const [upcomingEvents, freshCommunities, newMembers, popularInterests] = await Promise.all([
    getHomeUpcomingEvents(),
    getHomeFreshCommunities(),
    getHomeNewMembers(),
    getHomeProfilePopularInterests(),
  ]);

  const seenKeys = getHomeSeenKeys();

  return {
    firstName: sessionUser.firstName,
    events: {
      items: withAttendeeStatus(upcomingEvents, homeAttendingEventStatuses),
      keysByScope: {
        eventIdsForMe: homeEventIdsForMe,
        eventIdsAttending: homeEventIdsAttending,
        eventIdsDiscover: homeEventIdsDiscover,
      },
      seenKeys: seenKeys.seenEventKeys,
    },
    communities: {
      items: freshCommunities,
      seenKeys: seenKeys.seenCommunityKeys,
    },
    members: {
      items: newMembers,
      seenKeys: seenKeys.seenMemberKeys,
    },
    interests: {
      items: popularInterests,
      seenKeys: seenKeys.seenInterestKeys,
    },
  };
}

export async function getInterestsPageData(): Promise<InterestsPageData> {
  const [followedInterests, maxFollowedInterestsCount, filteredInterests] = await Promise.all([
    getFollowedInterests(),
    getMaxFollowedInterests(),
    getFilteredInterests(''),
  ]);

  const otherFollowersOfMyInterests = await getInterestsMemberFollowers(
    followedInterests.map(interest => interest.label),
  );

  return {
    filteredInterests,
    followedInterests,
    maxFollowedInterestsCount,
    otherFollowersOfMyInterests,
  };
}

export async function getInterestPageData(): Promise<InterestPageData> {
  const targetInterest = await getOneInterest();

  const [memberFollowers, relatedEvents, relatedCommunities, externalLinks] = await Promise.all([
    getInterestsMemberFollowers(['spanish']),
    getEventsForOneInterest(),
    getCommunitiesForOneInterest(),
    getInterestExternalLinks(),
  ]);

  return {
    interestLabel: targetInterest.label,
    memberFollowers,
    memberFollowersCount: 3 * targetInterest.followersCount,
    relatedEvents,
    relatedCommunities,
    externalLinks,
  };
}

export async function getEventsPageData(): Promise<EventsPageData> {
  return {
    filteredEvents: await getFilteredEvents({
      interestQuery: '',
      timeFilter: 'thisWeek',
      openToFilter: 'any',
    }),
  };
}

export async function getEventPageData(): Promise<EventPageData> {
  const targetEvent = await getOneEvent();
  const communityPromise = getCommunityForOneEvent();

  const [community, attendeesSummary, reviews, viewerStatus, joinConditions] =
    await Promise.all([
      communityPromise,
      getAttendeesForOneEvent(),
      getReviewsForOneEvent(),
      communityPromise.then(c => getSessionEventStatus(targetEvent.id, c.id)),
      getEntryConditionsForOneCommunity(),
    ]);

  return {
    ...targetEvent,
    community,
    attendeesSummary,
    reviews,
    viewerStatus,
    isHost: false,
    hasBeenReviewed: tempEventReviewedMap[targetEvent.id] === true,
    hasJoinQuestions: joinConditions.questions.length > 0,
  };
}

export async function getCommunitiesPageData(
  searchQuery: string,
  communityScope: CommunityScope,
): Promise<CommunitiesPageData> {
  return {
    filteredCommunities: await getFilteredCommunities(searchQuery, communityScope),
  };
}

export async function getCommunityPageData(): Promise<CommunityPageData> {
  const targetCommunity = await getOneCommunity();

  const [
    futureEvents,
    pastEvents,
    recentLocations,
    communityViewerStatus,
    joinConditions,
  ] = await Promise.all([
    getFutureEventsForOneCommunity(),
    getPastEventsForOneCommunity(),
    getRecentLocationsForOneCommunity(),
    getSessionCommunityStatus(targetCommunity.id),
    getEntryConditionsForOneCommunity(),
  ]);

  return {
    ...targetCommunity,
    description: `
      <p>
        Polylogue is a community for meeting people who share diverse interests, eclectic curiosities, wayward stories and uncommon perspectives. 🎓📚💫
      </p>
      <p>
        Come join us for fortnightly "Lightning Talks" - where a number of speakers give 5 minute presentations about any topic of their choosing, followed by 5 minutes of open questions.
      </p>
    `,
    interests: ['public-speaking', 'technology', 'fresh'],
    organisers: [ORGANISERS.achi, ORGANISERS.peter, ORGANISERS.maria],
    eventsSummary: {
      futureEventsCount: futureEvents.length,
      visibleFutureEvents: futureEvents,
      pastEventsCount: pastEvents.length,
      visiblePastEvents: pastEvents,
    },
    recentLocations,
    viewerStatus: communityViewerStatus,
    isOrganiser: false,
    hasJoinQuestions: joinConditions.questions.length > 0,
  };
}

export async function getMemberPageData(): Promise<MemberPageData> {
  return {
    ...(await getPageDataForOneMember()),
  };
}
