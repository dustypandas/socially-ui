import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ColumnsLayout, PageLayout } from '@src/components';
import { AUTH_INTENTS, type AuthIntent } from '@src/common-libs/types';
import { getElementDocumentOffsetTop } from '@src/hooks/useScrolledPastDistance';
import {
  CommunityHero,
  CommunityIntro,
  CommunityNav,
  CommunityOverlayActions,
  CommunityOverlayJoin,
  CommunityPanelAbout,
  CommunityPanelEvents,
  CommunityPanelMembers,
  CommunityPanelReviews,
} from './components';
import type { CommunityEventFilterId } from './components';
import {
  canRenderLoginGatedPanel,
  canRenderMemberGatedPanel,
  useCommunityAccess,
  type CommunityPanelId,
} from './accessControl';
import { CommunityPageClientProps, useCommunityPageStates } from './useCommunityPageStates';
import './community-page.css';

export function CommunityPageClient({ variant }: CommunityPageClientProps) {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent') ?? undefined;
  const {
    communityPageData,
    communityMembers,
    communityMemberRequests,
    reviews,
    joinConditions,
    viewerStatus,
    hasResolvedMemberRequests,
    resolveMemberRequests,
    joinCommunityLocally,
    markMembershipCleared,
  } = useCommunityPageStates({ variant });
  const urlIntentRef = useRef(false);
  const joinSuccessRef = useRef<((status?: 'member' | 'pending') => void) | undefined>(undefined);
  const [joinIntent, setJoinIntent] = useState<AuthIntent>(AUTH_INTENTS.communityJoin);
  const [hasJoinOverlayCompleted, setHasJoinOverlayCompleted] = useState(false);
  const [isJoinOverlayOpen, setIsJoinOverlayOpen] = useState(false);
  const [isActionsOverlayOpen, setIsActionsOverlayOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<CommunityPanelId>('about');
  const [eventFilter, setEventFilter] = useState<CommunityEventFilterId>('upcoming');

  const scrollToTop = useCallback(() => {
    const hero = document.getElementById('community-hero');
    const nav = document.querySelector('.community-nav');
    if (hero && nav instanceof HTMLElement) {
      const stickyTop = parseFloat(getComputedStyle(nav).top) || 0;
      const top = getElementDocumentOffsetTop(hero) + hero.offsetHeight - stickyTop - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const navigateToPanel = useCallback((
    panelId: CommunityPanelId,
    options?: { eventFilter?: CommunityEventFilterId },
  ) => {
    setActivePanel(panelId);
    if (panelId === 'events') {
      setEventFilter(options?.eventFilter ?? 'upcoming');
    }
    scrollToTop();
  }, [scrollToTop]);

  const {
    requireLoggedIn,
    requireMemberAccess,
  } = useCommunityAccess({
    communityId: communityPageData?.id ?? '',
    viewerStatus,
    hasJoinQuestions: communityPageData?.hasJoinQuestions,
    openJoinOverlay,
    joinCommunityLocally,
  });

  useEffect(() => {
    if (!intent || urlIntentRef.current) return;
    if (!viewerStatus || viewerStatus === 'banned') return;

    let isCancelled = false;
    const timeout = window.setTimeout(() => {
      if (isCancelled) return;
      handleAuthIntent();
    }, 0);

    return () => {
      isCancelled = true;
      window.clearTimeout(timeout);
    };
    // The resume runs once for this intent. Later viewerStatus updates must not repeat it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intent, viewerStatus]);

  if (!communityPageData) {
    return null;
  }

  if (viewerStatus === 'banned') {
    return (
      <PageLayout hasStaticHeader>
        <div className="community-page community-page--unavailable">
          <p>This page is not available</p>
        </div>
      </PageLayout>
    );
  }

  const requestBadgeCount = hasResolvedMemberRequests
    ? 0
    : communityMemberRequests.length;

  const shouldUseExactValue = communityPageData.isOrganiser === true;

  return (
    <PageLayout hasStaticHeader>
      <section className="community-page">
        <div id="community-hero" className="width-container community-page__hero">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <CommunityHero imageUrl={communityPageData.imageUrl} name={communityPageData.name} />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside asideWidth="min(380px, 38%)">
              <CommunityIntro
                name={communityPageData.name}
                memberCount={communityPageData.membersCount}
                rating={communityPageData.ratingValue}
                ratingCount={communityPageData.ratingsCount}
                viewerStatus={communityPageData.viewerStatus}
                isOrganiser={communityPageData.isOrganiser === true}
                onJoinBtnClick={handleJoinAction}
                onMemberBtnClick={() => setIsActionsOverlayOpen(true)}
                onNavigate={handleNavigateAction}
              />
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>

        <CommunityNav
          activePanel={activePanel}
          viewerStatus={communityPageData.viewerStatus}
          isOrganiser={communityPageData.isOrganiser === true}
          membersBadgeCount={requestBadgeCount}
          onJoinBtnClick={handleJoinAction}
          onMemberBtnClick={() => setIsActionsOverlayOpen(true)}
          onNavigate={handleNavigateAction}
        />

        <div className="width-container community-page__content">
          {activePanel === 'about' && (
            <CommunityPanelAbout
              descriptionHtml={communityPageData.description}
              futureEvents={communityPageData.eventsSummary.visibleFutureEvents}
              pastEvents={communityPageData.eventsSummary.visiblePastEvents}
              pastEventsTotalCount={communityPageData.eventsSummary.pastEventsCount}
              reviews={reviews}
              organisers={communityPageData.organisers}
              recentLocations={communityPageData.recentLocations}
              onMoreEventsClick={() => requireMemberAccess(AUTH_INTENTS.communityMoreEvents)
                .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('events'))
              }
              onPastEventsClick={() => requireMemberAccess(AUTH_INTENTS.communityMoreEvents)
                .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('events', { eventFilter: 'past' }))
              }
              onMoreReviewsClick={() => requireMemberAccess(AUTH_INTENTS.communityMoreReviews)
                .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('reviews'))
              }
              shouldUseExactValue={shouldUseExactValue}
            />
          )}
          {activePanel === 'events' && canRenderLoginGatedPanel(viewerStatus) && (
            <CommunityPanelEvents
              key={eventFilter}
              futureEvents={communityPageData.eventsSummary.visibleFutureEvents}
              pastEvents={communityPageData.eventsSummary.visiblePastEvents}
              eventFilter={eventFilter}
              onEventFilterChange={setEventFilter}
              onScrollToTop={scrollToTop}
              shouldUseExactValue={shouldUseExactValue}
              requireMemberAccess={action => {
                void requireMemberAccess(AUTH_INTENTS.communityMoreEvents)
                  .then(result => canRenderMemberGatedPanel(result) && action());
              }}
              canShowMore
            />
          )}
          {activePanel === 'members' && canRenderMemberGatedPanel(viewerStatus) && (
            <CommunityPanelMembers
              members={communityMembers}
              memberRequests={communityMemberRequests}
              isOrganiser={communityPageData.isOrganiser === true}
              requestBadgeCount={requestBadgeCount}
              onRequestsViewed={resolveMemberRequests}
              onScrollToTop={scrollToTop}
              requireMemberAccess={action => {
                void requireMemberAccess(AUTH_INTENTS.communityViewMembers)
                  .then(result => canRenderMemberGatedPanel(result) && action());
              }}
              canShowMore
            />
          )}
          {activePanel === 'reviews' && (
            <CommunityPanelReviews
              reviews={reviews}
              onScrollToTop={scrollToTop}
              shouldUseExactValue={shouldUseExactValue}
              requireMemberAccess={action => {
                void requireMemberAccess(AUTH_INTENTS.communityMoreReviews)
                  .then(result => canRenderMemberGatedPanel(result) && action());
              }}
              canShowMore
            />
          )}
        </div>
      </section>

      <CommunityOverlayJoin
        communityId={communityPageData.id}
        communityName={communityPageData.name}
        entryConditions={joinConditions}
        intent={joinIntent}
        isOpen={isJoinOverlayOpen}
        onClose={closeJoinOverlay}
        onJoinSuccess={resolveJoinOverlay}
        hasJoinQuestions={communityPageData.hasJoinQuestions}
        hasCompleted={hasJoinOverlayCompleted}
      />

      <CommunityOverlayActions
        communityId={communityPageData.id}
        isOpen={isActionsOverlayOpen}
        isOrganiser={communityPageData.isOrganiser === true}
        onClose={() => setIsActionsOverlayOpen(false)}
        onLeaveSuccess={markMembershipCleared}
      />
    </PageLayout>
  );

  function handleAuthIntent() {
    if (urlIntentRef.current || !intent) return;

    urlIntentRef.current = true;

    switch (intent) {
      case AUTH_INTENTS.communityJoin:
        void handleJoinAction();
        break;
      case AUTH_INTENTS.communityViewEvents:
        void handleNavigateAction('events');
        break;
      case AUTH_INTENTS.communityViewMembers:
        void handleNavigateAction('members');
        break;
      case AUTH_INTENTS.communityMoreEvents:
        void handleNavigateAction('events', true);
        break;
      case AUTH_INTENTS.communityMoreReviews:
        void handleNavigateAction('reviews', true);
        break;
    }
  }

  function handleNavigateAction(panelId: CommunityPanelId, shouldRequireMemberAccess?: boolean) {
    if (panelId === 'events') {
      if (shouldRequireMemberAccess) {
        return requireMemberAccess(AUTH_INTENTS.communityMoreEvents)
          .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('events'));
      }
      return requireLoggedIn(AUTH_INTENTS.communityViewEvents)
        .then(hasAccess => !!hasAccess && navigateToPanel('events'));
    }
    if (panelId === 'members') {
      return requireMemberAccess(AUTH_INTENTS.communityViewMembers)
        .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('members'));
    }
    if (panelId === 'reviews' && shouldRequireMemberAccess) {
      return requireMemberAccess(AUTH_INTENTS.communityMoreReviews)
        .then(result => canRenderMemberGatedPanel(result) && navigateToPanel('reviews'));
    }

    return navigateToPanel(panelId);
  }

  function handleJoinAction() {
    return requireMemberAccess(AUTH_INTENTS.communityJoin, {
      shouldJoinIfCommunityHasNoQuestions: true,
    });
  }

  function openJoinOverlay(
    nextIntent: AuthIntent,
    hasCompleted?: boolean,
  ): Promise<'member' | 'pending' | undefined> {
    if (isJoinOverlayOpen) return Promise.resolve(undefined);

    setJoinIntent(nextIntent);
    setHasJoinOverlayCompleted(!!hasCompleted);
    setIsJoinOverlayOpen(true);

    return new Promise((resolve) => {
      joinSuccessRef.current = resolve;
    });
  }

  function resolveJoinOverlay(status?: 'member' | 'pending') {
    if (status) setHasJoinOverlayCompleted(true);
    const resolve = joinSuccessRef.current;
    joinSuccessRef.current = undefined;
    resolve?.(status);
  }

  function closeJoinOverlay() {
    setIsJoinOverlayOpen(false);
    resolveJoinOverlay();
  }
}
