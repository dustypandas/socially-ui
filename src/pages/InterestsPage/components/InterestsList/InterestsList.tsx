import { useMemo } from 'react';
import type { InterestBasic } from '@src/common-libs/types';
import './interests-list.css';
import { groupInterestsByCategory } from '../../helpers';

const SKELETON_ROW_COUNT = 6;

type InterestsListProps = {
  interests: InterestBasic[];
  followedInterests: InterestBasic[];
  canFollowMore: boolean;
  isFollowMode: boolean;
  isLoading?: boolean;
  onFollow: (interest: InterestBasic) => void;
  onUnfollow: (interestLabel: string) => void;
};

export function InterestsList({
  interests,
  followedInterests,
  canFollowMore,
  isFollowMode,
  isLoading = false,
  onFollow,
  onUnfollow,
}: InterestsListProps) {
  const followedSet = useMemo(
    () => new Set(followedInterests.map(interest => interest.label)),
    [followedInterests],
  );

  const categoryGroups = useMemo(() => {
    return groupInterestsByCategory(interests);
  }, [interests]);

  if (isLoading) {
    return (
      <div className="interests-list">
        <ul className="interests-list__grid">
          {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
            <li key={index} className="interests-list__item">
              <div className="interests-list__skeleton" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className={[
      'interests-list',
      isFollowMode && 'interests-list--follow-mode',
    ].filter(Boolean).join(' ')}>
      {categoryGroups.map(group => (
        <section key={group.category} className="interests-list__category">
          <h3 className="interests-list__category-title">{group.category}</h3>
          <ul className="interests-list__grid">
            {group.items.map(interest => {
              const isFollowed = followedSet.has(interest.label);

              return (
              <li
                key={interest.label}
                className={[
                  'interests-list__item',
                  isFollowed && 'interests-list__item--followed',
                ].filter(Boolean).join(' ')}
              >
                {isFollowMode ? (
                  <button
                    type="button"
                    className="interests-list__item-btn"
                    disabled={!isFollowed && !canFollowMore}
                    onClick={() => isFollowed
                      ? onUnfollow(interest.label)
                      : onFollow(interest)}
                  >
                    <span className="interests-list__label">#{interest.label}</span>
                    <span className="interests-list__count">({interest.followersCount ?? 'New'})</span>
                    <span className="interests-list__btn-icon">+</span>
                  </button>
                ) : (
                  <a
                    href="#/one-interest-ui"
                    className="interests-list__link"
                    target="_blank"
                  >
                    <span className="interests-list__label">#{interest.label}</span>
                    <span className="interests-list__count">({interest.followersCount ?? 'New'})</span>
                  </a>
                )}
              </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
