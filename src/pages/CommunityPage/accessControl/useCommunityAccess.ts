import { useCallback, useState } from 'react';
import { AUTH_INTENTS, type AuthIntent, type CommunityViewerStatus } from '@src/common-libs/types';
import type { CommunityEventFilterId } from '../components';
import {
  isLoggedOut,
  isLoginGatedPanel,
  isMember,
  isMemberGatedPanel,
  resolveMembershipAfterLogin,
  type CommunityPanelId,
  type RequireMemberAccess,
} from './communityAccess';

type AuthOverlayType = 'login' | 'signup';

type NavigateToPanelOptions = {
  eventFilter?: CommunityEventFilterId;
};

type UseCommunityAccessOptions = {
  communityId: string;
  viewerStatus: CommunityViewerStatus | null | undefined;
  refreshCommunityPageData: () => Promise<void>;
  navigateToPanel: (panelId: CommunityPanelId, options?: NavigateToPanelOptions) => void;
  authOverlayDefault?: AuthOverlayType;
};

export function useCommunityAccess({
  communityId,
  viewerStatus,
  refreshCommunityPageData,
  navigateToPanel,
  authOverlayDefault = 'login',
}: UseCommunityAccessOptions) {
  const [isJoinOverlayOpen, setIsJoinOverlayOpen] = useState(false);
  const [authIntent, setAuthIntent] = useState<AuthIntent | undefined>();
  const [authOverlay, setAuthOverlay] = useState<{
    type: AuthOverlayType;
    onSuccess?: () => void | Promise<void>;
  } | null>(null);

  const openAuthOverlay = useCallback((
    onSuccess: () => void | Promise<void>,
    intent?: AuthIntent,
  ) => {
    setAuthIntent(intent);
    setAuthOverlay({
      type: authOverlayDefault,
      onSuccess: authOverlayDefault === 'login' ? onSuccess : undefined,
    });
  }, [authOverlayDefault]);

  const openJoinOverlay = useCallback(() => {
    setIsJoinOverlayOpen(true);
  }, []);

  const handleJoinOverlayClose = useCallback(() => {
    setIsJoinOverlayOpen(false);
  }, []);

  const handleAuthOverlayClose = useCallback(() => {
    setAuthOverlay(null);
  }, []);

  const resolveMemberAccessAfterLogin = useCallback((
    targetAction: () => void,
  ) => async () => {
    const allowed = await resolveMembershipAfterLogin(communityId, refreshCommunityPageData);
    if (allowed) {
      targetAction();
      return;
    }
    openJoinOverlay();
  }, [communityId, refreshCommunityPageData, openJoinOverlay]);

  const requireMemberAccess = useCallback<RequireMemberAccess>((
    targetAction,
    intent = AUTH_INTENTS.communityViewMembers,
  ) => {
    if (isMember(viewerStatus)) {
      targetAction();
      return;
    }

    if (viewerStatus === 'visitor') {
      openJoinOverlay();
      return;
    }

    if (isLoggedOut(viewerStatus)) {
      openAuthOverlay(
        resolveMemberAccessAfterLogin(targetAction),
        intent,
      );
    }
  }, [
    viewerStatus,
    openJoinOverlay,
    openAuthOverlay,
    resolveMemberAccessAfterLogin,
  ]);

  const handleJoinBtnClick = useCallback(() => {
    if (isLoggedOut(viewerStatus)) {
      openAuthOverlay(
        resolveMemberAccessAfterLogin(() => {}),
        AUTH_INTENTS.communityJoin,
      );
      return;
    }

    if (viewerStatus === 'pending' || viewerStatus === 'member') {
      return;
    }

    openJoinOverlay();
  }, [
    viewerStatus,
    openAuthOverlay,
    openJoinOverlay,
    resolveMemberAccessAfterLogin,
  ]);

  const handleNavigateClick = useCallback((
    panelId: CommunityPanelId,
    options?: NavigateToPanelOptions,
  ) => {
    const targetAction = () => navigateToPanel(panelId, options);

    if (isLoggedOut(viewerStatus) && isLoginGatedPanel(panelId)) {
      openAuthOverlay(async () => {
        await refreshCommunityPageData();
        if (isMemberGatedPanel(panelId)) {
          const allowed = await resolveMembershipAfterLogin(communityId, refreshCommunityPageData);
          if (allowed) {
            targetAction();
            return;
          }
          openJoinOverlay();
        } else {
          targetAction();
        }
      }, panelId === 'members'
        ? AUTH_INTENTS.communityViewMembers
        : AUTH_INTENTS.communityViewEvents);
      return;
    }

    if (isMemberGatedPanel(panelId)) {
      requireMemberAccess(targetAction, AUTH_INTENTS.communityViewMembers);
      return;
    }

    navigateToPanel(panelId, options);
  }, [
    viewerStatus,
    openAuthOverlay,
    refreshCommunityPageData,
    communityId,
    openJoinOverlay,
    requireMemberAccess,
    navigateToPanel,
  ]);

  return {
    isLoggedOut: isLoggedOut(viewerStatus),
    isMember: isMember(viewerStatus),
    requireMemberAccess,
    handleJoinBtnClick,
    handleNavigateClick,
    isJoinOverlayOpen,
    isAuthOverlayOpen: authOverlay !== null,
    authOverlayMode: authOverlay?.type ?? 'login',
    authOverlayIntent: authIntent,
    loginOnSuccess: authOverlay?.onSuccess,
    handleJoinOverlayClose,
    handleAuthOverlayClose,
  };
}
