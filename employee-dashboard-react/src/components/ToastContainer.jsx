import { useEffect } from "react";
import Icon from "./Icon.jsx";

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(toast.id), toast.action ? 6500 : 3800);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  return (
    <div className={`toast ${toast.type}`} role="status">
      <Icon name={toast.type === "error" ? "x" : toast.type === "info" ? "info" : "check"} size={18} />
      <span>{toast.message}</span>
      {toast.action && (
        <button className="toast-action" onClick={() => { toast.action.run(); onDismiss(toast.id); }}>
          {toast.action.label}
        </button>
      )}
      <button className="toast-x" onClick={() => onDismiss(toast.id)} aria-label="Dismiss"><Icon name="x" size={14} /></button>
    </div>
  );
}

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => <Toast key={t.id} toast={t} onDismiss={onDismiss} />)}
    </div>
  );
}
