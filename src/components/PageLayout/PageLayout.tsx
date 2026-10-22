import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { getAuthContextSubtitle } from '@src/common-libs/helpers';
import { Overlay } from '@src/components/Overlay/Overlay';
import { markRouteLoaded } from '@src/helpers/shouldPlayEntry';
import { useSession } from '@src/providers/SessionProvider';
import { LayoutHeader, type LayoutHeaderVariant } from './LayoutHeader/LayoutHeader';
import { LayoutFooter } from './LayoutFooter/LayoutFooter';
import './page-layout.css';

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
  const { pathname } = useLocation();
  const { isLoggedIn, signupGate, closeSignupGate } = useSession();
  const pathnameRef = useRef(pathname);
  const isAuthPage = pathname === '/login-ui'
    || pathname === '/signup-ui'
    || pathname === '/signup-final-ui'
    || pathname === '/reset-password-ui';
  const headerVariant: LayoutHeaderVariant = isAuthPage
    ? 'auth'
    : isLoggedIn ? 'loggedIn' : 'loggedOut';
  const isHomePage = pathname === '/landing-ui' || pathname === '/home-ui';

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

  const signupSubtitle = signupGate
    ? getAuthContextSubtitle({ fromPath: signupGate.from, intent: signupGate.intent })
    : '';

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
          {signupSubtitle && <p className="layout__signup-gate-subtitle">{signupSubtitle}</p>}
        </Overlay>
      )}
    </div>
  );
}
