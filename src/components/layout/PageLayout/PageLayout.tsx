import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { markRouteLoaded } from '@src/helpers/shouldPlayEntry';
import { useSession } from '@src/providers/SessionProvider';
import { LayoutHeader, type LayoutHeaderVariant } from './LayoutHeader/LayoutHeader';
import { LayoutFooter } from './LayoutFooter/LayoutFooter';
import './page-layout.css';

const AUTH_PATHS = new Set([
  '/login-ui',
  '/join-ui',
  '/join-verify-ui',
  '/join-final-ui',
  '/reset-password-ui',
  '/reset-password-final-ui',
]);

type PageLayoutProps = {
  children?: React.ReactNode;
  hasStaticHeader?: boolean;
};

export function PageLayout({
  children,
  hasStaticHeader = false,
}: PageLayoutProps) {
  const { pathname } = useLocation();
  const { isLoggedIn } = useSession();
  const isAuthPage = AUTH_PATHS.has(pathname)
    || pathname.startsWith('/unsubscribe-digest-ui');
  const headerVariant: LayoutHeaderVariant = isAuthPage
    ? 'auth'
    : isLoggedIn ? 'loggedIn' : 'loggedOut';
  const isHomePage = pathname === '/home-ui';

  // scroll to top whenever new route is loaded
  useEffect(() => {
    window.scrollTo(0, 0);
    markRouteLoaded();
  }, [pathname]);

  return (
    <div className={[
      'page-layout',
      hasStaticHeader && 'layout--has-static-header',
      'antialiased',
    ].filter(Boolean).join(' ')}>
      <LayoutHeader isHomePage={isHomePage} variant={headerVariant} />
      <main className="layout__main">{children}</main>
      <LayoutFooter />
    </div>
  );
}
