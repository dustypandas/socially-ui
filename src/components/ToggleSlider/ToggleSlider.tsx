import './toggle-slider.css';

type ToggleSliderProps = {
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  onLabel?: string;
  offLabel?: string;
  isDisabled?: boolean;
};

export function ToggleSlider({
  isOn,
  onToggle,
  onLabel = 'On',
  offLabel = 'Off',
  isDisabled = false,
}: ToggleSliderProps) {
  return (
    <button
      type="button"
      className={[
        'toggle-slider',
        isOn && 'toggle-slider--on',
      ].filter(Boolean).join(' ')}
      disabled={isDisabled}
      onClick={() => onToggle(!isOn)}
    >
      <span className="toggle-slider__label">{isOn ? onLabel : offLabel}</span>
      <span className="toggle-slider__thumb" />
    </button>
  );
}
