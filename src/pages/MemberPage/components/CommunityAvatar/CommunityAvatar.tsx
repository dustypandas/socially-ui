import { COMMUNITY_PAGE_HREF } from '@src/common-libs/helpers';
import type { CommunityAvatar } from '@src/common-libs/types';
import './community-avatar.css';

type CommunityAvatarProps = {
  community: CommunityAvatar;
};

export function CommunityAvatar({ community }: CommunityAvatarProps) {
  return (
    <a href={COMMUNITY_PAGE_HREF} className="community-avatar" target="_blank">
      <img
        className="community-avatar__img"
        src={community.imageUrl}
        alt=""
      />
      <div className="community-avatar__title-group">
        <div className="community-avatar__name">{community.name}</div>
        <div className="community-avatar__description">
          {community.descriptionText}
        </div>
      </div>
    </a>
  );
}
