import { Fragment, useEffect, useState, type ReactNode } from 'react';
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
import { useHomeResolveSections } from './hooks/useHomeResolveSections';
import { ensureSession, getHomePageData } from '@src/data';
import { useSession } from '@src/providers/SessionProvider';
import './home-page.css';

type HomeVisibleSection = {
  id: HomeSectionId;
  label: string;
  count?: number;
  content: ReactNode;
};

export function HomePage() {
  const { refreshSession } = useSession();
  const [homePageData, setHomePageData] = useState<HomePageData | null>(null);

  useEffect(() => {
    void ensureSession().then(refreshSession);
  }, [refreshSession]);

  useEffect(() => {
    getHomePageData().then(setHomePageData);
  }, []);

  const communities = homePageData?.freshCommunities ?? [];
  const popularInterests = homePageData?.popularInterests ?? [];
  const newMembers = homePageData?.newMembers ?? [];

  const visibleSections: HomeVisibleSection[] = [
    {
      id: 'upcoming-events' as const,
      label: 'Upcoming events',
      visible: true,
      content: (
        <HomeUpcomingEvents
          events={homePageData?.upcomingEvents ?? []}
          eventIdsByScope={homePageData?.eventIdsByScope ?? {
            myInterests: {},
            attending: {},
            discover: {},
          }}
        />
      ),
    },
    {
      id: 'fresh-communities' as const,
      label: 'Fresh communities',
      visible: communities.length > 0,
      count: communities.length,
      content: <HomeFreshCommunities communities={communities} />,
    },
    {
      id: 'new-members' as const,
      label: 'New members',
      visible: newMembers.length > 0,
      count: newMembers.length,
      content: <HomeNewMembers members={newMembers} />,
    },
    {
      id: 'popular-interests' as const,
      label: 'Popular interests',
      visible: popularInterests.length > 0,
      count: popularInterests.length,
      content: <HomePopularInterests interests={popularInterests} />,
    },
  ]
    .filter(section => section.visible)
    .map(({ visible, ...section }) => {
      void visible;
      return section;
    });

  const sectionIds = visibleSections.map(section => section.id);

  const { activeSectionId, navigateToSection, isResolved } = useHomeResolveSections(sectionIds);

  const navItemsWithCounts: HomeNavItem[] = visibleSections.map(section => ({
    id: section.id,
    label: section.label,
    count: section.count !== undefined && !isResolved(section.id)
      ? section.count
      : undefined,
  }));

  return (
    <PageLayout headerVariant="loggedIn">
      <section className="home-page">
        <div id="home-top" />
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Aside sticky  asideWidth="max(250px, 25%)">
              <HomeNav
                firstName={homePageData?.firstName ?? ''}
                items={navItemsWithCounts}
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
    </PageLayout>
  );
}
