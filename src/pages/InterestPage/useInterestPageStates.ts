import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getPathWithQuery } from '@src/common-libs/helpers';
import { AUTH_INTENTS, type InterestPageData } from '@src/common-libs/types';
import {
  // addExternalLink as addExternalLinkApi,
  followInterest as followInterestApi,
  getInterestPageData,
  SESSION_SEEDS,
} from '@src/data';
import { useRequireLoggedIn } from '@src/hooks/useRequireLoggedIn';
import { useSession, useSessionSeed } from '@src/providers/SessionProvider';

export function useInterestPageStates({ variant }: InterestPageClientProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent') ?? undefined;
  const { isLoggedIn } = useSession();
  const { requireLoggedIn } = useRequireLoggedIn();
  // `intent` is the return from login or signup. Seeding again would replace that session.
  useSessionSeed(SESSION_SEEDS.loggedIn, searchParams.has('intent'));

  const [interestPageData, setInterestPageData] = useState<InterestPageData | null>(null);
  const [isFollowDisabled, setIsFollowDisabled] = useState(false);
  const urlIntentRef = useRef(false);

  // load initial data
  useEffect(() => {
    getInterestPageData().then(data => {
      setInterestPageData(
        variant === 'follower'
          ? { ...data, isFollowing: true }
          : data,
      );
    });
  }, [variant]);

  // Resume the gated interest action after login returns with an intent.
  useEffect(() => {
    if (!intent || urlIntentRef.current) return;
    if (!isLoggedIn || !interestPageData) return;
    if (
      intent !== AUTH_INTENTS.interestFollow
      && intent !== AUTH_INTENTS.interestSuggestActivity
      && intent !== AUTH_INTENTS.interestCreateCommunity
    ) return;

    // A strict-mode remount cancels the first schedule, so the action runs once.
    let isCancelled = false;
    const timeout = window.setTimeout(() => {
      if (isCancelled) return;
      urlIntentRef.current = true;
      switch (intent) {
        case AUTH_INTENTS.interestFollow:
          handleFollowInterest();
          break;
        case AUTH_INTENTS.interestSuggestActivity:
          navigate(suggestActivityHref(interestPageData.interestLabel));
          break;
        case AUTH_INTENTS.interestCreateCommunity:
          navigate(createCommunityHref(interestPageData.interestLabel));
          break;
      }
    }, 0);

    return () => {
      isCancelled = true;
      window.clearTimeout(timeout);
    };
    // Resume runs once, with the handlers from this render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intent, isLoggedIn, interestPageData]);

  // empty variant
  const isEmptyVariant = variant === 'empty';
  const isFollowing = interestPageData?.isFollowing ?? false;
  const events = isEmptyVariant ? [] : interestPageData?.relatedEvents ?? [];
  const communities = isEmptyVariant ? [] : interestPageData?.relatedCommunities ?? [];

  return {
    interestPageData,
    events,
    communities,
    isFollowing,
    isFollowDisabled,
    // handleAddExternalLink,
    handleFollowInterest,
    handleUnfollowInterest,
    handleSuggestActivity,
    handleCreateCommunity,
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
    if (!interestPageData || interestPageData.isFollowing || isFollowDisabled) return;
    if (!(await requireLoggedIn(AUTH_INTENTS.interestFollow))) return;

    setIsFollowDisabled(true);

    try {
      await followInterestApi(interestPageData.interestLabel);
      setInterestPageData(current => current && ({
        ...current,
        isFollowing: true,
        memberFollowersCount: current.memberFollowersCount + 1,
      }));
    } catch {
      alert('error');
    } finally {
      setIsFollowDisabled(false);
    }
  }

  function handleUnfollowInterest() {
    setInterestPageData(current => current && ({
      ...current,
      isFollowing: false,
      memberFollowersCount: Math.max(0, current.memberFollowersCount - 1),
    }));
  }

  async function handleSuggestActivity() {
    if (!interestPageData) return;
    if (!(await requireLoggedIn(AUTH_INTENTS.interestSuggestActivity))) return;
    navigate(suggestActivityHref(interestPageData.interestLabel));
  }

  async function handleCreateCommunity() {
    if (!interestPageData) return;
    if (!(await requireLoggedIn(AUTH_INTENTS.interestCreateCommunity))) return;
    navigate(createCommunityHref(interestPageData.interestLabel));
  }
}

function suggestActivityHref(interestLabel: string) {
  return getPathWithQuery('/create-event-ui', { interest: interestLabel });
}

function createCommunityHref(interestLabel: string) {
  return getPathWithQuery('/create-community-ui', { interest: interestLabel });
}

export const PAGE_VARIANT_OPTIONS = [
  'empty',
  'follower',
] as const;

export type InterestPageClientProps = {
  variant?: (typeof PAGE_VARIANT_OPTIONS)[number];
};
