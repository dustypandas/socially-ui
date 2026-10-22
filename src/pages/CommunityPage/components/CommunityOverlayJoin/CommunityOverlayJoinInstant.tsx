import { useEffect, useState } from 'react';
import { getJoinCommunityContextSubtitle } from '@src/common-libs/helpers';
import { joinCommunity } from '@src/data';
import { Overlay } from '@src/components';
import type { CommunityOverlayJoinProps } from './CommunityOverlayJoin';
import './community-overlay-join.css';

export function CommunityOverlayJoinInstant({
  communityId,
  communityName,
  intent,
  isOpen,
  onClose,
  onJoinSuccess,
}: Omit<CommunityOverlayJoinProps, 'hasJoinQuestions' | 'entryConditions' | 'hasCompleted'>) {
  const [isJoining, setIsJoining] = useState(false);

  useEffect(() => {
    if (isOpen) return;

    const timer = window.setTimeout(() => {
      setIsJoining(false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Members only">
      <div className="community-overlay-join__has-completed">
        <p className="community-overlay-join__subtitle">
          {`Join ${communityName} to ${getJoinCommunityContextSubtitle(intent)}?`}
        </p>
        <button
          type="button"
          className={[
            'community-overlay-join__submit',
            isJoining && 'community-overlay-join__submit--loading',
          ].filter(Boolean).join(' ')}
          disabled={isJoining}
          onClick={handleJoin}
        >
          Join
        </button>
      </div>
    </Overlay>
  );

  async function handleJoin() {
    if (isJoining) return;

    setIsJoining(true);

    try {
      const status = await joinCommunity(communityId, []);
      onJoinSuccess?.(status);
      onClose();
    } catch {
      setIsJoining(false);
    }
  }
}
