import { SectionTitle } from '@src/components';
import type { HomeFeedInterest } from '@src/common-libs/types';
import './home-popular-interests.css';

const MAX_VISIBLE_INTERESTS = 12;

type HomePopularInterestsProps = {
  interests: HomeFeedInterest[];
};

export function HomePopularInterests({ interests }: HomePopularInterestsProps) {
  const visibleInterests = interests.slice(0, MAX_VISIBLE_INTERESTS);

  return (
    <section id="popular-interests" className="home-popular-interests">
      <SectionTitle
        title="Popular Interests"
        moreHref="#/interests-ui"
        moreLabel="more interests →"
      />
      <ul className="home-popular-interests__list">
        {visibleInterests.map(interest => (
          <li
            key={interest.label}
            className="home-popular-interests__item"
            data-home-feed-type="interest"
            data-home-feed-subject={interest.label}
          >
            <a href="#/one-interest-ui" className="home-popular-interests__link">
              #{interest.label} ({interest.followersCount ?? 0})
            </a>
            {interest.newFollowersCount != null && interest.newFollowersCount > 0 && (
              <div className="home-popular-interests__new-followers">
                +{interest.newFollowersCount}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
