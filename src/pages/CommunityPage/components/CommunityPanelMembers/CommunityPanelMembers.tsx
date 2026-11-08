import { useEffect, useState } from 'react';
import type { CommunityMemberRequest, CommunityMemberWithMemberAvatar } from '@src/common-libs/types';
import { ColumnsLayout, MemberItemBasic, MemberItemRequest, SectionTitle } from '@src/components';
import {
  CommunityMemberFilters,
  type CommunityMemberFilterId,
} from './CommunityMemberFilters';
import './community-panel-members.css';

const PAGE_SIZE = 20;
const SKELETON_ROW_COUNT = 4;

type CommunityPanelMembersProps = {
  members: CommunityMemberWithMemberAvatar[] | null;
  memberRequests?: CommunityMemberRequest[] | null;
  isOrganiser?: boolean;
  requestBadgeCount?: number;
  onRequestsViewed?: () => void;
  onScrollToTop?: () => void;
  requireMemberAccess?: (targetAction: () => void) => void;
  canShowMore?: boolean;
};

export function CommunityPanelMembers({
  members,
  memberRequests = [],
  isOrganiser = false,
  requestBadgeCount = 0,
  onRequestsViewed,
  onScrollToTop,
  requireMemberAccess,
  canShowMore = true,
}: CommunityPanelMembersProps) {
  const [memberFilter, setMemberFilter] = useState<CommunityMemberFilterId>(
    requestBadgeCount > 0 ? 'requests' : 'all',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE);

  useEffect(() => {
    if (requestBadgeCount > 0) {
      onRequestsViewed?.();
    }
  }, [onRequestsViewed, requestBadgeCount]);

  const handleFilterChange = (filter: CommunityMemberFilterId) => {
    setMemberFilter(filter);
    setDisplayedCount(PAGE_SIZE);
    onScrollToTop?.();
    if (filter === 'requests') {
      onRequestsViewed?.();
    }
  };
  const handleQueryChange = (value: string) => {
    setSearchQuery(value);
    setDisplayedCount(PAGE_SIZE);
    onScrollToTop?.();
  };
  const activeFilter = memberFilter === 'requests' && !isOrganiser ? 'all' : memberFilter;
  const isRequests = activeFilter === 'requests';
  const displayedMembers = members == null
    ? []
    : getFilteredMembers(members, activeFilter, searchQuery);
  const displayedRequests = memberRequests == null
    ? []
    : getFilteredRequests(memberRequests, searchQuery);
  const isLoading = isRequests ? memberRequests == null : members == null;
  const displayedItems = isRequests ? displayedRequests : displayedMembers;
  const hasMoreItems = displayedItems.length > displayedCount;

  return (
    <ColumnsLayout mainPosition="right">
      <ColumnsLayout.Aside sticky={58} asideWidth="min(380px, 38%)">
        <div className="community-page__aside">
          <div className="community-page__aside-spacer" />

          <CommunityMemberFilters
            query={searchQuery}
            onQueryChange={handleQueryChange}
            value={activeFilter}
            onChange={handleFilterChange}
            isOrganiser={isOrganiser}
            requestBadgeCount={requestBadgeCount}
          />

          {/* <div className="community-page__divider--hidden" /> */}
        </div>
      </ColumnsLayout.Aside>
      <ColumnsLayout.Main>
        <section className="community-panel-members">
          <SectionTitle title={getMembersSectionTitle(members, memberRequests, activeFilter)} />
          {isLoading ? (
            <ul className="community-panel-members__list">
              {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
                <li key={index}>
                  <div className="community-panel-members__skeleton">
                    <div className="community-panel-members__skeleton-avatar" />
                    <div className="community-panel-members__skeleton-details" />
                  </div>
                </li>
              ))}
            </ul>
          ) : displayedItems.length === 0 ? (
            <div className="community-panel-members__empty">
              {isRequests ? 'No requests' : 'No members'}
            </div>
          ) : (
            <>
              <ul className="community-panel-members__list">
                {isRequests
                  ? displayedRequests.slice(0, displayedCount).map(request => (
                    <MemberItemRequest key={request.id} member={request} />
                  ))
                  : displayedMembers.slice(0, displayedCount).map(member => (
                    <MemberItemBasic key={member.id} member={member} />
                  ))}
              </ul>
              {hasMoreItems && (
                <button
                  type="button"
                  className="community-page__show-more-btn"
                  disabled={!canShowMore}
                  onClick={() => {
                    if (!canShowMore) {
                      return;
                    }
                    const showMore = () => setDisplayedCount(current => current + PAGE_SIZE);
                    if (requireMemberAccess) {
                      requireMemberAccess(showMore);
                      return;
                    }
                    showMore();
                  }}
                >
                  Show more
                </button>
              )}
            </>
          )}
        </section>
      </ColumnsLayout.Main>
    </ColumnsLayout>
  );
}

function getFilteredMembers(
  members: CommunityMemberWithMemberAvatar[],
  filter: CommunityMemberFilterId,
  query: string,
): CommunityMemberWithMemberAvatar[] {
  const visibleMembers = filter === 'organisers'
    ? members.filter(member => member.isOrganiser)
    : members;

  return filterByLabel(visibleMembers, query);
}

function getFilteredRequests(
  requests: CommunityMemberRequest[],
  query: string,
): CommunityMemberRequest[] {
  return filterByLabel(requests, query);
}

function filterByLabel<T extends { label: string }>(items: T[], query: string): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery.length === 0) {
    return items;
  }

  return items.filter(item => item.label.toLowerCase().includes(normalizedQuery));
}

function getMembersSectionTitle(
  members: CommunityMemberWithMemberAvatar[] | null,
  memberRequests: CommunityMemberRequest[] | null,
  filter: CommunityMemberFilterId,
): string {
  switch (filter) {
    case 'organisers': {
      if (members == null) return 'Organisers';

      const count = members.filter(member => member.isOrganiser).length;
      return `${count} ${count === 1 ? 'organiser' : 'organisers'}`;
    }
    case 'requests': {
      if (memberRequests == null) return 'Membership requests';

      const count = memberRequests.length;
      return `${count} ${count === 1 ? 'membership request' : 'membership requests'}`;
    }
    default: {
      if (members == null) return 'Members';

      const count = members.length;
      return `${count} ${count === 1 ? 'member' : 'members'}`;
    }
  }
}
