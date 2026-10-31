import { useEffect, useRef, useState } from 'react';
import type { HomeSectionId } from '@src/common-libs/types';
import { markHomeFeedItemSeen, type HomeFeedItemType } from '@src/data';

type HomeInitialSeenKeys = {
  seenEventKeys: string[];
  seenCommunityKeys: string[];
  seenMemberKeys: string[];
  seenInterestKeys: string[];
};

export function useHomeSeenFeed(
  sectionIds: HomeSectionId[],
  initialSeenKeys: HomeInitialSeenKeys,
  activeSectionId: string,
) {
  // seenKeys re-renders the sidebar badge. The scroll listener keeps the first seeItem,
  // so seenKeysRef accumulates keys that a stale seenKeys closure would drop.
  const [seenKeys, setSeenKeys] = useState(() => getSeenKeysByType(initialSeenKeys));
  const seenKeysRef = useRef(seenKeys);
  const hasUserScrolledRef = useRef(false);
  const activeSectionIdRef = useRef(activeSectionId);
  const watchActiveSectionRef = useRef<() => void>(() => {});
  const sectionKey = sectionIds.join('|');

  // Watch feed items in the active section after the first scroll.
  // Items already on screen at load stay unseen until that scroll.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) markFeedNode(entry.target);
      });
    }, { threshold: 0 });

    const mutations = new MutationObserver(() => {
      watchActiveSection();
    });

    watchActiveSectionRef.current = watchActiveSection;
    window.addEventListener('scroll', onScroll, { passive: true });
    if (hasUserScrolledRef.current) watchActiveSection();

    return () => {
      watchActiveSectionRef.current = () => {};
      mutations.disconnect();
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };

    function onScroll() {
      if (hasUserScrolledRef.current) return;
      hasUserScrolledRef.current = true;
      watchActiveSection();
    }

    function watchActiveSection() {
      observer.disconnect();
      mutations.disconnect();
      const section = document.getElementById(activeSectionIdRef.current);
      if (!section) return;
      mutations.observe(section, { childList: true, subtree: true });
      section.querySelectorAll('[data-home-feed-type]').forEach(node => observer.observe(node));
    }

    function markFeedNode(node: Element) {
      if (node.closest('section')?.id !== activeSectionIdRef.current) return;
      const type = node.getAttribute('data-home-feed-type');
      const subject = node.getAttribute('data-home-feed-subject');
      if (!type || !subject) return;
      if (type !== 'community' && type !== 'event' && type !== 'member' && type !== 'interest') return;
      seeItem(type, subject);
    }

    // seeItem only writes the seen refs. Keep this listener for the life of the section list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionKey]);

  // The highlighted link can change without a new scroll. Watch that section's items.
  useEffect(() => {
    activeSectionIdRef.current = activeSectionId;
    if (!hasUserScrolledRef.current) return;
    watchActiveSectionRef.current();
  }, [activeSectionId]);

  return { itemIsSeen };

  function itemIsSeen(type: HomeFeedItemType, subject: string) {
    return seenKeys.has(getSeenKey(type, subject));
  }

  function revertSeen(key: string) {
    seenKeysRef.current.delete(key);
    setSeenKeys(new Set(seenKeysRef.current));
  }

  function seeItem(type: HomeFeedItemType, subject: string) {
    const key = getSeenKey(type, subject);
    if (seenKeysRef.current.has(key)) return;

    seenKeysRef.current.add(key);
    setSeenKeys(new Set(seenKeysRef.current));

    void markHomeFeedItemSeen(type, subject).catch(() => {
      revertSeen(key);
    });
  }
}

function getSeenKey(type: HomeFeedItemType, key: string): string {
  return `${type}:${key}`;
}

function getSeenKeysByType(initialSeenKeys: HomeInitialSeenKeys): Set<string> {
  const keys = new Set<string>();
  for (const id of initialSeenKeys.seenEventKeys) keys.add(getSeenKey('event', id));
  for (const id of initialSeenKeys.seenCommunityKeys) keys.add(getSeenKey('community', id));
  for (const id of initialSeenKeys.seenMemberKeys) keys.add(getSeenKey('member', id));
  for (const label of initialSeenKeys.seenInterestKeys) keys.add(getSeenKey('interest', label));
  return keys;
}
