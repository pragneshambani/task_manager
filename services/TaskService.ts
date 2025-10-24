import { Task } from "../types/Task"; // adjust path

export default class TaskService {
    private apiUrl = "https://localhost:7258/Task";

    async getTasks(): Promise<Task[]> {
        try {
            const res = await fetch(this.apiUrl);
            if (!res.ok) throw new Error("Failed to fetch tasks");
            return await res.json();
        } catch (err) {
            console.error("Error fetching tasks:", err);
            return [];
        }
    }

    async addTask(title: string, status: boolean = false): Promise<Task> {
        // Encode title to safely use in URL
        const params = new URLSearchParams({
            name: title,              // task title
            status: status.toString() // true or false
        });

        const res = await fetch(`${this.apiUrl}?${params.toString()}`, {
            method: "POST",
        });

        if (!res.ok) {
            throw new Error("Failed to add task");
        }

        return res.json();
    }

    async deleteTask(id: number): Promise<void> {
    await fetch(`https://localhost:7258/Task/DeleteTask?id=${id}`, {
        method: "DELETE",
    });
}


    async toggleTask(id: number, currentStatus: boolean): Promise<void> {
        // Flip the status
        const newStatus = !currentStatus;

        const params = new URLSearchParams({
            id: id.toString(),
            status: newStatus.toString(),
        });

        const res = await fetch(`${this.apiUrl}/ToggleTask?${params.toString()}`, {
            method: "PUT",
        });

        if (!res.ok) {
            throw new Error(`Failed to toggle task with id ${id}`);
        }
    }

    async editTask(id: number, title: string): Promise<void> {
        // Encode title for URL
        const params = new URLSearchParams({
            id: id.toString(),
            title: title,
        });

        const res = await fetch(`${this.apiUrl}/UpdateTask?${params.toString()}`, {
            method: "PUT",
        });

        if (!res.ok) {
            throw new Error(`Failed to edit task with id ${id}`);
        }
    }
}
