import { useState } from 'react';
import type { EventBasic } from '@src/common-libs/types';
import { ColumnsLayout, CommunityLocations, EventTimeline } from '@src/components';
import { SectionTitle } from '@src/components/SectionTitle/SectionTitle';
import {
  getPastEventsSectionTitle,
  getUpcomingEventsSectionTitle,
} from '@src/helpers/labelHelpers';
import { getMapLocationsFromEvents } from '@src/pages/CommunityPage/helpers';
import { EventsGrid } from '@src/pages/EventsPage/components/EventsGrid/EventsGrid';
import {
  CommunityEventFilters,
  type CommunityEventFilterId,
} from './CommunityEventFilters';
import './community-panel-events.css';

const UPCOMING_PAGE_SIZE = 10;
const PAST_PAGE_SIZE = 9;

type CommunityPanelEventsProps = {
  futureEvents: EventBasic[];
  pastEvents: EventBasic[];
  eventFilter: CommunityEventFilterId;
  shouldUseExactValue?: boolean;
  onEventFilterChange: (filter: CommunityEventFilterId) => void;
  onScrollToTop?: () => void;
  requireMemberAccess?: (targetAction: () => void) => void;
  canShowMore?: boolean;
};

export function CommunityPanelEvents({
  futureEvents,
  pastEvents,
  eventFilter,
  shouldUseExactValue,
  onEventFilterChange,
  onScrollToTop,
  requireMemberAccess,
  canShowMore = true,
}: CommunityPanelEventsProps) {
  const pageSize = eventFilter === 'upcoming' ? UPCOMING_PAGE_SIZE : PAST_PAGE_SIZE;
  const [displayedCount, setDisplayedCount] = useState(pageSize);

  const events = eventFilter === 'upcoming' ? futureEvents : pastEvents;
  const hasMoreItems = events.length > displayedCount;
  const sectionTitle = eventFilter === 'upcoming'
    ? getUpcomingEventsSectionTitle(events.length)
    : getPastEventsSectionTitle(events.length, shouldUseExactValue);

  const handleFilterChange = (filter: CommunityEventFilterId) => {
    onEventFilterChange(filter);
    onScrollToTop?.();
  };

  return (
    <ColumnsLayout mainPosition="right" className="community-panel-events__layout">
      <ColumnsLayout.Aside sticky={58} asideWidth="min(380px, 38%)">
        <div className="community-page__aside">
          <div className="community-page__aside-spacer" />

          <CommunityEventFilters
            value={eventFilter}
            onChange={handleFilterChange}
          />
          <CommunityLocations
            title={eventFilter === 'upcoming' ? 'Upcoming locations' : 'Past locations'}
            locations={getMapLocationsFromEvents(events)}
          />

          {/* <div className="community-page__divider--hidden" /> */}
        </div>
      </ColumnsLayout.Aside>
      <ColumnsLayout.Main>
        <section className="community-panel-events">
          <SectionTitle title={sectionTitle} shouldHideMore />
          {events.length === 0 ? (
            <div className="community-panel-events__empty">
              {eventFilter === 'upcoming' ? 'No upcoming events' : 'No past events'}
            </div>
          ) : (
            <>
              {eventFilter === 'upcoming' ? (
                <EventTimeline events={events.slice(0, displayedCount)} />
              ) : (
                <EventsGrid events={events.slice(0, displayedCount)} />
              )}
              {hasMoreItems && (
                <button
                  type="button"
                  className="community-page__show-more-btn"
                  disabled={!canShowMore}
                  onClick={() => {
                    if (!canShowMore) {
                      return;
                    }
                    const showMore = () => setDisplayedCount(current => current + pageSize);
                    if (requireMemberAccess) {
                      requireMemberAccess(showMore);
                      return;
                    }
                    showMore();
                  }}
                >
                  Show more
                </button>
              )}
            </>
          )}
        </section>
      </ColumnsLayout.Main>
    </ColumnsLayout>
  );
}
