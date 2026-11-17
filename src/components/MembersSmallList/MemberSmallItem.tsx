import type { MemberAvatar } from '@src/common-libs/types';
import './member-small-item.css';

export type MemberSmallItemProps = Omit<MemberAvatar, 'href'> & {
  href?: string;
};

export function MemberSmallItem({ label, imageUrl, href }: MemberSmallItemProps) {
  const content = (
    <>
      <img className="member-small-item__img" src={imageUrl} />
      <span className="member-small-item__name">{label}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="member-small-item member-small-item--link" target="_blank">
        {content}
      </a>
    );
  }

  return (
    <div className="member-small-item">
      {content}
    </div>
  );
}
