import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getAuthContextSubtitle, getPathWithQuery } from '@src/common-libs/helpers';
import { AuthSignupInitial } from '@src/components/AuthForms/AuthSignupInitial';
import { Overlay } from '@src/components/Overlay/Overlay';
import { markRouteLoaded } from '@src/helpers/shouldPlayEntry';
import { savePendingSignup } from '@src/pages/AuthPages/helpers/pendingSignup';
import { useSession, type SignupGateParams } from '@src/providers/SessionProvider';
import { LayoutHeader, type LayoutHeaderVariant } from './LayoutHeader/LayoutHeader';
import { LayoutFooter } from './LayoutFooter/LayoutFooter';
import './page-layout.css';

const AUTH_PATHS = new Set([
  '/login-ui',
  '/signup-ui',
  '/signup-verify-ui',
  '/signup-final-ui',
  '/reset-password-ui',
  '/reset-password-final-ui',
]);

type PageLayoutProps = {
  children?: React.ReactNode;
  isLanding?: boolean;
  shouldShowLandingPageHeader?: boolean;
  shouldShowLandingPageFooter?: boolean;
  hasStaticHeader?: boolean;
};

export function PageLayout({
  children,
  isLanding = false,
  hasStaticHeader = false,
  shouldShowLandingPageHeader,
  shouldShowLandingPageFooter,
}: PageLayoutProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    isLoggedIn,
    signupGate,
    signupFormKey,
    closeSignupGate,
  } = useSession();
  const pathnameRef = useRef(pathname);
  const [shownGate, setShownGate] = useState<SignupGateParams | null>(signupGate);
  const isAuthPage = AUTH_PATHS.has(pathname);
  const headerVariant: LayoutHeaderVariant = isAuthPage
    ? 'auth'
    : isLoggedIn ? 'loggedIn' : 'loggedOut';
  const isHomePage = pathname === '/landing-ui' || pathname === '/home-ui';

  if (signupGate && signupGate !== shownGate) {
    setShownGate(signupGate);
  }

  const gate = signupGate ?? shownGate;

  // scroll to top whenever new route is loaded
  useEffect(() => {
    window.scrollTo(0, 0);
    markRouteLoaded();
  }, [pathname]);

  useEffect(() => {
    if (pathnameRef.current === pathname) return;
    pathnameRef.current = pathname;
    closeSignupGate();
  }, [pathname, closeSignupGate]);

  const signupSubtitle = gate
    ? getAuthContextSubtitle({ fromPath: gate.from, intent: gate.intent })
    : '';
  const loginHref = gate
    ? getPathWithQuery('/login-ui', { from: gate.from, intent: gate.intent })
    : '/login-ui';

  return (
    <div className={[
      'page-layout',
      isLanding && 'layout--is-landing',
      isLanding && shouldShowLandingPageHeader && 'layout--show-landing-page-header',
      isLanding && shouldShowLandingPageFooter && 'layout--show-landing-page-footer',
      hasStaticHeader && 'layout--has-static-header',
      'antialiased',
    ].filter(Boolean).join(' ')}>
      <LayoutHeader isHomePage={isHomePage} variant={headerVariant} />
      {isLanding ? (
        children
      ) : (
        <main className="layout__main">{children}</main>
      )}
      <LayoutFooter />
      {!isLoggedIn && !isAuthPage && (
        <Overlay
          isOpen={signupGate !== null}
          onClose={closeSignupGate}
          title="Members Only"
        >
          {signupSubtitle && <p className="overlay__subtitle">{signupSubtitle}</p>}
          {gate && (
            <AuthSignupInitial
              key={signupFormKey}
              loginHref={loginHref}
              onSuccess={handleEmailSuccess}
            />
          )}
        </Overlay>
      )}
    </div>
  );

  async function handleEmailSuccess(email: string) {
    if (!signupGate) return;

    savePendingSignup(email);
    closeSignupGate();
    navigate(getPathWithQuery('/signup-ui', {
      from: signupGate.from,
      intent: signupGate.intent,
      step: 'verify',
    }));
  }
}
