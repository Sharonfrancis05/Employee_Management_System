export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const list = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) list.push(p);
    else if (list[list.length - 1] !== "…") list.push("…");
  }
  return (
    <nav className="pager" aria-label="Pagination">
      <button className="btn small" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      {list.map((p, i) => p === "…"
        ? <span key={`d${i}`} className="muted">…</span>
        : <button key={p} className={`btn small${p === page ? " primary" : ""}`} aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}>{p}</button>)}
      <button className="btn small" disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}
