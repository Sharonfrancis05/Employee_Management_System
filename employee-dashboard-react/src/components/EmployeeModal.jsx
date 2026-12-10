import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import Select from "./Select.jsx";
import { DEPARTMENTS, deptColor } from "../constants.js";
import { formatMoney, validateEmployee } from "../utils.js";

const EMPTY = { name: "", email: "", department: "", salary: "" };

function Field({ id, label, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {/* fixed-height note slot so showing an error never shifts the layout */}
      <div className="note">
        {error ? <small className="error" role="alert">{error}</small>
          : hint ? <small className="hint">{hint}</small> : null}
      </div>
    </div>
  );
}

export default function EmployeeModal({ employee, employees, onSave, onClose }) {
  const editing = Boolean(employee);
  const [values, setValues] = useState(
    employee ? { name: employee.name, email: employee.email, department: employee.department, salary: String(employee.salary) } : EMPTY
  );
  const [touched, setTouched] = useState({});
  const nameRef = useRef(null);

  const errors = useMemo(() => validateEmployee(values, employees, employee?.id), [values, employees, employee]);
  const show = (f) => touched[f] && errors[f];

  useEffect(() => {
    nameRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  const blur = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  const submit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, department: true, salary: true });
    if (Object.keys(errors).length === 0) onSave(values);
  };

  const options = DEPARTMENTS.map((d) => ({ value: d, label: d, color: deptColor(d) }));

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onSubmit={submit} noValidate>
        <header className="modal-head">
          <div>
            <h2 id="modal-title">{editing ? "Edit employee" : "Add employee"}</h2>
            <p className="muted">{editing ? "Update the details below and save." : "Fill in the details to add a new team member."}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="x" /></button>
        </header>

        <div className="form-grid">
          <Field id="f-name" label="Name" error={show("name")}>
            <input id="f-name" ref={nameRef} className={show("name") ? "invalid" : ""} value={values.name}
              onChange={set("name")} onBlur={blur("name")} placeholder="e.g. Anjali Rao" autoComplete="off" />
          </Field>
          <Field id="f-email" label="Email" error={show("email")}>
            <input id="f-email" type="email" className={show("email") ? "invalid" : ""} value={values.email}
              onChange={set("email")} onBlur={blur("email")} placeholder="name@company.com" autoComplete="off" />
          </Field>
          <Field id="f-dept" label="Department" error={show("department")}>
            <Select id="f-dept" value={values.department} options={options} placeholder="Select department"
              error={show("department")}
              onChange={(v) => { setValues((s) => ({ ...s, department: v })); setTouched((t) => ({ ...t, department: true })); }} />
          </Field>
          <Field id="f-salary" label="Salary (₹ per year)" error={show("salary")}
            hint={values.salary !== "" && Number(values.salary) > 0 ? `${formatMoney(Number(values.salary))} per year` : "Enter the yearly amount"}>
            <input id="f-salary" type="number" min="1" step="1000" className={show("salary") ? "invalid" : ""}
              value={values.salary} onChange={set("salary")} onBlur={blur("salary")} placeholder="e.g. 900000" />
          </Field>
        </div>

        <footer className="modal-actions">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">{editing ? "Save changes" : "Add employee"}</button>
        </footer>
      </form>
    </div>
  );
}
