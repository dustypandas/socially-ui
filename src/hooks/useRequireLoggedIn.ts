import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import type { AuthIntent } from '@src/common-libs/types';
import { useSession } from '@src/providers/SessionProvider';

export function useRequireLoggedIn() {
  const { pathname, search } = useLocation();
  const { isLoggedIn, openJoinGate } = useSession();

  const requireLoggedIn = useCallback(async (intent?: AuthIntent) => {
    if (isLoggedIn) return true;

    openJoinGate({ from: `${pathname}${search}`, intent });
    return false;
  }, [isLoggedIn, openJoinGate, pathname, search]);

  return {
    requireLoggedIn,
  };
}
