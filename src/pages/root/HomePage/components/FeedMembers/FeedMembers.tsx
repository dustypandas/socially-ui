import { useState } from 'react';
import { LoadMoreLink, MemberItemNew, SectionTitle } from '@src/components';
import type { FeedMember } from '@src/common-libs/types';
import './feed-members.css';

const FEED_MEMBERS_PAGE_SIZE = 6;
const FEED_MEMBERS_INITIAL_COUNT = FEED_MEMBERS_PAGE_SIZE;

type FeedMembersProps = {
  members: FeedMember[];
};

export function FeedMembers({ members }: FeedMembersProps) {
  const [displayedCount, setDisplayedCount] = useState(FEED_MEMBERS_INITIAL_COUNT);
  const displayedMembers = members.slice(0, displayedCount);
  const hasMoreMembers = members.length > displayedMembers.length;

  return (
    <section id="feed-members" className="feed-members">
      <SectionTitle title="New Members" />
      <div className="feed-members__summary">
        {members.length} new members recently joined one of your communities.
      </div>
      <ul className="feed-members__list">
        {displayedMembers.map(member => (
          <MemberItemNew key={member.id} member={member} isHomeFeed />
        ))}
      </ul>
      {hasMoreMembers && (
        <LoadMoreLink onClick={handleMoreMembers} />
      )}
    </section>
  );

  function handleMoreMembers() {
    setDisplayedCount(count => count + FEED_MEMBERS_PAGE_SIZE);
  }
}
