import { useCallback, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import useClickOutside from "../hooks/useClickOutside.js";

/* Custom dropdown. options: [{ value, label, color?, hint? }] */
export default function Select({ id, value, onChange, options, placeholder = "Select", error, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close);

  const selected = options.find((o) => o.value === value);

  const onKeyDown = (e) => {
    if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); }
  };

  return (
    <div className="select" ref={ref} onKeyDown={onKeyDown}>
      <button id={id} type="button" className={`select-btn${error ? " invalid" : ""}`}
        aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}>
        {selected ? (
          <span className="select-val">
            {selected.color && <i className="dot" style={{ background: selected.color }} />}
            {selected.label}
          </span>
        ) : <span className="select-ph">{placeholder}</span>}
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <ul className="select-panel" role="listbox">
          {options.map((o) => (
            <li key={o.value}>
              <button type="button" role="option" aria-selected={o.value === value}
                className={o.value === value ? "on" : ""}
                onClick={() => { onChange(o.value); setOpen(false); }}>
                {o.color && <i className="dot" style={{ background: o.color }} />}
                <span>{o.label}</span>
                {o.hint != null && <em>{o.hint}</em>}
                {o.value === value && <Icon name="check" size={15} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
