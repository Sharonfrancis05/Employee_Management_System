import { useEffect, useMemo, useState } from "react";
import EmployeeTable from "../components/EmployeeTable.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Pagination from "../components/Pagination.jsx";
import Select from "../components/Select.jsx";
import Icon from "../components/Icon.jsx";
import { DEPARTMENTS, PAGE_SIZE, deptColor } from "../constants.js";

export default function EmployeesView({
  employees, search, onClearSearch, deptFilter, onDeptFilter, onAdd, onEdit, onDelete, onExport, onLoadSample, flashId,
}) {
  const [sort, setSort] = useState({ key: "createdAt", dir: -1 });
  const [page, setPage] = useState(1);

  useEffect(() => setPage(1), [search, deptFilter]);

  const term = search.trim();
  const filtered = useMemo(() => {
    const q = term.toLowerCase();
    return employees
      .filter((e) => e.name.toLowerCase().includes(q) && (!deptFilter || e.department === deptFilter))
      .sort((a, b) => {
        const x = a[sort.key], y = b[sort.key];
        const cmp = typeof x === "number" ? x - y : String(x).localeCompare(String(y), undefined, { sensitivity: "base" });
        return cmp * sort.dir;
      });
  }, [employees, term, deptFilter, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const options = useMemo(() => {
    const counts = {};
    employees.forEach((e) => (counts[e.department] = (counts[e.department] || 0) + 1));
    const names = [...new Set([...DEPARTMENTS, ...Object.keys(counts)])];
    return [{ value: "", label: "All departments", hint: employees.length },
      ...names.map((d) => ({ value: d, label: d, color: deptColor(d), hint: counts[d] || 0 }))];
  }, [employees]);

  const toggleSort = (key) => setSort((s) => (s.key === key ? { key, dir: -s.dir } : { key, dir: 1 }));
  const filtersOn = Boolean(term || deptFilter);

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Employees</h1><p className="muted">Search, filter, edit and manage every employee record.</p></div>
      </div>

      <section className="card">
        <div className="toolbar">
          <div className="toolbar-filter">
            <span className="muted">Department</span>
            <Select value={deptFilter} onChange={onDeptFilter} options={options} ariaLabel="Filter by department" />
          </div>
          {filtersOn && (
            <button className="btn small" onClick={() => { onDeptFilter(""); onClearSearch(); }}>
              <Icon name="x" size={14} /> Clear filters
            </button>
          )}
          <span className="muted count">Showing {filtered.length} of {employees.length}</span>
          <button className="btn small" onClick={() => onExport(filtered)} disabled={!filtered.length}>
            <Icon name="download" size={15} /> Export CSV
          </button>
        </div>

        {rows.length > 0 ? (
          <>
            <EmployeeTable rows={rows} sort={sort} onSort={toggleSort} onEdit={onEdit} onDelete={onDelete} term={term} flashId={flashId} />
            <Pagination page={current} pages={pages} onChange={setPage} />
          </>
        ) : employees.length === 0 ? (
          <EmptyState icon="users" title="No employees yet" text="Add your first employee, or load a few sample records to explore.">
            <button className="btn primary" onClick={onAdd}><Icon name="plus" size={16} /> Add employee</button>
            <button className="btn" onClick={onLoadSample}>Load sample data</button>
          </EmptyState>
        ) : (
          <EmptyState icon="search" title="No matching employees" text="Try a different name or clear the filters.">
            <button className="btn" onClick={() => { onDeptFilter(""); onClearSearch(); }}>Clear filters</button>
          </EmptyState>
        )}
      </section>
    </div>
  );
}
