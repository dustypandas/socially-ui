import { MemberItemNew, SectionTitle } from '@src/components';
import type { HomeFeedMember } from '@src/common-libs/types';
import './home-new-members.css';

type HomeNewMembersProps = {
  members: HomeFeedMember[];
};

const MAX_MEMBERS_TO_SHOW = 3;

export function HomeNewMembers({ members }: HomeNewMembersProps) {
  return (
    <section id="new-members" className="home-new-members">
      <SectionTitle
        title="New Members"
        shouldHideMore={members.length <= MAX_MEMBERS_TO_SHOW}
      />
      <div className="home-new-members__summary">
        {members.length} new members recently joined one of your communities.
      </div>
      <ul className="home-new-members__list">
        {members.slice(0, MAX_MEMBERS_TO_SHOW).map(member => (
          <MemberItemNew key={member.id} member={member} isHomeFeed />
        ))}
      </ul>
      <div
        className="home-section__end"
        data-section-id="new-members"
      />
    </section>
  );
}
