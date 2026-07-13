import { useState, useEffect } from "react";

function normalizeTask(item, index) {
    if (typeof item === "string") {
        return {
            id: index,
            description: item.trim(),
            status: "0"
        };
    }

    if (item && typeof item === "object") {
        const description = String(item.description ?? item.task ?? item.title ?? "").trim();
        return {
            id: item.id ?? index,
            description,
            status: String(item.status ?? item.done ?? "0")
        };
    }

    return {
        id: index,
        description: String(item ?? "").trim(),
        status: "0"
    };
}

function useTask() {
    const [tasks, setTasks] = useState(() => {
        if (typeof window === "undefined") return [];
        const saved = localStorage.getItem("tasks");
        if (!saved) return [];

        try {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed)
                ? parsed.map(normalizeTask)
                : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        const trimmedTask = task.trim();
        if (!trimmedTask) return;

        const newTask = {
            id: Date.now(),
            description: trimmedTask,
            status: "0"
        };

        setTasks((prevTasks) => [...prevTasks, newTask]);
    };

    return { tasks, addTask };
}

export default useTask;

