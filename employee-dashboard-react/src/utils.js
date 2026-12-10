import { deptColor } from "./constants.js";

export const formatMoney = (n) => "₹" + Math.round(n || 0).toLocaleString("en-IN");

export const compactMoney = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  return formatMoney(n);
};

export const initials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

export const uid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 9);

export function timeAgo(ts) {
  const s = Math.max(0, (Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} day${d > 1 ? "s" : ""} ago`;
  return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export const formatDate = (ts) =>
  new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/* Returns an object of error messages; empty object means the form is valid. */
export function validateEmployee(values, employees, editingId) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const salary = values.salary;

  if (!name) errors.name = "Enter the employee's name.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(name))
    errors.name = "Use letters, spaces, dots, hyphens or apostrophes only.";

  if (!email) errors.email = "Enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email, like name@company.com.";
  else if (employees.some((e) => e.email.toLowerCase() === email.toLowerCase() && e.id !== editingId))
    errors.email = "An employee with this email already exists.";

  if (!values.department) errors.department = "Select a department.";

  if (salary === "") errors.salary = "Enter a salary.";
  else if (!Number.isFinite(Number(salary)) || Number(salary) <= 0)
    errors.salary = "Salary must be greater than 0.";
  else if (Number(salary) > 100000000) errors.salary = "That salary looks too high. Check the amount.";

  return errors;
}

export function computeStats(employees) {
  const total = employees.length;
  const payroll = employees.reduce((a, e) => a + e.salary, 0);
  const weekAgo = Date.now() - 7 * 86400000;

  const map = {};
  employees.forEach((e) => {
    const d = (map[e.department] ||= { dept: e.department, count: 0, payroll: 0 });
    d.count += 1;
    d.payroll += e.salary;
  });
  const departments = Object.values(map)
    .map((d) => ({ ...d, avg: d.payroll / d.count, color: deptColor(d.dept) }))
    .sort((a, b) => b.count - a.count);

  const byNewest = [...employees].sort((a, b) => b.createdAt - a.createdAt);
  return {
    total,
    payroll,
    average: total ? payroll / total : 0,
    departments,
    departmentCount: departments.length,
    recentCount: employees.filter((e) => e.createdAt >= weekAgo).length,
    recent: byNewest.slice(0, 5),
    topEarners: [...employees].sort((a, b) => b.salary - a.salary).slice(0, 5),
  };
}

export function downloadCsv(list) {
  const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [["Name", "Email", "Department", "Salary", "Added"],
    ...list.map((e) => [e.name, e.email, e.department, e.salary, new Date(e.createdAt).toISOString()])];
  const csv = rows.map((r) => r.map(cell).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "employees.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}
