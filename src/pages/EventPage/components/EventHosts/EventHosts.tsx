import type { MemberAvatar } from '@src/common-libs/types';
import { MembersSmallList } from '@src/components';
import './event-hosts.css';

type EventHostsProps = {
  hosts: MemberAvatar[];
};

export function EventHosts({ hosts }: EventHostsProps) {
  return (
    <section className="event-hosts">
      <h3 className="event-hosts__title">Hosted by</h3>
      <MembersSmallList members={hosts} />
    </section>
  );
}
