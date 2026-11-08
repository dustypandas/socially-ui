import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getAuthContextSubtitle,
  getPathWithQuery,
  getSafeRedirectPath,
} from '@src/common-libs/helpers';
import { AuthJoinAllSteps, PageLayout, type JoinStep } from '@src/components';
import { useSession } from '@src/providers/SessionProvider';
import { getAuthSuccessRedirect } from './helpers/getAuthSuccessRedirect';
import { clearPendingJoin, takePendingJoinEmail } from './helpers/pendingJoin';
import './auth-page.css';

type JoinPageProps = {
  initialStep?: JoinStep;
};

export function JoinPage({ initialStep }: JoinPageProps = {}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshSession } = useSession();
  const fromPath = getSafeRedirectPath(searchParams.get('from') ?? undefined);
  const intent = searchParams.get('intent') ?? undefined;
  const hasPendingJoin = !initialStep && searchParams.get('step') === 'verify';
  const [initialJoinData] = useState(() => ({
    email: hasPendingJoin ? takePendingJoinEmail() : '',
  }));
  const loginHref = getPathWithQuery('/login-ui', {
    from: fromPath || undefined,
    intent,
  });
  const returnPath = getAuthSuccessRedirect(searchParams);
  const authContextSubtitle = getAuthContextSubtitle({ intent, fromPath });

  const resolvedStep: JoinStep = initialStep
    ?? (initialJoinData.email ? 'verify' : 'initial');

  return (
    <PageLayout hasStaticHeader>
      <section className="auth-page">
        <div className="width-container">
          <AuthJoinAllSteps
            loginHref={loginHref}
            authContextSubtitle={authContextSubtitle}
            initialEmail={initialJoinData.email}
            initialStep={resolvedStep}
            onComplete={handleComplete}
          />
        </div>
      </section>
    </PageLayout>
  );

  async function handleComplete() {
    clearPendingJoin();
    await refreshSession();
    navigate(returnPath, { replace: true });
  }
}
