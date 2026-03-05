import { useState } from "react";
import useTaskForm from "../hooks/useTaskForm";

const CATEGORIES = ["Study", "Work", "Health", "Personal", "Other"];

export default function TaskForm({ onAddTask }) {
    const { form, errors, handleChange, handleSubmit } = useTaskForm(onAddTask);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <aside className="sidebar">

            <p className="sidebar__title" onClick={() => setIsOpen((prev) => !prev)}>
                Add New Task
                <span className={`sidebar__toggle-icon ${isOpen ? "sidebar__toggle-icon--open" : ""}`}>
                    ▼
                </span>
            </p>

            <div className={`sidebar__form ${isOpen ? "sidebar__form--open" : ""}`}>

                <div className="form-group">
                    <label className="form-label">Task Title</label>
                    <input
                        className={`form-input ${errors.title ? "form-input--error" : ""}`}
                        type="text"
                        placeholder="e.g. Study React"
                        value={form.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                    />
                    {errors.title && <p className="form-error">{errors.title}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                        className={`form-select ${errors.category ? "form-select--error" : ""}`}
                        value={form.category}
                        onChange={(e) => handleChange("category", e.target.value)}
                    >
                        <option value="">Select category...</option>
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    {errors.category && <p className="form-error">{errors.category}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Priority</label>
                    <div className="radio-group">
                        {["Low", "Medium", "High"].map((p) => (
                            <label key={p} className="radio-label">
                                <input
                                    type="radio"
                                    name="priority"
                                    value={p}
                                    checked={form.priority === p}
                                    onChange={() => handleChange("priority", p)}
                                />
                                {p}
                            </label>
                        ))}
                    </div>
                    {errors.priority && <p className="form-error">{errors.priority}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Deadline</label>
                    <div className="input-icon-wrapper">
                        <input
                            className={`form-input ${errors.deadline ? "form-input--error" : ""}`}
                            type="date"
                            value={form.deadline}
                            onChange={(e) => handleChange("deadline", e.target.value)}
                        />
                        <span className="input-icon">🗒</span>
                    </div>
                    {errors.deadline && <p className="form-error">{errors.deadline}</p>}
                </div>

                <button className="btn-submit" onClick={handleSubmit}>
                    + Add Task
                </button>

            </div>
        </aside>
    );
}