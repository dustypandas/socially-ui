import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import IconUser from '@src/assets/icon-user-outline.svg?react';
import { smoothScrollToSection } from '@src/helpers/smoothScroll';
import { useSession } from '@src/providers/SessionProvider';
import './layout-header.css';

export type LayoutHeaderVariant = 'loggedOut' | 'loggedIn' | 'auth';

type HeaderNavLink = {
  label: string;
  href: string;
};

const mainNavLinks: HeaderNavLink[] = [
  { label: 'Events', href: '#/events-ui' },
  { label: 'Communities', href: '#/communities-ui' },
];

const MOBILE_BREAKPOINT_PX = 480;

type LayoutHeaderProps = {
  isHomePage?: boolean;
  variant?: LayoutHeaderVariant;
};

export function LayoutHeader({
  isHomePage = false,
  variant = 'loggedOut',
}: LayoutHeaderProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout, sessionUser } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLoggedOut = variant === 'loggedOut';
  const isLoggedIn = variant === 'loggedIn';
  const profileHref = sessionUser ? `#/members/${sessionUser.slug}` : '#/one-member-ui';

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX}px)`);

    const handleViewportChange = () => {
      if (!mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    closeMenu();
    await logout();
    if (pathname === '/home-ui') {
      navigate('/landing-ui');
    }
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHomePage) {
      event.preventDefault();
      smoothScrollToSection('home-top');
    }
  };

  return (
    <header className={[
      'layout-header',
      isMenuOpen && 'layout-header--menu-open',
    ].filter(Boolean).join(' ')}>
      <div className="layout-header__container width-container">
        <a
          href={isLoggedIn ? '#/home-ui' : '#/landing-ui'}
          className="layout-header__logo-link"
          onClick={handleLogoClick}
        >
          <img
            className="layout-header__logo"
            src="../../../assets/logo-socially.png"
            alt="socially madrid"
          />
        </a>
        <div className="layout-header__right">
          <button
            type="button"
            className="layout-header__menu-toggle"
            onClick={() => setIsMenuOpen(open => !open)}
          >
            <span className="layout-header__menu-icon" />
          </button>
          <nav id="layout-header-nav" className="layout-header__nav">
            {mainNavLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="layout-header__nav-link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            {isLoggedOut && (
              <a
                href="#/signup-ui"
                className="layout-header__join-link"
                onClick={closeMenu}
              >
                Join us
              </a>
            )}
            {isLoggedIn && (
              <button
                type="button"
                className="layout-header__nav-link layout-header__nav-link--button"
                onClick={handleLogout}
              >
                Log out
              </button>
            )}
          </nav>
          {isLoggedIn && (
            <a href={profileHref} className="layout-header__profile" onClick={closeMenu}>
              <IconUser className="layout-header__profile-icon" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
