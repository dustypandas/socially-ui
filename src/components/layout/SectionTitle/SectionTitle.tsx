import './section-title.css';
import { ExploreLinkProps, SectionExploreLink } from './SectionExploreLink';

type SectionTitleProps = {
  title: string;
  exploreLink?: ExploreLinkProps;
};

export function SectionTitle({
  title,
  exploreLink,
}: SectionTitleProps) {
  const shouldShowExploreLink = !!exploreLink?.href || !!exploreLink?.onClick;

  return (
    <div className="section-title">
      <h2 className="section-title__title">{title}</h2>
      {shouldShowExploreLink && (
        <SectionExploreLink {...exploreLink} />
      )}
    </div>
  );
}
