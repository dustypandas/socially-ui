import { useState } from 'react';
import { ColumnsLayout, LoadMoreLink, PageTitle, PageLayout } from '@src/components';
import { EventsFilters, EventsGrid } from './components';
import { TIME_FILTER_LABELS, type OpenToFilter, type TimeFilter } from '@src/common-libs/helpers';
import { useEventsStates } from './useEventsStates';
import './events-page.css';

const PAGE_SIZE = 12;

export function EventsPageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('thisWeek');
  const [openToFilter, setOpenToFilter] = useState<OpenToFilter>('any');
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE);
  const { filteredEvents } = useEventsStates(searchQuery, timeFilter, openToFilter);
  const displayedEvents = filteredEvents.slice(0, displayedCount);
  const hasMoreEvents = filteredEvents.length > displayedEvents.length;

  const filterProps = {
    interestQuery: searchQuery,
    onInterestQueryChange: handleInterestQueryChange,
    timeFilter,
    onTimeFilterChange: handleTimeFilterChange,
    openToFilter,
    onOpenToFilterChange: handleOpenToFilterChange,
  };

  return (
    <PageLayout>
      <section className="events-page">
        <div className="width-container">
          <ColumnsLayout>
            <ColumnsLayout.Main>
              <PageTitle
                title={`Events - ${TIME_FILTER_LABELS[timeFilter]}`}
                backLabel="←&thinsp;Home"
                backHref="#/home-ui"
              />
              <div className="events-page__filters events-page__filters--main">
                <EventsFilters {...filterProps} />
              </div>
              <EventsGrid events={displayedEvents} />
              {hasMoreEvents && (
                <LoadMoreLink onClick={handleLoadMore} />
              )}
            </ColumnsLayout.Main>
            <ColumnsLayout.Aside sticky={50} className="events-page__aside">
              <a href="#/create-event-ui" className="events-page__create">
                Create event
              </a>
              <EventsFilters {...filterProps} />
            </ColumnsLayout.Aside>
          </ColumnsLayout>
        </div>
      </section>
    </PageLayout>
  );

  function handleInterestQueryChange(nextSearchQuery: string) {
    setSearchQuery(nextSearchQuery);
    setDisplayedCount(PAGE_SIZE);
  }

  function handleTimeFilterChange(nextTimeFilter: TimeFilter) {
    setTimeFilter(nextTimeFilter);
    setDisplayedCount(PAGE_SIZE);
  }

  function handleOpenToFilterChange(nextOpenToFilter: OpenToFilter) {
    setOpenToFilter(nextOpenToFilter);
    setDisplayedCount(PAGE_SIZE);
  }

  function handleLoadMore() {
    setDisplayedCount(count => count + PAGE_SIZE);
  }
}
