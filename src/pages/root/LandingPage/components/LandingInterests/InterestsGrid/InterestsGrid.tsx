import type { InterestBasic } from '@src/common-libs/types';
import './interests-grid.css';

type InterestsGridProps = {
  interests: InterestBasic[];
};

export function InterestsGrid({ interests }: InterestsGridProps) {
  return (
    <ul className="interests-grid">
      {interests.map(interest => (
        <li key={interest.label} className="interests-grid__item">
          <a href="#/one-interest-ui" className="interests-grid__link">
            <span className="interests-grid__label">#{interest.label}</span>
            <span className="interests-grid__count">({interest.followersCount ?? 'New'})</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
