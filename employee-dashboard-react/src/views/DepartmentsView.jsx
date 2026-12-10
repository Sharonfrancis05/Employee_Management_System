import { useMemo } from "react";
import Icon from "../components/Icon.jsx";
import { DEPARTMENTS, deptColor } from "../constants.js";
import { compactMoney, computeStats } from "../utils.js";

export default function DepartmentsView({ employees, onPickDepartment }) {
  const s = useMemo(() => computeStats(employees), [employees]);
  const byName = Object.fromEntries(s.departments.map((d) => [d.dept, d]));
  const names = [...new Set([...DEPARTMENTS, ...s.departments.map((d) => d.dept)])];

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Departments</h1><p className="muted">{s.departmentCount} of {names.length} departments have employees.</p></div>
      </div>

      <div className="dept-grid">
        {names.map((name) => {
          const d = byName[name];
          const share = d && s.total ? (d.count / s.total) * 100 : 0;
          return (
            <article className="card dept-card" key={name} style={{ "--c": deptColor(name) }}>
              <header>
                <span className="dept-icon"><Icon name="building" size={20} /></span>
                <h3>{name}</h3>
              </header>
              <dl>
                <div><dt>Employees</dt><dd>{d ? d.count : 0}</dd></div>
                <div><dt>Avg salary</dt><dd>{d ? compactMoney(d.avg) : "–"}</dd></div>
                <div><dt>Payroll</dt><dd>{d ? compactMoney(d.payroll) : "–"}</dd></div>
              </dl>
              <div className="share"><span style={{ width: `${share}%` }} /></div>
              <small className="muted">{Math.round(share)}% of the company</small>
              <button className="btn small" disabled={!d} onClick={() => onPickDepartment(name)}>View employees</button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
