import type { InterestBasic } from '@src/common-libs/types';
import { SectionTitle, SectionMoreLink } from '@src/components/SectionTitle/SectionTitle';
import { InterestsGrid } from './InterestsGrid/InterestsGrid';
import './landing-interests.css';

type LandingInterestsProps = {
  interests: InterestBasic[];
};

export function LandingInterests({ interests }: LandingInterestsProps) {
  return (
    <section className="landing-interests" id="landing-interests">
      <div className="width-container">
        <SectionTitle title="Popular Interests" moreHref="#/interests-ui" />
        <InterestsGrid interests={interests} />
        <SectionMoreLink href="#/interests-ui" variant="footer" />
      </div>
    </section>
  );
}
