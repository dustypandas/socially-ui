import type {
  CommunityMemberStatus,
  CommunityMemberWithCommunityAvatar,
  EventViewerStatus,
} from '@src/common-libs/types';
import { communities } from '../../stores/dummyData.ts';
import {
  sessionUser,
  sessionState,
  tempEventStatusesMap,
  tempMemberCommunitiesMap,
} from '../../stores/userData/index.ts';

const COMMUNITY_ID = 'polylogue-madrid';
const EVENT_ID = 'lightning-talks';

export type SessionSeed = {
  isLoggedIn: boolean;
  communityStatus?: CommunityMemberStatus | null;
  eventStatus?: EventViewerStatus | null;
};

export async function logoutSession(): Promise<void> {
  sessionState.isLoggedIn = false;
}

export function seedSession(seed: SessionSeed): void {
  sessionState.isLoggedIn = seed.isLoggedIn;

  if (seed.communityStatus !== undefined) {
    if (seed.communityStatus === null) {
      delete tempMemberCommunitiesMap[COMMUNITY_ID];
    } else {
      tempMemberCommunitiesMap[COMMUNITY_ID] = createCommunityMembership(
        seed.communityStatus,
      );
    }
  }

  if (seed.eventStatus !== undefined) {
    if (seed.eventStatus === null) {
      delete tempEventStatusesMap[EVENT_ID];
    } else {
      tempEventStatusesMap[EVENT_ID] = seed.eventStatus;
    }
  }
}

export async function login(email: string, password: string): Promise<void> {
  const trimmedEmail = email.trim();

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (trimmedEmail === sessionUser.email && password === sessionUser.password) {
    sessionState.isLoggedIn = true;
    return;
  }

  throw new Error('Incorrect email or password.');
}

function createCommunityMembership(
  status: CommunityMemberStatus,
): CommunityMemberWithCommunityAvatar {
  const community = communities.find(({ id }) => id === COMMUNITY_ID)!;

  return {
    id: community.id,
    slug: community.slug,
    name: community.name,
    imageUrl: community.imageUrl,
    descriptionText: community.descriptionText,
    attendedCount: 0,
    hostedCount: 0,
    createdAt: new Date(),
    status,
  };
}
