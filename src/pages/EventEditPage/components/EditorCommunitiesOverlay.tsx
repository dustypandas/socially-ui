import { Overlay } from '@src/components';
import { communities } from '@src/data/stores/dummyData';
import '../../CommunityEditPage/components/editor-organisers-overlay.css';
import './editor-communities-overlay.css';

type EventOrganiserOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (name: string) => void;
};

export function EventOrganiserOverlay({ isOpen, onClose, onSelect }: EventOrganiserOverlayProps) {
  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Select Community">
      <ul className="editor-organisers-overlay__list">
        {communities.map(community => (
          <li key={community.id}>
            <button
              type="button"
              className="editor-organisers-overlay__option"
              onClick={() => onSelect(community.name)}
            >
              <img className="editor-communities-overlay__img" src={community.imageUrl} alt="" />
              <span className="editor-organisers-overlay__name">{community.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </Overlay>
  );
}
