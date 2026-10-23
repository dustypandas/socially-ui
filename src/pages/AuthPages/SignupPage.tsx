import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getAuthContextSubtitle,
  getPathWithQuery,
  getSafeRedirectPath,
} from '@src/common-libs/helpers';
import { AuthSignupAllSteps, PageLayout, type SignupStep } from '@src/components';
import { useSession } from '@src/providers/SessionProvider';
import { getAuthSuccessRedirect } from './helpers/getAuthSuccessRedirect';
import { clearPendingSignup, takePendingSignupEmail } from './helpers/pendingSignup';
import './auth-page.css';

type SignupPageProps = {
  initialStep?: SignupStep;
};

export function SignupPage({ initialStep }: SignupPageProps = {}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshSession } = useSession();
  const fromPath = getSafeRedirectPath(searchParams.get('from') ?? undefined);
  const intent = searchParams.get('intent') ?? undefined;
  const hasPendingSignup = !initialStep && searchParams.get('step') === 'verify';
  const [initialSignupData] = useState(() => ({
    email: hasPendingSignup ? takePendingSignupEmail() : '',
  }));
  const loginHref = getPathWithQuery('/login-ui', {
    from: fromPath || undefined,
    intent,
  });
  const returnPath = getAuthSuccessRedirect(searchParams);
  const authContextSubtitle = getAuthContextSubtitle({ intent, fromPath });

  const resolvedStep: SignupStep = initialStep
    ?? (initialSignupData.email ? 'verify' : 'initial');

  return (
    <PageLayout hasStaticHeader>
      <section className="auth-page">
        <div className="width-container">
          <AuthSignupAllSteps
            loginHref={loginHref}
            authContextSubtitle={authContextSubtitle}
            initialEmail={initialSignupData.email}
            initialStep={resolvedStep}
            onComplete={handleComplete}
          />
        </div>
      </section>
    </PageLayout>
  );

  async function handleComplete() {
    clearPendingSignup();
    await refreshSession();
    navigate(returnPath, { replace: true });
  }
}
