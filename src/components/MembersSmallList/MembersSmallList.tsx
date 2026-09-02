import { MemberSmallItem, type MemberSmallItemProps } from './MemberSmallItem';
import './members-small-list.css';

type MembersSmallListProps = {
  members: MemberSmallItemProps[];
};

export function MembersSmallList({ members }: MembersSmallListProps) {
  return (
    <div className="members-small-list">
      {members.map(member => (
        <MemberSmallItem key={member.id} {...member} />
      ))}
    </div>
  );
}
