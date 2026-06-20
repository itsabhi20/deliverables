import type { Task, TaskStatus } from "../types/task";

type TaskItemProps = {
  task: Task;
  onStatusChange: (id: number, status: TaskStatus) => void;
};

export default function TaskItem({ task, onStatusChange }: TaskItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm">
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        <p className="text-sm text-gray-500">Status: {task.status}</p>
      </div>

      <select
        value={task.status}
        onChange={(e) =>
          onStatusChange(task.id, e.target.value as TaskStatus)
        }
        className="rounded border px-3 py-1"
      >
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}