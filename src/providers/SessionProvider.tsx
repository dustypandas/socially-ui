import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuthContextSubtitle, getPathWithQuery } from '@src/common-libs/helpers';
import { AuthJoinInitial } from '@src/components/AuthForms/AuthJoinInitial';
import { Overlay } from '@src/components/Overlay/Overlay';
import {
  getSessionUser,
  logoutSession,
  seedSession,
  type SessionSeed,
} from '@src/data';
import type { MemberProfile } from '@src/common-libs/types';
import { savePendingJoin } from '@src/pages/AuthPages/helpers/pendingJoin';

export type JoinGateParams = {
  from: string;
  intent?: string;
};

type SessionContextValue = {
  sessionUser: MemberProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  openJoinGate: (gate: JoinGateParams) => void;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
};

const AUTH_PATHS = new Set([
  '/login-ui',
  '/join-ui',
  '/join-verify-ui',
  '/join-final-ui',
  '/reset-password-ui',
  '/reset-password-final-ui',
]);

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pathnameRef = useRef(pathname);
  const [sessionUser, setSessionUser] = useState<MemberProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [joinGate, setJoinGate] = useState<JoinGateParams | null>(null);
  const [isJoinGateOpen, setIsJoinGateOpen] = useState(false);
  const [joinFormKey, setJoinFormKey] = useState(0);
  const isLoggedIn = sessionUser !== null;
  const isAuthPage = AUTH_PATHS.has(pathname);

  useEffect(() => {
    let cancelled = false;

    getSessionUser().then(user => {
      if (!cancelled) {
        setSessionUser(user);
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Close the join overlay when navigation changes the path.
  useEffect(() => {
    if (pathnameRef.current === pathname) return;
    pathnameRef.current = pathname;
    setIsJoinGateOpen(false);
  }, [pathname]);

  if ((isLoggedIn || isAuthPage) && isJoinGateOpen) {
    setIsJoinGateOpen(false);
  }

  const value = useMemo((): SessionContextValue => ({
    sessionUser,
    isLoggedIn,
    isLoading,
    openJoinGate,
    refreshSession,
    logout,
    // These close over setState and are new each render. Leave them out so this
    // value stays put until the session or the gate changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [sessionUser, isLoggedIn, isLoading]);

  const joinSubtitle = joinGate
    ? getAuthContextSubtitle({ fromPath: joinGate.from, intent: joinGate.intent })
    : '';
  const loginHref = joinGate
    ? getPathWithQuery('/login-ui', { from: joinGate.from, intent: joinGate.intent })
    : '/login-ui';

  return (
    <SessionContext.Provider value={value}>
      {children}
      {!isLoggedIn && !isAuthPage && (
        <Overlay
          isOpen={isJoinGateOpen}
          onClose={closeJoinGate}
          title="Members Only"
        >
          {joinSubtitle && <p className="overlay__subtitle">{joinSubtitle}</p>}
          {joinGate && (
            <AuthJoinInitial
              key={joinFormKey}
              loginHref={loginHref}
              onSuccess={handleEmailSuccess}
            />
          )}
        </Overlay>
      )}
    </SessionContext.Provider>
  );

  async function refreshSession() {
    const user = await getSessionUser();
    setSessionUser(user);
    setIsLoading(false);
  }

  async function logout() {
    await logoutSession();
    await refreshSession();
  }

  function openJoinGate(gate: JoinGateParams) {
    setJoinGate(gate);
    setJoinFormKey(key => key + 1);
    setIsJoinGateOpen(true);
  }

  function closeJoinGate() {
    setIsJoinGateOpen(false);
  }

  async function handleEmailSuccess(email: string) {
    if (!joinGate) return;

    savePendingJoin(email);
    setIsJoinGateOpen(false);
    navigate(getPathWithQuery('/join-ui', {
      from: joinGate.from,
      intent: joinGate.intent,
      step: 'verify',
    }));
  }
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}

// shouldSkip is true if loading page on callback from login or signup (instead of initial)
export function useSessionSeed(seed: SessionSeed, shouldSkip?: boolean): void {
  const { refreshSession } = useSession();
  const seededRef = useRef<SessionSeed | null>(null);

  useLayoutEffect(() => {
    if (shouldSkip || seededRef.current === seed) return;

    seededRef.current = seed;
    seedSession(seed);
    void refreshSession();
  }, [seed, shouldSkip, refreshSession]);
}
