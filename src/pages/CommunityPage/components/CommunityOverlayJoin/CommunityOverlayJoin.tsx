import type { AuthIntent, CommunityJoinConditions } from '@src/common-libs/types';
import { CommunityOverlayJoinInstant } from './CommunityOverlayJoinInstant';
import { CommunityOverlayJoinQuestions } from './CommunityOverlayJoinQuestions';

export type CommunityOverlayJoinProps = {
  communityId: string;
  communityName: string;
  entryConditions?: CommunityJoinConditions;
  intent: AuthIntent;
  isOpen: boolean;
  onClose: () => void;
  onJoinSuccess?: (status: 'member' | 'pending') => void;
  hasJoinQuestions?: boolean;
  hasCompleted?: boolean;
};

export function CommunityOverlayJoin({
  hasJoinQuestions,
  ...props
}: CommunityOverlayJoinProps) {
  return hasJoinQuestions
    ? <CommunityOverlayJoinQuestions {...props} />
    : <CommunityOverlayJoinInstant {...props} />;
}
