import { useEffect, useState, type ReactNode } from 'react';
import '@src/components/AuthForms/auth-forms.css';
import './auth-page.css';

const ENTER_TRANSITION_MS = 600;

// Plays once, when an auth screen mounts. Join and reset step changes keep
// their own wrapper: that run starts on every step change and ignores another
// change until it finishes. Keying this component on the step would also slide
// the first step, which this section already animates on arrival.

type AuthPageProps = {
  children: ReactNode;
};

export function AuthPage({ children }: AuthPageProps) {
  const [isEntering, setIsEntering] = useState(true);

  // Drop the enter class after the opening transition.
  useEffect(() => {
    const timeout = window.setTimeout(() => setIsEntering(false), ENTER_TRANSITION_MS);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <section
      className={[
        'auth-page',
        isEntering && 'auth-page--entering',
      ].filter(Boolean).join(' ')}
    >
      {children}
    </section>
  );
}
