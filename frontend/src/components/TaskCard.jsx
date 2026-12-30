import { CalendarDays, Pencil, Trash2 } from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {
  const priorityColors = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-600",
    Low: "bg-green-50 text-green-600",
  };

  const statusColors = {
    Pending: "bg-amber-50 text-amber-600",
    "In Progress": "bg-blue-50 text-blue-600",
    Completed: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-all duration-300">

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

        {/* Task Details */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-slate-900 break-word">
            {task.title}
          </h3>

          <p className="text-sm text-slate-500 mt-1 break-word">
            {task.description}
          </p>

          <div className="flex items-center gap-2 mt-3 text-slate-400 text-sm">
            <CalendarDays size={16} />

            {new Date(task.dueDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone: "UTC",
            })}
          </div>
        </div>

        {/* Status and Priority */}
        <div className="flex items-center flex-wrap gap-3">

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              priorityColors[task.priority]
            }`}
          >
            {task.priority}
          </span>

          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              statusColors[task.status]
            }`}
          >
            {task.status}
          </span>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="p-2.5 rounded-xl text-slate-400 hover:bg-violet-50 hover:text-violet-600 transition cursor-pointer"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            className="p-2.5 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>
    </div>
  );
}

export default TaskCard;