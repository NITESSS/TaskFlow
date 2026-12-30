import { Search, Plus } from "lucide-react";

function TaskFilters({ filters, setFilters, onAddTask }) {
  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
      page: 1,
    }));
  };

  return (
    <div className="mt-8">

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-slate-900">
          My Tasks
        </h2>

        <button
          onClick={onAddTask}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-3">

        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            name="search"
            placeholder="Search tasks..."
            aria-label="Search tasks"
            value={filters.search}
            onChange={handleChange}
            className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
        </div>

        {/* Status */}
        <select
          name="status"
          aria-label="Filter by status"
          value={filters.status}
          onChange={handleChange}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none focus:border-violet-500 cursor-pointer"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Priority */}
        <select
          name="priority"
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={handleChange}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none focus:border-violet-500 cursor-pointer"
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {/* Sorting */}
        <select
          name="sort"
          aria-label="Sort by due date"
          value={filters.sort}
          onChange={handleChange}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-600 outline-none focus:border-violet-500 cursor-pointer"
        >
          <option value="asc">Due Date: Earliest</option>
          <option value="desc">Due Date: Latest</option>
        </select>

      </div>
    </div>
  );
}

export default TaskFilters;