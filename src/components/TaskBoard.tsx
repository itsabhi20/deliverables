import { useState } from "react";
import { sampleTasks } from "../data/sampleTasks";
import type { TaskStatus } from "../types/task";
import TaskItem from "./TaskItem";

type FilterStatus = "all" | TaskStatus;

export default function TaskBoard() {
  const [tasks, setTasks] = useState(sampleTasks);
  const [filter, setFilter] = useState<FilterStatus>("all");

  function updateTaskStatus(id: number, status: TaskStatus) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="mt-8 max-w-2xl rounded-xl border bg-gray-50 p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">Task Board</h2>

      <div className="mb-4 flex gap-2">
        {["all", "pending", "in_progress", "done"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status as FilterStatus)}
            className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
          >
            {status}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onStatusChange={updateTaskStatus}
            />
          ))
        ) : (
          <p className="text-gray-500">No tasks match this filter</p>
        )}
      </div>
    </div>
  );
}