/* Wraps the part of `text` that matches `term` in <mark>. */
export default function Highlight({ text, term }) {
  if (!term) return text;
  const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.split(new RegExp(`(${safe})`, "ig")).map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : part
  );
}
