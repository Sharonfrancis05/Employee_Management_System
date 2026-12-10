# PeopleDesk – Employee Management Dashboard

A modern SaaS-style dashboard built with **React 18 + Vite**, plain CSS and JavaScript.
No backend and no database: every record is stored in the browser's **LocalStorage**.

## Run locally
You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev          # opens at http://localhost:5173
```

Other commands:
```bash
npm run build        # production build into /dist
npm run preview      # serve the production build
```

## Features
| Requirement | Where |
|---|---|
| Add employee (name, email, department, salary) | "Add employee" button in the top bar and sidebar opens a modal form |
| Display employees in a table | **Employees** page: sortable columns, pagination, avatars, department chips |
| Edit employee | Pencil icon on a row opens the same form, pre-filled |
| Delete with confirmation | Trash icon opens a confirmation dialog, then a toast with **Undo** |
| Search by name | Search box in the top bar (press `/` to focus). Matches are highlighted |
| Filter by department | Custom dropdown on the Employees page, or click a chart bar / legend item |
| Dashboard statistics | Total employees, average salary, total departments, recently added (last 7 days) |
| Charts | Department headcount / average-salary bars and a donut chart |
| LocalStorage | Employees, activity log and theme persist after refresh |

Extras that are fully working: dark mode, notifications dropdown (activity log), account menu,
Departments page, Settings page (theme, export CSV, add sample data, clear all data),
CSV export, toast notifications, responsive layout with an off-canvas sidebar on mobile.

## Validation rules
- Name: required, at least 2 characters, letters/spaces/dots/hyphens/apostrophes only
- Email: required, valid format, must be unique
- Department: required
- Salary: required, greater than 0 and not above 10 crore

## Project structure
```
src/
├── main.jsx            entry point
├── App.jsx             app state, actions (add / edit / delete / undo), layout
├── styles.css          design tokens, light/dark themes, responsive rules
├── constants.js        departments, colours, storage keys
├── utils.js            formatting, validation, statistics, CSV export
├── sampleData.js       starter employees (loaded on first visit only)
├── hooks/              useLocalStorage, useClickOutside, useCountUp
├── components/         Sidebar, Topbar, StatCard, EmployeeTable, EmployeeModal,
│                       ConfirmDialog, ToastContainer, Select, Menu, Pagination,
│                       DeptBarChart, DeptDonut, PeopleList, Avatar, Icon, ...
└── views/              DashboardView, EmployeesView, DepartmentsView, SettingsView
```

## Notes
- On the very first visit the app loads 12 sample employees so the dashboard is not empty.
  Use **Settings → Clear all data** to start from scratch (they will not come back).
- Data lives only in this browser. Clearing site data or using another browser starts fresh.
