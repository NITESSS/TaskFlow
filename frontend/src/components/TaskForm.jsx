import { useState, useEffect, useRef } from "react";
import { X, Loader2 } from "lucide-react";
import api from "../services/api";

function TaskForm({ task, onClose, onSuccess }) {
  const dialogRef = useRef(null);

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "Pending",
    priority: task?.priority || "Medium",
    dueDate: task?.dueDate?.slice(0, 10) || "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => dialog.close();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Task title is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (task) {
        await api.put(`/tasks/${task._id}`, formData);
      } else {
        await api.post("/tasks", formData);
      }

      onSuccess();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to save task"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="form-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!loading) onClose();
      }}
      className="m-auto w-[92%] max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-sm max-h-[90vh] overflow-y-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2
          id="form-title"
          className="text-2xl font-bold text-slate-900"
        >
          {task ? "Edit Task" : "Add Task"}
        </h2>

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Close"
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
        >
          <X size={22} />
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-red-50 text-red-600 text-sm p-3 rounded-xl mb-4"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Task Title
          </label>

          <input
            id="title"
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            maxLength={150}
            required
            className={inputStyle}
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Description
          </label>

          <textarea
            id="description"
            name="description"
            placeholder="Enter task description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className={`${inputStyle} resize-none`}
          />
        </div>

        {/* Status and Priority */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div>
            <label
              htmlFor="status"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Status
            </label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="priority"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Priority
            </label>

            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

        </div>

        {/* Due Date */}
        <div>
          <label
            htmlFor="dueDate"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Due Date
          </label>

          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            required
            className={inputStyle}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-3">

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-medium cursor-pointer disabled:opacity-60"
          >
            {loading && (
              <Loader2 size={18} className="animate-spin" />
            )}

            {loading
              ? "Saving..."
              : task
              ? "Update Task"
              : "Create Task"}
          </button>

        </div>

      </form>
    </dialog>
  );
}

export default TaskForm;