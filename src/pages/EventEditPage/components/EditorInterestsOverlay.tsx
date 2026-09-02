import { useEffect, useState } from 'react';
import { Overlay } from '@src/components';
import { interests } from '@src/data/stores/dummyData';
import '../../../pages/InterestsPage/components/InterestsList/interests-list.css';
import './editor-hosts-overlay.css';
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

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setDraft(selected);
    setQuery('');
  }, [isOpen, selected]);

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
      <div className="editor-interests-overlay">
        {draft.length > 0 ? (
          <ul className="editor-interests-overlay__choices">
            {draft.map(label => (
              <InterestChoice
                key={label}
                label={label}
                count={interests.find(interest => interest.label === label)?.followerIds?.length}
                followed
                onClick={() => removeInterest(label)}
              />
            ))}
          </ul>
        ) : null}
        <input
          type="text"
          className="editor-interests-overlay__search"
          placeholder="Search..."
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <div className="editor-interests-overlay__scroll">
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
          className="editor-interests-overlay__set"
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
  followed?: boolean;
  onClick: () => void;
};

function InterestChoice({ label, count, followed, onClick }: InterestChoiceProps) {
  const text = count === undefined ? `#${label}` : `#${label} (${count})`;

  return (
    <li className={[
      'interests-list__item',
      followed ? 'interests-list__item--followed' : '',
    ].filter(Boolean).join(' ')}>
      <button type="button" className="interests-list__item-btn" onClick={onClick}>
        {text}
        <span className="interests-list__btn-icon">+</span>
      </button>
    </li>
  );
}
