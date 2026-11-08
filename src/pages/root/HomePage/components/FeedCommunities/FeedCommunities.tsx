import { SectionTitle } from '@src/components';
import type { CommunityBasic } from '@src/common-libs/types';
import { CommunitiesGrid } from '@src/pages/CommunitiesPage/components/CommunitiesGrid/CommunitiesGrid';
import './feed-communities.css';

type FeedCommunitiesProps = {
  communities: CommunityBasic[];
};

export function FeedCommunities({ communities }: FeedCommunitiesProps) {
  return (
    <section id="feed-communities" className="feed-communities">
      <SectionTitle
        title="Fresh Communities"
        exploreLink={{ href: '#/communities-ui', labelHtml: 'more communities →' }}
      />
      <CommunitiesGrid communities={communities} isHomeFeed />
    </section>
  );
}
