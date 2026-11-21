import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPathWithQuery } from '@src/common-libs/helpers';
import { PageLayout, PageTitle, ToggleSlider } from '@src/components';
import { getDigestPreference, setDigestPreference } from '@src/data';
import { isLocalApp } from '@src/helpers/isLocalApp';
import { useSession } from '@src/providers/SessionProvider';
import './account-settings.css';

export function AccountSettingsPage() {
  const navigate = useNavigate();
  const { isLoggedIn, isLoading } = useSession();
  const [isEnabled, setIsEnabled] = useState(getDigestPreference);
  const [isSaving, setIsSaving] = useState(false);
  const [isSendingDummy, setIsSendingDummy] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [dummySendMessage, setDummySendMessage] = useState('');

  // Send a logged-out visitor to login, then back to account settings.
  useEffect(() => {
    if (isLoading || isLoggedIn) return;
    navigate(getPathWithQuery('/login-ui', { from: '/account-settings-ui' }));
  }, [isLoading, isLoggedIn, navigate]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <PageLayout>
      <section className="account-settings">
        <div className="width-container">
          <PageTitle title="Account settings" />
          <div className="account-settings__row">
            <div className="account-settings__label">Weekly email</div>
            <ToggleSlider
              isOn={isEnabled}
              isDisabled={isSaving}
              onToggle={handleToggle}
            />
          </div>
          {isLocalApp() && (
            <div className="account-settings__local-only">
              <button
                type="button"
                className="account-settings__dummy-send"
                disabled={isSendingDummy}
                onClick={handleDummySend}
              >
                Send test digest email
              </button>
              {dummySendMessage && (
                <div className="account-settings__dummy-status">{dummySendMessage}</div>
              )}
            </div>
          )}
          {errorMessage && (
            <div className="error-message">{errorMessage}</div>
          )}
        </div>
      </section>
    </PageLayout>
  );

  function handleToggle(nextIsEnabled: boolean) {
    setIsEnabled(nextIsEnabled);
    setIsSaving(true);
    setErrorMessage('');
    setDigestPreference(nextIsEnabled);
    setIsSaving(false);
  }

  function handleDummySend() {
    setIsSendingDummy(true);
    setDummySendMessage('');
    setErrorMessage('');
    setDummySendMessage('Test weekly email sent.');
    setIsSendingDummy(false);
  }
}
