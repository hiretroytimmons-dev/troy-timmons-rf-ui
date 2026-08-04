function EditEventModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={onClose}
    >
      <section
        className="edit-event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-event-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="edit-event-modal__header">
          <div>
            <p className="edit-event-modal__eyebrow">
              RainFocus Summit
            </p>

            <h2 id="edit-event-title">Edit event</h2>
          </div>

          <button
            className="edit-event-modal__close"
            type="button"
            aria-label="Close modal"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form
          className="edit-event-modal__form"
          onSubmit={(event) => {
            event.preventDefault();
            onClose();
          }}
        >
          <label>
            Event name
            <input type="text" defaultValue="RainFocus Summit" />
          </label>

          <div className="edit-event-modal__row">
            <label>
              Date
              <input type="text" defaultValue="December 15th" />
            </label>

            <label>
              Location
              <input type="text" defaultValue="Lehi, Utah" />
            </label>
          </div>

          <div className="edit-event-modal__actions">
            <button
              className="modal-button modal-button--secondary"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="modal-button modal-button--primary"
              type="submit"
            >
              Save changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EditEventModal;
