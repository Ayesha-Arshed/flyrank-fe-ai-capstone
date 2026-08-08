import ToggleSwitch from '../ui/ToggleSwitch';
import FormInput from '../ui/FormInput';

export default function NotificationsSection({ data, onChange }) {
  const notifs = data.notifications || {};

  const updateNotif = (key, val) => {
    onChange('notifications', { ...notifs, [key]: val });
  };

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">Notification Preferences</h2>
        <p className="section-subtitle">
          Choose how and when you receive updates, alert badges, email digests, and security warnings.
        </p>
      </div>

      {/* Channels */}
      <div className="settings-card">
        <h3 className="card-title">Delivery Channels</h3>
        
        <ToggleSwitch
          id="notif-email"
          label="Email Notifications"
          description="Receive important updates, reports, and security notifications via email."
          checked={notifs.emailNotifications ?? true}
          onChange={(val) => updateNotif('emailNotifications', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="notif-push"
          label="Browser Desktop Push Alerts"
          description="Get real-time browser push alerts when AI runs finish or errors occur."
          checked={notifs.pushNotifications ?? true}
          onChange={(val) => updateNotif('pushNotifications', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="notif-inapp"
          label="In-App Activity Badges"
          description="Show notification indicators in the top navigation bar when working in FlyRank."
          checked={notifs.inAppBadges ?? true}
          onChange={(val) => updateNotif('inAppBadges', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="notif-sms"
          label="SMS / Text Alert Emergency Notifications"
          description="Receive critical security incidents or quota alerts on your verified mobile phone."
          checked={notifs.smsAlerts ?? false}
          onChange={(val) => updateNotif('smsAlerts', val)}
        />
      </div>

      {/* Digest Schedule */}
      <div className="settings-card">
        <h3 className="card-title">Email Digest Schedule</h3>
        <FormInput
          id="digestFrequency"
          type="select"
          label="Summary Digest Frequency"
          value={notifs.digestFrequency || 'daily'}
          onChange={(val) => updateNotif('digestFrequency', val)}
          options={[
            { value: 'instant', label: 'Instant (Send immediately for each event)' },
            { value: 'daily', label: 'Daily Digest (Once per day at 09:00 AM)' },
            { value: 'weekly', label: 'Weekly Summary (Every Monday morning)' },
            { value: 'never', label: 'Never (Disable scheduled summaries)' }
          ]}
          helperText="Controls summary email cadence for non-urgent dashboard activities."
        />
      </div>

      {/* Topic Subscriptions */}
      <div className="settings-card">
        <h3 className="card-title">Activity Subscriptions</h3>
        
        <ToggleSwitch
          id="topic-ai"
          label="AI Model Releases & Fine-tuning Updates"
          description="Alerts when new models (FlyRank Ultra, GPT-4o, Claude 3.5 Sonnet) become available."
          checked={notifs.topicAiReleases ?? true}
          onChange={(val) => updateNotif('topicAiReleases', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="topic-quota"
          label="API Usage & Token Limit Alerts"
          description="Alert when your monthly token consumption reaches 80% and 95% threshold."
          checked={notifs.topicQuotaAlerts ?? true}
          onChange={(val) => updateNotif('topicQuotaAlerts', val)}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="topic-security"
          label="Security & Authentication Warnings"
          description="Alerts for new logins from unrecognized devices or password changes."
          checked={notifs.topicSecurity ?? true}
          badge="REQUIRED"
          disabled={true}
          onChange={() => {}}
        />

        <div className="card-divider" />

        <ToggleSwitch
          id="topic-marketing"
          label="Product Newsletter & Feature Highlights"
          description="Tips, tutorials, case studies, and upcoming roadmap previews."
          checked={notifs.topicMarketing ?? false}
          onChange={(val) => updateNotif('topicMarketing', val)}
        />
      </div>
    </div>
  );
}
