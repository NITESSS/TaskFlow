import express from "express";
import { body, query, param } from "express-validator";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskSummary,
} from "../controllers/taskController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/summary", getTaskSummary);
router.post(
  "/",
  [
    body("title")
      .isString()
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ max: 150 })
      .withMessage("Title cannot exceed 150 characters"),

    body("description")
      .optional()
      .isString()
      .withMessage("Description must be a string"),

    body("status")
      .optional()
      .isIn(["Pending", "In Progress", "Completed"])
      .withMessage("Invalid status"),

    body("priority")
      .optional()
      .isIn(["Low", "Medium", "High"])
      .withMessage("Invalid priority"),

    body("dueDate")
      .isString()
      .bail()
      .isISO8601({ strict: true })
      .withMessage("Valid due date is required"),
  ],
  createTask
);
router.get(
  "/",
  [
    query("search").optional().isString().isLength({ max: 150 }),
    query("status")
      .optional()
      .isIn(["Pending", "In Progress", "Completed"]),
    query("priority")
      .optional()
      .isIn(["Low", "Medium", "High"]),
    query("sort").optional().isIn(["asc", "desc"]),
    query("page").optional().isInt({ min: 1, max: 100000 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  getTasks
);
router.put(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid task ID"),

    body("title")
      .isString()
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ max: 150 }),

    body("description").optional().isString(),

    body("status")
      .isString()
      .bail()
      .isIn(["Pending", "In Progress", "Completed"])
      .withMessage("Invalid status"),

    body("priority")
      .isString()
      .bail()
      .isIn(["Low", "Medium", "High"])
      .withMessage("Invalid priority"),

    body("dueDate")
      .isString()
      .bail()
      .isISO8601({ strict: true })
      .withMessage("Invalid due date"),
  ],
  updateTask
);

router.delete(
  "/:id",
  param("id").isMongoId().withMessage("Invalid task ID"),
  deleteTask
);
export default router;