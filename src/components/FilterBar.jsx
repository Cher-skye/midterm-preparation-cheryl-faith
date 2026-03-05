const FILTERS = ["ALL", "COMPLETED", "PENDING"];

export default function FilterBar({ activeFilter, onFilterChange }) {
    return (
        <section>
            <p className="section-label">Filter Tasks</p>
            <div className="filter-group">
                {FILTERS.map((f) => (
                    <button
                        key={f}
                        className={`filter-btn ${activeFilter === f ? "filter-btn--active" : ""}`}
                        onClick={() => onFilterChange(f)}
                    >
                        {f}
                    </button>
                ))}
            </div>
        </section>
    );
}