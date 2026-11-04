import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ColumnsLayout,
  PageLayout,
} from '@src/components';
import type { HomePageData, HomeSectionId } from '@src/common-libs/types';
import {
  HomeNav,
  type HomeNavItem,
  HomeFreshCommunities,
  HomePopularInterests,
  HomeNewMembers,
  HomeUpcomingEvents,
} from './components';
import { useHomeSectionNav } from './hooks/useHomeSectionNav';
import { useHomeSeenFeed } from './hooks/useHomeSeenFeed';
import { getHomePageData, SESSION_SEEDS } from '@src/data';
import { useSessionSeed } from '@src/providers/SessionProvider';
import './home-page.css';

type HomePageProps = {
  variant?: 'empty';
};

type HomeVisibleSection = {
  id: HomeSectionId;
  label: string;
  content: ReactNode;
};

export function HomePage({ variant }: HomePageProps) {
  useSessionSeed(SESSION_SEEDS.loggedIn);
  const [homePageData, setHomePageData] = useState<HomePageData | null>(null);

  useEffect(() => {
    getHomePageData().then(data => {
      setHomePageData(variant === 'empty' ? getEmptyHomePageData(data) : data);
    });
  }, [variant]);

  return (
    <PageLayout>
      {homePageData && <HomeFeed initialData={homePageData} />}
    </PageLayout>
  );
}

function HomeFeed({ initialData }: { initialData: HomePageData }) {
  const feedEvents = initialData.events.items;
  const feedCommunities = initialData.communities.items;
  const feedMembers = initialData.members.items;
  const feedInterests = initialData.interests.items;

  const sectionIds = useMemo(() => {
    const ids: HomeSectionId[] = ['upcoming-events'];
    if (feedCommunities.length > 0) ids.push('fresh-communities');
    if (feedMembers.length > 0) ids.push('new-members');
    if (feedInterests.length > 0) ids.push('popular-interests');
    return ids;
  }, [feedCommunities.length, feedMembers.length, feedInterests.length]);

  const { activeSectionId, navigateToSection } = useHomeSectionNav(sectionIds);
  const { itemIsSeen } = useHomeSeenFeed(sectionIds, {
    seenEventKeys: initialData.events.seenKeys,
    seenCommunityKeys: initialData.communities.seenKeys,
    seenMemberKeys: initialData.members.seenKeys,
    seenInterestKeys: initialData.interests.seenKeys,
  }, activeSectionId);

  const visibleSections: HomeVisibleSection[] = [
    {
      id: 'upcoming-events',
      label: 'Upcoming events',
      content: (
        <HomeUpcomingEvents
          events={feedEvents}
          eventScopeIds={initialData.events.keysByScope}
        />
      ),
    },
    ...(feedCommunities.length > 0 ? [{
      id: 'fresh-communities' as const,
      label: 'Fresh communities',
      content: <HomeFreshCommunities communities={feedCommunities} />,
    }] : []),
    ...(feedMembers.length > 0 ? [{
      id: 'new-members' as const,
      label: 'New members',
      content: <HomeNewMembers members={feedMembers} />,
    }] : []),
    ...(feedInterests.length > 0 ? [{
      id: 'popular-interests' as const,
      label: 'Popular interests',
      content: <HomePopularInterests interests={feedInterests} />,
    }] : []),
  ];

  const navItems: HomeNavItem[] = visibleSections
    .map(section => {
      if (section.id === 'upcoming-events') {
        const { eventIdsForMe } = initialData.events.keysByScope;
        const forMeEvents = feedEvents.filter(event => eventIdsForMe.includes(event.id));
        const seenCount = forMeEvents.filter(event => itemIsSeen('event', event.id)).length;
        return { id: section.id, label: section.label, unseenCount: getUnseenCount(forMeEvents.length, seenCount) };
      }
      if (section.id === 'fresh-communities') {
        const seenCount = feedCommunities.filter(community => itemIsSeen('community', community.id)).length;
        return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedCommunities.length, seenCount) };
      }
      if (section.id === 'new-members') {
        const seenCount = feedMembers.filter(member => itemIsSeen('member', member.id)).length;
        return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedMembers.length, seenCount) };
      }
      const seenCount = feedInterests.filter(interest => itemIsSeen('interest', interest.label)).length;
      return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedInterests.length, seenCount) };
    });

  return (
    <section className="home-page">
      <div id="home-top" />
      <div className="width-container">
        <ColumnsLayout>
          <ColumnsLayout.Aside sticky asideWidth="max(230px, 23%)">
            <HomeNav
              firstName={initialData.firstName}
              navItems={navItems}
              activeSectionId={activeSectionId}
              onNavigate={navigateToSection}
            />
          </ColumnsLayout.Aside>
          <ColumnsLayout.Main>
            <div className="home-page__main">
              {visibleSections.map(section => (
                <Fragment key={section.id}>{section.content}</Fragment>
              ))}
            </div>
          </ColumnsLayout.Main>
        </ColumnsLayout>
      </div>
    </section>
  );

  function getUnseenCount(count: number, seenCount: number) {
    const remainingCount = count - seenCount;
    return remainingCount > 0 ? remainingCount : undefined;
  }
}

function getEmptyHomePageData(data: HomePageData): HomePageData {
  return {
    firstName: data.firstName,
    events: {
      items: [],
      keysByScope: {
        eventIdsForMe: [],
        eventIdsAttending: [],
        eventIdsDiscover: [],
      },
      seenKeys: [],
    },
    communities: {
      items: [],
      seenKeys: [],
    },
    members: {
      items: [],
      seenKeys: [],
    },
    interests: {
      items: [],
      seenKeys: [],
    },
  };
}
