import useTasks from "../hooks/useTasks";
import TaskForm from "../components/TaskForm";
import Statistics from "../components/Statistics";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";

export default function DashboardPage() {
    const {
        tasks,
        filter,
        setFilter,
        addTask,
        toggleComplete,
        deleteTask,
        stats,
    } = useTasks();

    return (
        <div className="dashboard-layout">
            <TaskForm onAddTask={addTask} />
            <main className="main-content">
                <Statistics stats={stats} />
                <FilterBar activeFilter={filter} onFilterChange={setFilter} />
                <TaskList
                    tasks={tasks}
                    onComplete={toggleComplete}
                    onDelete={deleteTask}
                />
            </main>
        </div>
    );
}