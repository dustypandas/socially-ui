import { useState } from 'react';
import { Overlay } from '@src/components';
import { members } from '@src/data/stores/dummyData';
import './editor-organisers-overlay.css';

type EditorOrganisersOverlayProps = {
  isOpen: boolean;
  selectedIds: string[];
  onClose: () => void;
  onSet: (ids: string[]) => void;
};

export function EditorOrganisersOverlay({
  isOpen,
  selectedIds,
  onClose,
  onSet,
}: EditorOrganisersOverlayProps) {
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

  const addOrganiser = (id: string) => {
    setDraft(current => (current.includes(id) ? current : [...current, id]));
  };

  const removeOrganiser = (id: string) => {
    setDraft(current => current.filter(item => item !== id));
  };

  const currentOrganisers = draft.flatMap(id => {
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
    <Overlay isOpen={isOpen} onClose={onClose} title="Select Organisers">
      <div className="editor-organisers-overlay">
        <input
          type="text"
          className="editor-organisers-overlay__search"
          placeholder="Search..."
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <div className="editor-organisers-overlay__scroll">
          {currentOrganisers.length > 0 ? (
            <ul className="editor-organisers-overlay__list">
              {currentOrganisers.map(member => (
                <li key={member.id} className="editor-organisers-overlay__current-row">
                  <img className="editor-organisers-overlay__avatar" src={member.avatar} alt="" />
                  <span className="editor-organisers-overlay__current-text">
                    <span className="editor-organisers-overlay__name">{member.name}</span>
                    <span className="editor-organisers-overlay__role">Organiser</span>
                  </span>
                  <button
                    type="button"
                    className="editor-organisers-overlay__remove"
                    onClick={() => removeOrganiser(member.id)}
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
                  onClick={() => addOrganiser(member.id)}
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
          Confirm Organisers
        </button>
      </div>
    </Overlay>
  );
}
