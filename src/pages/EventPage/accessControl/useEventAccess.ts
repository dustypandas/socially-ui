import { useCallback } from 'react';
import { AUTH_INTENTS, type AuthIntent, type EventViewerStatus } from '@src/common-libs/types';
import { joinCommunity } from '@src/data';
import { useRequireLoggedIn } from '@src/hooks/useRequireLoggedIn';
import { hasRsvp, isMember } from './eventAccess';

type MemberAccessOptions = {
  shouldJoinIfCommunityHasNoQuestions?: boolean;
  canPassIfHasNoCommunity?: boolean;
};

type MemberAccessResult = 'member' | 'pending';

type UseEventAccessOptions = {
  communityId: string;
  viewerStatus?: EventViewerStatus | null;
  hasJoinQuestions?: boolean;
  openJoinOverlay: (
    intent: AuthIntent,
    hasCompleted?: boolean,
  ) => Promise<'member' | 'pending' | undefined>;
  setEventViewerStatus: (status: 'member' | 'pending') => void;
};

export function useEventAccess({
  communityId,
  viewerStatus,
  hasJoinQuestions,
  openJoinOverlay,
  setEventViewerStatus,
}: UseEventAccessOptions) {
  const { requireLoggedIn } = useRequireLoggedIn();

  // requireMemberAccess stays separate between community and event pages.
  // Login, rejected/banned, and the visitor join-or-overlay tail match the
  // community hook. Pending and an existing membership do not:
  // attend opens the completed overlay for pending and stops on an existing RSVP,
  // while an RSVP still counts as a member for other intents. A shared function
  // would take those branches as callbacks.
  const requireMemberAccess = useCallback(async (
    intent: AuthIntent,
    options?: MemberAccessOptions,
  ): Promise<MemberAccessResult | undefined> => {
    if (!(await requireLoggedIn(intent))) return;

    if (viewerStatus === 'rejected' || viewerStatus === 'banned') return;
    if (viewerStatus === 'pending') {
      if (intent === AUTH_INTENTS.eventAttend) {
        await openJoinOverlay(intent, true);
      }
      return 'pending';
    }
    if (hasRsvp(viewerStatus) && intent === AUTH_INTENTS.eventAttend) return;
    if (isMember(viewerStatus)) return 'member';

    // An event with no community has nothing to join.
    if (options?.canPassIfHasNoCommunity && !communityId) return 'member';

    if (
      (viewerStatus === 'visitor' || viewerStatus === 'former')
      && options?.shouldJoinIfCommunityHasNoQuestions
      && !hasJoinQuestions
    ) {
      const status = await joinCommunity(communityId, []);
      setEventViewerStatus(status);
      return status;
    }

    if (viewerStatus === 'visitor' || viewerStatus === 'former') {
      const status = await openJoinOverlay(intent);
      if (status) setEventViewerStatus(status);
      return status;
    }
  }, [
    communityId,
    hasJoinQuestions,
    openJoinOverlay,
    requireLoggedIn,
    setEventViewerStatus,
    viewerStatus,
  ]);

  return {
    requireLoggedIn,
    requireMemberAccess,
  };
}
