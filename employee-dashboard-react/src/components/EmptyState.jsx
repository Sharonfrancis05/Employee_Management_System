import Icon from "./Icon.jsx";

export default function EmptyState({ icon = "users", title, text, children }) {
  return (
    <div className="empty">
      <span className="empty-icon"><Icon name={icon} size={26} /></span>
      <h3>{title}</h3>
      <p className="muted">{text}</p>
      {children && <div className="empty-actions">{children}</div>}
    </div>
  );
}
