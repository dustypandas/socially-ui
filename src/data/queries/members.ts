import type { CommunityMemberRequest, CommunityMemberWithMemberAvatar, EventAttendeeAvatar, EventAttendeesSummary, HomeFeedMember, MemberPageData, MemberProfile } from '@src/common-libs/types';
import { attendeesForOneEvent, attendeesListForOneEvent, memberCommunitiesForOneMember, memberInterestsForOneMember, questionAnswersForOneMember, communityMembersForOneCommunity, communityMemberRequestsForOneCommunity, memberForOneProfile } from '../stores/dummyData.ts';
import { homeNewMembers } from '../stores/userData/index.ts';

export async function getAttendeesForOneEvent(): Promise<EventAttendeesSummary> {
  return attendeesForOneEvent;
}

export async function getEventAttendeesListForOneEvent(): Promise<EventAttendeeAvatar[]> {
  return attendeesListForOneEvent;
}

export async function getCommunityMembersForOneCommunity(): Promise<CommunityMemberWithMemberAvatar[]> {
  return communityMembersForOneCommunity;
}

export async function getCommunityMemberRequestsForOneCommunity(): Promise<CommunityMemberRequest[]> {
  return communityMemberRequestsForOneCommunity;
}

export async function getOneMember(): Promise<MemberProfile> {
  return memberForOneProfile;
}

export async function getHomeNewMembers(): Promise<HomeFeedMember[]> {
  return [...homeNewMembers];
}

export async function getPageDataForOneMember(): Promise<MemberPageData> {
  const MAX_ENGAGEMENT_INTERESTS = 6;
  const MAX_ENGAGEMENT_COMMUNITIES = 5;

  return {
    ...memberForOneProfile,
    interests: memberInterestsForOneMember.sort((a, b) => b.attendedCount - a.attendedCount).slice(0, MAX_ENGAGEMENT_INTERESTS),
    communities: memberCommunitiesForOneMember.sort((a, b) => b.attendedCount - a.attendedCount).slice(0, MAX_ENGAGEMENT_COMMUNITIES),
    questionAnswers: questionAnswersForOneMember,
  };
}
