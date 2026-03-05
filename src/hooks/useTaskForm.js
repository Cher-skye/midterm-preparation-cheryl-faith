import { useState } from "react";

const EMPTY_FORM = {
    title: "",
    category: "",
    priority: "",
    deadline: "",
};

export default function useTaskForm(onSubmitSuccess) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    const validate = () => {
        const e = {};
        if (!form.title.trim()) e.title = "Title is required";
        if (!form.category) e.category = "Category must be selected";
        if (!form.priority) e.priority = "Priority must be chosen";
        if (!form.deadline) e.deadline = "Deadline is required";
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length > 0) {
            setErrors(e);
            return;
        }
        onSubmitSuccess({ ...form });
        setForm(EMPTY_FORM);
        setErrors({});
    };

    return { form, errors, handleChange, handleSubmit };
}