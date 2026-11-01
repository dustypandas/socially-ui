import IconGroup from '@src/assets/icon-group-outline.svg?react';
import IconStar from '@src/assets/icon-star.svg?react';
import { COMMUNITY_PAGE_HREF } from '@src/common-libs/helpers';
import type { CommunityBasic } from '@src/common-libs/types';
import { getRatingCountsLabel } from '@src/helpers/labelHelpers';
import './community-card.css';

type CommunityCardProps = {
  community: CommunityBasic;
  isHomeFeed?: boolean;
};

export function CommunityCard({ community, isHomeFeed }: CommunityCardProps) {
  const MIN_COUNT_TO_SHOW_RATING = 10;
  const ratingsLabel = community.ratingValue && community.ratingsCount >= MIN_COUNT_TO_SHOW_RATING
    ? `${community.ratingValue} (${getRatingCountsLabel(community.ratingsCount)})`
    : 'NEW';

  return (
    <a
      href={COMMUNITY_PAGE_HREF}
      className="community-card"
      target="_blank"
      data-home-feed-type={isHomeFeed ? 'community' : undefined}
      data-home-feed-subject={isHomeFeed ? community.id : undefined}
    >
      <img className="community-card__image" src={community.imageUrl} alt="" />
      <div className="community-card__body">
        <h3 className="community-card__title">
          {community.name}
        </h3>
        <div className="community-card__row">
          <IconGroup className="community-card__icon community-card__icon--members" />
          <span className="community-card__text">
            {community.membersCount} members
          </span>
        </div>
        <div className="community-card__row">
          <IconStar className="community-card__icon community-card__icon--rating" />
          <span className="community-card__text">
            {ratingsLabel}
          </span>
        </div>
      </div>
    </a>
  );
}
