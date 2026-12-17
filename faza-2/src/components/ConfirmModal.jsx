import '../styles/confirm-modal.css';

export const ConfirmModal = ({ title, message, confirmText, isBusy, onCancel, onConfirm }) => {
    let buttonText = confirmText;

  if (isBusy) {
    buttonText = 'Sačekaj...';
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-text">{message}</p>
        <div className="modal-actions">
          <button type="button" className="button-secondary" onClick={onCancel} disabled={isBusy}>
            Odustani
          </button>
          <button type="button" className="button-danger" onClick={onConfirm} disabled={isBusy}>
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}