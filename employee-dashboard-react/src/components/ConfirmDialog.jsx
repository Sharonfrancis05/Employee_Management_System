import { useEffect } from "react";
import Icon from "./Icon.jsx";

export default function ConfirmDialog({ title, message, confirmLabel = "Confirm", onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal small" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
        <span className="warn-icon"><Icon name="trash" size={22} /></span>
        <h2 id="confirm-title">{title}</h2>
        <p className="muted">{message}</p>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel} autoFocus>Keep</button>
          <button className="btn danger-fill" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
