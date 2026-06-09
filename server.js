import express from "express";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import cors from "cors";
import userRouter from "./Routes/User.router.js";
import jobRouter from "./Routes/Job.router.js";
import applicationRouter from "./Routes/Applications.router.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 6000;
app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/jobs", jobRouter);
app.use("/api/applications", applicationRouter);

connectDB();

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
