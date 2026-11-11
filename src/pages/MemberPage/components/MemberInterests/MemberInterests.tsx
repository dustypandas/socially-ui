import type { InterestFollowerRole } from '@src/common-libs/types';
import { SectionTitle } from '@src/components';
import './member-interests.css';

type MemberInterestsProps = {
  interests: InterestFollowerRole[];
};

export function MemberInterests({ interests }: MemberInterestsProps) {
  return (
    <section className="member-interests">
      <SectionTitle title="Following Interests" />
      {interests.length === 0 ? (
        <div className="member-interests__empty">no followed interests</div>
      ) : (
        <ul className="member-interests__grid">
          {interests.map(interest => (
            <li key={interest.label} className="member-interests__item">
              <a href="#/one-interest-ui" className="member-interests__link">
                <span className="member-interests__label">#{interest.label}</span>
              </a>
              {interest.attendedCount && (
                <span className="member-interests__count">
                  {getAttendedLabel(interest.attendedCount)}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function getAttendedLabel(attendedCount: number): string {
  if (!attendedCount) {
    return '';
  }

  if (attendedCount <= 4) {
    return `${attendedCount} attended`;
  }

  if (attendedCount < 10) {
    return '5+ attended';
  }

  if (attendedCount >= 50) {
    return '50+ attended';
  }

  if (attendedCount >= 100) {
    return '100+ attended';
  }

  const bucket = Math.floor(attendedCount / 10) * 10;
  return `${bucket}+ attended`;
}
