import { useState } from "react";
import EmptyState from "./EmptyState.jsx";

export default function DeptDonut({ stats, total, onSelect }) {
  const [hover, setHover] = useState(null);
  let used = 0;

  return (
    <section className="card">
      <header className="card-head">
        <div>
          <h3>Team split</h3>
          <p className="muted">Share of employees per department.</p>
        </div>
      </header>

      {total === 0 ? (
        <EmptyState icon="building" title="Nothing to show" text="The split appears once you add employees." />
      ) : (
        <div className="donut-wrap">
          <div className="donut">
            <svg viewBox="0 0 42 42" role="img" aria-label="Department split donut chart">
              <circle cx="21" cy="21" r="15.9155" fill="none" stroke="var(--line)" strokeWidth="5" />
              {stats.map((s) => {
                const pct = (s.count / total) * 100;
                const offset = 25 - used;
                used += pct;
                return (
                  <circle key={s.dept} cx="21" cy="21" r="15.9155" fill="none" stroke={s.color} strokeWidth="5"
                    strokeDasharray={`${Math.max(pct - 0.6, 0.1)} ${100 - Math.max(pct - 0.6, 0.1)}`} strokeDashoffset={offset}
                    className="seg-arc" style={{ opacity: hover && hover !== s.dept ? 0.25 : 1 }}
                    onMouseEnter={() => setHover(s.dept)} onMouseLeave={() => setHover(null)} />
                );
              })}
            </svg>
            <div className="donut-center">
              <strong>{hover ? stats.find((s) => s.dept === hover).count : total}</strong>
              <span>{hover || "employees"}</span>
            </div>
          </div>
          <ul className="legend">
            {stats.map((s) => (
              <li key={s.dept}>
                <button onClick={() => onSelect(s.dept)} onMouseEnter={() => setHover(s.dept)} onMouseLeave={() => setHover(null)}>
                  <i className="dot" style={{ background: s.color }} /><span>{s.dept}</span>
                  <b>{s.count}</b><em>{Math.round((s.count / total) * 100)}%</em>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
