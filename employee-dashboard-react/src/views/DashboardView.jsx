import { useMemo } from "react";
import StatCard from "../components/StatCard.jsx";
import DeptBarChart from "../components/DeptBarChart.jsx";
import DeptDonut from "../components/DeptDonut.jsx";
import PeopleList from "../components/PeopleList.jsx";
import Icon from "../components/Icon.jsx";
import { compactMoney, computeStats, formatMoney, timeAgo } from "../utils.js";

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

export default function DashboardView({ employees, onNavigate, onPickDepartment }) {
  const s = useMemo(() => computeStats(employees), [employees]);
  const largest = s.departments[0];

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{greeting()}, Admin</h1>
          <p className="muted">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            {" · "}here is how your team looks today.
          </p>
        </div>
      </div>

      <div className="stats">
        <StatCard tone="blue" icon="users" label="Total employees" value={s.total}
          note={s.recentCount ? `+${s.recentCount} added this week` : "No new hires this week"} />
        <StatCard tone="green" icon="wallet" label="Average salary" value={s.average} format={formatMoney}
          note={`Total payroll ${compactMoney(s.payroll)}`} />
        <StatCard tone="amber" icon="building" label="Total departments" value={s.departmentCount}
          note={largest ? `Largest: ${largest.dept} (${largest.count})` : "No departments yet"} />
        <StatCard tone="pink" icon="sparkle" label="Recently added" value={s.recentCount}
          note="Employees added in the last 7 days" />
      </div>

      <div className="grid-2-1">
        <DeptBarChart stats={s.departments} onSelect={onPickDepartment} />
        <DeptDonut stats={s.departments} total={s.total} onSelect={onPickDepartment} />
      </div>

      <div className="grid-2">
        <PeopleList title="Recently added" subtitle="The newest members of your team" icon="clock"
          items={s.recent} meta={(e) => <><Icon name="clock" size={13} /> {timeAgo(e.createdAt)}</>}
          onViewAll={() => onNavigate("employees")} />
        <PeopleList title="Top earners" subtitle="Highest salaries in the company" icon="wallet"
          items={s.topEarners} meta={(e) => <strong>{formatMoney(e.salary)}</strong>}
          onViewAll={() => onNavigate("employees")} />
      </div>
    </div>
  );
}
