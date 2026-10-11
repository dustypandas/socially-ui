import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getCommunityMemberRequestsForOneCommunity,
  getCommunityMembersForOneCommunity,
  getCommunityPageData,
  getEntryConditionsForOneCommunity,
  getResolvedCommunityMemberRequests,
  getReviewsForOneCommunity,
  resolveCommunityMemberRequests,
} from '@src/data';
import type { CommunityJoinConditions, CommunityMemberRequest, CommunityMemberWithMemberAvatar, CommunityPageData, CommunityViewerStatus, EventReview } from '@src/common-libs/types';

export function useCommunityPageStates({ variant }: CommunityPageClientProps) {
  const [rawCommunityPageData, setRawCommunityPageData] = useState<CommunityPageData | null>(null);
  const [communityMembers, setCommunityMembers] = useState<CommunityMemberWithMemberAvatar[]>([]);
  const [communityMemberRequests, setCommunityMemberRequests] = useState<CommunityMemberRequest[]>([]);
  const [reviews, setReviews] = useState<EventReview[]>([]);
  const [joinConditions, setJoinConditions] = useState<CommunityJoinConditions | undefined>();
  const [hasLeftMembership, setHasLeftMembership] = useState(false);
  const [resolvedMemberRequestIds, setResolvedMemberRequestIds] = useState<string[]>([]);

  const applyPageData = useCallback((data: CommunityPageData) => {
    setRawCommunityPageData(data);
    setHasLeftMembership(false);
  }, []);

  useEffect(() => {
    getCommunityPageData().then(applyPageData);
    getCommunityMembersForOneCommunity().then(setCommunityMembers);
    getCommunityMemberRequestsForOneCommunity().then(setCommunityMemberRequests);
    getReviewsForOneCommunity().then(setReviews);
    getEntryConditionsForOneCommunity().then(setJoinConditions);
  }, [applyPageData]);

  useEffect(() => {
    getResolvedCommunityMemberRequests().then(setResolvedMemberRequestIds);
  }, []);

  const markJoinPending = useCallback(() => {
    setHasLeftMembership(false);
    setRawCommunityPageData(current => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        viewerStatus: 'pending',
      };
    });
  }, []);

  const markMembershipCleared = useCallback(() => {
    setHasLeftMembership(true);
    setRawCommunityPageData(current => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        viewerStatus: 'visitor',
      };
    });
  }, []);

  const resolveMemberRequests = useCallback(async () => {
    const communityId = rawCommunityPageData?.id;
    if (!communityId || resolvedMemberRequestIds.includes(communityId)) {
      return;
    }

    await resolveCommunityMemberRequests(communityId);
    setResolvedMemberRequestIds(current => (
      current.includes(communityId) ? current : [...current, communityId]
    ));
  }, [rawCommunityPageData?.id, resolvedMemberRequestIds]);

  const refreshCommunityPageData = useCallback(async () => {
    const data = await getCommunityPageData();
    applyPageData(data);
  }, [applyPageData]);

  const hasResolvedMemberRequests = rawCommunityPageData !== null
    && resolvedMemberRequestIds.includes(rawCommunityPageData.id);

  const communityPageData = useMemo(() => {
    if (!rawCommunityPageData) {
      return null;
    }

    let pageData: CommunityPageData;

    if (variant === 'rejected') {
      pageData = {
        ...rawCommunityPageData,
        viewerStatus: 'banned',
        isOrganiser: false,
      };
    } else if ((variant === 'member' || variant === 'organiser') && !hasLeftMembership) {
      pageData = {
        ...rawCommunityPageData,
        viewerStatus: 'member' as const,
        isOrganiser: variant === 'organiser',
      };
    } else if (variant === 'public') {
      pageData = {
        ...rawCommunityPageData,
        viewerStatus: null,
        isOrganiser: false,
      };
    } else if (variant === 'empty') {
      pageData = {
        ...rawCommunityPageData,
        viewerStatus: 'visitor',
        eventsSummary: {
          futureEventsCount: 0,
          visibleFutureEvents: [],
          pastEventsCount: 0,
          visiblePastEvents: [],
        },
        recentLocations: [],
        membersCount: 1,
        organisers: rawCommunityPageData.organisers.slice(0, 1),
        description: getFirstTwoParagraphs(rawCommunityPageData.description),
      };
    } else {
      pageData = {
        ...rawCommunityPageData,
        viewerStatus: 'visitor',
      };
    }

    return pageData;
  }, [variant, rawCommunityPageData, hasLeftMembership]);

  const visibleMembers = variant === 'empty' ? communityMembers.slice(0, 1) : communityMembers;
  const visibleRequests = communityPageData?.isOrganiser === true && variant !== 'empty'
    ? communityMemberRequests
    : [];
  const visibleReviews = variant === 'empty' ? [] : reviews;

  const viewerStatus: CommunityViewerStatus | undefined = variant === 'rejected'
    ? 'banned'
    : communityPageData?.viewerStatus;

  return {
    communityPageData,
    communityMembers: visibleMembers,
    communityMemberRequests: visibleRequests,
    reviews: visibleReviews,
    joinConditions,
    viewerStatus,
    hasResolvedMemberRequests,
    resolveMemberRequests,
    markJoinPending,
    markMembershipCleared,
    refreshCommunityPageData,
  };
}

export const PAGE_VARIANT_OPTIONS = [
  'empty',
  'public',
  'member',
  'organiser',
  'rejected',
] as const;

export type CommunityPageClientProps = {
  variant?: (typeof PAGE_VARIANT_OPTIONS)[number];
};

function getFirstTwoParagraphs(descriptionHtml: string): string {
  return descriptionHtml
    .split(/<\/p>/i)
    .map(part => part.trim())
    .filter(part => part.length > 0)
    .slice(0, 2)
    .map(part => `${part}</p>`)
    .join('\n');
}
