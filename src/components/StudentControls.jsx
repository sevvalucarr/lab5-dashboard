export default function StudentControls({
  filter,
  onFilterChange,
  searchTerm,
  onSearchChange,
  sortOrder,
  onToggleSort,
}) {
  return (
    <div className="controls">
      <div className="filters">
        <button
          type="button"
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          all
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'pass' ? 'active' : ''}`}
          onClick={() => onFilterChange('pass')}
        >
          pass
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'fail' ? 'active' : ''}`}
          onClick={() => onFilterChange('fail')}
        >
          fail
        </button>
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <button type="button" className="btn sort-btn" onClick={onToggleSort}>
        {sortOrder === 'desc' ? 'Sort: High → Low' : 'Sort: Low → High'}
      </button>
    </div>
  )
}
