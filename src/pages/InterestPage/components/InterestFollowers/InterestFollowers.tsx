import IconMore from '@src/assets/icon-more-outline.svg?react';
import type { MemberFollower } from '@src/common-libs/types';
import { MapContainer } from '@src/components';
import './interest-followers.css';

type InterestFollowButtonProps = {
  isFollowing: boolean;
  isFollowDisabled?: boolean;
  onFollowBtnClick?: () => void;
  onFollowingBtnClick?: () => void;
};

type InterestFollowersHeaderProps = InterestFollowButtonProps & {
  followersCount: number;
  className?: string;
};

type InterestFollowersProps =
  & InterestFollowButtonProps
  & {
    followers: MemberFollower[];
    followersCount: number;
  };

export function InterestFollowersHeader({
  followersCount,
  isFollowing,
  isFollowDisabled,
  onFollowBtnClick,
  onFollowingBtnClick,
  className = '',
}: InterestFollowersHeaderProps) {
  return (
    <div className={['interest-followers__header', className].filter(Boolean).join(' ')}>
      <h3 className="interest-followers__title">
        {followersCount} followers
      </h3>
      <InterestFollowButton
        isFollowing={isFollowing}
        isFollowDisabled={isFollowDisabled}
        onFollowBtnClick={onFollowBtnClick}
        onFollowingBtnClick={onFollowingBtnClick}
      />
    </div>
  );
}

export function InterestFollowers({
  followers,
  followersCount,
  isFollowing,
  isFollowDisabled,
  onFollowBtnClick,
  onFollowingBtnClick,
}: InterestFollowersProps) {
  return (
    <div className="interest-followers">
      <InterestFollowersHeader
        followersCount={followersCount}
        isFollowing={isFollowing}
        isFollowDisabled={isFollowDisabled}
        onFollowBtnClick={onFollowBtnClick}
        onFollowingBtnClick={onFollowingBtnClick}
      />
      <MapContainer locations={followers} />
    </div>
  );
}

function InterestFollowButton({
  isFollowing,
  isFollowDisabled,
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
      disabled={isFollowDisabled}
    >
      Follow +
    </button>
  );
}
