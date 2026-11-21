import { useNavigate, useSearchParams } from 'react-router-dom';
import { getPathWithQuery, getSafeRedirectPath } from '@src/common-libs/helpers';
import { PageLayout } from '@src/components';
import { AuthPage } from './AuthPage';
import {
  AuthResetPasswordAllSteps,
  type ResetPasswordStep,
} from './components/AuthResetPasswordAllSteps';

type ResetPasswordPageProps = {
  initialStep?: ResetPasswordStep;
};

export function ResetPasswordPage({ initialStep }: ResetPasswordPageProps = {}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fromPath = getSafeRedirectPath(searchParams.get('from') ?? undefined);
  const intent = searchParams.get('intent') ?? undefined;
  const loginHref = getPathWithQuery('/login-ui', {
    from: fromPath || undefined,
    intent,
  });

  return (
    <PageLayout hasStaticHeader>
      <AuthPage>
        <div className="width-container">
          <div className="auth-page__heading">
            <h1 className="auth-page__title">Reset my password</h1>
          </div>
          <AuthResetPasswordAllSteps
            loginHref={loginHref}
            initialStep={initialStep}
            onComplete={() => {
              navigate(loginHref);
            }}
          />
        </div>
      </AuthPage>
    </PageLayout>
  );
}
