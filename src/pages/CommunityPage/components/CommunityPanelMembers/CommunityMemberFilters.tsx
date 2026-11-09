import { ButtonsGroup } from '@src/components';
import './community-member-filters.css';

export type CommunityMemberFilterId = 'all' | 'organisers' | 'requests';
export type CommunityMemberOrderId = 'latest' | 'active' | 'name';

const FILTERS = [
  { id: 'requests', label: 'Requests' },
  { id: 'all', label: 'All Members' },
  { id: 'organisers', label: 'Organisers' },
] as const satisfies readonly { id: CommunityMemberFilterId; label: string }[];

const ORDER_OPTIONS = [
  { id: 'latest', label: 'latest' },
  { id: 'active', label: 'active' },
  { id: 'name', label: 'name' },
] as const satisfies readonly { id: CommunityMemberOrderId; label: string }[];

type CommunityMemberFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  value: CommunityMemberFilterId;
  onChange: (value: CommunityMemberFilterId) => void;
  order: CommunityMemberOrderId;
  onOrderChange: (value: CommunityMemberOrderId) => void;
  isOrganiser?: boolean;
  requestBadgeCount?: number;
};

export function CommunityMemberFilters({
  query,
  onQueryChange,
  value,
  onChange,
  order,
  onOrderChange,
  isOrganiser = false,
  requestBadgeCount = 0,
}: CommunityMemberFiltersProps) {
  const filters = isOrganiser
    ? FILTERS
    : FILTERS.filter(filter => filter.id !== 'requests');
  return (
    <div className="community-member-filters">
      <input
        type="search"
        className="community-member-filters__search"
        placeholder="search..."
        value={query}
        onChange={event => onQueryChange(event.target.value)}
      />
      <div className="filter-field">
        {/* <h3 className="filter-field__label">Show:</h3> */}
        <div className="filter-field__group">
          {filters.map(filter => (
            <ButtonsGroup
              key={filter.id}
              isSelected={value === filter.id}
              onClick={() => onChange(filter.id)}
              className={filter.id === 'requests' ? 'community-member-filters__requests-btn' : undefined}
            >
              {filter.label}
              {filter.id === 'requests' && requestBadgeCount > 0 && (
                <span className="badge-num">{requestBadgeCount}</span>
              )}
            </ButtonsGroup>
          ))}
        </div>
      </div>
      <div className="filter-field">
        <h3 className="filter-field__label">Order by</h3>
        <div className="filter-field__group">
          {ORDER_OPTIONS.map(option => (
            <ButtonsGroup
              key={option.id}
              isSelected={order === option.id}
              onClick={() => onOrderChange(option.id)}
            >
              {option.label}
            </ButtonsGroup>
          ))}
        </div>
      </div>
    </div>
  );
}
