import { MemberItemNew, SectionTitle } from '@src/components';
import type { FeedMember } from '@src/common-libs/types';
import './feed-members.css';

type FeedMembersProps = {
  members: FeedMember[];
};

const MAX_FEED_MEMBERS = 6;

export function FeedMembers({ members }: FeedMembersProps) {
  return (
    <section id="feed-members" className="feed-members">
      <SectionTitle
        title="New Members"
        exploreLink={members.length <= MAX_FEED_MEMBERS ? undefined : { href: '#' }}
      />
      <div className="feed-members__summary">
        {members.length} new members recently joined one of your communities.
      </div>
      <ul className="feed-members__list">
        {members.slice(0, MAX_FEED_MEMBERS).map(member => (
          <MemberItemNew key={member.id} member={member} isHomeFeed />
        ))}
      </ul>
    </section>
  );
}
