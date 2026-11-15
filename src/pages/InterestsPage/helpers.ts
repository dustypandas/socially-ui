import type { InterestBasic, InterestCategoryGroup } from '@src/common-libs/types';

export function groupInterestsByCategory(interests: InterestBasic[]): InterestCategoryGroup[] {
  const grouped = new Map<string, InterestBasic[]>();

  for (const interest of interests) {
    const category = interest.category ?? 'general';
    const items = grouped.get(category) ?? [];
    items.push(interest);
    grouped.set(category, items);
  }

  return [...grouped.entries()]
    .map(([category, items]) => ({
      category,
      items: [...items]
        .sort((a, b) => b.followersCount - a.followersCount)
        .slice(0, getMaxItemsForCategory(category)),
      totalFollowers: items.reduce((sum, i) => sum + i.followersCount, 0),
    }))
    .sort((a, b) => {
      const aGeneral = a.category.toLowerCase() === 'general';
      const bGeneral = b.category.toLowerCase() === 'general';
      if (aGeneral !== bGeneral) return aGeneral ? 1 : -1;
      return b.totalFollowers - a.totalFollowers || a.category.localeCompare(b.category);
    })
    .map(({ category, items }) => ({ category, items }));

  function getMaxItemsForCategory(category: string): number {
    const MAX_ITEMS_PER_GROUP = 6;
    const MAX_GENERAL_ITEMS = 12;
  
    return category.toLowerCase() === 'general' ? MAX_GENERAL_ITEMS : MAX_ITEMS_PER_GROUP;
  }
}

export function hasExactInterestMatch(interests: InterestBasic[], query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return false;
  return interests.some(interest => interest.label.toLowerCase() === normalized);
}

export function patchInterestFollowersCount(
  interests: InterestBasic[],
  label: string,
  delta: number,
): InterestBasic[] {
  return interests.map(interest => (
    interest.label === label
      ? { ...interest, followersCount: Math.max(0, interest.followersCount + delta) }
      : interest
  ));
}
