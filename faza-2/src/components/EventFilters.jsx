export const EventFilters = ({ activeFilter, onFilterChange, searchText, onSearchChange }) => {
  let allClass = 'filter-button';
  let featuredClass = 'filter-button';

  if (activeFilter === 'all') {
    allClass = 'filter-button filter-button-active';
  } else if (activeFilter === 'featured') {
    featuredClass = 'filter-button filter-button-active';
  }

  return (
    <div className="toolbar">
      <input
        className="toolbar-search"
        type="text"
        placeholder="Pretraži po nazivu, mestu ili kategoriji..."
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div className="filter-group">
        <button type="button" className={allClass} onClick={() => onFilterChange('all')}>
          Svi
        </button>
        <button type="button" className={featuredClass} onClick={() => onFilterChange('featured')}>
          Istaknuti
        </button>
      </div>
    </div>
  );
};