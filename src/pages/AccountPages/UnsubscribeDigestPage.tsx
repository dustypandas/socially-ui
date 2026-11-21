import { useState } from 'react';
import { getPathWithQuery } from '@src/common-libs/helpers';
import { PageLayout } from '@src/components';
import { getDigestPreference, setDigestPreference } from '@src/data';
import './unsubscribe-digest-page.css';

export function UnsubscribeDigestPage() {
  const [isEnabled, setIsEnabled] = useState(getDigestPreference);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const loginHref = `#${getPathWithQuery('/login-ui', { from: '/account-settings-ui' })}`;

  return (
    <PageLayout hasStaticHeader>
      <section className="unsubscribe-page">
        <div className="width-container">
          <div className="unsubscribe-page__heading">
            <h1 className="unsubscribe-page__title">Weekly email</h1>
            <div className="unsubscribe-page__status">
              {isEnabled ? 'Weekly email is on.' : 'Weekly email is off.'}
            </div>
          </div>
          {isEnabled ? (
            <div className="unsubscribe-page__form">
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
            <div className="unsubscribe-page__reenable">
              <a href={loginHref} className="unsubscribe-page__login">
                Sign in to turn weekly email back on
              </a>
            </div>
          )}
          {errorMessage && (
            <div className="error-message">{errorMessage}</div>
          )}
        </div>
      </section>
    </PageLayout>
  );

  function handleUnsubscribe() {
    setIsSaving(true);
    setErrorMessage('');
    setDigestPreference(false);
    setIsEnabled(false);
    setIsSaving(false);
  }
}
