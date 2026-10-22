import type { CommunityMemberWithCommunityAvatar } from '@src/common-libs/types';
import { communities } from '../../stores/dummyData.ts';
import { tempMemberCommunitiesMap } from '../../stores/userData/index.ts';

export async function joinCommunity(
  communityId: string,
  responses: { question: string; response: string }[],
): Promise<'member' | 'pending'> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const status = responses.length > 0 ? 'pending' : 'member';
  const community = communities.find(c => c.id === communityId);
  if (!community) {
    return status;
  }

  const existingCommunity = tempMemberCommunitiesMap[communityId];
  if (existingCommunity) {
    existingCommunity.status = status;
    return status;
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
    status,
  };

  tempMemberCommunitiesMap[communityId] = engagement;
  return status;
}

export async function leaveCommunity(communityId: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  delete tempMemberCommunitiesMap[communityId];
}
