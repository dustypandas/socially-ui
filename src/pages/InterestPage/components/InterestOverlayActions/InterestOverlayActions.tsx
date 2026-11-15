import { useEffect, useState } from 'react';
import { Overlay } from '@src/components';
import { unfollowInterest } from '@src/data';
import './interest-overlay-actions.css';

type UnfollowStatus = 'idle' | 'loading';

type InterestOverlayActionsProps = {
  interestLabel: string;
  isOpen: boolean;
  onClose: () => void;
  onUnfollowSuccess?: () => void;
};

export function InterestOverlayActions({
  interestLabel,
  isOpen,
  onClose,
  onUnfollowSuccess,
}: InterestOverlayActionsProps) {
  const [unfollowStatus, setUnfollowStatus] = useState<UnfollowStatus>('idle');
  const isUnfollowing = unfollowStatus === 'loading';

  // Reset the unfollow action after the overlay closes.
  useEffect(() => {
    if (isOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setUnfollowStatus('idle');
    }, 0);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const handleUnfollow = async () => {
    if (isUnfollowing) {
      return;
    }

    setUnfollowStatus('loading');

    try {
      await unfollowInterest(interestLabel);
      onUnfollowSuccess?.();
      onClose();
    } catch {
      setUnfollowStatus('idle');
    }
  };

  return (
    <Overlay
      isOpen={isOpen}
      onClose={onClose}
      title="Following"
      isCloseDisabled={isUnfollowing}
    >
      <div className="interest-overlay-actions__options">
        <button
          type="button"
          className={[
            'interest-overlay-actions__option',
            isUnfollowing && 'interest-overlay-actions__option--loading',
          ].filter(Boolean).join(' ')}
          onClick={handleUnfollow}
          disabled={isUnfollowing}
        >
          Unfollow #{interestLabel}
        </button>
        <div className="interest-overlay-actions__divider" />
        <button
          type="button"
          className="interest-overlay-actions__option"
          onClick={onClose}
          disabled={isUnfollowing}
        >
          Cancel
        </button>
      </div>
    </Overlay>
  );
}
