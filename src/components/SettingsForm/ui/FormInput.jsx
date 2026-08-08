/**
 * FormInput component supporting text, email, password, select, textarea with clear buttons & error states
 */
export default function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  helperText = '',
  error = '',
  icon = null,
  options = [], // for select type
  rows = 3, // for textarea type
  disabled = false,
  readOnly = false,
  endAdornment = null,
  required = false
}) {
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';

  return (
    <div className={`form-group ${error ? 'has-error' : ''} ${disabled ? 'is-disabled' : ''}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}

      <div className="input-input-container">
        {icon && <span className="input-icon-prefix">{icon}</span>}

        {isSelect ? (
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className={`form-input form-select ${icon ? 'has-icon' : ''}`}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : isTextarea ? (
          <textarea
            id={id}
            value={value}
            rows={rows}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            className={`form-input form-textarea ${icon ? 'has-icon' : ''}`}
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            className={`form-input ${icon ? 'has-icon' : ''} ${endAdornment ? 'has-end-adornment' : ''}`}
          />
        )}

        {endAdornment && <div className="input-end-adornment">{endAdornment}</div>}
      </div>

      {error ? (
        <span className="form-error-text" role="alert">{error}</span>
      ) : helperText ? (
        <span className="form-helper-text">{helperText}</span>
      ) : null}
    </div>
  );
}
