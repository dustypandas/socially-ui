import { useState, type ReactNode } from 'react';
import { AuthJoinFinal } from './AuthJoinFinal';
import { AuthJoinInitial } from './AuthJoinInitial';
import { AuthJoinVerify } from './AuthJoinVerify';
import './auth-forms.css';

const SWITCH_ANIMATION_MS = 600;

export type JoinStep = 'initial' | 'verify' | 'final';

type AuthJoinAllStepsProps = {
  loginHref: string;
  authContextSubtitle: string;
  initialEmail?: string;
  initialStep?: JoinStep;
  onComplete: () => void | Promise<void>;
};

export function AuthJoinAllSteps({
  loginHref,
  authContextSubtitle,
  initialEmail = '',
  initialStep,
  onComplete,
}: AuthJoinAllStepsProps) {
  const [joinStep, setJoinStep] = useState<JoinStep>(
    initialStep ?? (initialEmail ? 'verify' : 'initial'),
  );
  const [email, setEmail] = useState(initialEmail);
  const [isSwitching, setIsSwitching] = useState(false);

  const goToStep = (nextStep: JoinStep) => {
    if (isSwitching || nextStep === joinStep) return;

    setIsSwitching(true);
    setJoinStep(nextStep);
    window.setTimeout(() => setIsSwitching(false), SWITCH_ANIMATION_MS);
  };

  let stepPanel: ReactNode;
  switch (joinStep) {
    case 'initial':
      stepPanel = (
        <AuthJoinInitial
          loginHref={loginHref}
          onSuccess={async (submittedEmail) => {
            setEmail(submittedEmail);
            goToStep('verify');
          }}
        />
      );
      break;
    case 'verify':
      stepPanel = (
        <AuthJoinVerify
          email={email}
          onBack={() => goToStep('initial')}
          onSuccess={() => goToStep('final')}
        />
      );
      break;
    case 'final':
      stepPanel = (
        <AuthJoinFinal onSuccess={onComplete} />
      );
      break;
  }

  const title = joinStep === 'final'
    ? <>Bienvenidx <span className="text--full-color">🙂</span> Last Step!</>
    : 'Bienvenidx, let\'s get started!';

  return (
    <>
      <div className="auth-page__heading">
        <h1 className="auth-page__title">{title}</h1>
        {authContextSubtitle && (
          <p className="auth-page__subtitle">{authContextSubtitle}</p>
        )}
      </div>
      {isSwitching
        ? <div className="auth-page--entering">{stepPanel}</div>
        : stepPanel}
    </>
  );
}
