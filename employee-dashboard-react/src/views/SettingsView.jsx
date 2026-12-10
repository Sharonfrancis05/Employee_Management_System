import { useMemo } from "react";
import Icon from "../components/Icon.jsx";

export default function SettingsView({ theme, onTheme, employees, onExport, onLoadSample, onClearAll }) {
  const sizeKb = useMemo(() => (JSON.stringify(employees).length / 1024).toFixed(1), [employees]);

  return (
    <div className="page narrow">
      <div className="page-head">
        <div><h1>Settings</h1><p className="muted">Appearance and data. Everything is stored in your browser.</p></div>
      </div>

      <section className="card setting">
        <div><h3>Appearance</h3><p className="muted">Choose how the dashboard looks.</p></div>
        <div className="seg" role="group" aria-label="Theme">
          <button aria-pressed={theme === "light"} onClick={() => onTheme("light")}><Icon name="sun" size={15} /> Light</button>
          <button aria-pressed={theme === "dark"} onClick={() => onTheme("dark")}><Icon name="moon" size={15} /> Dark</button>
        </div>
      </section>

      <section className="card setting">
        <div><h3>Storage</h3><p className="muted">{employees.length} employee{employees.length === 1 ? "" : "s"} · about {sizeKb} KB saved in LocalStorage.</p></div>
        <span className="chip" style={{ "--c": "#10b981" }}>Saved automatically</span>
      </section>

      <section className="card setting">
        <div><h3>Export data</h3><p className="muted">Download all employees as a CSV file.</p></div>
        <button className="btn" onClick={() => onExport(employees)} disabled={!employees.length}><Icon name="download" size={16} /> Export CSV</button>
      </section>

      <section className="card setting">
        <div><h3>Sample data</h3><p className="muted">Add example employees (existing emails are skipped).</p></div>
        <button className="btn" onClick={onLoadSample}>Add sample employees</button>
      </section>

      <section className="card setting danger-zone">
        <div><h3>Clear all data</h3><p className="muted">Permanently removes every employee from this browser.</p></div>
        <button className="btn danger-fill" onClick={onClearAll} disabled={!employees.length}><Icon name="trash" size={16} /> Clear all</button>
      </section>
    </div>
  );
}
