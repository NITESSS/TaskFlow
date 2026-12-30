import Task from "../models/Task.js";
import { validationResult } from "express-validator";

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
      });
    }

    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      status,
      priority,
      dueDate,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// GET TASKS
export const getTasks = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
      });
    }

    const {
      search,
      status,
      priority,
      sort = "asc",
      page = "1",
      limit = "5",
    } = req.query;

    const filter = { user: req.user._id };

    if (search) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.title = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [tasks, totalTasks] = await Promise.all([
      Task.find(filter)
        .sort({
          dueDate: sort === "desc" ? -1 : 1,
          _id: 1,
        })
        .skip(skip)
        .limit(Number(limit)),

      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      totalTasks,
      totalPages: Math.ceil(totalTasks / Number(limit)),
      currentPage: Number(page),
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
      });
    }

    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        $set: {
          title,
          description,
          status,
          priority,
          dueDate,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
      });
    }

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
// TASK SUMMARY
export const getTaskSummary = async (req, res) => {
  try {
    const summary = await Task.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const stats = {
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0,
    };

    summary.forEach((item) => {
      stats.total += item.count;

      if (item._id === "Pending") {
        stats.pending = item.count;
      }

      if (item._id === "In Progress") {
        stats.inProgress = item.count;
      }

      if (item._id === "Completed") {
        stats.completed = item.count;
      }
    });

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
