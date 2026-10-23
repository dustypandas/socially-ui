import { SectionTitle } from '@src/components';
import type { CommunityBasic } from '@src/common-libs/types';
import { CommunitiesGrid } from '@src/pages/CommunitiesPage/components/CommunitiesGrid/CommunitiesGrid';
import './home-fresh-communities.css';

type HomeFreshCommunitiesProps = {
  communities: CommunityBasic[];
};

export function HomeFreshCommunities({ communities }: HomeFreshCommunitiesProps) {
  return (
    <section id="fresh-communities" className="home-fresh-communities">
      <SectionTitle
        title="Fresh Communities"
        moreHref="#/communities-ui"
        moreLabel="more communities →"
      />
      <CommunitiesGrid communities={communities} isHomeFeed />
      <div
        className="home-section__end"
        data-section-id="fresh-communities"
      />
    </section>
  );
}
