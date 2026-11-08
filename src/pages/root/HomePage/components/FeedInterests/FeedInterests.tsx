import { SectionTitle } from '@src/components';
import type { FeedInterest } from '@src/common-libs/types';
import './feed-interests.css';

const MAX_FEED_INTERESTS = 12;

type FeedInterestsProps = {
  interests: FeedInterest[];
};

export function FeedInterests({ interests }: FeedInterestsProps) {
  const displayedInterests = interests.slice(0, MAX_FEED_INTERESTS);

  return (
    <section id="feed-interests" className="feed-interests">
      <SectionTitle
        title="Growing Interests"
        exploreLink={{ href: '#/interests-ui', labelHtml: 'more interests →' }}
      />
      <ul className="feed-interests__list">
        {displayedInterests.map(interest => (
          <li
            key={interest.label}
            className="feed-interests__item"
            data-feed-type="interest"
            data-feed-subject={interest.label}
          >
            <a href="#/one-interest-ui" className="feed-interests__link" target="_blank">
              #{interest.label} ({interest.followersCount ?? 0})
            </a>
            {interest.newFollowersCount != null && interest.newFollowersCount > 0 && (
              <div className="feed-interests__new-followers">
                +{interest.newFollowersCount}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
