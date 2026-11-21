import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getAuthContextSubtitle,
  getPathWithQuery,
  getSafeRedirectPath,
} from '@src/common-libs/helpers';
import { AuthLogin, PageLayout } from '@src/components';
import { useSession } from '@src/providers/SessionProvider';
import { AuthPage } from './AuthPage';
import { getAuthSuccessRedirect } from './helpers/getAuthSuccessRedirect';

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshSession } = useSession();
  const fromPath = getSafeRedirectPath(searchParams.get('from') ?? undefined);
  const intent = searchParams.get('intent') ?? undefined;
  const joinHref = getPathWithQuery('/join-ui', {
    from: fromPath || undefined,
    intent,
  });
  const resetHref = getPathWithQuery('/reset-password-ui', {
    from: fromPath || undefined,
    intent,
  });
  const returnPath = getAuthSuccessRedirect(searchParams);
  const authContextSubtitle = getAuthContextSubtitle({
    intent,
    fromPath,
    isSignIn: true,
  });

  return (
    <PageLayout hasStaticHeader>
      <AuthPage>
        <div className="width-container">
          <div className="auth-page__heading">
            <h1 className="auth-page__title">Welcome back</h1>
            {authContextSubtitle && (
              <p className="auth-page__subtitle">{authContextSubtitle}</p>
            )}
          </div>
          <AuthLogin
            joinHref={joinHref}
            resetHref={resetHref}
            onComplete={handleComplete}
          />
        </div>
      </AuthPage>
    </PageLayout>
  );

  async function handleComplete() {
    await refreshSession();
    navigate(returnPath, { replace: true });
  }
}
