/**
 * ToggleSwitch component for boolean settings options
 */
export default function ToggleSwitch({
  id,
  checked,
  onChange,
  disabled = false,
  label,
  description,
  badge
}) {
  return (
    <div className={`settings-toggle-wrapper ${disabled ? 'disabled' : ''}`}>
      <div className="toggle-text">
        <div className="toggle-label-row">
          {label && <label htmlFor={id} className="toggle-label">{label}</label>}
          {badge && <span className="toggle-badge">{badge}</span>}
        </div>
        {description && <p className="toggle-description">{description}</p>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label || id}
        disabled={disabled}
        className={`toggle-button ${checked ? 'active' : ''}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}
