import { useCallback, useEffect, useRef, useState } from 'react';
import type { InterestBasic, InterestsPageData, MemberFollower } from '@src/common-libs/types';
import {
  addInterest as addInterestApi,
  followInterest,
  getFilteredInterests,
  getInterestsPageData,
  unfollowInterest,
} from '@src/data';

export function useInterestsStates(searchQuery: string) {
  const pageDataRef = useRef<InterestsPageData | null>(null);
  const [filteredInterests, setFilteredInterests] = useState<InterestBasic[]>([]);
  const [followedInterests, setFollowedInterests] = useState<InterestBasic[]>([]);
  const [memberFollowers, setMemberFollowers] = useState<MemberFollower[]>([]);
  const [canFollowMore, setCanFollowMore] = useState(true);
  const [maxFollowedInterests, setMaxFollowedInterests] = useState(0);

  const applyPageData = useCallback((data: InterestsPageData, filteredInterests?: InterestBasic[]) => {
    pageDataRef.current = data;
    setFilteredInterests(filteredInterests ?? data.filteredInterests);
    setFollowedInterests(data.followedInterests);
    setMemberFollowers(data.otherFollowersOfMyInterests);
    setCanFollowMore(data.followedInterests.length < data.maxFollowedInterestsCount);
    setMaxFollowedInterests(data.maxFollowedInterestsCount);
  }, []);

  // load initial data
  useEffect(() => {
    getInterestsPageData().then(applyPageData);
  }, [applyPageData]);

  // load filtered interests
  useEffect(() => {
    if (!pageDataRef.current) return;

    if (searchQuery === '') {
      applyPageData(pageDataRef.current!);
      return;
    }

    getFilteredInterests(searchQuery).then(filteredInterests =>
      applyPageData(pageDataRef.current!, filteredInterests),
    );
  }, [searchQuery, applyPageData]);

  const handleRefreshInterests = useCallback(async () => {
    try {
      getInterestsPageData().then(applyPageData);
    } catch {
      alert('error');
    }
  }, [searchQuery, applyPageData]);

  // optimistic update
  const handleFollowInterest = useCallback(async (interest: InterestBasic) => {
    const prev = { followedInterests, canFollowMore, memberFollowers };
    setFollowedInterests(current => [...current, interest]);
    setCanFollowMore(current => current && followedInterests.length + 1 < maxFollowedInterests);

    try {
      await followInterest(interest.label);
      await handleRefreshInterests();
    } catch {
      alert('error');
      setFollowedInterests(prev.followedInterests);
      setCanFollowMore(prev.canFollowMore);
      setMemberFollowers(prev.memberFollowers);
    }
  }, [followedInterests, canFollowMore, maxFollowedInterests, handleRefreshInterests]);

  const handleUnfollowInterest = useCallback(async (label: string) => {
    const prev = { followedInterests, canFollowMore, memberFollowers };
    setFollowedInterests(current => current.filter(interest => interest.label !== label));
    setCanFollowMore(true);

    try {
      await unfollowInterest(label);
      await handleRefreshInterests();
    } catch {
      alert('error');
      setFollowedInterests(prev.followedInterests);
      setCanFollowMore(prev.canFollowMore);
      setMemberFollowers(prev.memberFollowers);
    }
  }, [followedInterests, canFollowMore, handleRefreshInterests]);

  const handleAddInterest = useCallback(async (label: string): Promise<boolean> => {
    if (!canFollowMore) return false;

    try {
      await addInterestApi(label);
      await handleRefreshInterests();
      return true;
    } catch {
      alert('error');
      return false;
    }
  }, [canFollowMore, handleRefreshInterests]);

  return {
    filteredInterests,
    followedInterests,
    memberFollowers,
    canFollowMore,
    maxFollowed: maxFollowedInterests,
    handleFollowInterest,
    handleUnfollowInterest,
    handleRefreshInterests,
    handleAddInterest,
  };
}
