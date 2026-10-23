import { useState, type ReactNode } from 'react';
import { AuthSignupFinal } from './AuthSignupFinal';
import { AuthSignupInitial } from './AuthSignupInitial';
import { AuthSignupVerify } from './AuthSignupVerify';
import './auth-forms.css';

const SWITCH_ANIMATION_MS = 600;

export type SignupStep = 'initial' | 'verify' | 'final';

type AuthSignupAllStepsProps = {
  loginHref: string;
  authContextSubtitle: string;
  initialEmail?: string;
  initialStep?: SignupStep;
  onComplete: () => void | Promise<void>;
};

export function AuthSignupAllSteps({
  loginHref,
  authContextSubtitle,
  initialEmail = '',
  initialStep,
  onComplete,
}: AuthSignupAllStepsProps) {
  const [signupStep, setSignupStep] = useState<SignupStep>(
    initialStep ?? (initialEmail ? 'verify' : 'initial'),
  );
  const [email, setEmail] = useState(initialEmail);
  const [isSwitching, setIsSwitching] = useState(false);

  const goToStep = (nextStep: SignupStep) => {
    if (isSwitching || nextStep === signupStep) return;

    setIsSwitching(true);
    setSignupStep(nextStep);
    window.setTimeout(() => setIsSwitching(false), SWITCH_ANIMATION_MS);
  };

  let stepPanel: ReactNode;
  switch (signupStep) {
    case 'initial':
      stepPanel = (
        <AuthSignupInitial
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
        <AuthSignupVerify
          email={email}
          onBack={() => goToStep('initial')}
          onSuccess={() => goToStep('final')}
        />
      );
      break;
    case 'final':
      stepPanel = (
        <AuthSignupFinal onSuccess={onComplete} />
      );
      break;
  }

  const title = signupStep === 'final'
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
