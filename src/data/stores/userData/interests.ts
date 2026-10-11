import {
  externalLinksForOneInterest,
  interests,
} from '../dummyData.ts';
import type { InterestComplete, Link } from '@src/common-libs/types';

export const tempMaxFollowedInterests = 10;
export const tempFollowedInterests: string[] = [];
export const tempInterests: InterestComplete[] = [...interests];
export const tempInterestExternalLinks: Link[] = [...externalLinksForOneInterest];
