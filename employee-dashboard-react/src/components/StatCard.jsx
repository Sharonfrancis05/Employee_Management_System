import Icon from "./Icon.jsx";
import useCountUp from "../hooks/useCountUp.js";

export default function StatCard({ label, value, format = (n) => Math.round(n), note, icon, tone }) {
  const shown = useCountUp(value);
  return (
    <article className={`stat tone-${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={20} /></span>
      <div>
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{format(shown)}</strong>
        <small className="stat-note">{note}</small>
      </div>
    </article>
  );
}
