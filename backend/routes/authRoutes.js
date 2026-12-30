import express from "express";
import { body } from "express-validator";
import {
  registerUser,
  loginUser,
} from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";
const router = express.Router();

router.post(
  "/register",
  [
    body("name")
      .isString()
      .withMessage("Name must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Name is required"),

    body("email")
      .isString()
      .bail()
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .toLowerCase(),

    body("password")
      .isString()
      .bail()
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters")
      .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
      .withMessage("Password must be at most 72 bytes"),
  ],
  registerUser
);
router.post(
  "/login",
  [
    body("email")
      .isString()
      .bail()
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .toLowerCase(),

    body("password")
      .isString()
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
      .withMessage("Password must be at most 72 bytes"),
  ],
  loginUser
);
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    user: req.user,
  });
});
export default router;