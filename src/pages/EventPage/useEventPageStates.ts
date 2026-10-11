import { useCallback, useEffect, useMemo, useState } from 'react';
import { getEntryConditionsForOneCommunity, getEventPageData } from '@src/data';
import type { CommunityJoinConditions, EventPageData, EventViewerStatus } from '@src/common-libs/types';

export function useEventPageStates({ variant }: EventPageClientProps) {
  const [rawEventPageData, setRawEventPageData] = useState<EventPageData | null>(null);
  const [joinConditions, setJoinConditions] = useState<CommunityJoinConditions | undefined>();

  const applyPageData = useCallback((data: EventPageData) => {
    setRawEventPageData(
      variant === 'attending'
        ? { ...data, viewerStatus: 'attending' }
        : data,
    );
  }, [variant]);

  useEffect(() => {
    getEventPageData().then(applyPageData);
    getEntryConditionsForOneCommunity().then(setJoinConditions);
  }, [applyPageData]);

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
    const data = await getEventPageData();
    applyPageData(data);
  }, [applyPageData]);

  const eventPageData = useMemo(() => {
    if (!rawEventPageData) {
      return null;
    }

    if (variant === 'rejected') {
      return {
        ...rawEventPageData,
        viewerStatus: 'banned' as const,
      };
    }

    if (variant === 'public') {
      return {
        ...rawEventPageData,
        viewerStatus: null,
      };
    }

    if (variant === 'member') {
      const { viewerStatus } = rawEventPageData;
      if (
        viewerStatus === 'attending'
        || viewerStatus === 'late'
        || viewerStatus === 'waitlisted'
        || viewerStatus === 'notAttending'
      ) {
        return rawEventPageData;
      }
      return {
        ...rawEventPageData,
        viewerStatus: 'member' as const,
      };
    }

    if (variant === 'empty') {
      return {
        ...rawEventPageData,
        viewerStatus: 'visitor' as const,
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

    if (variant === 'attending') {
      return {
        ...rawEventPageData,
        viewerStatus: 'attending' as const,
      };
    }

    if (variant === 'host') {
      return {
        ...rawEventPageData,
        viewerStatus: 'attending' as const,
        isHost: true,
      };
    }

    if (variant === 'past') {
      const startTime = new Date(rawEventPageData.startTime);
      startTime.setDate(startTime.getDate() - 3);

      return {
        ...rawEventPageData,
        viewerStatus: 'attending' as const,
        startTime,
      };
    }

    return {
      ...rawEventPageData,
      viewerStatus: 'visitor' as const,
    };
  }, [variant, rawEventPageData]);

  return {
    eventPageData,
    joinConditions,
    setEventViewerStatus,
    refreshEventPageData,
  };
}

export const PAGE_VARIANT_OPTIONS = [
  'empty',
  'public',
  'member',
  'attending',
  'host',
  'past',
  'rejected',
] as const;

export type EventPageClientProps = {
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
