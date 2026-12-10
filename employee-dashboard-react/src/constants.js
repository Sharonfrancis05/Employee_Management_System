export const DEPARTMENTS = [
  "Engineering", "Design", "Marketing", "Sales", "HR", "Finance", "Operations", "Support",
];

const COLORS = {
  Engineering: "#4f6bff", Design: "#e0479e", Marketing: "#f59e0b", Sales: "#10b981",
  HR: "#8b5cf6", Finance: "#ef4444", Operations: "#0ea5e9", Support: "#14b8a6",
};

export const deptColor = (dept) =>
  COLORS[dept] ||
  `hsl(${[...dept].reduce((a, c) => a + c.charCodeAt(0), 0) * 37 % 360} 60% 50%)`;

export const PAGE_SIZE = 8;

export const KEYS = {
  employees: "pd_employees",
  activity: "pd_activity",
  seen: "pd_activity_seen",
  theme: "pd_theme",
};
