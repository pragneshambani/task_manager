"use client";
import { Task } from "../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  return (
    <li className="flex items-center gap-2 border p-2 rounded">
      {/* Done/Open toggle */}
      <button
        className={`px-3 py-1 rounded ${
          task.isComplete ? "bg-gray-500" : "bg-green-600"
        } text-white`}
        onClick={() => onToggle(task.id)}
      >
        {task.isComplete ? "Undo" : "Done"}
      </button>

      {/* Delete button */}
      <button
        className="bg-red-600 text-white px-3 py-1 rounded"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>

      {/* Editable Title */}
       {/* Editable task title */}
      <input
        type="text"
        value={task.title}
        onChange={(e) => onEdit(task.id, e.target.value)}
        className={`flex-grow border-b ${task.isComplete ? "line-through text-gray-400" : ""}`}
      />
    </li>
  );
}
