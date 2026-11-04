import { useEffect, useId, useRef, useState } from 'react';
import IconCaretDown from '@src/assets/icon-caret-down-outline.svg?react';
import './search-select.css';

type SearchSelectProps = {
  id?: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

const MAX_DISPLAYED_OPTIONS = 50;

export function SearchSelect({
  id,
  placeholder,
  options,
  value,
  onChange,
}: SearchSelectProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [searchText, setSearchText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const blurTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (blurTimeoutRef.current !== null) {
        window.clearTimeout(blurTimeoutRef.current);
      }
    };
  }, []);

  const inputValue = isOpen ? searchText : value;
  const normalisedSearchText = searchText.trim().toLowerCase();
  const filteredOptions = normalisedSearchText.length === 0
    ? options
    : options.filter(option => option.toLowerCase().includes(normalisedSearchText));
  const displayedOptions = filteredOptions.slice(0, MAX_DISPLAYED_OPTIONS);

  const openDropdown = () => {
    if (blurTimeoutRef.current !== null) {
      window.clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
    setSearchText(value);
    setIsOpen(true);
  };

  const handleBlur = () => {
    blurTimeoutRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleSelect = (option: string) => {
    onChange(option);
    setSearchText(option);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    if (blurTimeoutRef.current !== null) {
      window.clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    openDropdown();
    inputRef.current?.focus();
  };

  return (
    <div className="search-select">
      <input
        ref={inputRef}
        id={inputId}
        type="text"
        className="search-select__input"
        placeholder={placeholder}
        value={inputValue}
        onChange={event => {
          setSearchText(event.target.value);
          onChange('');
          setIsOpen(true);
        }}
        onFocus={openDropdown}
        onClick={() => {
          if (!isOpen) openDropdown();
        }}
        onBlur={handleBlur}
      />
      <button
        type="button"
        className="search-select__toggle"
        tabIndex={-1}
        onMouseDown={event => event.preventDefault()}
        onClick={toggleDropdown}
      >
        <IconCaretDown
          className={[
            'search-select__caret',
            isOpen && 'search-select__caret--open',
          ].filter(Boolean).join(' ')}
        />
      </button>
      {isOpen && displayedOptions.length > 0 && (
        <ul className="search-select__list">
          {displayedOptions.map(option => (
            <li key={option} className="search-select__item">
              <button
                type="button"
                className="search-select__option"
                onMouseDown={event => event.preventDefault()}
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
