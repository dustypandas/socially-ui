const PENDING_JOIN_STORAGE_KEY = 'socially-ui.pending-join';
const PENDING_JOIN_MAX_AGE_MS = 30 * 60 * 1000;

export type PendingJoinData = {
  email: string;
};

type StoredPendingJoinData = PendingJoinData & {
  createdAt: number;
};

export function savePendingJoin(email: string): void {
  const pendingJoinData: StoredPendingJoinData = {
    email: email.trim(),
    createdAt: Date.now(),
  };

  try {
    window.sessionStorage.setItem(
      PENDING_JOIN_STORAGE_KEY,
      JSON.stringify(pendingJoinData),
    );
  } catch {
    // The active flow still works until the page is refreshed.
  }
}

export function readPendingJoin(): PendingJoinData | null {
  try {
    const storedValue = window.sessionStorage.getItem(PENDING_JOIN_STORAGE_KEY);
    if (!storedValue) return null;

    const pendingJoinData = JSON.parse(storedValue) as Partial<StoredPendingJoinData>;
    const email = pendingJoinData.email?.trim();
    const createdAt = pendingJoinData.createdAt ?? 0;

    if (!email || Date.now() - createdAt > PENDING_JOIN_MAX_AGE_MS) {
      clearPendingJoin();
      return null;
    }

    return { email };
  } catch {
    clearPendingJoin();
    return null;
  }
}

export function clearPendingJoin(): void {
  try {
    window.sessionStorage.removeItem(PENDING_JOIN_STORAGE_KEY);
  } catch {
    // Storage may be unavailable, and there is nothing else to clear.
  }
}

// Strict Mode runs a state initializer twice and keeps the second result.
// The first call consumes storage; the second replays that email. The slot
// is dropped after this turn so a later visit does not reuse it.
let replayEmail: string | null = null;

export function takePendingJoinEmail(): string {
  const pendingJoinData = readPendingJoin();
  if (pendingJoinData) {
    clearPendingJoin();
    replayEmail = pendingJoinData.email;
    queueMicrotask(() => {
      replayEmail = null;
    });
    return pendingJoinData.email;
  }

  return replayEmail ?? '';
}
