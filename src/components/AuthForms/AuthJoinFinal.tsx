import { useState } from 'react';
import { signupFinal } from '@src/data';
import { useSession } from '@src/providers/SessionProvider';
import { getMadridSinceOptions } from './data/madridSinceOptions';
import { livingNearOptions } from './data/livingNearOptions';
import { SearchSelect } from '../inputs/SearchSelect/SearchSelect';
import './auth-join-final.css';

const madridSinceOptions = getMadridSinceOptions();

type JoinFinalStatus = 'idle' | 'loading';

type AuthJoinFinalProps = {
  onSuccess: () => void | Promise<void>;
};

export function AuthJoinFinal({ onSuccess }: AuthJoinFinalProps) {
  const { refreshSession } = useSession();
  const [passwordError, setPasswordError] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<JoinFinalStatus>('idle');
  const [madridSince, setMadridSince] = useState('');
  const [homeArea, setHomeArea] = useState('');

  const isLoading = status === 'loading';

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError('');
    setError('');

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get('firstName') ?? '');
    const lastName = String(formData.get('lastName') ?? '');
    const password = String(formData.get('password') ?? '');
    const passwordConfirmation = String(formData.get('passwordConfirmation') ?? '');

    if (password !== passwordConfirmation) {
      setPasswordError('Passwords do not match.');
      return;
    }

    if (!madridSince || !homeArea) {
      return;
    }

    setStatus('loading');

    try {
      await signupFinal({
        firstName,
        lastName,
        password,
        madridSince,
        homeArea,
      });
      await refreshSession();
      await onSuccess();
    } catch {
      setStatus('idle');
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="auth-form__panel">
      <form className="auth-join-final__form" onSubmit={handleSubmit}>
      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="auth-join-first-name">
          Hi, my name is
          <span className="auth-form__label-required"> *</span>
        </label>
        <div className="auth-join-final__input-row">
          <input
            id="auth-join-first-name"
            name="firstName"
            type="text"
            className="auth-join-final__input"
            placeholder="First name..."
            required
          />
          <input
            id="auth-join-last-name"
            name="lastName"
            type="text"
            className="auth-join-final__input"
            placeholder="Last name..."
            required
          />
        </div>
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="auth-join-password">
          Password
          <span className="auth-form__label-required"> *</span>
        </label>
        <div className="auth-join-final__input-row">
          <input
            id="auth-join-password"
            name="password"
            type="password"
            className="auth-join-final__input"
            placeholder="1 character minimum..."
            required
          />
          <input
            id="auth-join-password-repeat"
            name="passwordConfirmation"
            type="password"
            className="auth-join-final__input"
            placeholder="Repeat password..."
            required
          />
        </div>
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="auth-join-madrid-since">
          I've been in Madrid since
          <span className="auth-form__label-required"> *</span>
        </label>
        <SearchSelect
          id="auth-join-madrid-since"
          placeholder="Select year..."
          options={madridSinceOptions}
          value={madridSince}
          onChange={setMadridSince}
        />
      </div>

      <div className="auth-form__field">
        <label className="auth-form__label" htmlFor="auth-join-home-area">
          I'm living near
          <span className="auth-form__label-required"> *</span>
        </label>
        <SearchSelect
          id="auth-join-home-area"
          placeholder="Select Madrid neighbourhood..."
          options={livingNearOptions}
          value={homeArea}
          onChange={setHomeArea}
        />
      </div>

      {passwordError && (
        <p className="auth-form__error">{passwordError}</p>
      )}

      {error && (
        <p className="auth-form__error">{error}</p>
      )}

      <button
        type="submit"
        className={[
          'auth-form__submit',
          isLoading && 'auth-form__submit--loading',
        ].filter(Boolean).join(' ')}
        disabled={isLoading}
      >
        Create My Account
      </button>
    </form>
    </div>
  );
}
