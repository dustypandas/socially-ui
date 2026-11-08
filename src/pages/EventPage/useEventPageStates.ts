import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getEntryConditionsForOneCommunity,
  getEventPageData,
  getReviewsForOneEvent,
  SESSION_SEEDS,
  type SessionSeed,
} from '@src/data';
import type { CommunityJoinConditions, EventPageData, EventReview, EventViewerStatus } from '@src/common-libs/types';
import { useSession, useSessionSeed } from '@src/providers/SessionProvider';

export function useEventPageStates({ variant }: EventPageClientProps) {
  const [searchParams] = useSearchParams();
  // `intent` is the return from login or signup. Seeding again would replace that session.
  useSessionSeed(
    variant ? EVENT_PAGE_VARIANTS[variant] : SESSION_SEEDS.loggedIn,
    searchParams.has('intent'),
  );
  const { isLoggedIn } = useSession();
  const [rawEventPageData, setRawEventPageData] = useState<EventPageData | null>(null);
  const [reviews, setReviews] = useState<EventReview[] | null>(null);
  const [joinConditions, setJoinConditions] = useState<CommunityJoinConditions | undefined>();

  const applyPageData = useCallback((data: EventPageData) => {
    setRawEventPageData(data);
  }, []);

  useEffect(() => {
    getEventPageData().then(applyPageData);
  }, [applyPageData, isLoggedIn]);

  useEffect(() => {
    let isCancelled = false;

    getReviewsForOneEvent().then(list => {
      if (!isCancelled) {
        setReviews(list);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    getEntryConditionsForOneCommunity().then(setJoinConditions);
  }, []);

  const setEventViewerStatus = useCallback((status: EventViewerStatus | null) => {
    setRawEventPageData(current => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        viewerStatus: status,
      };
    });
  }, []);

  const refreshEventPageData = useCallback(async () => {
    const [data, list] = await Promise.all([
      getEventPageData(),
      getReviewsForOneEvent(),
    ]);
    applyPageData(data);
    setReviews(list);
  }, [applyPageData]);

  const eventPageData = useMemo(() => {
    if (!rawEventPageData) {
      return null;
    }

    if (variant === 'empty') {
      return {
        ...rawEventPageData,
        hosts: rawEventPageData.hosts.slice(0, 1),
        attendeesSummary: {
          attendeesCount: 1,
          visibleAttendees: rawEventPageData.attendeesSummary.visibleAttendees.slice(0, 1),
        },
        description: getFirstTwoParagraphs(rawEventPageData.description),
        interests: rawEventPageData.interests?.slice(0, 1),
        reviews: [],
      };
    }

    if (variant === 'host') {
      return {
        ...rawEventPageData,
        isHost: rawEventPageData.viewerStatus !== null,
      };
    }

    if (variant === 'past') {
      const startTime = new Date(rawEventPageData.startTime);
      startTime.setDate(startTime.getDate() - 3);

      return {
        ...rawEventPageData,
        startTime,
      };
    }

    return rawEventPageData;
  }, [variant, rawEventPageData]);

  const displayedReviews = reviews == null
    ? null
    : variant === 'empty' ? [] : reviews;

  return {
    eventPageData,
    reviews: displayedReviews,
    joinConditions,
    setEventViewerStatus,
    refreshEventPageData,
  };
}

const EVENT_PAGE_VARIANTS = {
  empty: SESSION_SEEDS.loggedIn,
  public: SESSION_SEEDS.loggedOut,
  member: SESSION_SEEDS.communityMember,
  attending: SESSION_SEEDS.eventAttending,
  host: SESSION_SEEDS.eventAttending,
  past: SESSION_SEEDS.eventAttending,
  rejected: SESSION_SEEDS.eventRejected,
} as const satisfies Record<string, SessionSeed>;

export type EventPageClientProps = {
  variant?: keyof typeof EVENT_PAGE_VARIANTS;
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
