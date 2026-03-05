import { useState, useEffect } from "react";

const STORAGE_KEY = "task-dashboard-tasks";

function loadFromStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

function saveToStorage(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
    }
}

export default function useTasks() {
    const [tasks, setTasks] = useState(() => loadFromStorage());
    const [filter, setFilter] = useState("ALL");

    useEffect(() => {
        saveToStorage(tasks);
    }, [tasks]);

    const addTask = (newTask) => {
        setTasks((prev) => [
            ...prev,
            { id: Date.now(), ...newTask, completed: false },
        ]);
    };

    const toggleComplete = (id) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    };

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const filteredTasks = tasks.filter((t) => {
        if (filter === "COMPLETED") return t.completed;
        if (filter === "PENDING") return !t.completed;
        return true;
    });

    const stats = {
        total: tasks.length,
        completed: tasks.filter((t) => t.completed).length,
        pending: tasks.filter((t) => !t.completed).length,
    };

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        addTask,
        toggleComplete,
        deleteTask,
        stats,
    };
}