import { useState } from 'react';
import { Overlay } from '@src/components';
import { members } from '@src/data/stores/dummyData';
import '../../CommunityEditPage/components/editor-organisers-overlay.css';

type EventHostsOverlayProps = {
  isOpen: boolean;
  selectedIds: string[];
  onClose: () => void;
  onSet: (ids: string[]) => void;
};

export function EventHostsOverlay({
  isOpen,
  selectedIds,
  onClose,
  onSet,
}: EventHostsOverlayProps) {
  const [draft, setDraft] = useState(selectedIds);
  const [query, setQuery] = useState('');
  const [wasOpen, setWasOpen] = useState(isOpen);

  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setDraft(selectedIds);
      setQuery('');
    }
  }

  const addHost = (id: string) => {
    setDraft(current => (current.includes(id) ? current : [...current, id]));
  };

  const removeHost = (id: string) => {
    setDraft(current => current.filter(item => item !== id));
  };

  const currentHosts = draft.flatMap(id => {
    const member = members.find(entry => entry.id === id);
    return member ? [member] : [];
  });
  const normalizedQuery = query.trim().toLowerCase();
  const otherMembers = members.filter(member => {
    if (draft.includes(member.id)) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return member.name.toLowerCase().includes(normalizedQuery);
  });

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Select Event Hosts">
      <div className="editor-organisers-overlay">
        <input
          type="text"
          className="editor-organisers-overlay__search"
          placeholder="Search..."
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <div className="editor-organisers-overlay__scroll">
          {currentHosts.length > 0 ? (
            <ul className="editor-organisers-overlay__list">
              {currentHosts.map(member => (
                <li key={member.id} className="editor-organisers-overlay__current-row">
                  <img className="editor-organisers-overlay__avatar" src={member.avatar} alt="" />
                  <span className="editor-organisers-overlay__current-text">
                    <span className="editor-organisers-overlay__name">{member.name}</span>
                    <span className="editor-organisers-overlay__role">Host</span>
                  </span>
                  <button
                    type="button"
                    className="editor-organisers-overlay__remove"
                    onClick={() => removeHost(member.id)}
                  >
                    remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <ul className="editor-organisers-overlay__list">
            {otherMembers.map(member => (
              <li key={member.id}>
                <button
                  type="button"
                  className="editor-organisers-overlay__option"
                  onClick={() => addHost(member.id)}
                >
                  <img className="editor-organisers-overlay__avatar" src={member.avatar} alt="" />
                  <span className="editor-organisers-overlay__name">{member.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          className="editor-organisers-overlay__set"
          disabled={draft.length === 0}
          onClick={() => onSet(draft)}
        >
          Confirm Event Hosts
        </button>
      </div>
    </Overlay>
  );
}
