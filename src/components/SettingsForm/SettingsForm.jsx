import { useState, useEffect, useMemo } from 'react';
import ProfileSection from './sections/ProfileSection';
import AccountSecuritySection from './sections/AccountSecuritySection';
import NotificationsSection from './sections/NotificationsSection';
import AiSettingsSection from './sections/AiSettingsSection';
import AppearanceSection from './sections/AppearanceSection';
import PrivacySection from './sections/PrivacySection';

import ToastContainer from './ui/ToastContainer';
import UnsavedBar from './ui/UnsavedBar';
import './settings.css';

const DEFAULT_SETTINGS = {
  fullName: 'Ayesha Arshed',
  username: 'ayesha_arshed',
  email: 'ayesha@flyrank.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'ai_engineer',
  bio: 'AI Frontend Engineer interested in LLM user interfaces, design systems, and agentic workflows.',
  timezone: 'UTC+05:00',
  socials: {
    website: 'https://flyrank.ai',
    github: 'Ayesha-Arshed',
    twitter: '@flyrank_ai',
    linkedin: 'in/ayesha-arshed'
  },
  twoFactorEnabled: true,
  activeSessions: [
    {
      id: 'sess_1',
      browser: 'Chrome 127',
      os: 'Windows 11',
      ip: '182.185.142.10',
      location: 'Lahore, Pakistan',
      lastActive: 'Just now',
      deviceType: 'desktop',
      isCurrent: true
    },
    {
      id: 'sess_2',
      browser: 'Mobile Safari',
      os: 'iOS 18.2',
      ip: '39.40.112.5',
      location: 'Karachi, Pakistan',
      lastActive: '2 hours ago',
      deviceType: 'mobile',
      isCurrent: false
    }
  ],
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    inAppBadges: true,
    smsAlerts: false,
    digestFrequency: 'daily',
    topicAiReleases: true,
    topicQuotaAlerts: true,
    topicSecurity: true,
    topicMarketing: false
  },
  aiSettings: {
    defaultModel: 'flyrank-ultra',
    fallbackModel: 'claude-3-5-sonnet',
    apiKey: 'fr_sk_live_9f837192a0d1e57c89b02',
    temperature: 0.7,
    maxTokens: 4096,
    topP: 0.9,
    enableStreaming: true,
    systemPrompt: 'You are FlyRank AI Assistant. Provide helpful, structured, and precise code and engineering answers.'
  },
  appearance: {
    themeMode: 'dark', // dark | light | system
    accentColor: '#6366f1', // hex
    density: 'comfortable', // compact | comfortable | spacious
    fontSize: 'medium',
    enableAnimations: true
  },
  privacy: {
    enableAnalytics: true,
    aiDataOptOut: true,
    dataRetention: '90_days'
  }
};

const SECTIONS = [
  { id: 'profile', label: 'Public Profile', icon: '👤' },
  { id: 'account', label: 'Account & Security', icon: '🔒' },
  { id: 'notifications', label: 'Notifications', icon: '🔔' },
  { id: 'ai', label: 'AI & API Settings', icon: '⚡', badge: 'PRO' },
  { id: 'appearance', label: 'Appearance', icon: '🎨' },
  { id: 'privacy', label: 'Privacy & Data', icon: '🛡️' }
];

export default function SettingsForm() {
  const [initialState, setInitialState] = useState(() => {
    const saved = localStorage.getItem('flyrank_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [settings, setSettings] = useState(initialState);
  const [activeTab, setActiveTab] = useState('profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({});

  // Check if form is dirty (unsaved changes exist)
  const isDirty = useMemo(() => {
    return JSON.stringify(settings) !== JSON.stringify(initialState);
  }, [settings, initialState]);

  // Apply theme styling dynamically to container
  useEffect(() => {
    const root = document.documentElement;
    if (settings.appearance?.accentColor) {
      root.style.setProperty('--accent-color', settings.appearance.accentColor);
      root.style.setProperty('--accent-glow', `${settings.appearance.accentColor}55`);
      root.style.setProperty('--accent-alpha', `${settings.appearance.accentColor}25`);
    }
  }, [settings.appearance?.accentColor]);

  // Handle generic state updates
  const handleSettingChange = (sectionOrKey, value) => {
    setSettings((prev) => {
      if (typeof value === 'object' && !Array.isArray(value) && value !== null && prev[sectionOrKey]) {
        return {
          ...prev,
          [sectionOrKey]: {
            ...prev[sectionOrKey],
            ...value
          }
        };
      }
      return {
        ...prev,
        [sectionOrKey]: value
      };
    });
  };

  // Toast Helper
  const addToast = ({ type = 'info', title, message }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, title, message }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Validation before saving
  const validateForm = () => {
    const errs = {};
    if (!settings.fullName?.trim()) errs.fullName = 'Full name is required.';
    if (!settings.username?.trim()) errs.username = 'Username is required.';
    if (!settings.email?.trim() || !settings.email.includes('@')) {
      errs.email = 'Please enter a valid email address.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Action: Save Changes
  const handleSave = () => {
    if (!validateForm()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please resolve errors in the profile section before saving.'
      });
      setActiveTab('profile');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      setInitialState(settings);
      localStorage.setItem('flyrank_settings', JSON.stringify(settings));
      setIsSaving(false);
      addToast({
        type: 'success',
        title: 'Settings Saved',
        message: 'Your preferences have been updated and persisted.'
      });
    }, 600);
  };

  // Action: Reset Changes
  const handleReset = () => {
    setSettings(initialState);
    setErrors({});
    addToast({
      type: 'info',
      title: 'Changes Discarded',
      message: 'Reverted all unsaved modifications.'
    });
  };

  // Action: Export Config JSON
  const handleExportConfig = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `flyrank-settings-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      type: 'success',
      title: 'Export Complete',
      message: 'Configuration file downloaded to your system.'
    });
  };

  // Action: Import Config JSON
  const handleImportConfig = (importedJson) => {
    setSettings((prev) => ({
      ...prev,
      ...importedJson
    }));
    addToast({
      type: 'success',
      title: 'Import Successful',
      message: 'Configuration settings loaded into workspace.'
    });
  };

  // Filter sections by search query if applicable
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return SECTIONS;
    const q = searchQuery.toLowerCase();
    return SECTIONS.filter(
      (sec) => sec.label.toLowerCase().includes(q) || sec.id.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeThemeClass = settings.appearance?.themeMode === 'light' ? 'theme-light' : 'theme-dark';

  return (
    <div className={`settings-app-container ${activeThemeClass}`}>
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <div className="settings-wrapper">
        {/* Top Header Bar */}
        <header className="settings-top-header">
          <div className="brand-section">
            <div className="brand-badge-logo">⚡</div>
            <div>
              <h1 className="brand-title">FlyRank Preferences</h1>
              <p className="brand-subtitle">Configure AI models, profile, notifications, and visual styling</p>
            </div>
          </div>

          <div className="header-quick-actions">
            {/* Search Filter */}
            <div className="settings-search-box">
              <span className="search-icon-prefix">🔍</span>
              <input
                type="text"
                placeholder="Search settings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="settings-search-input"
              />
            </div>

            {/* Quick Presets Dropdown */}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleExportConfig}
              title="Backup configuration"
            >
              📥 Export JSON
            </button>
          </div>
        </header>

        {/* Main Grid Layout */}
        <div className="settings-layout-grid">
          {/* Sidebar Navigation */}
          <aside className="settings-sidebar">
            <ul className="sidebar-nav-list">
              {filteredSections.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    className={`nav-item-btn ${activeTab === sec.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(sec.id)}
                  >
                    <span className="nav-item-icon">{sec.icon}</span>
                    <span className="nav-item-text">{sec.label}</span>
                    {sec.badge && <span className="nav-item-badge">{sec.badge}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Active Section Content */}
          <main className="settings-content">
            {activeTab === 'profile' && (
              <ProfileSection
                data={settings}
                onChange={handleSettingChange}
                errors={errors}
              />
            )}

            {activeTab === 'account' && (
              <AccountSecuritySection
                data={settings}
                onChange={handleSettingChange}
                onTriggerToast={addToast}
              />
            )}

            {activeTab === 'notifications' && (
              <NotificationsSection
                data={settings}
                onChange={handleSettingChange}
              />
            )}

            {activeTab === 'ai' && (
              <AiSettingsSection
                data={settings}
                onChange={handleSettingChange}
                onTriggerToast={addToast}
              />
            )}

            {activeTab === 'appearance' && (
              <AppearanceSection
                data={settings}
                onChange={handleSettingChange}
              />
            )}

            {activeTab === 'privacy' && (
              <PrivacySection
                data={settings}
                onChange={handleSettingChange}
                onExportConfig={handleExportConfig}
                onImportConfig={handleImportConfig}
                onTriggerToast={addToast}
              />
            )}
          </main>
        </div>
      </div>

      {/* Floating Sticky Unsaved Changes Banner */}
      <UnsavedBar
        visible={isDirty}
        onSave={handleSave}
        onReset={handleReset}
        isSaving={isSaving}
      />
    </div>
  );
}
