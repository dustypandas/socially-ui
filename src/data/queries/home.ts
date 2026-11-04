export type FeedItemType = 'community' | 'event' | 'interest' | 'member';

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

export async function markFeedItemSeen(
  type: FeedItemType,
  subject: string,
): Promise<void> {
  const keys = seenKeysFor(type);
  if (keys.includes(subject)) return;
  keys.push(subject);
}

function seenKeysFor(type: FeedItemType): string[] {
  if (type === 'event') return seenEventKeys;
  if (type === 'community') return seenCommunityKeys;
  if (type === 'member') return seenMemberKeys;
  return seenInterestKeys;
}
