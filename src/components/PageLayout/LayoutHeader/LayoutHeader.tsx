import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const isLoggedOut = variant === 'loggedOut';
  const isLoggedIn = variant === 'loggedIn' && sessionUser != null;
  const profileHref = sessionUser ? `#/members/${sessionUser.slug}` : '#/one-member-ui';

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX}px)`);

    function handleViewportChange() {
      if (!mediaQuery.matches) {
        setIsMobileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsAccountMenuOpen(false);
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className={[
      'layout-header',
      isMobileMenuOpen && 'layout-header--menu-open',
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
            onClick={toggleMobileMenu}
          >
            <span className="layout-header__menu-icon" />
          </button>
          <nav id="layout-header-nav" className="layout-header__nav">
            {mainNavLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="layout-header__nav-link"
                onClick={closeMobileMenu}
              >
                {link.label}
              </a>
            ))}
            {isLoggedOut && (
              <a
                href="#/signup-ui"
                className="layout-header__join-link"
                onClick={closeMobileMenu}
              >
                Join us
              </a>
            )}
            {isLoggedIn && (
              <button
                type="button"
                className="layout-header__nav-link layout-header__nav-link--mobile-only layout-header__nav-link--button"
                onClick={handleLogout}
              >
                Log out
              </button>
            )}
          </nav>
          {isLoggedIn && sessionUser && (
            <div className="layout-header__account">
              <a
                href={profileHref}
                className="layout-header__account-button layout-header__account-link-mobile-only"
                onClick={closeMobileMenu}
              >
                {accountAvatar()}
              </a>
              <button
                type="button"
                className="layout-header__account-button layout-header__account-menu-button"
                onClick={toggleAccountMenu}
              >
                {accountAvatar()}
              </button>
              {isAccountMenuOpen && (
                <div className="layout-header__account-menu">
                  <a
                    href={profileHref}
                    className="layout-header__account-item"
                    onClick={closeAccountMenu}
                  >
                    My profile
                  </a>
                  <button
                    type="button"
                    className="layout-header__account-item"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );

  function accountAvatar() {
    if (!sessionUser) return null;
    if (sessionUser.imageUrl) {
      return (
        <img
          className="layout-header__account-photo"
          src={sessionUser.imageUrl}
          alt={sessionUser.label}
        />
      );
    }

    return (
      <span className="layout-header__account-initials">
        {getNameInitials(sessionUser.label)}
      </span>
    );
  }

  function toggleAccountMenu() {
    setIsAccountMenuOpen(isOpen => !isOpen);
    setIsMobileMenuOpen(false);
  }

  function toggleMobileMenu() {
    setIsMobileMenuOpen(isOpen => !isOpen);
    setIsAccountMenuOpen(false);
  }

  function closeAccountMenu() {
    setIsAccountMenuOpen(false);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  function handleLogoClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (isHomePage) {
      event.preventDefault();
      smoothScrollToSection('home-top');
    }
  }

  async function handleLogout() {
    closeAccountMenu();
    closeMobileMenu();
    await logout();
    if (pathname === '/home-ui') {
      navigate('/landing-ui');
    }
  }
}

function getNameInitials(label: string) {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.charAt(0) ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1]?.charAt(0) ?? '' : '';
  return `${first}${last}`.toUpperCase();
}
