import { useState } from 'react';
import { ColumnsLayout, EventTimeline, PageTitle, PageLayout } from '@src/components';
import {
  InterestCommunities,
  InterestMessageBoard,
  // InterestExternalLinks,
  InterestFollowers,
  InterestFollowersHeader,
  InterestOverlayActions,
} from './components';
import { InterestPageClientProps, useInterestPageStates } from './useInterestPageStates';
import './interest-page.css';

export function InterestPageClient({ variant }: InterestPageClientProps) {
  const {
    interestPageData,
    events,
    communities,
    // externalLinks,
    isFollowing,
    isFollowDisabled,
    // handleAddExternalLink,
    handleFollowInterest,
    handleUnfollowInterest,
    handleSuggestActivity,
    handleCreateCommunity,
  } = useInterestPageStates({ variant });
  const [isActionsOverlayOpen, setIsActionsOverlayOpen] = useState(false);

  if (!interestPageData) {
    return null;
  }

  return (
    <PageLayout>
      <section className="interest-page">
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <PageTitle
                title={`#${interestPageData.interestLabel}`}
                backLabel="←&thinsp;Interests"
                backHref="#/interests-ui"
              />
              <InterestFollowersHeader
                className="interest-followers__header--mobile"
                followersCount={interestPageData.memberFollowersCount}
                isFollowing={isFollowing}
                isFollowDisabled={isFollowDisabled}
                onFollowBtnClick={handleFollowInterest}
                onFollowingBtnClick={() => setIsActionsOverlayOpen(true)}
              />
              <div className="interest-page__events">
                {events.length > 0 ? (
                  <EventTimeline events={events} />
                ) : (
                  <div className="interest-page__events-empty">No upcoming events</div>
                )}
                <div className="interest-page__suggest">
                  <button
                    type="button"
                    className="interest-page__suggest-btn"
                    onClick={handleSuggestActivity}
                  >
                    Suggest An Activity?
                  </button>
                </div>
              </div>
              <div className="interest-page__divider" />
              <InterestCommunities
                communities={communities}
                onCreateBtnClick={handleCreateCommunity}
              />
              {/* <div className="interest-page__divider" />
              <InterestDiscussion interestName='spanish' /> */}
              <div className="interest-page__divider" />
              <InterestMessageBoard />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside>
              <div className="interest-page__divider--hidden" />
              <div className="interest-page__aside">
                <InterestFollowers
                  followers={interestPageData.memberFollowers}
                  followersCount={interestPageData.memberFollowersCount}
                  isFollowing={isFollowing}
                  isFollowDisabled={isFollowDisabled}
                  onFollowBtnClick={handleFollowInterest}
                  onFollowingBtnClick={() => setIsActionsOverlayOpen(true)}
                />
              </div>
            </ColumnsLayout.Aside>
          </ColumnsLayout>
          {/* <ColumnsLayout className="interest-page__second-section">
            <ColumnsLayout.Main>
              <div className="interest-page__divider" />
              <InterestCommunities communities={communities} />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside sticky={12}>
              <div className="interest-page__divider--hidden" />
              <div className="interest-page__aside">
                <InterestExternalLinks
                  links={externalLinks}
                  onAdd={handleAddExternalLink}
                />
              </div>
            </ColumnsLayout.Aside>
          </ColumnsLayout> */}
        </div>
      </section>
      <InterestOverlayActions
        interestLabel={interestPageData.interestLabel}
        isOpen={isActionsOverlayOpen}
        onClose={() => setIsActionsOverlayOpen(false)}
        onUnfollowSuccess={handleUnfollowInterest}
      />
    </PageLayout>
  );
}
