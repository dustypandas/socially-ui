import type { MouseEvent } from 'react';
import './section-explore-link.css';

export type ExploreLinkProps = {
  labelHtml?: string;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type SectionExploreLinkProps = ExploreLinkProps & {
  variant?: 'inline' | 'footer';
};

export function SectionExploreLink({
  href = '#',
  labelHtml = 'more →',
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
