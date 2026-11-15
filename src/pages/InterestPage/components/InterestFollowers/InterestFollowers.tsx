import IconMore from '@src/assets/icon-more-outline.svg?react';
import type { MemberFollower } from '@src/common-libs/types';
import { MapContainer } from '@src/components';
import { getApproxCount } from '@src/helpers/labelHelpers';
import './interest-followers.css';

type InterestFollowersProps =
  & InterestFollowButtonProps
  & {
    followers: MemberFollower[];
    followersCount: number;
  };

export function InterestFollowers({
  followers,
  followersCount,
  isFollowing,
  onFollowBtnClick,
  onFollowingBtnClick,
}: InterestFollowersProps) {
  return (
    <div className="interest-followers">
      <div className="interest-followers__header">
        <h3 className="interest-followers__title">
          {getApproxCount(followersCount)} followers
        </h3>
        <InterestFollowButton
          isFollowing={isFollowing}
          onFollowBtnClick={onFollowBtnClick}
          onFollowingBtnClick={onFollowingBtnClick}
        />
      </div>
      <MapContainer locations={followers} />
    </div>
  );
}

type InterestFollowButtonProps = {
  isFollowing: boolean;
  onFollowBtnClick?: () => void;
  onFollowingBtnClick?: () => void;
};

function InterestFollowButton({
  isFollowing,
  onFollowBtnClick,
  onFollowingBtnClick,
}: InterestFollowButtonProps) {
  if (isFollowing) {
    return (
      <button
        type="button"
        className="interest-followers__following-btn"
        onClick={onFollowingBtnClick}
      >
        Following
        <IconMore className="interest-followers__following-btn-icon" />
      </button>
    );
  }

  return (
    <button
      type="button"
      className="interest-followers__follow-btn"
      onClick={onFollowBtnClick}
    >
      Follow +
    </button>
  );
}
