import { useCallback } from "react";
import Icon from "./Icon.jsx";
import Menu from "./Menu.jsx";
import { timeAgo } from "../utils.js";

export default function Topbar({
  search, onSearch, onAdd, theme, onToggleTheme, activity, seenAt, onSeen,
  onMenu, onNavigate, onExport, onClearActivity, searchRef,
}) {
  const unread = activity.filter((a) => a.at > seenAt).length;
  const handleOpenChange = useCallback((open) => { if (!open) onSeen(); }, [onSeen]);

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><Icon name="menu" /></button>

      <div className="search">
        <Icon name="search" size={17} />
        <input ref={searchRef} type="search" value={search} onChange={(e) => onSearch(e.target.value)}
          placeholder="Search employees by name…" aria-label="Search employees by name" />
        {search ? (
          <button className="icon-btn tiny" onClick={() => onSearch("")} aria-label="Clear search"><Icon name="x" size={14} /></button>
        ) : <kbd>/</kbd>}
      </div>

      <div className="top-actions">
        <button className="icon-btn theme-btn" onClick={onToggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>

        <Menu label="Notifications" onOpenChange={handleOpenChange} width={320}
          trigger={<><Icon name="bell" />{unread > 0 && <b className="badge-dot">{unread > 9 ? "9+" : unread}</b>}</>}>
          <div className="menu-head">
            <strong>Recent activity</strong>
            {activity.length > 0 && <button className="link-btn" onClick={onClearActivity}>Clear</button>}
          </div>
          {activity.length === 0 ? (
            <p className="menu-empty">No activity yet. Add or edit an employee to see it here.</p>
          ) : (
            <ul className="activity">
              {activity.slice(0, 8).map((a) => (
                <li key={a.id} className={a.at > seenAt ? "unread" : ""}>
                  <span>{a.text}</span><small>{timeAgo(a.at)}</small>
                </li>
              ))}
            </ul>
          )}
        </Menu>

        <button className="btn primary add-btn" onClick={onAdd}>
          <Icon name="plus" size={17} /><span>Add employee</span>
        </button>

        <Menu label="Account menu" triggerClass="profile-btn" width={230}
          trigger={<><span className="avatar" style={{ width: 34, height: 34, background: "#4f6bff", fontSize: 13 }}>AD</span><Icon name="chevron" size={15} /></>}>
          {(close) => (
            <>
              <div className="menu-head"><div><strong>Admin</strong><small className="muted block">Administrator</small></div></div>
              <button className="menu-item" onClick={() => { onNavigate("settings"); close(); }}><Icon name="settings" size={16} />Settings</button>
              <button className="menu-item" onClick={() => { onExport(); close(); }}><Icon name="download" size={16} />Export CSV</button>
              <button className="menu-item" onClick={() => { onToggleTheme(); close(); }}>
                <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />{theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </>
          )}
        </Menu>
      </div>
    </header>
  );
}
