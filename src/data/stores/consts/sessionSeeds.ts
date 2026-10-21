import type { SessionSeed } from '../../actions/sessions/login.ts';

export const SESSION_SEEDS = {
  loggedOut: {
    isLoggedIn: false,
  },
  loggedIn: {
    isLoggedIn: true,
  },
  communityMember: {
    isLoggedIn: true,
    communityStatus: 'member',
  },
  communityBanned: {
    isLoggedIn: true,
    communityStatus: 'banned',
  },
  eventAttending: {
    isLoggedIn: true,
    communityStatus: 'member',
    eventStatus: 'attending',
  },
  eventRejected: {
    isLoggedIn: true,
    communityStatus: 'rejected',
    eventStatus: null,
  },
} as const satisfies Record<string, SessionSeed>;
