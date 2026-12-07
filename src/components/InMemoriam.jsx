// The In Memoriam roll: names and how they were related to an alumni member. No photos.
// Props: entries (an array of { id, name, relation, note })
function InMemoriam(props) {
  return (
    <div className="panel panel-tribute">
      <h5 className="memoriam-title">In Memoriam</h5>
      <p className="memoriam-intro">
        We remember those who have passed on: alumni, and those dear to our members.
      </p>

      <ul className="list-unstyled mb-0">
        {props.entries.map(entry => (
          <li key={entry.id} className="memoriam-entry">
            <p className="memoriam-name">{entry.name}</p>
            <p className="memoriam-relation">{entry.relation}</p>
            {entry.note && <p className="memoriam-note">{entry.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InMemoriam;
