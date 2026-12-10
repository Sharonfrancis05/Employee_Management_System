import Avatar from "./Avatar.jsx";
import Highlight from "./Highlight.jsx";
import Icon from "./Icon.jsx";
import { deptColor } from "../constants.js";
import { formatDate, formatMoney } from "../utils.js";

const COLUMNS = [
  { key: "name", label: "Employee" },
  { key: "email", label: "Email" },
  { key: "department", label: "Department" },
  { key: "salary", label: "Salary" },
  { key: "createdAt", label: "Added" },
];

export default function EmployeeTable({ rows, sort, onSort, onEdit, onDelete, term, flashId }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {COLUMNS.map((c) => (
              <th key={c.key} aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
                <button className={`sort${sort.key === c.key ? " on" : ""}`} onClick={() => onSort(c.key)}>
                  {c.label}<span className="arrow">{sort.key === c.key ? (sort.dir === 1 ? "↑" : "↓") : "↕"}</span>
                </button>
              </th>
            ))}
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((e) => (
            <tr key={e.id} className={e.id === flashId ? "flash" : ""}>
              <td data-label="Employee">
                <div className="who"><Avatar name={e.name} department={e.department} /><strong><Highlight text={e.name} term={term} /></strong></div>
              </td>
              <td data-label="Email" className="muted">{e.email}</td>
              <td data-label="Department">
                <span className="chip" style={{ "--c": deptColor(e.department) }}>{e.department}</span>
              </td>
              <td data-label="Salary"><strong className="num">{formatMoney(e.salary)}</strong></td>
              <td data-label="Added" className="muted">{formatDate(e.createdAt)}</td>
              <td data-label="Actions" className="right">
                <div className="row-actions">
                  <button className="icon-btn" onClick={() => onEdit(e)} aria-label={`Edit ${e.name}`} title="Edit"><Icon name="edit" size={16} /></button>
                  <button className="icon-btn danger" onClick={() => onDelete(e)} aria-label={`Delete ${e.name}`} title="Delete"><Icon name="trash" size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
