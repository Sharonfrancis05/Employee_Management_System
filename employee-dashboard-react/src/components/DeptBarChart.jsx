import { useMemo, useState } from "react";
import EmptyState from "./EmptyState.jsx";
import { compactMoney } from "../utils.js";

export default function DeptBarChart({ stats, onSelect }) {
  const [metric, setMetric] = useState("count");
  const rows = useMemo(
    () => [...stats].sort((a, b) => (metric === "count" ? b.count - a.count : b.avg - a.avg)),
    [stats, metric]
  );
  const value = (s) => (metric === "count" ? s.count : s.avg);
  const max = Math.max(1, ...rows.map(value));

  return (
    <section className="card">
      <header className="card-head">
        <div>
          <h3>Departments overview</h3>
          <p className="muted">Select a bar to open that department.</p>
        </div>
        <div className="seg" role="group" aria-label="Chart metric">
          <button aria-pressed={metric === "count"} onClick={() => setMetric("count")}>Headcount</button>
          <button aria-pressed={metric === "avg"} onClick={() => setMetric("avg")}>Avg salary</button>
        </div>
      </header>

      {rows.length === 0 ? (
        <EmptyState icon="building" title="No data yet" text="Add employees to see the department chart." />
      ) : (
        <ul className="bars">
          {rows.map((s) => (
            <li key={s.dept + metric}>
              <button onClick={() => onSelect(s.dept)} title={`View ${s.dept}`}>
                <span className="bar-name"><i className="dot" style={{ background: s.color }} />{s.dept}</span>
                <span className="bar-track"><span className="bar-fill" style={{ width: `${(value(s) / max) * 100}%`, background: s.color }} /></span>
                <span className="bar-val">{metric === "count" ? s.count : compactMoney(s.avg)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
