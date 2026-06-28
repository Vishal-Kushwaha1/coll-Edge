import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./db/db.js";
import userRouter from "./routes/user.js";
import taskRouter from "./routes/task.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running fine");
});

app.use("/user", userRouter);
app.use("/task", taskRouter);

const port = process.env.PORT || 3000;
await connectDB();
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
