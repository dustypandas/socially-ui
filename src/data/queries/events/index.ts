import { events, eventsForOneInterest, futureEventsForOneCommunity, ORGANISERS, pastEventsForOneCommunity, reviewsForOneEvent } from '../../stores/dummyData.ts';
import { sessionState, tempEventStatusesMap } from '../../stores/userData/index.ts';
import type { EventBasic, EventComplete, EventViewerStatus } from '@src/common-libs/types';
import type { EventsFilterParams } from '@src/common-libs/helpers';
import { getSessionCommunityStatus } from '../communities.ts';
import { filterEvents } from './filters.ts';

export async function getFilteredEvents(params: EventsFilterParams): Promise<EventBasic[]> {
  return filterEvents(
    events,
    params.interestQuery,
    params.timeFilter,
    params.openToFilter,
  );
}

export async function getFeedEvents(): Promise<EventBasic[]> {
  const MAX_FEED_EVENTS = 12;

  return withAttendeeStatus(
    [...events]
      .sort((a, b) => a.startTime.valueOf() - b.startTime.valueOf())
      .slice(0, MAX_FEED_EVENTS),
    tempEventStatusesMap,
  );
}
export const getLandingEvents = getFeedEvents; // different in theory

export async function getEventsForOneInterest(): Promise<EventBasic[]> {
  return withAttendeeStatus(eventsForOneInterest, tempEventStatusesMap);
}

export async function getFutureEventsForOneCommunity(): Promise<EventBasic[]> {
  return withAttendeeStatus(futureEventsForOneCommunity, tempEventStatusesMap);
}

export async function getPastEventsForOneCommunity(): Promise<EventBasic[]> {
  return withAttendeeStatus(pastEventsForOneCommunity, tempEventStatusesMap);
}

export function withAttendeeStatus(
  events: EventBasic[],
  statusByEventId: { [eventId: string]: EventViewerStatus | undefined },
): EventBasic[] {
  return events.map(event => {
    const status = statusByEventId[event.id];
    if (status !== 'attending' && status !== 'late' && status !== 'waitlisted') {
      return event;
    }

    return { ...event, attendeeStatus: status };
  });
}

export async function getOneEvent(): Promise<EventComplete> {
  const event = events.find(event => event.id === 'lightning-talks')!;

  return {
    ...event,
    hosts: [ORGANISERS.achi, ORGANISERS.peter],
    communityId: 'polylogue-madrid',
    venue: {
      id: 'polylogue',
      name: 'Espacio Polylogue',
      label: 'Palacio',
      lat: 40.4254,
      lng: -3.7038,
      address: 'Calle de la Escalinata 8, 28013 Madrid',
      nearestMetro: 'Ópera',
    },
    description: `<p>
        5 Speakers, 5 minute presentations, 5 diverse topics! 🙌⚡️
      </p>
      <p>
        Lightning Talks is a format where a number of speakers give <b>5 minute presentations</b> about <b>any topic of their choosing</b>, followed by 5 minutes of open questions.
      </p>
      <p>
        There will be <b>5-6 talks starting at 19:30</b>, followed by drinks and social.
      </p>
      <p>
        Come join us to hear and discuss some unexpected ideas across surprising topics, broaden our horizons and meet interesting people.
      </p>
      <p>
        You can find photos from some of our recent events here:<br/>
        <a href='#'><b>https://www.instagram.com/polylogue_madrid</b></a>
      </p>
      <p>
        or sign up here if you'd like to give a talk at our next event:<br/>
        <a href='#'><b>https://forms.gle/Nx2847ZENMxkBMut8</b></a>
      </p>
    `,
    interests: ['public-speaking', 'technology', 'fresh'],
    reviews: reviewsForOneEvent,
  };
}

export async function getSessionEventStatus(
  eventId: string,
  communityId: string,
): Promise<EventViewerStatus | null> {
  if (!sessionState.isLoggedIn) {
    return null;
  }

  const eventStatus = tempEventStatusesMap[eventId];
  if (
    eventStatus === 'attending'
    || eventStatus === 'late'
    || eventStatus === 'notAttending'
    || eventStatus === 'waitlisted'
  ) {
    return eventStatus;
  }

  return getSessionCommunityStatus(communityId);
}
