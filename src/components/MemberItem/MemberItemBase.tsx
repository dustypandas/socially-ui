import type { ReactNode } from 'react';
import { MEMBER_PAGE_HREF } from '@src/common-libs/helpers';
import type { CommunityMemberBasic, MemberAvatar, MemberQuestionAnswer } from '@src/common-libs/types';
import { getReviewTimeLabel } from '@src/helpers/labelHelpers';
import './member-item.css';

type MemberItemEngagementDetails = Pick<
  CommunityMemberBasic,
  'isOrganiser' | 'createdAt' | 'updatedAt'
>;

type MemberItemBaseProps = {
  member: MemberAvatar;
  questionAnswers?: Pick<MemberQuestionAnswer, 'question' | 'answer'>[];
  engagementDetails?: MemberItemEngagementDetails;
  headline?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  isHomeFeed?: boolean;
};

export function MemberItemBase({
  member,
  questionAnswers,
  engagementDetails,
  headline,
  actions,
  footer,
  isHomeFeed,
}: MemberItemBaseProps) {
  const content = (
    <div className="member-item__content">
      <div className="member-item__headline">
        {headline ?? (
          <span className="member-item__name">{member.label}</span>
        )}
      </div>
      {questionAnswers && questionAnswers.length > 0 && (
        <div className="member-item__details">
          {questionAnswers.map(detail => (
            <MemberItemDetailResponse
              key={detail.question}
              detail={detail}
            />
          ))}
        </div>
      )}
      {engagementDetails && (
        <MemberItemEngagement details={engagementDetails} />
      )}
    </div>
  );

  return (
    <li
      className="member-item"
      data-home-feed-type={isHomeFeed ? 'member' : undefined}
      data-home-feed-subject={isHomeFeed ? member.id : undefined}
    >
      <div className="member-item__main">
        {isHomeFeed ? (
          <div className="member-item__profile">
            <a
              href={MEMBER_PAGE_HREF}
              className="member-item__avatar-link member-item__avatar-link--image"
              target="_blank"
            >
              <img
                className="member-item__avatar"
                src={member.imageUrl}
                alt=""
              />
            </a>
            {content}
          </div>
        ) : (
          <a href={MEMBER_PAGE_HREF} className="member-item__avatar-link" target="_blank">
            <img
              className="member-item__avatar"
              src={member.imageUrl}
              alt=""
            />
            {content}
          </a>
        )}
        {actions}
      </div>
      {footer}
    </li>
  );
}

function MemberItemDetailResponse({
  detail,
}: {
  detail: Pick<MemberQuestionAnswer, 'question' | 'answer'>;
}) {
  return (
    <div className="member-item__detail-block">
      <span className="member-item__question">
        {detail.question}:&nbsp;
      </span>
      <span className="member-item__response">
        {detail.answer}
      </span>
    </div>
  );
}

function MemberItemEngagement({
  details,
}: {
  details: MemberItemEngagementDetails;
}) {
  const roleLabel = details.isOrganiser === true ? 'Organiser' : 'Member';
  const joinedLabel = details.createdAt.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <>
      <div className="member-item__meta">
        {roleLabel}
        <span className="member-item__dot">·</span>
        Joined {joinedLabel}
      </div>
      <div className="member-item__meta">
        Last visited {getReviewTimeLabel(details.updatedAt)}
      </div>
    </>
  );
}
