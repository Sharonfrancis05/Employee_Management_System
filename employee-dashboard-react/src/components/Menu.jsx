import { useCallback, useEffect, useRef, useState } from "react";
import useClickOutside from "../hooks/useClickOutside.js";

/* Button + popover. `children` can be a node or a function receiving `close`. */
export default function Menu({ trigger, triggerClass = "icon-btn", label, onOpenChange, children, width }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close);

  useEffect(() => {
    if (wasOpen.current !== open) { wasOpen.current = open; onOpenChange?.(open); }
  }, [open, onOpenChange]);

  return (
    <div className="menu" ref={ref} onKeyDown={(e) => e.key === "Escape" && close()}>
      <button type="button" className={triggerClass} aria-label={label} aria-haspopup="menu"
        aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {trigger}
      </button>
      {open && (
        <div className="menu-panel" role="menu" style={width ? { width } : undefined}>
          {typeof children === "function" ? children(close) : children}
        </div>
      )}
    </div>
  );
}
