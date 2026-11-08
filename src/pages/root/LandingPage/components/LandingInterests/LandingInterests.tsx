import type { InterestBasic } from '@src/common-libs/types';
import { SectionExploreLink, SectionTitle } from '@src/components';
import { InterestsGrid } from './InterestsGrid/InterestsGrid';
import './landing-interests.css';

type LandingInterestsProps = {
  interests: InterestBasic[];
};

export function LandingInterests({ interests }: LandingInterestsProps) {
  return (
    <section className="landing-interests" id="landing-interests">
      <div className="width-container">
        <SectionTitle title="Find Your People" exploreLink={{ href: '#/interests-ui' }} />
        <InterestsGrid interests={interests} />
        <SectionExploreLink href="#/interests-ui" variant="footer" />
      </div>
    </section>
  );
}
