import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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
  headerVariant?: LayoutHeaderVariant;
};

export function PageLayout({
  children,
  isLanding = false,
  hasStaticHeader = false,
  shouldShowLandingPageHeader,
  shouldShowLandingPageFooter,
  headerVariant,
}: PageLayoutProps) {
  const { pathname } = useLocation();
  const { isLoggedIn } = useSession();
  const resolvedHeaderVariant = headerVariant ?? (isLoggedIn ? 'loggedIn' : 'loggedOut');
  const isHomePage = pathname === '/landing-ui' || pathname === '/home-ui';

  // scroll to top whenever new route is loaded
  useEffect(() => {
    window.scrollTo(0, 0);
    markRouteLoaded();
  }, [pathname]);

  return (
    <div className={[
      'page-layout',
      isLanding && 'layout--is-landing',
      isLanding && shouldShowLandingPageHeader && 'layout--show-landing-page-header',
      isLanding && shouldShowLandingPageFooter && 'layout--show-landing-page-footer',
      hasStaticHeader && 'layout--has-static-header',
      'antialiased',
    ].filter(Boolean).join(' ')}>
      <LayoutHeader isHomePage={isHomePage} variant={resolvedHeaderVariant} />
      {isLanding ? (
        children
      ) : (
        <main className="layout__main">{children}</main>
      )}
      <LayoutFooter />
    </div>
  );
}
