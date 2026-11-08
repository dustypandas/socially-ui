import type { MouseEvent } from 'react';
import './load-more-link.css';

type LoadMoreLinkProps = {
  labelHtml?: string;
  onClick: () => void;
};

export function LoadMoreLink({
  onClick,
  labelHtml = 'load more&nbsp;<span class="load-more-link__icon">⌄</span>',
}: LoadMoreLinkProps) {
  return (
    <a
      href="#"
      className="load-more-link"
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: labelHtml }}
    />
  );

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    onClick();
  }
}
