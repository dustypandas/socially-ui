import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getCommunityMemberRequestsForOneCommunity,
  getCommunityMembersForOneCommunity,
  getCommunityPageData,
  getEntryConditionsForOneCommunity,
  getResolvedCommunityMemberRequests,
  getReviewsForOneCommunity,
  resolveCommunityMemberRequests,
  SESSION_SEEDS,
  type SessionSeed,
} from '@src/data';
import type { CommunityJoinConditions, CommunityMemberRequest, CommunityMemberWithMemberAvatar, CommunityPageData, CommunityViewerStatus, EventReview } from '@src/common-libs/types';
import { useSession, useSessionSeed } from '@src/providers/SessionProvider';

export function useCommunityPageStates({ variant }: CommunityPageClientProps) {
  const [searchParams] = useSearchParams();
  // `intent` is the return from login or signup. Seeding again would replace that session.
  useSessionSeed(
    variant ? COMMUNITY_PAGE_VARIANTS[variant] : SESSION_SEEDS.loggedIn,
    searchParams.has('intent'),
  );
  const { isLoggedIn } = useSession();
  const [rawCommunityPageData, setRawCommunityPageData] = useState<CommunityPageData | null>(null);
  const [communityMembers, setCommunityMembers] = useState<CommunityMemberWithMemberAvatar[] | null>(null);
  const [communityMemberRequests, setCommunityMemberRequests] = useState<CommunityMemberRequest[] | null>(null);
  const [reviews, setReviews] = useState<EventReview[] | null>(null);
  const [joinConditions, setJoinConditions] = useState<CommunityJoinConditions | undefined>();
  const [hasLeftMembership, setHasLeftMembership] = useState(false);
  const [resolvedMemberRequestIds, setResolvedMemberRequestIds] = useState<string[]>([]);

  const applyPageData = useCallback((data: CommunityPageData) => {
    setRawCommunityPageData(data);
    setHasLeftMembership(false);
  }, []);

  useEffect(() => {
    getCommunityPageData().then(applyPageData);
  }, [applyPageData, isLoggedIn]);

  useEffect(() => {
    getCommunityMembersForOneCommunity().then(setCommunityMembers);
    getCommunityMemberRequestsForOneCommunity().then(setCommunityMemberRequests);
    getReviewsForOneCommunity().then(setReviews);
    getEntryConditionsForOneCommunity().then(setJoinConditions);
  }, []);

  useEffect(() => {
    getResolvedCommunityMemberRequests().then(setResolvedMemberRequestIds);
  }, []);

  const joinCommunityLocally = useCallback((status: 'member' | 'pending') => {
    setHasLeftMembership(false);
    setRawCommunityPageData(current => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        viewerStatus: status,
        isOrganiser: false,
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

    let pageData: CommunityPageData = {
      ...rawCommunityPageData,
      isOrganiser: variant === 'organiser'
        && rawCommunityPageData.viewerStatus === 'member'
        && !hasLeftMembership,
    };

    if (variant === 'empty') {
      pageData = {
        ...pageData,
        eventsSummary: {
          futureEventsCount: 0,
          pastEventsCount: 0,
          futureEvents: [],
          pastEvents: [],
        },
        recentLocations: [],
        membersCount: 1,
        organisers: rawCommunityPageData.organisers.slice(0, 1),
        description: getFirstTwoParagraphs(rawCommunityPageData.description),
      };
    }

    return pageData;
  }, [variant, rawCommunityPageData, hasLeftMembership]);

  const displayedMembers = communityMembers == null
    ? null
    : variant === 'empty' ? communityMembers.slice(0, 1) : communityMembers;
  const displayedRequests = communityPageData?.isOrganiser === true && variant !== 'empty'
    ? communityMemberRequests
    : [];
  const displayedReviews = reviews == null
    ? null
    : variant === 'empty' ? [] : reviews;

  const viewerStatus: CommunityViewerStatus | undefined = communityPageData?.viewerStatus;

  return {
    communityPageData,
    communityMembers: displayedMembers,
    communityMemberRequests: displayedRequests,
    reviews: displayedReviews,
    joinConditions,
    viewerStatus,
    hasResolvedMemberRequests,
    resolveMemberRequests,
    joinCommunityLocally,
    markMembershipCleared,
    refreshCommunityPageData,
  };
}

const COMMUNITY_PAGE_VARIANTS = {
  empty: SESSION_SEEDS.loggedIn,
  public: SESSION_SEEDS.loggedOut,
  member: SESSION_SEEDS.communityMember,
  organiser: SESSION_SEEDS.communityMember,
  rejected: SESSION_SEEDS.communityBanned,
} as const satisfies Record<string, SessionSeed>;

export type CommunityPageClientProps = {
  variant?: keyof typeof COMMUNITY_PAGE_VARIANTS;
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
