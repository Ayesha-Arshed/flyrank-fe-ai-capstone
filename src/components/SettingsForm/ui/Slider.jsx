/**
 * Slider component for range inputs (e.g. Temperature, Max Tokens)
 */
export default function Slider({
  id,
  label,
  value,
  min = 0,
  max = 1,
  step = 0.1,
  onChange,
  unit = '',
  description = '',
  disabled = false
}) {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className={`slider-group ${disabled ? 'disabled' : ''}`}>
      <div className="slider-header">
        <div>
          <label htmlFor={id} className="slider-label">{label}</label>
          {description && <p className="slider-description">{description}</p>}
        </div>
        <span className="slider-value-badge">
          {value} {unit}
        </span>
      </div>

      <div className="slider-track-container">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          disabled={disabled}
          className="slider-input"
          style={{
            background: `linear-gradient(to right, var(--accent-color) 0%, var(--accent-color) ${percentage}%, var(--border-color) ${percentage}%, var(--border-color) 100%)`
          }}
        />
        <div className="slider-ticks">
          <span>{min}{unit}</span>
          <span>{((max + min) / 2).toFixed(1)}{unit}</span>
          <span>{max}{unit}</span>
        </div>
      </div>
    </div>
  );
}
