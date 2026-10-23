import { useState, type ReactNode } from 'react';
import '../../../components/AuthForms/auth-forms.css';
import { AuthResetPasswordFinal } from './AuthResetPasswordFinal';
import { AuthResetPasswordInitial } from './AuthResetPasswordInitial';

const SWITCH_ANIMATION_MS = 600;

export type ResetPasswordStep = 'initial' | 'final';

type AuthResetPasswordAllStepsProps = {
  loginHref: string;
  onComplete: () => void | Promise<void>;
  initialStep?: ResetPasswordStep;
};

export function AuthResetPasswordAllSteps({
  loginHref,
  onComplete,
  initialStep = 'initial',
}: AuthResetPasswordAllStepsProps) {
  const [step, setStep] = useState<ResetPasswordStep>(initialStep);
  const [email, setEmail] = useState('');
  const [isSwitching, setIsSwitching] = useState(false);

  const goToStep = (next: ResetPasswordStep) => {
    if (isSwitching || next === step) return;

    setIsSwitching(true);
    setStep(next);
    window.setTimeout(() => setIsSwitching(false), SWITCH_ANIMATION_MS);
  };

  let stepPanel: ReactNode;
  switch (step) {
    case 'initial':
      stepPanel = (
        <AuthResetPasswordInitial
          loginHref={loginHref}
          onSuccess={async (submittedEmail) => {
            setEmail(submittedEmail);
            goToStep('final');
          }}
        />
      );
      break;
    case 'final':
      stepPanel = (
        <AuthResetPasswordFinal
          email={email}
          onBack={() => goToStep('initial')}
          onSuccess={onComplete}
        />
      );
      break;
  }

  return isSwitching
    ? <div className="auth-page--entering">{stepPanel}</div>
    : stepPanel;
}
