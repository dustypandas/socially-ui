import './home-nav.css';

export type HomeNavItem = {
  id: string;
  label: string;
  unseenCount?: number;
};

type HomeNavProps = {
  firstName: string;
  navItems: HomeNavItem[];
  activeSectionId: string;
  onNavigate: (sectionId: string) => void;
};

export function HomeNav({
  firstName,
  navItems,
  activeSectionId,
  onNavigate,
}: HomeNavProps) {
  return (
    <nav className="home-nav">
      <p className="home-nav__welcome">
        Welcome, {firstName}
      </p>
      <ul className="home-nav__list">
        {navItems.map(item => (
          <li key={item.id} className="home-nav__item">
            <a
              href={`#${item.id}`}
              className={[
                'home-nav__link',
                activeSectionId === item.id && 'home-nav__link--active',
                !!item.unseenCount && 'home-nav__link--unseen',
              ].filter(Boolean).join(' ')}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.id);
              }}
            >
              <span className="home-nav__link-label">{item.label}</span>
              {!!item.unseenCount && (
                <span className="badge-num">{item.unseenCount}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
