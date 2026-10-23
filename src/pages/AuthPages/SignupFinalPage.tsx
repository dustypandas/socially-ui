import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthSignupFinal, PageLayout } from '@src/components';
import { getAuthSuccessRedirect } from './helpers/getAuthSuccessRedirect';
import './auth-page.css';
import './signup-final-page.css';

export function SignupFinalPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnPath = getAuthSuccessRedirect(searchParams);

  return (
    <PageLayout hasStaticHeader>
      <section className="signup-final-page">
        <div className="width-container signup-final-page__content">
          <h1 className="auth-page__title">
            Bienvenidx <span className="text--full-color">🙂</span> Last Step!
          </h1>
          <AuthSignupFinal
            onSuccess={() => {
              navigate(returnPath, { replace: true });
            }}
          />
        </div>
      </section>
    </PageLayout>
  );
}
