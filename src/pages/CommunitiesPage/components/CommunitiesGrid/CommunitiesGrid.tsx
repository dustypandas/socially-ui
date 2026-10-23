import type { CommunityBasic } from '@src/common-libs/types';
import { CommunityCard } from '@src/components';
import './communities-grid.css';

type CommunitiesGridProps = {
  communities: CommunityBasic[];
  isHomeFeed?: boolean;
};

export function CommunitiesGrid({ communities, isHomeFeed }: CommunitiesGridProps) {
  if (communities.length === 0) {
    return (
      <div className="communities-grid__empty">No communities match your search</div>
    );
  }

  return (
    <div className="communities-grid">
      {communities.map(community => (
        <CommunityCard key={community.id} community={community} isHomeFeed={isHomeFeed} />
      ))}
    </div>
  );
}
