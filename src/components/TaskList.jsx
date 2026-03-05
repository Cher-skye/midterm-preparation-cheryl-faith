import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onComplete, onDelete }) {
    return (
        <section>
            <p className="section-label">Task List</p>
            <div className="task-list">
                {tasks.length === 0 ? (
                    <p className="task-list__empty">No tasks to show.</p>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onComplete={onComplete}
                            onDelete={onDelete}
                        />
                    ))
                )}
            </div>
        </section>
    );
}