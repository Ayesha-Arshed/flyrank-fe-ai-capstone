import { useState } from 'react';

/**
 * SettingsForm Component
 * A settings form with Full Name, Email, and Notification Preference fields.
 * Includes inline validation on blur, accessible aria attributes, and form submission.
 */
export default function SettingsForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    notificationPreference: 'Email',
  });

  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    notificationPreference: false,
  });

  // Validation functions
  const validateFullName = (name) => {
    if (!name || name.trim().length < 2) {
      return 'Name must be at least 2 characters';
    }
    return '';
  };

  const validateEmail = (emailVal) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal.trim())) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const validateNotificationPref = (pref) => {
    if (!pref || !['Email', 'SMS', 'None'].includes(pref)) {
      return 'Please select a valid notification preference';
    }
    return '';
  };

  // Compute current errors
  const fullNameError = validateFullName(formData.fullName);
  const emailError = validateEmail(formData.email);
  const notificationPrefError = validateNotificationPref(formData.notificationPreference);

  // Form validity check (Submit button state)
  const isFormValid = !fullNameError && !emailError && !notificationPrefError;

  // Show error only after field has been interacted with (onBlur)
  const showFullNameError = touched.fullName && Boolean(fullNameError);
  const showEmailError = touched.email && Boolean(emailError);
  const showNotificationPrefError = touched.notificationPreference && Boolean(notificationPrefError);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid && onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <h2>Settings</h2>

      {/* Full Name Field */}
      <div className="form-field">
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showFullNameError ? 'true' : 'false'}
          aria-describedby={showFullNameError ? 'fullName-error' : undefined}
          required
        />
        {showFullNameError && (
          <span id="fullName-error" className="error-message" role="alert">
            {fullNameError}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showEmailError ? 'true' : 'false'}
          aria-describedby={showEmailError ? 'email-error' : undefined}
          required
        />
        {showEmailError && (
          <span id="email-error" className="error-message" role="alert">
            {emailError}
          </span>
        )}
      </div>

      {/* Notification Preference Field */}
      <div className="form-field">
        <label htmlFor="notificationPreference">Notification Preference</label>
        <select
          id="notificationPreference"
          name="notificationPreference"
          value={formData.notificationPreference}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={showNotificationPrefError ? 'true' : 'false'}
          aria-describedby={showNotificationPrefError ? 'notificationPreference-error' : undefined}
        >
          <option value="Email">Email</option>
          <option value="SMS">SMS</option>
          <option value="None">None</option>
        </select>
        {showNotificationPrefError && (
          <span id="notificationPreference-error" className="error-message" role="alert">
            {notificationPrefError}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <button type="submit" disabled={!isFormValid}>
        Submit
      </button>
    </form>
  );
}
