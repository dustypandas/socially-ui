import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthJoinFinal, PageLayout } from '@src/components';
import { getAuthSuccessRedirect } from './helpers/getAuthSuccessRedirect';
import './auth-page.css';
import './join-final-page.css';

export function JoinFinalPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnPath = getAuthSuccessRedirect(searchParams);

  return (
    <PageLayout hasStaticHeader>
      <section className="join-final-page">
        <div className="width-container join-final-page__content">
          <h1 className="auth-page__title">
            Bienvenidx <span className="text--full-color">🙂</span> Last Step!
          </h1>
          <AuthJoinFinal
            onSuccess={() => {
              navigate(returnPath, { replace: true });
            }}
          />
        </div>
      </section>
    </PageLayout>
  );
}
