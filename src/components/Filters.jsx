function Filters({ greasedOnly, onGreasedChange, sortBy, onSortChange }) {
  return (
    <div className="ui form" style={{ margin: "1.5rem 0" }}>
      <div className="inline fields">
        <div className="field">
          <div className="ui checkbox">
            <input
              type="checkbox"
              id="greased-filter"
              checked={greasedOnly}
              onChange={(e) => onGreasedChange(e.target.checked)}
            />
            <label htmlFor="greased-filter">Greased Pigs Only?</label>
          </div>
        </div>
        <div className="field">
          <label htmlFor="sort-hogs">Sort by:</label>
          <select
            id="sort-hogs"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="">None</option>
            <option value="name">Name</option>
            <option value="weight">Weight</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Filters;
