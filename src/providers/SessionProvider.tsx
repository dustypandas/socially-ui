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
import {
  getSessionUser,
  logoutSession,
  seedSession,
  type SessionSeed,
} from '@src/data';
import type { MemberProfile } from '@src/common-libs/types';

export type SignupGateParams = {
  from: string;
  intent?: string;
};

type SessionContextValue = {
  sessionUser: MemberProfile | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  signupGate: SignupGateParams | null;
  signupFormKey: number;
  openSignupGate: (gate: SignupGateParams) => void;
  closeSignupGate: () => void;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [sessionUser, setSessionUser] = useState<MemberProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [signupGate, setSignupGate] = useState<SignupGateParams | null>(null);
  const [signupFormKey, setSignupFormKey] = useState(0);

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

  if (sessionUser && signupGate) {
    setSignupGate(null);
  }

  const value = useMemo((): SessionContextValue => ({
    sessionUser,
    isLoggedIn: sessionUser !== null,
    isLoading,
    signupGate,
    signupFormKey,
    openSignupGate,
    closeSignupGate,
    refreshSession,
    logout,
    // These close over setState and are new each render. Leave them out so this
    // value stays put until the session or the gate changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [sessionUser, isLoading, signupGate, signupFormKey]);

  return (
    <SessionContext.Provider value={value}>
      {children}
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

  function openSignupGate(gate: SignupGateParams) {
    setSignupGate(gate);
    setSignupFormKey(key => key + 1);
  }

  function closeSignupGate() {
    setSignupGate(null);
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
