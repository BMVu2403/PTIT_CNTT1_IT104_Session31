import React from "react";

interface ConfirmModalProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  message,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="overlay">
      <div className="modal">
        <button className="close-btn" onClick={onCancel}>
          ✖
        </button>
        <h3>Xác nhận</h3>
        <div className="modal-content">
          <span className="warning-icon">⚠️</span>
          <p>{message}</p>
        </div>
        <div className="form-actions">
          <button className="btn btn-reset" onClick={onCancel}>
            Hủy
          </button>
          <button className="btn btn-submit" onClick={onConfirm}>
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
