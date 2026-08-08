import { useState } from 'react';
import FormInput from '../ui/FormInput';
import ToggleSwitch from '../ui/ToggleSwitch';

export default function AccountSecuritySection({ data, onChange, onTriggerToast }) {
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [passData, setPassData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passError, setPassError] = useState('');
  const [showDangerModal, setShowDangerModal] = useState(false);

  // Compute password strength score (0 to 4)
  const getPasswordStrength = (pass) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strengthScore = getPasswordStrength(passData.newPassword);
  const strengthLabels = ['Too Short', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['#ef4444', '#f97316', '#eab308', '#3b82f6', '#10b981'];

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (!passData.currentPassword) {
      setPassError('Please enter your current password.');
      return;
    }
    if (passData.newPassword.length < 8) {
      setPassError('New password must be at least 8 characters long.');
      return;
    }
    if (passData.newPassword !== passData.confirmPassword) {
      setPassError('New password and confirmation do not match.');
      return;
    }

    setPassError('');
    setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    onTriggerToast({
      type: 'success',
      title: 'Password Updated',
      message: 'Your password has been changed successfully.'
    });
  };

  const handleRevokeSession = (sessionId) => {
    const updated = (data.activeSessions || []).filter((s) => s.id !== sessionId);
    onChange('activeSessions', updated);
    onTriggerToast({
      type: 'info',
      title: 'Session Revoked',
      message: 'The selected device session has been logged out.'
    });
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">Account & Security</h2>
        <p className="section-subtitle">
          Manage your password, authentication settings, active device sessions, and account safety.
        </p>
      </div>

      {/* Password Change Card */}
      <div className="settings-card">
        <h3 className="card-title">Change Password</h3>
        <form onSubmit={handlePasswordUpdate}>
          <FormInput
            id="currentPassword"
            type={showCurrentPass ? 'text' : 'password'}
            label="Current Password"
            value={passData.currentPassword}
            onChange={(val) => setPassData({ ...passData, currentPassword: val })}
            placeholder="••••••••••••"
            endAdornment={
              <button
                type="button"
                className="btn-icon-link"
                onClick={() => setShowCurrentPass(!showCurrentPass)}
              >
                {showCurrentPass ? '🙈 Hide' : '👁️ Show'}
              </button>
            }
          />

          <div className="grid-2-col">
            <FormInput
              id="newPassword"
              type={showNewPass ? 'text' : 'password'}
              label="New Password"
              value={passData.newPassword}
              onChange={(val) => setPassData({ ...passData, newPassword: val })}
              placeholder="Min. 8 characters"
              endAdornment={
                <button
                  type="button"
                  className="btn-icon-link"
                  onClick={() => setShowNewPass(!showNewPass)}
                >
                  {showNewPass ? '🙈' : '👁️'}
                </button>
              }
            />

            <FormInput
              id="confirmPassword"
              type={showNewPass ? 'text' : 'password'}
              label="Confirm New Password"
              value={passData.confirmPassword}
              onChange={(val) => setPassData({ ...passData, confirmPassword: val })}
              placeholder="Re-enter new password"
            />
          </div>

          {/* Password Strength Indicator */}
          {passData.newPassword && (
            <div className="strength-meter-box">
              <div className="strength-header">
                <span className="strength-title">Password Strength:</span>
                <span style={{ color: strengthColors[strengthScore], fontWeight: 600 }}>
                  {strengthLabels[strengthScore]}
                </span>
              </div>
              <div className="strength-bars">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className="strength-bar"
                    style={{
                      backgroundColor:
                        bar <= strengthScore ? strengthColors[strengthScore] : 'var(--border-color)'
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {passError && <p className="form-error-text mt-2">{passError}</p>}

          <div className="mt-4 text-right">
            <button type="submit" className="btn btn-primary btn-sm">
              Update Password
            </button>
          </div>
        </form>
      </div>

      {/* Two-Factor Authentication Card */}
      <div className="settings-card">
        <h3 className="card-title">Two-Factor Authentication (2FA)</h3>
        <ToggleSwitch
          id="twoFactorEnabled"
          label="Enable 2FA via Authenticator App"
          description="Protect your account by requiring an authentication code from Google Authenticator, Authy, or 1Password."
          checked={!!data.twoFactorEnabled}
          badge={data.twoFactorEnabled ? 'PROTECTED' : 'RECOMMENDED'}
          onChange={(val) => {
            onChange('twoFactorEnabled', val);
            onTriggerToast({
              type: val ? 'success' : 'warning',
              title: val ? '2FA Enabled' : '2FA Disabled',
              message: val
                ? 'Two-factor authentication is now active.'
                : '2FA has been disabled. Your account is less secure.'
            });
          }}
        />
      </div>

      {/* Active Device Sessions */}
      <div className="settings-card">
        <div className="card-header-row">
          <h3 className="card-title">Active Device Sessions</h3>
          <span className="badge badge-info">
            {(data.activeSessions || []).length} Active
          </span>
        </div>
        <p className="card-subtitle">
          Devices currently logged into your FlyRank account.
        </p>

        <div className="sessions-list">
          {(data.activeSessions || []).map((session) => (
            <div key={session.id} className="session-item">
              <div className="session-icon">
                {session.deviceType === 'desktop' ? '💻' : '📱'}
              </div>
              <div className="session-info">
                <div className="session-name">
                  {session.browser} on {session.os}
                  {session.isCurrent && <span className="current-badge">Current Device</span>}
                </div>
                <div className="session-details">
                  {session.location} • IP: {session.ip} • Active {session.lastActive}
                </div>
              </div>
              {!session.isCurrent && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm text-danger"
                  onClick={() => handleRevokeSession(session.id)}
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-card danger-card">
        <h3 className="card-title text-danger">Danger Zone</h3>
        <p className="card-subtitle">
          Irreversible actions for your account. Please proceed with caution.
        </p>
        <div className="danger-row">
          <div>
            <h4 className="danger-action-title">Deactivate or Delete Account</h4>
            <p className="danger-action-desc">
              Permanently delete your profile data, active keys, and preference configurations.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => setShowDangerModal(true)}
          >
            Delete Account
          </button>
        </div>
      </div>

      {/* Danger Zone Modal */}
      {showDangerModal && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h3 className="modal-title text-danger">⚠️ Confirm Account Deletion</h3>
            <p className="modal-text">
              Are you sure you want to delete your FlyRank account? This action is permanent and cannot be undone. All your project data, AI keys, and saved settings will be wiped immediately.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowDangerModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  setShowDangerModal(false);
                  onTriggerToast({
                    type: 'error',
                    title: 'Account Marked for Deletion',
                    message: 'Account deletion process initiated.'
                  });
                }}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
