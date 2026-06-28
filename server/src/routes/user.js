import express from "express";
import { getUserById, login, signup } from "../controller/user.js";
import { authMiddleware } from "../middleware/user.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.use(authMiddleware);
router.get("/:id", getUserById);

export default router;
