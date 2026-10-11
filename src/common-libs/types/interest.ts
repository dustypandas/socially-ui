import type { Engagement } from './primitives.ts';

export type InterestLabel = {
  label: string;
};

export type InterestBasic =
& InterestLabel
& {
  category: string;
  followersCount: number;
};

export type InterestComplete =
& InterestBasic
& {
  followerIds: string[];
};

export type InterestCategoryGroup = {
  category: string;
  items: InterestBasic[];
};

export type InterestFollowerRole =
& InterestLabel
& Omit<Engagement, 'createdAt'>;

export type HomeFeedInterest = InterestBasic & {
  newFollowersCount?: number;
};
