/**
 * Sticky banner alerting user when unsaved changes exist
 */
export default function UnsavedBar({ visible, onSave, onReset, isSaving }) {
  if (!visible) return null;

  return (
    <div className="unsaved-changes-bar">
      <div className="unsaved-bar-content">
        <div className="unsaved-indicator">
          <span className="unsaved-dot pulse"></span>
          <span className="unsaved-text">Careful — you have unsaved changes!</span>
        </div>
        <div className="unsaved-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onReset}
            disabled={isSaving}
          >
            Reset
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <span className="spinner-sm"></span> Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
