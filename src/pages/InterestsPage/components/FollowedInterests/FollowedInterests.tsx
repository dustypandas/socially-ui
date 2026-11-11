import type { InterestBasic, MemberFollower } from '@src/common-libs/types';
import { MapContainer } from '@src/components';
import './followed-interests.css';

type FollowedInterestsProps = {
  followedInterests: InterestBasic[];
  maxFollowed: number;
  mapFollowers: MemberFollower[];
  onUnfollow: (interestName: string) => void;
};

export function FollowedInterests({
  followedInterests,
  maxFollowed,
  mapFollowers,
}: FollowedInterestsProps) {
  return (
    <div className="followed-interests">
      <div className="followed-interests__header">
        <h3 className="followed-interests__title">Following:</h3>
        <span className="followed-interests__count">
          ({followedInterests.length}/{maxFollowed})
        </span>
      </div>
      <div className="followed-interests__content">
        {followedInterests.length > 0 ? (
          <ul className="followed-interests__list">
            {followedInterests.map(interest => (
              <li key={interest.label} className="followed-interests__list-item">
                <a href="#/one-interest-ui" className="followed-interests__list-link">
                  <span className="followed-interests__label">#{interest.label}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="followed-interests__description">
            Follow specific interests, to be notified when new related events are created
          </div>
        )}
      </div>
      <MapContainer locations={mapFollowers} />
    </div>
  );
}
