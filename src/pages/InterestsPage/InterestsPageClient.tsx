import { useState } from 'react';
import { ColumnsLayout, PageTitle, PageLayout } from '@src/components';
import {
  FollowedInterests,
  InterestModeSelect,
  InterestsList,
  InterestsSearchBar,
  type InterestsPageMode,
} from './components';
import { useInterestsStates } from './useInterestsStates';
import { hasExactInterestMatch } from './helpers';
import './interests-page.css';

export function InterestsPageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [interestMode, setInterestMode] = useState<InterestsPageMode>('explore');
  const {
    filteredInterests,
    followedInterests,
    memberFollowers,
    maxFollowed,
    canFollowMore,
    handleFollowInterest,
    handleUnfollowInterest,
    handleAddInterest,
  } = useInterestsStates(searchQuery);

  const trimmedQuery = searchQuery.trim();
  const hasExactMatch = hasExactInterestMatch(filteredInterests, trimmedQuery);
  const showAddButton = trimmedQuery.length >= 3 && !hasExactMatch;

  const onAddInterest = async () => {
    const added = await handleAddInterest(trimmedQuery);
    if (added) setSearchQuery('');
  };

  return (
    <PageLayout headerVariant="loggedIn">
      <section className="interests-page">
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <PageTitle
                title="Popular Interests"
                backLabel="←&thinsp;Home"
                backHref="#/home-ui"
              />
              <InterestsSearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                showAddButton={interestMode === 'follow' && showAddButton}
                isAddButtonDisabled={!canFollowMore}
                onAdd={onAddInterest}
              />
              <InterestsList
                interests={filteredInterests}
                followedInterests={followedInterests}
                canFollowMore={canFollowMore}
                isFollowMode={interestMode === 'follow'}
                onFollow={handleFollowInterest}
                onUnfollow={handleUnfollowInterest}
              />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside sticky={50}>
              <div className="interests-page__divider--hidden" />
              <InterestModeSelect value={interestMode} onChange={setInterestMode} />
              <FollowedInterests
                followedInterests={followedInterests}
                maxFollowed={maxFollowed}
                mapFollowers={memberFollowers}
                onUnfollow={handleUnfollowInterest}
              />
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>
      </section>
    </PageLayout>
  );
}
