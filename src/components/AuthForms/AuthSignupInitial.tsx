import { useState } from 'react';
import { toHashHref } from '@src/common-libs/helpers';
import { signupInitial } from '@src/data';
import './auth-signup-initial.css';

type AuthSignupInitialProps = {
  loginHref: string;
  onSuccess: (email: string) => void | Promise<void>;
};

export function AuthSignupInitial({ loginHref, onSuccess }: AuthSignupInitialProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await signupInitial(email);
      await onSuccess(email.trim());
    } catch {
      setIsLoading(false);
      setError('Something went wrong. Please try again.');
    }
  };

  const handleLoginClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isLoading) event.preventDefault();
  };

  return (
    <div className="auth-form__panel">
      <form className="auth-form__form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          className="auth-form__input"
          placeholder="email..."
          value={email}
          onChange={event => setEmail(event.target.value)}
          disabled={isLoading}
          required
        />
        <button
          type="submit"
          className={[
            'auth-form__submit',
            isLoading && 'auth-form__submit--loading',
          ].filter(Boolean).join(' ')}
          disabled={isLoading}
        >
          Continue
        </button>
        {error && <p className="auth-form__error">{error}</p>}
      </form>
      <div className="auth-form__cross-link-label">
        <div className="auth-form__divider" />
        Already have an account?{' '}
        <a
          href={toHashHref(loginHref)}
          className={[
            'auth-form__cross-link',
            isLoading && 'auth-form__cross-link--disabled',
          ].filter(Boolean).join(' ')}
          onClick={handleLoginClick}
        >
          Login
        </a>
      </div>
    </div>
  );
}
