const PENDING_SIGNUP_STORAGE_KEY = 'socially-ui.pending-signup';
const PENDING_SIGNUP_MAX_AGE_MS = 30 * 60 * 1000;

export type PendingSignupData = {
  email: string;
};

type StoredPendingSignupData = PendingSignupData & {
  createdAt: number;
};

export function savePendingSignup(email: string): void {
  const pendingSignupData: StoredPendingSignupData = {
    email: email.trim(),
    createdAt: Date.now(),
  };

  try {
    window.sessionStorage.setItem(
      PENDING_SIGNUP_STORAGE_KEY,
      JSON.stringify(pendingSignupData),
    );
  } catch {
    // The active flow still works until the page is refreshed.
  }
}

export function readPendingSignup(): PendingSignupData | null {
  try {
    const storedValue = window.sessionStorage.getItem(PENDING_SIGNUP_STORAGE_KEY);
    if (!storedValue) return null;

    const pendingSignupData = JSON.parse(storedValue) as Partial<StoredPendingSignupData>;
    const email = pendingSignupData.email?.trim();
    const createdAt = pendingSignupData.createdAt ?? 0;

    if (!email || Date.now() - createdAt > PENDING_SIGNUP_MAX_AGE_MS) {
      clearPendingSignup();
      return null;
    }

    return { email };
  } catch {
    clearPendingSignup();
    return null;
  }
}

export function clearPendingSignup(): void {
  try {
    window.sessionStorage.removeItem(PENDING_SIGNUP_STORAGE_KEY);
  } catch {
    // Storage may be unavailable, and there is nothing else to clear.
  }
}

// Strict Mode runs a state initializer twice and keeps the second result.
// The first call consumes storage; the second replays that email. The slot
// is dropped after this turn so a later visit does not reuse it.
let replayEmail: string | null = null;

export function takePendingSignupEmail(): string {
  const pendingSignupData = readPendingSignup();
  if (pendingSignupData) {
    clearPendingSignup();
    replayEmail = pendingSignupData.email;
    queueMicrotask(() => {
      replayEmail = null;
    });
    return pendingSignupData.email;
  }

  return replayEmail ?? '';
}
