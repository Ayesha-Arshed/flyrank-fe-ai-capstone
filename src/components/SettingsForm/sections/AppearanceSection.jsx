import ToggleSwitch from '../ui/ToggleSwitch';
import FormInput from '../ui/FormInput';

export default function AppearanceSection({ data, onChange }) {
  const app = data.appearance || {};

  const updateApp = (key, val) => {
    onChange('appearance', { ...app, [key]: val });
  };

  const colors = [
    { id: 'indigo', name: 'Indigo', hex: '#6366f1' },
    { id: 'emerald', name: 'Emerald', hex: '#10b981' },
    { id: 'violet', name: 'Violet', hex: '#8b5cf6' },
    { id: 'amber', name: 'Amber', hex: '#f59e0b' },
    { id: 'cyan', name: 'Cyan', hex: '#06b6d4' },
    { id: 'rose', name: 'Rose', hex: '#f43f5e' },
  ];

  const densities = [
    { id: 'compact', title: 'Compact', desc: 'Tighter spacing, higher data density' },
    { id: 'comfortable', title: 'Comfortable', desc: 'Standard balanced spacing (Recommended)' },
    { id: 'spacious', title: 'Spacious', desc: 'Larger padding & generous hit targets' },
  ];

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">Appearance & Styling</h2>
        <p className="section-subtitle">
          Customize light/dark visual theme, primary color accents, UI density, and animation motion.
        </p>
      </div>

      {/* Theme Mode Card */}
      <div className="settings-card">
        <h3 className="card-title">Color Theme Mode</h3>
        <div className="theme-mode-grid">
          {[
            { id: 'dark', title: 'Dark Mode', icon: '🌙', desc: 'Sleek dark theme' },
            { id: 'light', title: 'Light Mode', icon: '☀️', desc: 'Clean bright light mode' },
            { id: 'system', title: 'System Auto', icon: '💻', desc: 'Matches device preference' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`theme-mode-card ${app.themeMode === mode.id ? 'active' : ''}`}
              onClick={() => updateApp('themeMode', mode.id)}
            >
              <span className="theme-icon">{mode.icon}</span>
              <span className="theme-name">{mode.title}</span>
              <span className="theme-desc">{mode.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Primary Accent Color */}
      <div className="settings-card">
        <h3 className="card-title">Primary Brand Accent Color</h3>
        <p className="card-subtitle">Select the main highlight accent color for active buttons, sliders, and focus rings.</p>
        
        <div className="accent-color-row">
          {colors.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`accent-swatch ${app.accentColor === c.hex ? 'selected' : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => updateApp('accentColor', c.hex)}
              title={c.name}
            >
              {app.accentColor === c.hex && <span className="swatch-check">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Layout Density */}
      <div className="settings-card">
        <h3 className="card-title">Interface Density</h3>
        <div className="density-grid">
          {densities.map((d) => (
            <label
              key={d.id}
              className={`density-card ${app.density === d.id ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="density"
                value={d.id}
                checked={app.density === d.id}
                onChange={() => updateApp('density', d.id)}
                className="density-radio"
              />
              <div className="density-content">
                <span className="density-title">{d.title}</span>
                <span className="density-desc">{d.desc}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Font Size & Micro-Animations */}
      <div className="settings-card">
        <h3 className="card-title">Accessibility & Motion</h3>

        <FormInput
          id="fontSize"
          type="select"
          label="Base Font Size Scale"
          value={app.fontSize || 'medium'}
          onChange={(val) => updateApp('fontSize', val)}
          options={[
            { value: 'small', label: 'Small (14px baseline)' },
            { value: 'medium', label: 'Medium (16px standard baseline)' },
            { value: 'large', label: 'Large (18px high-readability baseline)' },
          ]}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="enableAnimations"
          label="Enable UI Animations & Micro-Interactions"
          description="Smooth transitions, hover scale effects, and animated state changes."
          checked={app.enableAnimations ?? true}
          onChange={(val) => updateApp('enableAnimations', val)}
        />
      </div>
    </div>
  );
}
