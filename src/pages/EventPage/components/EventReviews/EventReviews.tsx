import type { EventReview } from '@src/common-libs/types';
import { ReviewItem, SectionTitle } from '@src/components';
import { getReviewsSectionTitle } from '@src/helpers/labelHelpers';
import './event-reviews.css';

const MAX_DISPLAYED_EVENT_REVIEWS = 3;

type EventReviewsProps = {
  reviews: EventReview[] | null;
  onMoreClick?: () => void;
};

export function EventReviews({ reviews, onMoreClick }: EventReviewsProps) {
  if (!reviews) {
    return (
      <section className="event-reviews">
        <SectionTitle title="Reviews" />
        <ul className="event-reviews__list">
          {Array.from({ length: MAX_DISPLAYED_EVENT_REVIEWS }, (_, index) => (
            <li key={index} className="event-reviews__item">
              <div className="event-reviews__skeleton">
                <div className="event-reviews__skeleton-avatar" />
                <div className="event-reviews__skeleton-details" />
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const displayedReviews = reviews.slice(0, MAX_DISPLAYED_EVENT_REVIEWS);

  return (
    <section className="event-reviews">
      <SectionTitle
        title={getReviewsSectionTitle(reviews.length)}
        exploreLink={reviews.length <= MAX_DISPLAYED_EVENT_REVIEWS ? undefined : {
          labelHtml: 'more reviews&thinsp;→',
          onClick: (event) => {
            event.preventDefault();
            onMoreClick?.();
          },
        }}
      />
      {reviews.length === 0 ? (
        <div className="event-reviews__empty">No reviews yet</div>
      ) : (
        <ul className="event-reviews__list">
          {displayedReviews.map((review, index) => (
            <li
              key={`${review.member.id}-${review.event.id}-${index}`}
              className="event-reviews__item"
            >
              <ReviewItem review={review} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
