import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ColumnsLayout,
  PageLayout,
} from '@src/components';
import type { EventBasic, FeedSectionId, HomePageData } from '@src/common-libs/types';
import {
  HomeNav,
  type HomeNavItem,
  FeedCommunities,
  FeedEvents,
  FeedInterests,
  FeedMembers,
} from './components';
import { useHomeSectionNav } from './hooks/useHomeSectionNav';
import { useHomeSeenFeed } from './hooks/useHomeSeenFeed';
import { getHomePageData, SESSION_SEEDS } from '@src/data';
import { useSessionSeed } from '@src/providers/SessionProvider';
import './home-page.css';

type HomePageProps = {
  variant?: 'empty' | 'full';
};

type FeedVisibleSection = {
  id: FeedSectionId;
  label: string;
  content: ReactNode;
};

export function HomePage({ variant }: HomePageProps) {
  useSessionSeed(SESSION_SEEDS.loggedIn);
  const [homePageData, setHomePageData] = useState<HomePageData | null>(null);

  useEffect(() => {
    getHomePageData().then(data => {
      if (variant === 'empty') {
        setHomePageData(getEmptyHomePageData(data));
        return;
      }
      if (variant === 'full') {
        setHomePageData(getFullHomePageData(data));
        return;
      }
      setHomePageData(data);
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
    const ids: FeedSectionId[] = ['feed-events'];
    if (feedCommunities.length > 0) ids.push('feed-communities');
    if (feedMembers.length > 0) ids.push('feed-members');
    if (feedInterests.length > 0) ids.push('feed-interests');
    return ids;
  }, [feedCommunities.length, feedMembers.length, feedInterests.length]);

  const { activeSectionId, navigateToSection } = useHomeSectionNav(sectionIds);
  const { itemIsSeen } = useHomeSeenFeed(sectionIds, {
    seenEventKeys: initialData.events.seenKeys,
    seenCommunityKeys: initialData.communities.seenKeys,
    seenMemberKeys: initialData.members.seenKeys,
    seenInterestKeys: initialData.interests.seenKeys,
  }, activeSectionId);

  const visibleSections: FeedVisibleSection[] = [
    {
      id: 'feed-events',
      label: 'Upcoming events',
      content: (
        <FeedEvents
          events={feedEvents}
          eventScopeIds={initialData.events.keysByScope}
        />
      ),
    },
    ...(feedCommunities.length > 0 ? [{
      id: 'feed-communities' as const,
      label: 'Fresh communities',
      content: <FeedCommunities communities={feedCommunities} />,
    }] : []),
    ...(feedMembers.length > 0 ? [{
      id: 'feed-members' as const,
      label: 'New members',
      content: <FeedMembers members={feedMembers} />,
    }] : []),
    ...(feedInterests.length > 0 ? [{
      id: 'feed-interests' as const,
      label: 'Growing interests',
      content: <FeedInterests interests={feedInterests} />,
    }] : []),
  ];

  const navItems: HomeNavItem[] = visibleSections
    .map(section => {
      switch(section.id) {
        case 'feed-events': {
          const { eventIdsForMe } = initialData.events.keysByScope;
          const forMeEvents = feedEvents.filter(event => eventIdsForMe.includes(event.id));
          const seenCount = forMeEvents.filter(event => itemIsSeen('event', event.id)).length;
          return { id: section.id, label: section.label, unseenCount: getUnseenCount(forMeEvents.length, seenCount) };
        }
        case 'feed-communities': {
          const seenCount = feedCommunities.filter(community => itemIsSeen('community', community.id)).length;
          return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedCommunities.length, seenCount) };
        }
        case 'feed-members': {
          const seenCount = feedMembers.filter(member => itemIsSeen('member', member.id)).length;
          return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedMembers.length, seenCount) };
        }
        case 'feed-interests': {
          const seenCount = feedInterests.filter(interest => itemIsSeen('interest', interest.label)).length;
          return { id: section.id, label: section.label, unseenCount: getUnseenCount(feedInterests.length, seenCount) };
        }
      }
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

function getFullHomePageData(data: HomePageData): HomePageData {
  const FULL_EVENT_SLOTS: { title: string; startTime: Date }[] = [
    { title: 'Morning coffee chat @ Café Comercial', startTime: getTimestampDaysFromNow(1, 10, 0) },
    { title: 'Lightning Talks @ Maria Pandora', startTime: getTimestampDaysFromNow(2, 13, 30) },
    { title: 'Museum sketching @ Prado', startTime: getTimestampDaysFromNow(3, 16, 0) },
    { title: 'Salsa social @ Monkeys Bar', startTime: getTimestampDaysFromNow(4, 18, 0) },
    { title: 'Wine tasting @ La Venencia', startTime: getTimestampDaysFromNow(4, 18, 30) },
    { title: 'Open mic storytelling @ Tropicana', startTime: getTimestampDaysFromNow(4, 19, 0) },
    { title: 'Jazz jam @ Café Barbieri', startTime: getTimestampDaysFromNow(4, 19, 30) },
    { title: 'Urban sketching @ CentroCentro', startTime: getTimestampDaysFromNow(5, 11, 0) },
    { title: 'Language exchange picnic @ Retiro', startTime: getTimestampDaysFromNow(6, 12, 30) },
    { title: 'Board games @ Malasaña', startTime: getTimestampDaysFromNow(7, 18, 0) },
    { title: 'Psychedelic sharing circle', startTime: getTimestampDaysFromNow(8, 17, 0) },
    { title: 'Open air lindy hop @ Retiro', startTime: getTimestampDaysFromNow(9, 13, 0) },
    { title: 'Poetry night @ Lavapiés', startTime: getTimestampDaysFromNow(11, 19, 30) },
    { title: 'Tapas crawl @ La Latina', startTime: getTimestampDaysFromNow(13, 20, 0) },
    { title: 'Photography walk @ Sol', startTime: getTimestampDaysFromNow(15, 17, 30) },
    { title: 'Chess in the park @ Retiro', startTime: getTimestampDaysFromNow(17, 11, 30) },
    { title: 'Film club @ Cine Doré', startTime: getTimestampDaysFromNow(19, 19, 0) },
    { title: 'Ceramics workshop @ Embajadores', startTime: getTimestampDaysFromNow(22, 18, 0) },
    { title: 'Running club @ Madrid Río', startTime: getTimestampDaysFromNow(25, 8, 0) },
    { title: 'Book swap @ Café Comercial', startTime: getTimestampDaysFromNow(28, 18, 30) },
    { title: 'Flamenco tablao @ Huertas', startTime: getTimestampDaysFromNow(31, 20, 0) },
    { title: 'Sunday market stroll @ El Rastro', startTime: getTimestampDaysFromNow(34, 11, 0) },
    { title: 'Rooftop drinks @ Palacio', startTime: getTimestampDaysFromNow(38, 19, 0) },
    { title: 'Hiking day trip @ La Pedriza', startTime: getTimestampDaysFromNow(45, 9, 0) },
  ];

  const events = buildFullEvents(data.events.items);

  return {
    ...data,
    events: {
      items: events,
      keysByScope: {
        eventIdsForMe: events.map(event => event.id),
        eventIdsAttending: events.slice(0, 4).map(event => event.id),
        eventIdsDiscover: events.slice(8, 16).map(event => event.id),
      },
      seenKeys: [],
    },
  };

  function buildFullEvents(templates: EventBasic[]): EventBasic[] {
    if (templates.length === 0) return [];

    return FULL_EVENT_SLOTS
      .map((slot, index) => {
        const template = templates[index % templates.length];
        const slug = toFullEventSlug(slot.title);

        return {
          id: slug,
          slug,
          title: slot.title,
          imageUrl: template.imageUrl,
          startTime: slot.startTime,
          mapLocation: template.mapLocation,
          attendeesSummary: template.attendeesSummary,
          ratingValue: template.ratingValue,
          ratingsCount: template.ratingsCount,
          descriptionText: template.descriptionText,
          visibility: template.visibility,
        };
      })
      .sort((a, b) => a.startTime.valueOf() - b.startTime.valueOf());
  }

  function toFullEventSlug(title: string): string {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function getTimestampDaysFromNow(daysFromNow: number, hours: number, minutes: number): Date {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    date.setHours(hours, minutes, 0, 0);
    return date;
  }
}
