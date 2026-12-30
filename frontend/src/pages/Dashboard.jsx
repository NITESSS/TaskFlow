import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import TaskFilters from "../components/TaskFilters";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Pagination from "../components/Pagination";
import api from "../services/api";
import { Loader2 } from "lucide-react";

function Dashboard() {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    sort: "asc",
    page: 1,
    limit: 5,
  });

  const [summary, setSummary] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [tasks, setTasks] = useState([]);
  const [taskLoading, setTaskLoading] = useState(true);
  const [taskError, setTaskError] = useState("");
  const [totalPages, setTotalPages] = useState(0);

  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [refresh, setRefresh] = useState(0);

  // FETCH SUMMARY
  useEffect(() => {
    const controller = new AbortController();

    const fetchSummary = async () => {
      try {
        setError("");

        const response = await api.get("/tasks/summary", {
          signal: controller.signal,
        });

        setSummary(response.data);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error.response?.data?.message ||
            "Failed to load task summary"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => controller.abort();
  }, [refresh]);

  // FETCH TASKS
  useEffect(() => {
    const controller = new AbortController();

    const fetchTasks = async () => {
      try {
        setTaskLoading(true);
        setTaskError("");

        const params = {
          page: filters.page,
          limit: filters.limit,
          sort: filters.sort,
        };

        if (filters.search.trim()) {
          params.search = filters.search.trim();
        }

        if (filters.status) {
          params.status = filters.status;
        }

        if (filters.priority) {
          params.priority = filters.priority;
        }

        const response = await api.get("/tasks", {
          params,
          signal: controller.signal,
        });

        setTasks(response.data.tasks);
        setTotalPages(response.data.totalPages);

        const lastPage = Math.max(1, response.data.totalPages);

        if (filters.page > lastPage) {
          setFilters((prev) => ({
            ...prev,
            page: lastPage,
          }));
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setTaskError(
          error.response?.data?.message ||
            "Failed to load tasks"
        );
      } finally {
        if (!controller.signal.aborted) {
          setTaskLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchTasks, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters, refresh]);

  // DELETE TASK
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${id}`);

      if (tasks.length === 1 && filters.page > 1) {
        setFilters((prev) => ({
          ...prev,
          page: prev.page - 1,
        }));
      }

      setRefresh((prev) => prev + 1);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete task"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8">

        {/* Dashboard Heading */}
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your tasks and track your progress.
        </p>

        {/* Summary Cards */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2
              size={36}
              className="animate-spin text-violet-600"
            />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="bg-red-50 text-red-600 p-4 rounded-xl mt-6"
          >
            {error}
          </div>
        ) : (
          <SummaryCards summary={summary} />
        )}

        {/* Task Filters */}
        <TaskFilters
          filters={filters}
          setFilters={setFilters}
          onAddTask={() => {
            setSelectedTask(null);
            setShowModal(true);
          }}
        />

        {/* Task List */}
        <div className="mt-6 space-y-4">
          {taskLoading ? (
            <div className="flex justify-center py-12">
              <Loader2
                size={36}
                className="animate-spin text-violet-600"
              />
            </div>
          ) : taskError ? (
            <div
              role="alert"
              className="bg-red-50 text-red-600 p-4 rounded-xl"
            >
              {taskError}
            </div>
          ) : tasks.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl text-center py-12">
              <h3 className="text-lg font-semibold text-slate-700">
                No tasks found
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                Add a new task or change your filters.
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={(task) => {
                  setSelectedTask(task);
                  setShowModal(true);
                }}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        {!taskLoading && !taskError && (
          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            onPageChange={(page) =>
              setFilters((prev) => ({
                ...prev,
                page,
              }))
            }
          />
        )}

        {/* Add and Edit Task Modal */}
        {showModal && (
          <TaskForm
            task={selectedTask}
            onClose={() => {
              setShowModal(false);
              setSelectedTask(null);
            }}
            onSuccess={() => {
              setShowModal(false);
              setSelectedTask(null);
              setRefresh((prev) => prev + 1);
            }}
          />
        )}

      </main>
    </div>
  );
}

export default Dashboard;