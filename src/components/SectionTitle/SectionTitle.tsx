import type { MouseEvent } from 'react';
import './section-title.css';

type ExploreLinkProps = {
  labelHtml?: string;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type SectionExploreLinkProps = ExploreLinkProps & {
  variant?: 'inline' | 'footer';
};

export function SectionExploreLink({
  href = '#',
  labelHtml = 'more&thinsp;→',
  variant = 'inline',
  onClick,
}: SectionExploreLinkProps) {
  return (
    <a
      href={href}
      className={[
        'section-title__explore-link',
        `section-title__explore-link--${variant}`,
      ].join(' ')}
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: labelHtml }}
    />
  );
}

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
