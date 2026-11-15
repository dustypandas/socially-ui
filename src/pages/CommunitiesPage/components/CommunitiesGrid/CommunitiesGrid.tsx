import type { CommunityBasic } from '@src/common-libs/types';
import { CommunityCard } from '@src/components';
import './communities-grid.css';

const SKELETON_CARD_COUNT = 6;

type CommunitiesGridProps = {
  communities: CommunityBasic[];
  isHomeFeed?: boolean;
  isLoading?: boolean;
};

export function CommunitiesGrid({
  communities,
  isHomeFeed,
  isLoading = false,
}: CommunitiesGridProps) {
  if (isLoading) {
    return (
      <div className="communities-grid">
        {Array.from({ length: SKELETON_CARD_COUNT }, (_, index) => (
          <div key={index} className="communities-grid__skeleton">
            <div className="communities-grid__skeleton-image" />
            <div className="communities-grid__skeleton-body" />
          </div>
        ))}
      </div>
    );
  }

  if (communities.length === 0) {
    return (
      <div className="communities-grid__empty">No communities match your search</div>
    );
  }

  return (
    <div className="communities-grid">
      {communities.map(community => (
        <CommunityCard
          key={community.id}
          community={community}
          isHomeFeed={isHomeFeed}
        />
      ))}
    </div>
  );
}
