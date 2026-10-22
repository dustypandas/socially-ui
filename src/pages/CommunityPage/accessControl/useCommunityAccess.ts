import { useCallback } from 'react';
import { AUTH_INTENTS, type AuthIntent, type CommunityViewerStatus } from '@src/common-libs/types';
import { joinCommunity } from '@src/data';
import { useRequireLoggedIn } from '@src/hooks/useRequireLoggedIn';

type MemberAccessOptions = {
  shouldJoinIfCommunityHasNoQuestions?: boolean;
};

type MemberAccessResult = 'member' | 'pending';

type UseCommunityAccessOptions = {
  communityId: string;
  viewerStatus: CommunityViewerStatus | null | undefined;
  hasJoinQuestions?: boolean;
  openJoinOverlay: (
    intent: AuthIntent,
    hasCompleted?: boolean,
  ) => Promise<'member' | 'pending' | undefined>;
  joinCommunityLocally: (status: 'member' | 'pending') => void;
};

export function useCommunityAccess({
  communityId,
  viewerStatus,
  hasJoinQuestions,
  openJoinOverlay,
  joinCommunityLocally,
}: UseCommunityAccessOptions) {
  const { requireLoggedIn } = useRequireLoggedIn();

  // requireMemberAccess stays separate between community and event pages.
  // Login, rejected/banned, and the visitor join-or-overlay tail match the event
  // hook. Pending and an existing membership do not: Join
  // stops when the viewer is already member or pending, with no overlay. A
  // shared function would take those branches as callbacks.
  const requireMemberAccess = useCallback(async (
    intent: AuthIntent,
    options?: MemberAccessOptions,
  ): Promise<MemberAccessResult | undefined> => {
    if (!(await requireLoggedIn(intent))) return;

    if (viewerStatus === 'rejected' || viewerStatus === 'banned') return;
    if (viewerStatus === 'member' || viewerStatus === 'pending') {
      if (intent === AUTH_INTENTS.communityJoin) return;
      return viewerStatus;
    }

    if (
      (viewerStatus === 'visitor' || viewerStatus === 'former')
      && options?.shouldJoinIfCommunityHasNoQuestions
      && !hasJoinQuestions
    ) {
      const status = await joinCommunity(communityId, []);
      joinCommunityLocally(status);
      return status;
    }

    if (viewerStatus === 'visitor' || viewerStatus === 'former') {
      const status = await openJoinOverlay(intent);
      if (status) joinCommunityLocally(status);
      return status;
    }
  }, [
    communityId,
    hasJoinQuestions,
    joinCommunityLocally,
    openJoinOverlay,
    requireLoggedIn,
    viewerStatus,
  ]);

  return {
    requireLoggedIn,
    requireMemberAccess,
  };
}
