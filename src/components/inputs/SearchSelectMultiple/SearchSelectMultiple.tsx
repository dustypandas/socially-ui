import IconClose from '@src/assets/icon-close-outline.svg?react';
import { SearchSelect } from '../SearchSelect/SearchSelect';
import './search-select-multiple.css';

type SearchSelectMultipleProps = {
  id?: string;
  placeholder: string;
  options: readonly string[];
  values: string[];
  onValuesChange: (values: string[]) => void;
};

export function SearchSelectMultiple({
  id,
  placeholder,
  options,
  values,
  onValuesChange,
}: SearchSelectMultipleProps) {
  const availableOptions = options.filter(option => !values.includes(option));

  return (
    <div className="search-select-multiple">
      {values.length > 0 && (
        <ul className="search-select-multiple__selected-list">
          {values.map(value => (
            <li key={value} className="search-select-multiple__selected-item">
              <button
                type="button"
                className="search-select-multiple__selected-btn"
                onMouseDown={event => event.preventDefault()}
                onClick={() => onValuesChange(values.filter(item => item !== value))}
              >
                {value}
                <IconClose className="search-select-multiple__selected-icon" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <SearchSelect
        id={id}
        placeholder={placeholder}
        options={availableOptions}
        value=""
        onChange={option => {
          if (option === '' || values.includes(option)) return;
          onValuesChange([...values, option]);
        }}
      />
    </div>
  );
}
