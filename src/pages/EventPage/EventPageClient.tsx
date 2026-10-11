import { useEffect, useRef, useState } from 'react';
import type { EventAttendeeAvatar } from '@src/common-libs/types';
import { AuthOverlay, ColumnsLayout, PageLayout } from '@src/components';
import { addReview } from '@src/data';
import { getElementDocumentOffsetTop, useScrolledPastDistance } from '@src/hooks/useScrolledPastDistance';
import { CommunityOverlayJoin } from '@src/pages/CommunityPage/components';
import { isLoggedOut, useEventAccess } from './accessControl';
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
  const {
    eventPageData,
    joinConditions,
    setEventViewerStatus,
    refreshEventPageData,
  } = useEventPageStates({ variant });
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
    handleJoinBtnClick,
    handleJoinOverlaySuccess,
    requireMemberAccess,
    requireLoginAccess,
    isJoinOverlayOpen,
    joinOverlayTitle,
    isAuthOverlayOpen,
    authOverlayMode,
    authOverlayIntent,
    loginOnSuccess,
    isJoinLoading,
    handleJoinOverlayClose,
    handleAuthOverlayClose,
  } = useEventAccess({
    eventId: eventPageData?.id ?? '',
    eventTitle: eventPageData?.title ?? '',
    communityId: eventPageData?.community.id ?? '',
    viewerStatus: eventPageData?.viewerStatus,
    refreshEventPageData,
    setEventViewerStatus,
    authOverlayDefault: variant === 'public' ? 'signup' : 'login',
  });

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

  const handleUpdateClick = () => {
    setIsActionsOverlayOpen(true);
  };
  const handleActionsOverlayClose = () => setIsActionsOverlayOpen(false);
  const handleAttendeesClick = () => {
    requireMemberAccess(() => setIsAttendeesOverlayOpen(true));
  };
  const handleAttendeesOverlayClose = () => setIsAttendeesOverlayOpen(false);
  const handleReviewsMoreClick = () => {
    requireLoginAccess(() => setIsReviewsOverlayOpen(true));
  };
  const handleReviewsOverlayClose = () => setIsReviewsOverlayOpen(false);
  const handleAddReviewClick = () => setIsAddReviewOverlayOpen(true);
  const handleAddReviewOverlayClose = () => setIsAddReviewOverlayOpen(false);
  const handleAddReviewSubmit = async (review: { rating: number; content: string }) => {
    await addReview(eventPageData.id, eventPageData.community.id, review);
    await refreshEventPageData();
  };
  const isPastEvent = variant === 'past';

  return (
    <PageLayout hasStaticHeader headerVariant={isLoggedOut(eventViewerStatus) ? 'loggedOut' : undefined}>
      <section className="event-page">
        <div className="width-container">
          <ColumnsLayout mainPosition="right">
            <ColumnsLayout.Main>
              <div className="event-page__hero">
                <div className="event-page__stacked-image">
                  <EventImage src={eventPageData.imageUrl} alt={eventPageData.title} />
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
                onJoinBtnClick={handleJoinBtnClick}
                onUpdateClick={handleUpdateClick}
                onAttendeesClick={handleAttendeesClick}
                isJoinLoading={isJoinLoading}
                isHost={eventPageData.isHost === true}
                isPastEvent={isPastEvent}
                hasReviewed={eventPageData.hasBeenReviewed}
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
                reviews={eventPageData.reviews ?? []}
                onMoreClick={handleReviewsMoreClick}
              />
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside>
              <div className="event-page__aside">
                <div className="event-page__aside-image">
                  <EventImage src={eventPageData.imageUrl} alt={eventPageData.title} />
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
        onJoinBtnClick={handleJoinBtnClick}
        onUpdateClick={handleUpdateClick}
        onAttendeesClick={handleAttendeesClick}
        isJoinLoading={isJoinLoading}
        isHost={eventPageData.isHost === true}
        isPastEvent={isPastEvent}
        hasReviewed={eventPageData.hasBeenReviewed}
        onAddReviewClick={handleAddReviewClick}
      />
      <AuthOverlay
        isOpen={isAuthOverlayOpen}
        initialMode={authOverlayMode}
        authIntent={authOverlayIntent}
        onClose={handleAuthOverlayClose}
        onSuccess={loginOnSuccess}
      />
      <CommunityOverlayJoin
        communityId={eventPageData.community.id}
        entryConditions={joinConditions}
        isOpen={isJoinOverlayOpen}
        title={joinOverlayTitle}
        onClose={handleJoinOverlayClose}
        onJoinSuccess={handleJoinOverlaySuccess}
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
        reviews={eventPageData.reviews ?? []}
      />
      <EventOverlayAddReview
        isOpen={isAddReviewOverlayOpen}
        onClose={handleAddReviewOverlayClose}
        onSubmit={handleAddReviewSubmit}
      />
    </PageLayout>
  );
}
