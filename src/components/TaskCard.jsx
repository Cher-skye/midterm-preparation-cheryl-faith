const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN",
    "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function formatDate(dateStr) {
    if (!dateStr) return "";
    const [, month, day] = dateStr.split("-");
    return `${MONTHS[parseInt(month) - 1]} ${parseInt(day)}`;
}

export default function TaskCard({ task, onComplete, onDelete }) {
    const priorityKey = task.priority.toLowerCase();

    return (
        <div className={`task-card task-card--${priorityKey} ${task.completed ? "task-card--completed" : ""}`}>

            <p className={`task-card__title ${task.completed ? "task-card__title--completed" : ""}`}>
                {task.completed && <span className="task-card__check">✓</span>}
                {task.title}
            </p>

            <div className="task-card__tags">
                <span className="tag tag--category">{task.category}</span>
                <span className={`priority-dot priority-dot--${priorityKey}`} />
                <span className={`tag tag--priority-${priorityKey}`}>{task.priority}</span>
                <span className="tag tag--date">{formatDate(task.deadline)}</span>
            </div>

            <div className="task-card__actions">
                {task.completed ? (
                    <button className="btn-action btn-action--undo" onClick={() => onComplete(task.id)}>
                        Undo
                    </button>
                ) : (
                    <button className="btn-action btn-action--complete" onClick={() => onComplete(task.id)}>
                        Complete
                    </button>
                )}
                <button className="btn-action btn-action--delete" onClick={() => onDelete(task.id)}>
                    Delete
                </button>
            </div>

        </div>
    );
}