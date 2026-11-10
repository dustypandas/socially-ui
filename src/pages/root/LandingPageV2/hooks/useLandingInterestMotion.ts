import { useEffect, useRef, useState, type RefObject } from 'react';
import type { LandingMapLocation, LandingInterest } from '@src/common-libs/types';

// todo consolidate logic of this file, if keeping
const AUTOPLAY_MS = 5000;
const CAPTION_FADE_MS = 1200;
const INTEREST_COLUMN_COUNT = 2;

function getNextLandingInterestLabel(
  interests: LandingInterest[],
  currentLabel: string,
) {
  const currentIndex = interests.findIndex(interest => interest.label === currentLabel);
  if (currentIndex < 0 || interests.length === 0) {
    return interests[0]?.label ?? currentLabel;
  }

  const rowCount = Math.ceil(interests.length / INTEREST_COLUMN_COUNT);
  const currentCol = currentIndex % INTEREST_COLUMN_COUNT;
  const currentRow = Math.floor(currentIndex / INTEREST_COLUMN_COUNT);
  const nextRow = currentRow + 1;
  const nextIndexInColumn = nextRow * INTEREST_COLUMN_COUNT + currentCol;

  if (nextRow < rowCount && nextIndexInColumn < interests.length) {
    return interests[nextIndexInColumn]?.label ?? currentLabel;
  }

  const nextCol = (currentCol + 1) % INTEREST_COLUMN_COUNT;
  const nextIndex = nextCol;
  return interests[nextIndex]?.label ?? currentLabel;
}

export type LandingMarkerView = {
  name: string;
  count: number;
  isPresent: boolean;
  staggerMs: number;
};

type UseLandingInterestMotionArgs = {
  interests: LandingInterest[];
  mapLocations: LandingMapLocation[];
  isAutoplayReady: boolean;
  rowRef: RefObject<HTMLElement | null>;
};

function getMarkerViews(
  mapLocations: LandingMapLocation[],
  interest: LandingInterest,
  previousCounts: Record<string, number>,
): LandingMarkerView[] {
  let arrivalIndex = 0;

  return mapLocations.map(mapLocation => {
    const nextCount = interest.locationCounts[mapLocation.name];
    const wasPresent = previousCounts[mapLocation.name] != null;
    const isPresent = nextCount != null;
    const count = nextCount ?? previousCounts[mapLocation.name] ?? 0;
    const isArrival = isPresent && !wasPresent;
    const staggerMs = isArrival ? arrivalIndex++ * 120 : 0;

    return {
      name: mapLocation.name,
      count,
      isPresent,
      staggerMs,
    };
  });
}

export function useLandingInterestMotion({
  interests,
  mapLocations,
  isAutoplayReady,
  rowRef,
}: UseLandingInterestMotionArgs) {
  const firstInterest = interests[0];
  const [committedLabel, setCommittedLabel] = useState(firstInterest?.label ?? '');
  const [previewLabel, setPreviewLabel] = useState<string | null>(null);
  const [hasManualLock, setHasManualLock] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isRowVisible, setIsRowVisible] = useState(false);
  const [isDocumentVisible, setIsDocumentVisible] = useState(
    () => document.visibilityState === 'visible',
  );
  const previousCountsRef = useRef<Record<string, number>>({});
  const captionLabelRef = useRef(firstInterest?.label ?? '');
  const [markerViews, setMarkerViews] = useState<LandingMarkerView[]>(() =>
    firstInterest ? getMarkerViews(mapLocations, firstInterest, {}) : [],
  );
  const [captionLabel, setCaptionLabel] = useState(firstInterest?.label ?? '');
  const [outgoingCaptionLabel, setOutgoingCaptionLabel] = useState<string | null>(null);
  const captionTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const visibleLabel = previewLabel ?? committedLabel;
  const visibleInterest = interests.find(interest => interest.label === visibleLabel) ?? firstInterest;
  const canAutoplay = isAutoplayReady
    && isRowVisible
    && isDocumentVisible
    && !isHovering
    && !isFocusWithin
    && !hasManualLock
    && interests.length > 1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsRowVisible((entry?.intersectionRatio ?? 0) >= 0.25);
      },
      { threshold: [0, 0.25, 0.5, 1] },
    );

    observer.observe(row);
    return () => observer.disconnect();
  }, [rowRef]);

  useEffect(() => {
    function handleVisibilityChange() {
      setIsDocumentVisible(document.visibilityState === 'visible');
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!visibleInterest) return;

    if (captionLabelRef.current && captionLabelRef.current !== visibleInterest.label) {
      setOutgoingCaptionLabel(captionLabelRef.current);
    }
    captionLabelRef.current = visibleInterest.label;
    setCaptionLabel(visibleInterest.label);

    if (captionTimeoutRef.current) {
      clearTimeout(captionTimeoutRef.current);
    }
    captionTimeoutRef.current = setTimeout(() => {
      setOutgoingCaptionLabel(null);
    }, CAPTION_FADE_MS);

    setMarkerViews(getMarkerViews(mapLocations, visibleInterest, previousCountsRef.current));
    previousCountsRef.current = visibleInterest.locationCounts;
  }, [mapLocations, visibleInterest]);

  useEffect(() => {
    return () => {
      if (captionTimeoutRef.current) {
        clearTimeout(captionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!canAutoplay) return;

    const timer = setTimeout(() => {
      setCommittedLabel(currentLabel => getNextLandingInterestLabel(interests, currentLabel));
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [canAutoplay, committedLabel, interests]);

  function previewInterest(label: string) {
    setPreviewLabel(label);
  }

  function clearPreview() {
    setPreviewLabel(null);
  }

  function commitInterest(label: string) {
    setCommittedLabel(label);
    setPreviewLabel(null);
    setHasManualLock(true);
  }

  return {
    visibleLabel,
    markerViews,
    captionLabel,
    outgoingCaptionLabel,
    setIsHovering,
    setIsFocusWithin,
    previewInterest,
    clearPreview,
    commitInterest,
  };
}
