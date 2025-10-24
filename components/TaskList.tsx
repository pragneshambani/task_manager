'use client';

import { useEffect, useState } from "react";
import TaskItem from "./TaskItem";
import TaskService from "../services/TaskService";
import { Task } from "../types/Task";

const taskService = new TaskService();

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        const loadTasks = async () => {
            const data = await taskService.getTasks();
            setTasks(data);
        };
        loadTasks();
    }, []);

    const handleAddTask = async () => {
        if (!newTask.trim()) return;

        const task = await taskService.addTask(newTask);
        setTasks(prevTasks => [task, ...prevTasks]);
        setNewTask("");
    };

    const handleDelete = async (id: number) => {
        await taskService.deleteTask(id);
        setTasks(tasks.filter(task => task.id !== id));
    };

    const handleToggle = async (id: number) => {
        const task = tasks.find(t => t.id === id);
        if (!task) return;

        await taskService.toggleTask(id, task.isComplete);

        setTasks(prevTasks =>
            prevTasks.map(t =>
                t.id === id ? { ...t, isComplete: !t.isComplete } : t
            )
        );
    };


    const handleEdit = async (id: number, title: string) => {
        await taskService.editTask(id, title);
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title } : task
        ));
    };

    return (
        <div>
            {/* Add Task */}
            <div className="flex gap-2 mb-4">
                <input
                    className="border px-2 py-1 flex-grow"
                    placeholder="Enter task title"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                />
                <button
                    className="bg-blue-600 text-white px-4 py-1 rounded"
                    onClick={handleAddTask}
                >
                    Add
                </button>
            </div>

            {/* Task List */}
            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                <ul className="space-y-2">
                    {
                        tasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={{ ...task, completed: task.isComplete }}
                                onToggle={handleToggle}
                                onDelete={handleDelete}
                                onEdit={handleEdit}
                            />
                        ))}
                </ul>
            )}
        </div>
    );
}