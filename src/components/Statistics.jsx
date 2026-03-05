export default function Statistics({ stats }) {
    return (
        <section>
            <p className="section-label">Statistics</p>
            <div className="stats-grid">
                <div className="stat-box">
                    <p className="stat-box__value stat-box__value--dark">{stats.total}</p>
                    <p className="stat-box__label">Total Tasks</p>
                </div>
                <div className="stat-box">
                    <p className="stat-box__value stat-box__value--gold">{stats.completed}</p>
                    <p className="stat-box__label">Completed</p>
                </div>
                <div className="stat-box">
                    <p className="stat-box__value stat-box__value--gold">{stats.pending}</p>
                    <p className="stat-box__label">Pending</p>
                </div>
            </div>
        </section>
    );
}