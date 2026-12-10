import Icon from "./Icon.jsx";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "employees", label: "Employees", icon: "users" },
  { id: "departments", label: "Departments", icon: "building" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export default function Sidebar({ view, onNavigate, count, open, onClose, onAdd }) {
  return (
    <>
      <div className={`scrim${open ? " show" : ""}`} onClick={onClose} />
      <aside className={`sidebar${open ? " open" : ""}`} aria-label="Main navigation">
        <div className="brand">
          <span className="logo">
            <svg viewBox="0 0 32 32" width="22" height="22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 22V10l7 8 7-8v12" />
            </svg>
          </span>
          <div><strong>PeopleDesk</strong><small>Employee manager</small></div>
          <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Close menu"><Icon name="x" /></button>
        </div>

        <nav>
          {NAV.map((n) => (
            <button key={n.id} className={`nav-item${view === n.id ? " active" : ""}`}
              aria-current={view === n.id ? "page" : undefined} onClick={() => onNavigate(n.id)}>
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.id === "employees" && <b className="nav-count">{count}</b>}
            </button>
          ))}
        </nav>

        <div className="side-card">
          <Icon name="database" size={20} />
          <p>Your {count} employee{count === 1 ? "" : "s"} are saved in this browser, so they stay after a refresh.</p>
          <button className="btn primary block" onClick={onAdd}><Icon name="plus" size={16} /> Add employee</button>
        </div>
      </aside>
    </>
  );
}
