import { useEffect, useState } from 'react';
import { Overlay } from '@src/components';
import { members } from '@src/data/stores/dummyData';

type EventHostsPopupProps = {
  isOpen: boolean;
  selectedIds: string[];
  onClose: () => void;
  onSet: (ids: string[]) => void;
};

export function EventHostsPopup({
  isOpen,
  selectedIds,
  onClose,
  onSet,
}: EventHostsPopupProps) {
  const [draft, setDraft] = useState(selectedIds);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setDraft(selectedIds);
    setQuery('');
  }, [isOpen, selectedIds]);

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
      <div className="event-editor__hosts-popup">
        <input
          type="text"
          className="event-editor__hosts-search"
          placeholder="Search..."
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <div className="event-editor__hosts-scroll">
          {currentHosts.length > 0 ? (
            <ul className="event-editor__organiser-list">
              {currentHosts.map(member => (
                <li key={member.id} className="event-editor__hosts-current-row">
                  <img className="event-hosts__img" src={member.avatar} alt="" />
                  <span className="event-editor__hosts-current-text">
                    <span className="event-editor__organiser-option-name">{member.name}</span>
                    <span className="event-editor__hosts-popup-host">Host</span>
                  </span>
                  <button
                    type="button"
                    className="event-editor__hosts-remove"
                    onClick={() => removeHost(member.id)}
                  >
                    remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <ul className="event-editor__organiser-list">
            {otherMembers.map(member => (
              <li key={member.id}>
                <button
                  type="button"
                  className="event-editor__organiser-option"
                  onClick={() => addHost(member.id)}
                >
                  <img className="event-hosts__img" src={member.avatar} alt="" />
                  <span className="event-editor__organiser-option-name">{member.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          className="event-editor__hosts-set"
          disabled={draft.length === 0}
          onClick={() => onSet(draft)}
        >
          Confirm Event Hosts
        </button>
      </div>
    </Overlay>
  );
}
