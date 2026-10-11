import './home-nav.css';

export type HomeNavItem = {
  id: string;
  label: string;
  count?: number;
};

type HomeNavProps = {
  firstName: string;
  items: HomeNavItem[];
  activeSectionId: string;
  onNavigate: (sectionId: string) => void;
};

export function HomeNav({
  firstName,
  items,
  activeSectionId,
  onNavigate,
}: HomeNavProps) {
  return (
    <nav className="home-nav">
      <p className="home-nav__welcome">
        Welcome back, {firstName}
      </p>
      <ul className="home-nav__list">
        {items.map(item => (
          <li key={item.id} className="home-nav__item">
            <a
              href={`#${item.id}`}
              className={[
                'home-nav__link',
                activeSectionId === item.id && 'home-nav__link--active',
              ].filter(Boolean).join(' ')}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.id);
              }}
            >
              <span className="home-nav__link-label">{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className="badge-num">{item.count}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
