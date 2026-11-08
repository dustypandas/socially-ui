import { useState } from 'react';
import { LoadMoreLink, SectionTitle } from '@src/components';
import type { CommunityBasic } from '@src/common-libs/types';
import { CommunitiesGrid } from '@src/pages/CommunitiesPage/components/CommunitiesGrid/CommunitiesGrid';
import './feed-communities.css';

const FEED_COMMUNITIES_PAGE_SIZE = 6;
const FEED_COMMUNITIES_INITIAL_COUNT = FEED_COMMUNITIES_PAGE_SIZE;

type FeedCommunitiesProps = {
  communities: CommunityBasic[];
};

export function FeedCommunities({ communities }: FeedCommunitiesProps) {
  const [displayedCount, setDisplayedCount] = useState(FEED_COMMUNITIES_INITIAL_COUNT);
  const displayedCommunities = communities.slice(0, displayedCount);
  const hasMoreCommunities = communities.length > displayedCommunities.length;

  return (
    <section id="feed-communities" className="feed-communities">
      <SectionTitle title="Fresh Communities" />
      <CommunitiesGrid communities={displayedCommunities} isHomeFeed />
      {hasMoreCommunities && (
        <LoadMoreLink onClick={handleMoreCommunities} />
      )}
    </section>
  );

  function handleMoreCommunities() {
    setDisplayedCount(count => count + FEED_COMMUNITIES_PAGE_SIZE);
  }
}
