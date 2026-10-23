import { useNavigate, useSearchParams } from 'react-router-dom';
import { getPathWithQuery, getSafeRedirectPath } from '@src/common-libs/helpers';
import { PageLayout } from '@src/components';
import {
  AuthResetPasswordAllSteps,
  type ResetPasswordStep,
} from './components/AuthResetPasswordAllSteps';
import './auth-page.css';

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
      <section className="auth-page">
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
      </section>
    </PageLayout>
  );
}
