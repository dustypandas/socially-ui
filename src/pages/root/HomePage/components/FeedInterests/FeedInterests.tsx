import { useState } from 'react';
import { LoadMoreLink, SectionTitle } from '@src/components';
import type { FeedInterest } from '@src/common-libs/types';
import './feed-interests.css';

const FEED_INTERESTS_PAGE_SIZE = 12;
const FEED_INTERESTS_INITIAL_COUNT = FEED_INTERESTS_PAGE_SIZE;

type FeedInterestsProps = {
  interests: FeedInterest[];
};

export function FeedInterests({ interests }: FeedInterestsProps) {
  const [displayedCount, setDisplayedCount] = useState(FEED_INTERESTS_INITIAL_COUNT);
  const displayedInterests = interests.slice(0, displayedCount);
  const hasMoreInterests = interests.length > displayedInterests.length;

  return (
    <section id="feed-interests" className="feed-interests">
      <SectionTitle title="Growing Interests" />
      <ul className="feed-interests__list">
        {displayedInterests.map(interest => (
          <li
            key={interest.label}
            className="feed-interests__item"
            data-feed-type="interest"
            data-feed-subject={interest.label}
          >
            <a href="#/one-interest-ui" className="feed-interests__link" target="_blank">
              <span className="feed-interests__label">#{interest.label}</span>
              <span className="feed-interests__count">
                ({interest.followersCount ?? 'New'})
              </span>
            </a>
            {interest.newFollowersCount != null && (
              <div className="feed-interests__new-followers">
                +{interest.newFollowersCount}
              </div>
            )}
          </li>
        ))}
      </ul>
      {hasMoreInterests && (
        <LoadMoreLink onClick={handleMoreInterests} />
      )}
    </section>
  );

  function handleMoreInterests() {
    setDisplayedCount(count => count + FEED_INTERESTS_PAGE_SIZE);
  }
}
