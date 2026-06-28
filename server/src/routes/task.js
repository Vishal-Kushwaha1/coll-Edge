import express from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "../controller/task.js";
import { authMiddleware } from "../middleware/user.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
