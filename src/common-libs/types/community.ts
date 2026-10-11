import type { EventBasic } from './event.ts';
import type { InterestLabel } from './interest.ts';
import type { CommunityMemberBasic, MemberAvatar, MemberQuestion, MemberQuestionAnswer } from './member.ts';
import type { CommunityMemberStatus } from './primitives.ts';

export type CommunityAvatar = {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  descriptionText: string;
};

export type CommunityBasic =
& CommunityAvatar
& {
  description: string;
  membersCount: number;
  ratingValue: number;
  ratingsCount: number;
  interests: string[];
};

export type CommunityEventsSummary = {
  futureEventsCount: number;
  visibleFutureEvents: EventBasic[];
  pastEventsCount: number;
  visiblePastEvents: EventBasic[];
};

export type CommunityQuestion =
& Omit<MemberQuestion, 'id'>
& {
  questionId: string;
  position: number;
  isRequired?: boolean;
};

export type CommunityJoinConditions = {
  questions: CommunityQuestion[];
  rules?: string[];
};

export type CommunityMemberWithMemberAvatar =
& CommunityMemberBasic
& MemberAvatar
& {
  topInterests: InterestLabel[];
  attendedCount: number;
  hostedCount: number;
};

export type CommunityMemberRequest =
& MemberAvatar
& {
  questionAnswers: Pick<MemberQuestionAnswer, 'question' | 'answer'>[];
  status: Extract<CommunityMemberStatus, 'pending' | 'member' | 'rejected'>;
  createdAt: Date;
};
