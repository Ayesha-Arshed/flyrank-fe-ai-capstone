import { useState } from 'react';
import FormInput from '../ui/FormInput';
import Slider from '../ui/Slider';
import ToggleSwitch from '../ui/ToggleSwitch';

export default function AiSettingsSection({ data, onChange, onTriggerToast }) {
  const ai = data.aiSettings || {};
  const [showApiKey, setShowApiKey] = useState(false);

  const updateAi = (key, val) => {
    onChange('aiSettings', { ...ai, [key]: val });
  };

  const handleCopyKey = () => {
    const key = ai.apiKey || 'fr_sk_live_9f837192a0d1e57c89b02';
    navigator.clipboard.writeText(key);
    onTriggerToast({
      type: 'success',
      title: 'Copied to Clipboard',
      message: 'API Key has been copied successfully.'
    });
  };

  const handleRegenerateKey = () => {
    const newKey = `fr_sk_live_${Math.random().toString(36).substring(2, 12)}${Math.random().toString(36).substring(2, 12)}`;
    updateAi('apiKey', newKey);
    onTriggerToast({
      type: 'info',
      title: 'API Key Regenerated',
      message: 'Your old API key has been revoked and a new key generated.'
    });
  };

  const systemPromptPresets = [
    { label: 'Standard AI Assistant', text: 'You are a helpful, accurate, and concise AI assistant.' },
    { label: 'Code Master & Architect', text: 'You are a senior fullstack software engineer. Provide modern, clean, fully functional code with best practices.' },
    { label: 'Data Analyst & Technical Writer', text: 'Analyze data rigorously. Provide structured responses using Markdown tables, metrics, and actionable summaries.' }
  ];

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">AI & Model Configuration</h2>
        <p className="section-subtitle">
          Configure default AI engines, API keys, temperature hyper-parameters, response limits, and system prompts.
        </p>
      </div>

      {/* Model Selection */}
      <div className="settings-card">
        <h3 className="card-title">Default Engine & Model</h3>
        <p className="card-subtitle">Choose the core LLM driver powering your FlyRank features.</p>
        
        <div className="grid-2-col">
          <FormInput
            id="defaultModel"
            type="select"
            label="Primary Model"
            value={ai.defaultModel || 'flyrank-ultra'}
            onChange={(val) => updateAi('defaultModel', val)}
            options={[
              { value: 'flyrank-ultra', label: 'FlyRank Ultra (Recommended — High Precision)' },
              { value: 'gpt-4o', label: 'OpenAI GPT-4o' },
              { value: 'claude-3-5-sonnet', label: 'Anthropic Claude 3.5 Sonnet' },
              { value: 'gemini-1-5-pro', label: 'Google Gemini 1.5 Pro' },
              { value: 'llama-3-70b', label: 'Meta Llama 3 70B (Open Weights)' },
            ]}
          />

          <FormInput
            id="fallbackModel"
            type="select"
            label="Fallback Model (Failover)"
            value={ai.fallbackModel || 'claude-3-5-sonnet'}
            onChange={(val) => updateAi('fallbackModel', val)}
            options={[
              { value: 'claude-3-5-sonnet', label: 'Anthropic Claude 3.5 Sonnet' },
              { value: 'gpt-4o-mini', label: 'OpenAI GPT-4o Mini' },
              { value: 'flyrank-lite', label: 'FlyRank Fast Lite' },
            ]}
          />
        </div>
      </div>

      {/* API Key Management */}
      <div className="settings-card">
        <div className="card-header-row">
          <h3 className="card-title">API Secret Key</h3>
          <span className="badge badge-success">ACTIVE</span>
        </div>
        <p className="card-subtitle">Use this key to authenticate requests to the FlyRank REST & WebSockets API.</p>

        <FormInput
          id="apiKey"
          type={showApiKey ? 'text' : 'password'}
          value={ai.apiKey || 'fr_sk_live_9f837192a0d1e57c89b02'}
          onChange={(val) => updateAi('apiKey', val)}
          readOnly={true}
          endAdornment={
            <div className="api-key-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowApiKey(!showApiKey)}
                title={showApiKey ? 'Hide Key' : 'Reveal Key'}
              >
                {showApiKey ? '🙈 Hide' : '👁️ Show'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyKey}
              >
                📋 Copy
              </button>
            </div>
          }
        />

        <div className="api-key-footer mt-3">
          <button
            type="button"
            className="btn btn-ghost btn-sm text-warning"
            onClick={handleRegenerateKey}
          >
            🔄 Regenerate API Key
          </button>
          <span className="api-key-hint">Created on Aug 1, 2026. Rate limit: 500 req/min.</span>
        </div>
      </div>

      {/* Hyperparameters */}
      <div className="settings-card">
        <h3 className="card-title">Model Hyperparameters</h3>
        
        <Slider
          id="temperature"
          label="Temperature (Creativity)"
          description="Lower values (0.0 - 0.3) are precise & deterministic. Higher values (0.7 - 1.5) are creative."
          value={ai.temperature ?? 0.7}
          min={0}
          max={1.5}
          step={0.05}
          onChange={(val) => updateAi('temperature', val)}
        />

        <div className="card-divider" />

        <Slider
          id="maxTokens"
          label="Max Generation Output Tokens"
          description="Limits the maximum length of generated response completion."
          value={ai.maxTokens ?? 4096}
          min={256}
          max={8192}
          step={256}
          unit="tokens"
          onChange={(val) => updateAi('maxTokens', val)}
        />

        <div className="card-divider" />

        <Slider
          id="topP"
          label="Top-P (Nucleus Sampling)"
          description="Controls cumulative probability threshold for token consideration."
          value={ai.topP ?? 0.9}
          min={0.1}
          max={1.0}
          step={0.05}
          onChange={(val) => updateAi('topP', val)}
        />
      </div>

      {/* Streaming & System Instructions */}
      <div className="settings-card">
        <h3 className="card-title">Execution & Instructions</h3>

        <ToggleSwitch
          id="enableStreaming"
          label="Enable Real-Time Response Streaming"
          description="Stream output tokens instantly as they generate via Server-Sent Events (SSE)."
          checked={ai.enableStreaming ?? true}
          onChange={(val) => updateAi('enableStreaming', val)}
        />

        <div className="card-divider" />

        <div className="system-prompt-box">
          <div className="prompt-header">
            <label htmlFor="systemPrompt" className="form-label mb-1">
              Global System Instruction Prompt
            </label>
            <div className="preset-prompt-buttons">
              <span className="preset-prompt-label">Quick Presets:</span>
              {systemPromptPresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="btn btn-xs btn-ghost"
                  onClick={() => updateAi('systemPrompt', preset.text)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
          <FormInput
            id="systemPrompt"
            type="textarea"
            rows={4}
            value={ai.systemPrompt || ''}
            onChange={(val) => updateAi('systemPrompt', val)}
            placeholder="Define custom persona, behavior rules, or output rules for all AI completions..."
          />
        </div>
      </div>
    </div>
  );
}
