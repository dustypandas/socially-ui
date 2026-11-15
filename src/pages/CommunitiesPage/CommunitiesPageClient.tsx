import { useState } from 'react';
import { ColumnsLayout, LoadMoreLink, PageTitle, PageLayout } from '@src/components';
import type { CommunityScope } from '@src/common-libs/helpers';
import { CommunitiesGrid, CommunitiesFilters } from './components';
import { useCommunitiesStates } from './useCommunitiesStates';
import './communities-page.css';

const PAGE_SIZE = 12;

export function CommunitiesPageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [communityScope, setCommunityScope] = useState<CommunityScope>('all');
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE);
  const { filteredCommunities } = useCommunitiesStates(searchQuery, communityScope);
  const displayedCommunities = filteredCommunities.slice(0, displayedCount);
  const hasMoreCommunities = filteredCommunities.length > displayedCommunities.length;

  const pageTitle = communityScope === 'mine' ? 'My Communities' : 'Popular Communities';

  const filterProps = {
    value: searchQuery,
    onChange: handleSearchTextChange,
    scope: communityScope,
    onScopeChange: handleCommunityScopeChange,
  };

  return (
    <PageLayout>
      <section className="communities-page">
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <PageTitle
                title={pageTitle}
                backLabel="←&thinsp;Home"
                backHref="#/home-ui"
              />
              <div className="communities-page__filters communities-page__filters--main">
                <CommunitiesFilters {...filterProps} />
              </div>
              <CommunitiesGrid communities={displayedCommunities} />
              {hasMoreCommunities && (
                <LoadMoreLink onClick={handleLoadMore} />
              )}
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside sticky={50} className="communities-page__aside">
              <p className="communities-page__create">
                <a href="#/create-community-ui">Create community</a>
              </p>
              <CommunitiesFilters {...filterProps} />
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>
      </section>
    </PageLayout>
  );

  function handleSearchTextChange(nextSearchText: string) {
    setSearchQuery(nextSearchText);
    setDisplayedCount(PAGE_SIZE);
  }

  function handleCommunityScopeChange(nextCommunityScope: CommunityScope) {
    setCommunityScope(nextCommunityScope);
    setDisplayedCount(PAGE_SIZE);
  }

  function handleLoadMore() {
    setDisplayedCount(count => count + PAGE_SIZE);
  }
}
