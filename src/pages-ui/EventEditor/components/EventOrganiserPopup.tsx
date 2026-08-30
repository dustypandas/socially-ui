import { Overlay } from '@src/components';
import { communities } from '@src/data/stores/dummyData';

type EventOrganiserPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (name: string) => void;
};

export function EventOrganiserPopup({ isOpen, onClose, onSelect }: EventOrganiserPopupProps) {
  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Select Community">
      <ul className="event-editor__organiser-list">
        {communities.map(community => (
          <li key={community.id}>
            <button
              type="button"
              className="event-editor__organiser-option"
              onClick={() => onSelect(community.name)}
            >
              <img className="event-community__img" src={community.image} alt="" />
              <span className="event-editor__organiser-option-name">{community.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </Overlay>
  );
}
