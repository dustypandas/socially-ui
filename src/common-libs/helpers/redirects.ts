import { AUTH_INTENTS } from '../types/primitives.ts';

export function getPathWithQuery(
  pathname: string,
  queryParams?: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams();
  Object.entries(queryParams ?? {}).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

// mockup app uses HashRouter only reads the hash.
// vite can handle mock url router, but not the compiled version deployed into github pages.
export function toHashHref(path: string): string {
  if (path.startsWith('#')) return path;
  return `#${path.startsWith('/') ? path : `/${path}`}`;
}

export function getSafeRedirectPath(fromPath?: string): string {
  if (fromPath && fromPath.startsWith('/') && !fromPath.startsWith('//')) return fromPath;
  return '';
}

export function getReturnPath(fromPath?: string, intent?: string): string {
  if (!fromPath) return '/';
  if (!intent) return fromPath;

  const queryIndex = fromPath.indexOf('?');
  const pathname = queryIndex >= 0 ? fromPath.slice(0, queryIndex) : fromPath;
  const prevQuery = queryIndex >= 0 ? fromPath.slice(queryIndex + 1) : '';
  const params = new URLSearchParams(prevQuery);
  params.set('intent', intent);

  const newQuery = params.toString();
  return newQuery ? `${pathname}?${newQuery}` : pathname;
}

export function getJoinCommunityContextSubtitle(intent?: string): string {
  switch (intent) {
    case AUTH_INTENTS.communityMoreEvents:
      return 'see more events';
    case AUTH_INTENTS.communityViewMembers:
      return 'see other members';
    case AUTH_INTENTS.communityMoreReviews:
      return 'see more reviews';
    case AUTH_INTENTS.eventAttend:
      return 'attend this event';
    case AUTH_INTENTS.eventViewAttendees:
      return 'see attendees';
    case AUTH_INTENTS.eventMoreReviews:
      return 'see more reviews';
    default:
      return 'continue';
  }
}

export function getAuthContextSubtitle({
  intent,
  fromPath,
  isSignIn,
}: {
  intent?: string;
  fromPath?: string;
  isSignIn?: boolean;
} = {}): string {
  const action = isSignIn ? 'Sign in' : 'Sign up';
  const name = getNameFromReturnPath(fromPath);

  switch (intent) {
    case AUTH_INTENTS.communityJoin:
      return name ? `${action} to join ${name}` : `${action} to join this community`;
    case AUTH_INTENTS.communityMoreEvents:
    case AUTH_INTENTS.communityMoreReviews:
    case AUTH_INTENTS.communityViewEvents:
    case AUTH_INTENTS.communityViewMembers:
      return name ? `${action} to explore ${name}` : `${action} to explore this community`;
    case AUTH_INTENTS.eventAttend:
      return name ? `${action} to attend ${name}` : `${action} to attend this event`;
    case AUTH_INTENTS.eventViewAttendees:
    case AUTH_INTENTS.eventMoreReviews:
      return name ? `${action} to explore ${name}` : `${action} to explore this event`;
    case AUTH_INTENTS.interestSuggestActivity:
      return `${action} to suggest an activity`;
    case AUTH_INTENTS.interestCreateCommunity:
      return `${action} to create a community`;
    default:
      return getSafeRedirectPath(fromPath) ? `${action} to continue` : '';
  }
}

function getNameFromReturnPath(fromPath?: string): string | undefined {
  if (!fromPath) return undefined;
  const path = fromPath.split(/[?#]/)[0];
  const [, slug] = path.split('/').filter(Boolean);

  if (!slug || slug === 'new') return undefined;

  try {
    const name = decodeURIComponent(slug)
      .split('-')
      .filter(Boolean)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    return name || undefined;
  } catch {
    return undefined;
  }
}
