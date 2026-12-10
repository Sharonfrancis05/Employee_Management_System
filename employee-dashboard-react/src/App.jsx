import { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import EmployeeModal from "./components/EmployeeModal.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";
import ToastContainer from "./components/ToastContainer.jsx";
import DashboardView from "./views/DashboardView.jsx";
import EmployeesView from "./views/EmployeesView.jsx";
import DepartmentsView from "./views/DepartmentsView.jsx";
import SettingsView from "./views/SettingsView.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { KEYS } from "./constants.js";
import { createSampleEmployees } from "./sampleData.js";
import { downloadCsv, uid } from "./utils.js";

export default function App() {
  /* ---- persisted state (LocalStorage) ---- */
  const [employees, setEmployees] = useLocalStorage(KEYS.employees, createSampleEmployees);
  const [activity, setActivity] = useLocalStorage(KEYS.activity, []);
  const [seenAt, setSeenAt] = useLocalStorage(KEYS.seen, 0);
  const [theme, setTheme] = useLocalStorage(KEYS.theme, "light");

  /* ---- UI state ---- */
  const [view, setView] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [modal, setModal] = useState(null); // { employee } | null
  const [confirm, setConfirm] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [flashId, setFlashId] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  useEffect(() => {
    document.body.style.overflow = modal || confirm || sidebarOpen ? "hidden" : "";
  }, [modal, confirm, sidebarOpen]);

  useEffect(() => {
    if (!flashId) return;
    const t = setTimeout(() => setFlashId(null), 1700);
    return () => clearTimeout(t);
  }, [flashId]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---- helpers ---- */
  const toast = useCallback((message, opts = {}) => {
    setToasts((t) => [...t.slice(-3), { id: uid(), message, type: opts.type || "success", action: opts.action }]);
  }, []);
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const log = useCallback((text) => setActivity((a) => [{ id: uid(), text, at: Date.now() }, ...a].slice(0, 30)), [setActivity]);
  const markSeen = useCallback(() => setSeenAt(Date.now()), [setSeenAt]);
  const clearActivity = useCallback(() => setActivity([]), [setActivity]);

  const go = (id) => { setView(id); setSidebarOpen(false); };
  const openAdd = () => { setSidebarOpen(false); setModal({ employee: null }); };

  const pickDepartment = (dept) => { setDeptFilter(dept); setSearch(""); setView("employees"); setSidebarOpen(false); };
  const handleSearch = (value) => { setSearch(value); if (value && view !== "employees") setView("employees"); };

  /* ---- actions ---- */
  const saveEmployee = (values) => {
    const data = { name: values.name.trim(), email: values.email.trim(), department: values.department, salary: Number(values.salary) };
    if (modal.employee) {
      const id = modal.employee.id;
      setEmployees((list) => list.map((e) => (e.id === id ? { ...e, ...data } : e)));
      setFlashId(id);
      toast(`${data.name} was updated`);
      log(`Updated ${data.name}`);
    } else {
      const emp = { id: uid(), ...data, createdAt: Date.now() };
      setEmployees((list) => [emp, ...list]);
      setFlashId(emp.id);
      toast(`${data.name} was added to ${data.department}`);
      log(`Added ${data.name} to ${data.department}`);
    }
    setModal(null);
  };

  const askDelete = (emp) => setConfirm({
    title: "Delete employee?",
    message: `${emp.name} will be removed from the list. You can undo this right after.`,
    confirmLabel: "Delete",
    onConfirm: () => {
      const index = employees.findIndex((e) => e.id === emp.id);
      setEmployees((list) => list.filter((e) => e.id !== emp.id));
      log(`Deleted ${emp.name}`);
      toast(`${emp.name} was deleted`, {
        type: "info",
        action: {
          label: "Undo",
          run: () => {
            setEmployees((list) => {
              if (list.some((e) => e.id === emp.id)) return list;
              const copy = [...list];
              copy.splice(Math.min(index, copy.length), 0, emp);
              return copy;
            });
            setFlashId(emp.id);
            log(`Restored ${emp.name}`);
          },
        },
      });
      setConfirm(null);
    },
  });

  const askClearAll = () => setConfirm({
    title: "Clear all data?",
    message: `All ${employees.length} employees will be permanently removed from this browser.`,
    confirmLabel: "Clear all",
    onConfirm: () => {
      setEmployees([]);
      log("Cleared all employee data");
      toast("All employees were removed", { type: "info" });
      setConfirm(null);
    },
  });

  const loadSample = () => {
    const have = new Set(employees.map((e) => e.email.toLowerCase()));
    const fresh = createSampleEmployees().filter((s) => !have.has(s.email.toLowerCase()));
    if (!fresh.length) return toast("Sample employees are already in the list", { type: "info" });
    setEmployees((list) => [...fresh, ...list]);
    log(`Added ${fresh.length} sample employees`);
    toast(`${fresh.length} sample employees added`);
  };

  const exportCsv = (list = employees) => {
    if (!list.length) return toast("There is nothing to export yet", { type: "error" });
    downloadCsv(list);
    toast(`Exported ${list.length} employee${list.length === 1 ? "" : "s"} to CSV`);
  };

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className="app">
      <Sidebar view={view} onNavigate={go} count={employees.length} open={sidebarOpen}
        onClose={() => setSidebarOpen(false)} onAdd={openAdd} />

      <div className="main">
        <Topbar search={search} onSearch={handleSearch} onAdd={openAdd} theme={theme} onToggleTheme={toggleTheme}
          activity={activity} seenAt={seenAt} onSeen={markSeen} onClearActivity={clearActivity}
          onMenu={() => setSidebarOpen(true)} onNavigate={go} onExport={() => exportCsv()} searchRef={searchRef} />

        <main className="content" key={view}>
          {view === "dashboard" && (
            <DashboardView employees={employees} onAdd={openAdd} onNavigate={go} onPickDepartment={pickDepartment} />
          )}
          {view === "employees" && (
            <EmployeesView employees={employees} search={search} onClearSearch={() => setSearch("")}
              deptFilter={deptFilter} onDeptFilter={setDeptFilter} onAdd={openAdd}
              onEdit={(employee) => setModal({ employee })} onDelete={askDelete}
              onExport={exportCsv} onLoadSample={loadSample} flashId={flashId} />
          )}
          {view === "departments" && (
            <DepartmentsView employees={employees} onPickDepartment={pickDepartment} onAdd={openAdd} />
          )}
          {view === "settings" && (
            <SettingsView theme={theme} onTheme={setTheme} employees={employees}
              onExport={exportCsv} onLoadSample={loadSample} onClearAll={askClearAll} />
          )}
        </main>
      </div>

      {modal && (
        <EmployeeModal employee={modal.employee} employees={employees} onSave={saveEmployee} onClose={() => setModal(null)} />
      )}
      {confirm && <ConfirmDialog {...confirm} onCancel={() => setConfirm(null)} />}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
