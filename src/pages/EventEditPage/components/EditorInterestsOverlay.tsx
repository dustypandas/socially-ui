import { useState } from 'react';
import { Overlay } from '@src/components';
import { interests } from '@src/data/stores/dummyData';
import '../../CommunityEditPage/components/editor-organisers-overlay.css';
import './editor-interests-overlay.css';

type EventInterestsOverlayProps = {
  isOpen: boolean;
  selected: string[];
  onClose: () => void;
  onSet: (interests: string[]) => void;
};

export function EventInterestsOverlay({
  isOpen,
  selected,
  onClose,
  onSet,
}: EventInterestsOverlayProps) {
  const [draft, setDraft] = useState(selected);
  const [query, setQuery] = useState('');
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setDraft(selected);
      setQuery('');
    }
  }

  const addInterest = (label: string) => {
    setDraft(current => (current.includes(label) ? current : [...current, label]));
  };

  const removeInterest = (label: string) => {
    setDraft(current => current.filter(item => item !== label));
  };

  const normalizedQuery = query.trim().toLowerCase();
  const otherInterests = interests.filter(interest => {
    if (draft.includes(interest.label)) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return interest.label.toLowerCase().includes(normalizedQuery);
  });

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Select #interests">
      <div className="editor-organisers-overlay">
        {draft.length > 0 ? (
          <ul className="editor-interests-overlay__choices">
            {draft.map(label => (
              <InterestChoice
                key={label}
                label={label}
                count={interests.find(interest => interest.label === label)?.followerIds?.length}
                isFollowed
                onClick={() => removeInterest(label)}
              />
            ))}
          </ul>
        ) : null}
        <input
          type="text"
          className="editor-organisers-overlay__search"
          placeholder="Search..."
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <div className="editor-organisers-overlay__scroll">
          <ul className="editor-interests-overlay__choices">
            {otherInterests.map(interest => (
              <InterestChoice
                key={interest.label}
                label={interest.label}
                count={interest.followerIds?.length ?? 0}
                onClick={() => addInterest(interest.label)}
              />
            ))}
          </ul>
        </div>
        <button
          type="button"
          className="editor-organisers-overlay__set"
          onClick={() => onSet(draft)}
        >
          Confirm #interests
        </button>
      </div>
    </Overlay>
  );
}

type InterestChoiceProps = {
  label: string;
  count?: number;
  isFollowed?: boolean;
  onClick: () => void;
};

function InterestChoice({ label, count, isFollowed, onClick }: InterestChoiceProps) {
  const text = count === undefined ? `#${label}` : `#${label} (${count})`;

  return (
    <li>
      <button
        type="button"
        className={[
          'editor-interests-overlay__choice',
          isFollowed && 'editor-interests-overlay__choice--selected',
        ].filter(Boolean).join(' ')}
        onClick={onClick}
      >
        {text}
        <span className="editor-interests-overlay__choice-icon">+</span>
      </button>
    </li>
  );
}
