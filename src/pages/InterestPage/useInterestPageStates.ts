import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { InterestPageData } from '@src/common-libs/types';
import {
  // addExternalLink as addExternalLinkApi,
  followInterest as followInterestApi,
  getInterestPageData,
  SESSION_SEEDS,
} from '@src/data';
import { useSessionSeed } from '@src/providers/SessionProvider';

export function useInterestPageStates({ variant }: InterestPageClientProps) {
  const [searchParams] = useSearchParams();
  // `intent` is the return from login or signup. Seeding again would replace that session.
  useSessionSeed(SESSION_SEEDS.loggedIn, searchParams.has('intent'));

  const [interestPageData, setInterestPageData] = useState<InterestPageData | null>(null);
  const [isFollowingOverride, setIsFollowingOverride] = useState<boolean | null>(null);

  // load initial data
  useEffect(() => {
    getInterestPageData().then(setInterestPageData);
  }, []);

  // empty variant
  const isEmptyVariant = variant === 'empty';
  const isFollowing = isFollowingOverride ?? variant === 'follower';
  const events = isEmptyVariant ? [] : interestPageData?.relatedEvents ?? [];
  const communities = isEmptyVariant ? [] : interestPageData?.relatedCommunities ?? [];
  const externalLinks = isEmptyVariant ? [] : interestPageData?.externalLinks ?? [];

  return {
    interestPageData,
    events,
    communities,
    externalLinks,
    isFollowing,
    // handleAddExternalLink,
    handleFollowInterest,
    handleUnfollowInterest,
  };

  // mutating external links
  // async function handleAddExternalLink(link: Link) {
  //   const prev = interestPageData;
  //   setInterestPageData(current => withAddedExternalLink(current, link));

  //   try {
  //     await addExternalLinkApi(link);
  //     setInterestPageData(await getInterestPageData());
  //   } catch {
  //     alert('error');
  //     setInterestPageData(prev);
  //   }
  // }

  async function handleFollowInterest() {
    if (!interestPageData) return;

    setIsFollowingOverride(true);

    try {
      await followInterestApi(interestPageData.interestLabel);
    } catch {
      alert('error');
      setIsFollowingOverride(false);
    }
  }

  function handleUnfollowInterest() {
    setIsFollowingOverride(false);
  }
}

export const PAGE_VARIANT_OPTIONS = [
  'empty',
  'follower',
] as const;

export type InterestPageClientProps = {
  variant?: (typeof PAGE_VARIANT_OPTIONS)[number];
};
