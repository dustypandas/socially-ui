import IconStar from '@src/assets/icon-star.svg?react';
import type { EventReview } from '@src/common-libs/types';
import { getReviewTimeLabel } from '@src/helpers/labelHelpers';
import './review-item.css';

type ReviewItemProps = {
  review: EventReview;
  shouldShowEventName?: boolean;
};

export function ReviewItem({ review, shouldShowEventName = false }: ReviewItemProps) {
  const { member, event, ratingValue, content, createdAt } = review;

  return (
    <article className="review-item">
      <img className="review-item__avatar" src={member.imageUrl} />
      <div className="review-item__details">
        <div className="review-item__name-row">
          <div className="review-item__name">
            {member.label}
            {shouldShowEventName && (
              <span className="review-item__event-name">&nbsp;-&nbsp;{event.title}</span>
            )}
          </div>
          <div className="review-item__time-label">
            {getReviewTimeLabel(createdAt)}
          </div>
        </div>
        <div className="review-item__stars">
          {Array.from({ length: ratingValue }, (_, index) => (
            <IconStar key={index} className="review-item__star" />
          ))}
        </div>
        {content && <div className="review-item__content">{content}</div>}
      </div>
    </article>
  );
}
