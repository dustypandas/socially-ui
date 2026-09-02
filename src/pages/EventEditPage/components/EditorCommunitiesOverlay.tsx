import { Overlay } from '@src/components';
import { communities } from '@src/data/stores/dummyData';
import './editor-communities-overlay.css';

type EventOrganiserOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (name: string) => void;
};

export function EventOrganiserOverlay({ isOpen, onClose, onSelect }: EventOrganiserOverlayProps) {
  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Select Community">
      <ul className="editor-communities-overlay__list">
        {communities.map(community => (
          <li key={community.id}>
            <button
              type="button"
              className="editor-communities-overlay__option"
              onClick={() => onSelect(community.name)}
            >
              <img className="event-community__img" src={community.image} alt="" />
              <span className="editor-communities-overlay__option-name">{community.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </Overlay>
  );
}
