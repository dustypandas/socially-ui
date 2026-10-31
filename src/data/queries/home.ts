export type HomeFeedItemType = 'community' | 'event' | 'interest' | 'member';

const seenEventKeys: string[] = [];
const seenCommunityKeys: string[] = [];
const seenMemberKeys: string[] = [];
const seenInterestKeys: string[] = [];

export function getHomeSeenKeys() {
  return {
    seenEventKeys: [...seenEventKeys],
    seenCommunityKeys: [...seenCommunityKeys],
    seenMemberKeys: [...seenMemberKeys],
    seenInterestKeys: [...seenInterestKeys],
  };
}

export async function markHomeFeedItemSeen(
  type: HomeFeedItemType,
  subject: string,
): Promise<void> {
  const keys = seenKeysFor(type);
  if (keys.includes(subject)) return;
  keys.push(subject);
}

function seenKeysFor(type: HomeFeedItemType): string[] {
  if (type === 'event') return seenEventKeys;
  if (type === 'community') return seenCommunityKeys;
  if (type === 'member') return seenMemberKeys;
  return seenInterestKeys;
}
