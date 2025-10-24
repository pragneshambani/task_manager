import TaskList from "../components/TaskList";

export default function HomePage() {
  return (
    <div>
      <h2 className="text-2xl mb-2">My Tasks</h2>
      <TaskList /> {/* ✅ show on load */}
    </div>
  );
}