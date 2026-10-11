import type { CommunityMemberWithCommunityAvatar } from '@src/common-libs/types';
import { communities } from '../../stores/dummyData.ts';
import { tempMemberCommunitiesMap } from '../../stores/userData/index.ts';

export async function joinCommunity(
  communityId: string,
  responses: { question: string; response: string }[],
): Promise<void> {
  void responses;
  await new Promise(resolve => setTimeout(resolve, 1000));

  const community = communities.find(c => c.id === communityId);
  if (!community) {
    return;
  }

  const existingCommunity = tempMemberCommunitiesMap[communityId];
  if (existingCommunity) {
    existingCommunity.status = 'pending';
    return;
  }

  const engagement: CommunityMemberWithCommunityAvatar = {
    id: community.id,
    slug: community.slug,
    name: community.name,
    imageUrl: community.imageUrl,
    descriptionText: community.descriptionText,
    attendedCount: 0,
    hostedCount: 0,
    createdAt: new Date(),
    status: 'pending',
  };

  tempMemberCommunitiesMap[communityId] = engagement;
}

export async function leaveCommunity(communityId: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  delete tempMemberCommunitiesMap[communityId];
}
