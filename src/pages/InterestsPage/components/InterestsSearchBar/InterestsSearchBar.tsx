import './interests-search-bar.css';

type InterestsSearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  shouldShowAddButton: boolean;
  isAddButtonDisabled?: boolean;
  onAdd: () => void;
};

export function InterestsSearchBar({
  value,
  onChange,
  shouldShowAddButton,
  isAddButtonDisabled = false,
  onAdd,
}: InterestsSearchBarProps) {
  return (
    <div className="interests-search-bar-wrap">
      <input
        type="search"
        className="interests-search-bar"
        placeholder="search..."
        value={value}
        onChange={event => onChange(event.target.value)}
      />
      <button
        type="button"
        className={[
          'interests-search-bar__add-btn',
          shouldShowAddButton && 'interests-search-bar__add-btn--visible',
        ].filter(Boolean).join(' ')}
        disabled={isAddButtonDisabled}
        onClick={onAdd}
      >
        <span className="interests-list__btn-icon">+</span>&thinsp;<span className="interests-search-bar__add-btn-text">add</span>
      </button>
    </div>
  );
}
