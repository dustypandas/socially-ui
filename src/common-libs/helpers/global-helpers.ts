import type { EventVisibilityOption } from '../types/primitives.ts';

export type TimeFilter = 'today' | 'thisWeek' | 'nextWeek' | 'anytime';

export type OpenToFilter = 'any' | EventVisibilityOption;

export type EventsFilterParams = {
  interestQuery: string;
  timeFilter: TimeFilter;
  openToFilter: OpenToFilter;
};

export const EVENT_PAGE_HREF = '#/one-event-ui';
export const COMMUNITY_PAGE_HREF = '#/one-community-ui';
export const MEMBER_PAGE_HREF = '#/one-member-ui';

export type CommunityScope = 'all' | 'mine' | 'interests';

export function toDate(value: Date | string | number): Date {
  return value instanceof Date ? value : new Date(value);
}

export const TIME_FILTER_OPTIONS: { value: TimeFilter; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'thisWeek', label: 'This Week' },
  { value: 'nextWeek', label: 'Next Week' },
  { value: 'anytime', label: 'Anytime' },
];

export const TIME_FILTER_LABELS = Object.fromEntries(
  TIME_FILTER_OPTIONS.map(option => [option.value, option.label]),
) as Record<TimeFilter, string>;

export const OPEN_TO_FILTER_OPTIONS: { value: OpenToFilter; label: string }[] = [
  { value: 'any', label: 'Any' },
  { value: 'public', label: 'Public' },
  { value: 'member', label: 'Community Members' },
  { value: 'private', label: 'Invite Only' },
];
