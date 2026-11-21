import { useState, type ReactNode } from 'react';
import { getPathWithQuery } from '@src/common-libs/helpers';
import { PageLayout } from '@src/components';
import { getDigestPreference, setDigestPreference } from '@src/data';
import './unsubscribe-digest-page.css';

type UnsubscribeDigestPageProps = {
  isInvalid?: boolean;
};

export function UnsubscribeDigestPage({
  isInvalid = false,
}: UnsubscribeDigestPageProps) {
  const [isEnabled, setIsEnabled] = useState(getDigestPreference);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [comment, setComment] = useState('');
  const loginHref = `#${getPathWithQuery('/login-ui', { from: '/account-settings-ui' })}`;

  if (isInvalid) {
    return (
      <UnsubscribeDigestLayout>
        <div className="unsubscribe-page__message-completed">This unsubscribe link is not valid.</div>
      </UnsubscribeDigestLayout>
    );
  }

  return (
    <UnsubscribeDigestLayout>
      {isEnabled ? (
        <div className="unsubscribe-page__form">
          <div className="unsubscribe-page__message">
            Sorry to see you go!
          </div>
          <div className="unsubscribe-page__message-2">
            As a small local project, we'd really appreciate any feedback for how we can improve?
          </div>
          <textarea
            className="unsubscribe-page__feedback"
            placeholder="Comments..."
            value={comment}
            onChange={event => setComment(event.target.value)}
            rows={2}
          />
          <button
            type="button"
            className="unsubscribe-page__submit"
            disabled={isSaving}
            onClick={handleUnsubscribe}
          >
            Unsubscribe
          </button>
        </div>
      ) : (
        <>
          <div className="unsubscribe-page__message-completed">
            You've been <span className="">unsubscribed</span>.
          </div>
          <a href={loginHref} className="unsubscribe-page__login">
            Sign in
          </a>
        </>
      )}
      {errorMessage && (
        <div className="error-message">{errorMessage}</div>
      )}
    </UnsubscribeDigestLayout>
  );

  function handleUnsubscribe() {
    setIsSaving(true);
    setErrorMessage('');
    setDigestPreference(false);
    setIsEnabled(false);
    setIsSaving(false);
  }
}

function UnsubscribeDigestLayout({ children }: { children: ReactNode }) {
  return (
    <PageLayout hasStaticHeader>
      <section className="unsubscribe-page">
        <div className="width-container">
          <h1 className="unsubscribe-page__title">Unsubscribe from Socially updates</h1>
          {children}
        </div>
      </section>
    </PageLayout>
  );
}
