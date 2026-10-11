import type { InterestBasic } from '@src/common-libs/types';
import { SectionTitle, SectionMoreLink } from '@src/components/SectionTitle/SectionTitle';
import { InterestsGrid } from './InterestsGrid/InterestsGrid';
import './landing-interests.css';

type LandingInterestsProps = {
  popularInterests: InterestBasic[];
};

export function LandingInterests({ popularInterests }: LandingInterestsProps) {
  return (
    <section className="landing-interests" id="landing-interests">
      <div className="width-container">
        <SectionTitle title="Popular Interests" moreHref="#/interests-ui" />
        <InterestsGrid popularInterests={popularInterests} />
        <SectionMoreLink href="#/interests-ui" variant="footer" />
      </div>
    </section>
  );
}
