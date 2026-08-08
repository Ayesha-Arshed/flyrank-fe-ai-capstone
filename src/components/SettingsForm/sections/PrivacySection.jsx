import { useRef } from 'react';
import ToggleSwitch from '../ui/ToggleSwitch';
import FormInput from '../ui/FormInput';

export default function PrivacySection({ data, onChange, onExportConfig, onImportConfig, onTriggerToast }) {
  const priv = data.privacy || {};
  const fileInputRef = useRef(null);

  const updatePriv = (key, val) => {
    onChange('privacy', { ...priv, [key]: val });
  };

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        onImportConfig(parsed);
      } catch {
        onTriggerToast({
          type: 'error',
          title: 'Import Failed',
          message: 'Invalid JSON configuration file format.'
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClearCache = () => {
    localStorage.clear();
    onTriggerToast({
      type: 'info',
      title: 'Local Storage Purged',
      message: 'Local browser cache and temporary data cleared.'
    });
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">Privacy & Data Management</h2>
        <p className="section-subtitle">
          Control telemetry collection, data retention policies, local cache, and backup import/export.
        </p>
      </div>

      {/* Analytics & Telemetry */}
      <div className="settings-card">
        <h3 className="card-title">Telemetry & Diagnostics</h3>

        <ToggleSwitch
          id="enableAnalytics"
          label="Share Anonymous Usage & Crash Reports"
          description="Helps FlyRank engineers identify bugs and optimize feature performance."
          checked={priv.enableAnalytics ?? true}
          onChange={(val) => updatePriv('enableAnalytics', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="aiDataOptOut"
          label="Opt-Out of AI Training Data Logs"
          description="Ensure prompts and completions are never stored or used for model fine-tuning."
          checked={priv.aiDataOptOut ?? true}
          badge="RECOMMENDED"
          onChange={(val) => updatePriv('aiDataOptOut', val)}
        />
      </div>

      {/* Data Retention */}
      <div className="settings-card">
        <h3 className="card-title">Data Retention Schedule</h3>
        <FormInput
          id="dataRetention"
          type="select"
          label="Prompt History Retention Period"
          value={priv.dataRetention || '90_days'}
          onChange={(val) => updatePriv('dataRetention', val)}
          options={[
            { value: '30_days', label: '30 Days (Automatic Purge)' },
            { value: '90_days', label: '90 Days (Default Standard)' },
            { value: '1_year', label: '1 Year' },
            { value: 'indefinite', label: 'Keep Indefinitely (Manual Delete Only)' }
          ]}
          helperText="Logs older than the selected retention period will be permanently erased automatically."
        />
      </div>

      {/* Backup & Export Config */}
      <div className="settings-card">
        <h3 className="card-title">Configuration Backup & Migration</h3>
        <p className="card-subtitle">
          Export your complete settings, preferences, and AI parameters as a JSON file or restore from a backup.
        </p>

        <div className="backup-btn-group">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onExportConfig}
          >
            📥 Export Settings JSON
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            📤 Import Settings JSON
          </button>
          
          <input
            type="file"
            ref={fileInputRef}
            accept=".json"
            style={{ display: 'none' }}
            onChange={handleFileImport}
          />
        </div>
      </div>

      {/* Local Storage & Cache */}
      <div className="settings-card">
        <div className="card-header-row">
          <h3 className="card-title">Local Application Cache</h3>
          <button
            type="button"
            className="btn btn-ghost btn-sm text-warning"
            onClick={handleClearCache}
          >
            🧹 Clear Cache
          </button>
        </div>
        <p className="card-subtitle">
          Clears local storage state, cached avatars, and session tokens stored in your browser.
        </p>
      </div>
    </div>
  );
}
