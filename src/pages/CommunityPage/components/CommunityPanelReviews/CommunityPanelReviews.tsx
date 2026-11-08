import { useState } from 'react';
import type { EventReview } from '@src/common-libs/types';
import { ColumnsLayout, ReviewItem, SectionTitle } from '@src/components';
import { getReviewsSectionTitle } from '@src/helpers/labelHelpers';
import {
  CommunityReviewFilters,
  type CommunityReviewFilterId,
  type CommunityReviewRatingCountsMap,
} from './CommunityReviewFilters';
import './community-panel-reviews.css';

const PAGE_SIZE = 10;

type CommunityPanelReviewsProps = {
  reviews: EventReview[] | null;
  shouldUseExactValue?: boolean;
  onScrollToTop?: () => void;
  requireMemberAccess?: (targetAction: () => void) => void;
  canShowMore?: boolean;
};

export function CommunityPanelReviews({
  reviews,
  shouldUseExactValue,
  onScrollToTop,
  requireMemberAccess,
  canShowMore = true,
}: CommunityPanelReviewsProps) {
  const [reviewFilter, setReviewFilter] = useState<CommunityReviewFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE);

  const handleFilterChange = (filter: CommunityReviewFilterId) => {
    setReviewFilter(filter);
    setDisplayedCount(PAGE_SIZE);
    onScrollToTop?.();
  };
  const handleQueryChange = (value: string) => {
    setSearchQuery(value);
    setDisplayedCount(PAGE_SIZE);
    onScrollToTop?.();
  };

  const communityReviews = reviews == null
    ? []
    : getFilteredReviews(reviews, reviewFilter, searchQuery);
  const hasMoreItems = communityReviews.length > displayedCount;
  const ratingCountsMap = reviews == null
    ? EMPTY_RATING_COUNTS_MAP
    : buildRatingCountsMap(reviews);

  return (
    <ColumnsLayout mainPosition="right">
      <ColumnsLayout.Aside sticky={58} asideWidth="min(380px, 38%)">
        <div className="community-page__aside">
          <div className="community-page__aside-spacer" />

          <CommunityReviewFilters
            query={searchQuery}
            onQueryChange={handleQueryChange}
            value={reviewFilter}
            onChange={handleFilterChange}
            ratingCountsMap={ratingCountsMap}
          />
          
          {/* <div className="community-page__divider--hidden" /> */}
        </div>
      </ColumnsLayout.Aside>
      <ColumnsLayout.Main>
        <section className="community-panel-reviews">
          <SectionTitle
            title={reviews == null
              ? 'Reviews'
              : getReviewsSectionTitle(communityReviews.length, shouldUseExactValue)}
          />
          {reviews == null ? null : communityReviews.length === 0 ? (
            <div className="community-panel-reviews__empty">
              No reviews
            </div>
          ) : (
            <>
              <ul className="community-panel-reviews__list">
                {communityReviews.slice(0, displayedCount).map((review, index) => (
                  <li key={`${review.member.id}-${review.event.id}-${index}`}>
                    <ReviewItem review={review} shouldShowEventName />
                  </li>
                ))}
              </ul>
              {hasMoreItems && (
                <button
                  type="button"
                  className="community-page__show-more-btn"
                  disabled={!canShowMore}
                  onClick={() => {
                    if (!canShowMore) {
                      return;
                    }
                    const showMore = () => setDisplayedCount(current => current + PAGE_SIZE);
                    if (requireMemberAccess) {
                      requireMemberAccess(showMore);
                      return;
                    }
                    showMore();
                  }}
                >
                  Show more
                </button>
              )}
            </>
          )}
        </section>
      </ColumnsLayout.Main>
    </ColumnsLayout>
  );
}

function getFilteredReviews(
  reviews: EventReview[],
  filter: CommunityReviewFilterId,
  query: string,
): EventReview[] {
  const ratingFiltered = filter === 'all'
    ? reviews
    : reviews.filter(review => review.ratingValue === Number(filter));

  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery.length === 0) {
    return ratingFiltered;
  }

  return ratingFiltered.filter(review => (
    review.member.label.toLowerCase().includes(normalizedQuery)
    || (review.content ?? '').toLowerCase().includes(normalizedQuery)
    || review.event.title.toLowerCase().includes(normalizedQuery)
  ));
}

type RatingCountKey = keyof CommunityReviewRatingCountsMap;

const EMPTY_RATING_COUNTS_MAP: CommunityReviewRatingCountsMap = {
  '1': 0,
  '2': 0,
  '3': 0,
  '4': 0,
  '5': 0,
};

function buildRatingCountsMap(reviews: EventReview[]): CommunityReviewRatingCountsMap {
  return reviews.reduce((counts, review) => {
    const key = String(review.ratingValue) as RatingCountKey;
    counts[key] += 1;
    return counts;
  }, { ...EMPTY_RATING_COUNTS_MAP });
}
