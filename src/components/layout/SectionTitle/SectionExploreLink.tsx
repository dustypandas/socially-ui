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
  labelHtml = 'more&thinsp;→',
  variant = 'inline',
  onClick,
}: SectionExploreLinkProps) {
  return (
    <a
      href={href}
      className={[
        'section-explore-link',
        `section-explore-link--${variant}`,
      ].join(' ')}
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: labelHtml }}
    />
  );
}
