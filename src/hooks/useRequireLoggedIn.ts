import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import type { AuthIntent } from '@src/common-libs/types';
import { useSession } from '@src/providers/SessionProvider';

export function useRequireLoggedIn() {
  const { pathname, search } = useLocation();
  const { isLoggedIn, openSignupGate } = useSession();

  const requireLoggedIn = useCallback(async (intent?: AuthIntent) => {
    if (isLoggedIn) return true;

    openSignupGate({ from: `${pathname}${search}`, intent });
    return false;
  }, [isLoggedIn, openSignupGate, pathname, search]);

  return {
    requireLoggedIn,
  };
}
