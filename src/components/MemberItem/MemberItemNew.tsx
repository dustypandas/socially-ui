import type { HomeFeedMember } from '@src/common-libs/types';
import { MemberItemBase } from './MemberItemBase';

type MemberItemNewProps = {
  member: HomeFeedMember;
};

export function MemberItemNew({ member }: MemberItemNewProps) {
  return (
    <MemberItemBase
      member={member}
      questionAnswers={member.questionAnswers}
      headline={(
        <>
          <span className="member-item__name member-item__name--bold">{member.label}</span>
          {' '}just joined{' '}
          <span className="member-item__community-name">
            {member.communityName}
          </span>
        </>
      )}
      footer={(
        <div className="member-item__welcome-input-wrapper">
          <input
            type="text"
            className="member-item__welcome-input"
            placeholder="say hello..."
          />
        </div>
      )}
    />
  );
}
