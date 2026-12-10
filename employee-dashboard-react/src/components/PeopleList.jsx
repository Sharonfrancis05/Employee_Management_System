import Avatar from "./Avatar.jsx";
import EmptyState from "./EmptyState.jsx";

/* Compact list of people used for "Recently added" and "Top earners". */
export default function PeopleList({ title, subtitle, items, meta, onViewAll, icon }) {
  return (
    <section className="card">
      <header className="card-head">
        <div><h3>{title}</h3><p className="muted">{subtitle}</p></div>
        {onViewAll && items.length > 0 && <button className="link-btn" onClick={onViewAll}>View all</button>}
      </header>
      {items.length === 0 ? (
        <EmptyState icon={icon} title="No employees yet" text="They will show up here." />
      ) : (
        <ul className="people">
          {items.map((e) => (
            <li key={e.id}>
              <Avatar name={e.name} department={e.department} />
              <div><strong>{e.name}</strong><small className="muted block">{e.department}</small></div>
              <span className="people-meta">{meta(e)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
