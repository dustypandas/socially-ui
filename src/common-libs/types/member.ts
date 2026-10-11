import type { CommunityAvatar } from './community.ts';
import type { InterestLabel } from './interest.ts';
import type { CommunityMemberStatus, Engagement, MapLocation } from './primitives.ts';

export type MemberAvatar = {
  id: string;
  slug: string;
  label: string;
  imageUrl: string;
};

export type EventAttendeeAvatar = MemberAvatar & {
  topInterests: InterestLabel[];
};

export type MemberFollower =
& MapLocation
& {
  id: string;
};

export type MemberProfile =
& MemberAvatar
& Partial<MemberFollower>
& {
  firstName: string;
  lastName: string;
  city: string;
  inCurrCitySince: Date;
  prevCountries: string[];
  homeArea: string;
};

export type MemberQuestion = {
  id: string;
  question: string;
};

export type MemberQuestionAnswer =
& Omit<MemberQuestion, 'id'>
& {
  questionId: string;
  memberId: string;
  answer: string;
};

export type HomeFeedMember = MemberAvatar & {
  communityName: string;
  questionAnswers: Pick<MemberQuestionAnswer, 'question' | 'answer'>[];
};

export type CommunityMemberBasic = {
  status: CommunityMemberStatus;
  createdAt: Date;
  updatedAt: Date;
  isOrganiser?: boolean;
  isHost?: boolean;
  isContributor?: boolean;
};

export type CommunityMemberWithCommunityAvatar =
& Omit<CommunityMemberBasic, 'createdAt' | 'updatedAt'>
& Engagement
& CommunityAvatar;
