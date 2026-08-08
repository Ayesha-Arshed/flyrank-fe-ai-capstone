import FormInput from '../ui/FormInput';

export default function ProfileSection({ data, onChange, errors }) {
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('avatar', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="settings-section">
      <div className="section-header">
        <h2 className="section-title">Public Profile</h2>
        <p className="section-subtitle">
          Manage your personal details, public bio, avatar picture, and social presences.
        </p>
      </div>

      {/* Avatar Section */}
      <div className="settings-card avatar-card">
        <h3 className="card-title">Profile Picture</h3>
        <div className="avatar-upload-row">
          <div className="avatar-preview-wrapper">
            <img
              src={data.avatar || presetAvatars[0]}
              alt="Avatar preview"
              className="avatar-image"
            />
            <label htmlFor="avatar-upload" className="avatar-upload-overlay" title="Upload new photo">
              📷
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="avatar-file-input"
              onChange={handleAvatarChange}
            />
          </div>
          <div className="avatar-controls">
            <div className="avatar-btn-row">
              <label htmlFor="avatar-upload" className="btn btn-secondary btn-sm">
                Upload New Image
              </label>
              <button
                type="button"
                className="btn btn-ghost btn-sm text-danger"
                onClick={() => onChange('avatar', presetAvatars[0])}
              >
                Reset Default
              </button>
            </div>
            <p className="avatar-hint">
              Supports JPG, PNG or WebP under 5MB. Recommended square aspect ratio 1:1.
            </p>
            <div className="avatar-presets">
              <span className="preset-label">Or choose a preset avatar:</span>
              <div className="preset-list">
                {presetAvatars.map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`preset-thumb ${data.avatar === url ? 'selected' : ''}`}
                    onClick={() => onChange('avatar', url)}
                  >
                    <img src={url} alt={`Preset ${i + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Basic Profile Details */}
      <div className="settings-card">
        <h3 className="card-title">Personal Information</h3>
        <div className="grid-2-col">
          <FormInput
            id="fullName"
            label="Full Name"
            value={data.fullName || ''}
            onChange={(val) => onChange('fullName', val)}
            placeholder="e.g. Alex Morgan"
            required
            error={errors?.fullName}
          />
          <FormInput
            id="username"
            label="Username"
            value={data.username || ''}
            onChange={(val) => onChange('username', val)}
            placeholder="e.g. alex_morgan"
            required
            error={errors?.username}
            icon="@"
          />
        </div>

        <div className="grid-2-col">
          <FormInput
            id="email"
            type="email"
            label="Email Address"
            value={data.email || ''}
            onChange={(val) => onChange('email', val)}
            placeholder="alex@flyrank.ai"
            required
            error={errors?.email}
            helperText="Used for system notifications and account recovery."
          />

          <FormInput
            id="role"
            type="select"
            label="Role / Title"
            value={data.role || 'ai_engineer'}
            onChange={(val) => onChange('role', val)}
            options={[
              { value: 'ai_engineer', label: 'AI Frontend Engineer' },
              { value: 'fullstack', label: 'Fullstack Developer' },
              { value: 'product_manager', label: 'Product Manager' },
              { value: 'designer', label: 'UI/UX Designer' },
              { value: 'researcher', label: 'AI Researcher' },
            ]}
          />
        </div>

        <FormInput
          id="bio"
          type="textarea"
          label="Bio / Short Description"
          value={data.bio || ''}
          onChange={(val) => onChange('bio', val)}
          placeholder="Write a brief intro about yourself..."
          rows={3}
          helperText={`${(data.bio || '').length}/250 characters`}
        />

        <FormInput
          id="timezone"
          type="select"
          label="Preferred Timezone"
          value={data.timezone || 'UTC+05:00'}
          onChange={(val) => onChange('timezone', val)}
          options={[
            { value: 'UTC-08:00', label: '(UTC-08:00) Pacific Time (US & Canada)' },
            { value: 'UTC-05:00', label: '(UTC-05:00) Eastern Time (US & Canada)' },
            { value: 'UTC+00:00', label: '(UTC+00:00) London, Edinburgh, UTC' },
            { value: 'UTC+01:00', label: '(UTC+01:00) Berlin, Paris, Madrid' },
            { value: 'UTC+05:00', label: '(UTC+05:00) Islamabad, Karachi, Tashkent' },
            { value: 'UTC+08:00', label: '(UTC+08:00) Singapore, Beijing, Hong Kong' },
            { value: 'UTC+09:00', label: '(UTC+09:00) Tokyo, Seoul' },
          ]}
        />
      </div>

      {/* Social Profiles */}
      <div className="settings-card">
        <h3 className="card-title">Social Links</h3>
        <div className="grid-2-col">
          <FormInput
            id="website"
            label="Personal Website"
            value={data.socials?.website || ''}
            onChange={(val) => onChange('socials', { ...data.socials, website: val })}
            placeholder="https://yourdomain.dev"
            icon="🌐"
          />
          <FormInput
            id="github"
            label="GitHub Handle"
            value={data.socials?.github || ''}
            onChange={(val) => onChange('socials', { ...data.socials, github: val })}
            placeholder="username"
            icon="🐙"
          />
          <FormInput
            id="twitter"
            label="Twitter / X"
            value={data.socials?.twitter || ''}
            onChange={(val) => onChange('socials', { ...data.socials, twitter: val })}
            placeholder="@handle"
            icon="🐦"
          />
          <FormInput
            id="linkedin"
            label="LinkedIn Profile"
            value={data.socials?.linkedin || ''}
            onChange={(val) => onChange('socials', { ...data.socials, linkedin: val })}
            placeholder="in/username"
            icon="💼"
          />
        </div>
      </div>
    </div>
  );
}
