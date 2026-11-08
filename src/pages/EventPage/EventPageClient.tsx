import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AUTH_INTENTS, type AuthIntent, type EventAttendeeAvatar } from '@src/common-libs/types';
import { ColumnsLayout, PageLayout } from '@src/components';
import { addReview, attendEvent } from '@src/data';
import { getElementDocumentOffsetTop, useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { canRenderMemberGatedPanel } from '@src/pages/CommunityPage/accessControl';
import { CommunityOverlayJoin } from '@src/pages/CommunityPage/components';
import { canAddReview, hasRsvp, useEventAccess } from './accessControl';
import {
  EventAttendCard,
  EventOverlayActions,
  EventOverlayAddReview,
  EventOverlayAttendees,
  EventOverlayReviews,
  EventCommunity,
  EventDescription,
  EventLocationDetails,
  EventHosts,
  EventImage,
  EventIntro,
  EventReviews,
  EventTags,
} from './components';
import { EventPageClientProps, useEventPageStates } from './useEventPageStates';
import './event-page.css';

export function EventPageClient({ variant }: EventPageClientProps) {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent') ?? undefined;
  const {
    eventPageData,
    reviews,
    joinConditions,
    setEventViewerStatus,
    refreshEventPageData,
  } = useEventPageStates({ variant });
  const urlIntentRef = useRef(false);
  const joinSuccessRef = useRef<((status?: 'member' | 'pending') => void) | undefined>(undefined);
  const [joinIntent, setJoinIntent] = useState<AuthIntent>(AUTH_INTENTS.eventAttend);
  const [hasJoinOverlayCompleted, setHasJoinOverlayCompleted] = useState(false);
  const [isJoinOverlayOpen, setIsJoinOverlayOpen] = useState(false);
  const [isJoinLoading, setIsJoinLoading] = useState(false);
  const [isActionsOverlayOpen, setIsActionsOverlayOpen] = useState(false);
  const [isAttendeesOverlayOpen, setIsAttendeesOverlayOpen] = useState(false);
  const [isReviewsOverlayOpen, setIsReviewsOverlayOpen] = useState(false);
  const [isAddReviewOverlayOpen, setIsAddReviewOverlayOpen] = useState(false);
  const [eventAttendeesList, setEventAttendeesList] = useState<EventAttendeeAvatar[] | null>(null);

  const attendCardRef = useRef<HTMLDivElement>(null);
  const asideTitleRef = useRef<HTMLHeadingElement>(null);
  const asideStickyRef = useRef<HTMLDivElement>(null);
  const isPastAttendCard = useScrolledPastDistance(
    {
      ref: attendCardRef,
      getDistance: (card) => getElementDocumentOffsetTop(card) + card.offsetHeight,
    },
    { mediaQuery: '(min-width: 780px)' },
  );

  const {
    requireLoggedIn,
    requireMemberAccess,
  } = useEventAccess({
    communityId: eventPageData?.community.id ?? '',
    viewerStatus: eventPageData?.viewerStatus,
    hasJoinQuestions: eventPageData?.hasJoinQuestions,
    openJoinOverlay,
    setEventViewerStatus,
  });

  useEffect(() => {
    if (!intent || urlIntentRef.current) return;
    if (!eventPageData?.viewerStatus || eventPageData.viewerStatus === 'banned') return;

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
  }, [intent, eventPageData?.viewerStatus]);

  useEffect(() => {
    const $title = asideTitleRef.current;
    const $sticky = asideStickyRef.current;
    if (!$title || !$sticky || !eventPageData) {
      return;
    }

    const updateTitleHeight = () => {
      $sticky.style.setProperty(
        '--event-page-aside-title-height',
        `${$title.offsetHeight}px`,
      );
    };

    updateTitleHeight();
    window.addEventListener('resize', updateTitleHeight);

    return () => {
      window.removeEventListener('resize', updateTitleHeight);
      $sticky.style.removeProperty('--event-page-aside-title-height');
    };
  }, [eventPageData]);

  if (!eventPageData) {
    return null;
  }

  const eventViewerStatus = eventPageData.viewerStatus;

  if (eventViewerStatus === 'banned') {
    return (
      <PageLayout hasStaticHeader>
        <div className="event-page event-page--unavailable">
          <p>This page is not available</p>
        </div>
      </PageLayout>
    );
  }

  const canViewExactAddress =
    eventViewerStatus === 'attending'
    || eventViewerStatus === 'late'
    || eventPageData.isHost === true;

  const isPastEvent = variant === 'past';

  return (
    <PageLayout hasStaticHeader>
      <section className="event-page">
        <div className="width-container">
          <ColumnsLayout mainPosition="right">
            <ColumnsLayout.Main>
              <div className="event-page__hero">
                <div className="event-page__stacked-image">
                  <EventImage src={eventPageData.imageUrl} />
                </div>
                <EventIntro
                  title={eventPageData.title}
                  startTime={eventPageData.startTime}
                  location={eventPageData.mapLocation}
                  address={canViewExactAddress ? eventPageData.venue.address : undefined}
                />
              </div>
              <EventAttendCard
                ref={attendCardRef}
                className="event-page__attend-card"
                profiles={eventPageData.attendeesSummary.visibleAttendees}
                attendeeCount={eventPageData.attendeesSummary.attendeesCount}
                eventViewerStatus={eventViewerStatus}
                onJoinBtnClick={handleAttendAction}
                onUpdateClick={handleUpdateClick}
                onAttendeesClick={handleOpenAttendees}
                isJoinLoading={isJoinLoading}
                isHost={eventPageData.isHost === true}
                isPastEvent={isPastEvent}
                hasReviewed={eventPageData.hasBeenReviewed}
                canAddReview={canAddReview(
                  eventViewerStatus,
                  eventPageData.isHost === true,
                  isPastEvent,
                )}
                onAddReviewClick={handleAddReviewClick}
              />
              <div className="interest-page__divider--hidden" />
              <EventDescription htmlContent={eventPageData.description} />
              <EventTags interests={eventPageData.interests} />
              <div className="event-page__divider" />
              <EventLocationDetails
                location={eventPageData.venue}
                label={eventPageData.venue.label}
                address={canViewExactAddress ? eventPageData.venue.address : undefined}
              />
              <div className="event-page__divider" />
              <EventReviews
                reviews={reviews}
                onMoreClick={() => {
                  void handleOpenReviews();
                }}
              />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside>
              <div className="event-page__aside">
                <div className="event-page__aside-image">
                  <EventImage src={eventPageData.imageUrl} />
                </div>
                <div ref={asideStickyRef} className="event-page__aside-sticky">
                  <h2
                    ref={asideTitleRef}
                    className={[
                      'event-page__aside-title',
                      isPastAttendCard && 'event-page__aside-title--visible',
                    ].filter(Boolean).join(' ')}
                  >
                    {eventPageData.title}
                  </h2>
                  <div className="interest-page__divider--hidden" />
                  <EventCommunity community={eventPageData.community} />
                  <div className="event-page__divider--reverse-hidden" />
                  <EventHosts hosts={eventPageData.hosts} />
                </div>
              </div>
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>
      </section>
      <EventAttendCard
        isFixedBar
        isFixedBarVisible={isPastAttendCard}
        profiles={eventPageData.attendeesSummary.visibleAttendees}
        attendeeCount={eventPageData.attendeesSummary.attendeesCount}
        eventViewerStatus={eventViewerStatus}
        onJoinBtnClick={handleAttendAction}
        onUpdateClick={handleUpdateClick}
        onAttendeesClick={handleOpenAttendees}
        isJoinLoading={isJoinLoading}
        isHost={eventPageData.isHost === true}
        isPastEvent={isPastEvent}
        hasReviewed={eventPageData.hasBeenReviewed}
        canAddReview={canAddReview(
          eventViewerStatus,
          eventPageData.isHost === true,
          isPastEvent,
        )}
        onAddReviewClick={handleAddReviewClick}
      />
      <CommunityOverlayJoin
        communityId={eventPageData.community.id}
        communityName={eventPageData.community.name}
        entryConditions={joinConditions}
        intent={joinIntent}
        isOpen={isJoinOverlayOpen}
        onClose={closeJoinOverlay}
        onJoinSuccess={resolveJoinOverlay}
        hasJoinQuestions={eventPageData.hasJoinQuestions}
        hasCompleted={hasJoinOverlayCompleted}
      />
      <EventOverlayActions
        eventId={eventPageData.id}
        currentStatus={eventViewerStatus}
        isOpen={isActionsOverlayOpen}
        isHost={eventPageData.isHost === true}
        onClose={handleActionsOverlayClose}
        onAttendanceUpdate={setEventViewerStatus}
      />
      <EventOverlayAttendees
        isOpen={isAttendeesOverlayOpen}
        onClose={handleAttendeesOverlayClose}
        attendeeCount={eventPageData.attendeesSummary.attendeesCount}
        attendees={eventAttendeesList}
        onAttendeesLoaded={setEventAttendeesList}
      />
      <EventOverlayReviews
        isOpen={isReviewsOverlayOpen}
        onClose={handleReviewsOverlayClose}
        reviews={reviews ?? []}
      />
      <EventOverlayAddReview
        isOpen={isAddReviewOverlayOpen}
        onClose={handleAddReviewOverlayClose}
        onSubmit={handleAddReviewSubmit}
      />
    </PageLayout>
  );

  function handleAuthIntent() {
    if (urlIntentRef.current || !intent) return;

    urlIntentRef.current = true;

    switch (intent) {
      case AUTH_INTENTS.eventAttend:
        void handleAttendAction();
        break;
      case AUTH_INTENTS.eventViewAttendees:
        void handleOpenAttendees();
        break;
      case AUTH_INTENTS.eventMoreReviews:
        void handleOpenReviews();
        break;
    }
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

  async function handleOpenAttendees() {
    const result = await requireMemberAccess(AUTH_INTENTS.eventViewAttendees);
    if (canRenderMemberGatedPanel(result)) setIsAttendeesOverlayOpen(true);
  }

  async function handleOpenReviews() {
    if (await requireLoggedIn(AUTH_INTENTS.eventMoreReviews)) setIsReviewsOverlayOpen(true);
  }

  async function handleAttendAction() {
    if (hasRsvp(eventPageData?.viewerStatus)) return;

    const result = await requireMemberAccess(AUTH_INTENTS.eventAttend, {
      canPassIfHasNoCommunity: true,
    });
    if (result !== 'member' || !eventPageData) return;

    setIsJoinLoading(true);
    try {
      await attendEvent(eventPageData.id);
      setEventViewerStatus('attending');
    } finally {
      setIsJoinLoading(false);
    }
  }

  function handleUpdateClick() {
    setIsActionsOverlayOpen(true);
  }

  function handleActionsOverlayClose() {
    setIsActionsOverlayOpen(false);
  }

  function handleAttendeesOverlayClose() {
    setIsAttendeesOverlayOpen(false);
  }

  function handleReviewsOverlayClose() {
    setIsReviewsOverlayOpen(false);
  }

  function handleAddReviewClick() {
    setIsAddReviewOverlayOpen(true);
  }

  function handleAddReviewOverlayClose() {
    setIsAddReviewOverlayOpen(false);
  }

  async function handleAddReviewSubmit(review: { rating: number; content: string }) {
    if (!eventPageData) return;
    await addReview(eventPageData.id, eventPageData.community.id, review);
    await refreshEventPageData();
  }
}
