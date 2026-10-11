import type { InterestBasic } from '@src/common-libs/types';
import './interests-grid.css';

type InterestsGridProps = {
  popularInterests: InterestBasic[];
};

export function InterestsGrid({ popularInterests }: InterestsGridProps) {
  return (
    <ul className="interests-grid">
      {popularInterests.map(interest => (
        <li key={interest.label} className="interests-grid__item">
          <a href="#/one-interest-ui" className="interests-grid__link">
            #{interest.label} ({interest.followersCount})
          </a>
        </li>
      ))}
    </ul>
  );
}
