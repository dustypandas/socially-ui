import { getReturnPath, getSafeRedirectPath } from '@src/common-libs/helpers';

export function getAuthSuccessRedirect(searchParams: URLSearchParams): string {
  const fromPath = getSafeRedirectPath(searchParams.get('from') ?? undefined);
  if (!fromPath) return '/home-ui';

  const intent = searchParams.get('intent') ?? undefined;
  return getReturnPath(fromPath, intent);
}
