import { MEMBER_PAGE_HREF } from '@src/common-libs/helpers';
import type { MemberAvatar } from '@src/common-libs/types';
import './event-hosts.css';

type EventHostsProps = {
  hosts: MemberAvatar[];
};

export function EventHosts({ hosts }: EventHostsProps) {
  return (
    <section className="event-hosts">
      <h3 className="event-hosts__title">Hosted by</h3>
      <div className="event-hosts__list">
        {hosts.map(host => (
          <a key={host.id} href={MEMBER_PAGE_HREF} className="event-hosts__row" target="_blank">
            <img
              className="event-hosts__img"
              src={host.imageUrl}
            />
            <span className="event-hosts__name">{host.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
