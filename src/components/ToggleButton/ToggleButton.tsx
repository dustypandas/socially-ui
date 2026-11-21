import './toggle-button.css';

type ToggleButtonProps = {
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  onLabel?: string;
  offLabel?: string;
  isDisabled?: boolean;
};

export function ToggleButton({
  isOn,
  onToggle,
  onLabel = 'On',
  offLabel = 'Off',
  isDisabled = false,
}: ToggleButtonProps) {
  return (
    <button
      type="button"
      className={[
        'toggle-button',
        isOn && 'toggle-button--on',
      ].filter(Boolean).join(' ')}
      disabled={isDisabled}
      onClick={() => onToggle(!isOn)}
    >
      {isOn ? onLabel : offLabel}
    </button>
  );
}
