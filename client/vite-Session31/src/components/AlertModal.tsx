interface AlertModalProps {
  message: string;
  onClose: () => void;
}

const AlertModal: React.FC<AlertModalProps> = ({ message, onClose }) => {
  return (
    <div className="overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <h3>Cảnh báo</h3>
        <div className="modal-content">
          <span className="warning-icon">⚠️</span>
          <p>{message}</p>
        </div>
        <div className="form-actions">
          <button className="btn btn-reset" onClick={onClose}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
