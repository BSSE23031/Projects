import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import quizzesRoutes from "./quizzes/index.js";
import examsRoutes from "./exams/index.js";
import resultsRoutes from "./results/index.js";
import usersRoutes from "./users/index.js";

// 🔹 ES module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 SERVE FRONTEND (public folder)
app.use(express.static(path.join(__dirname, "public")));

// 🔹 API ROUTES
app.use("/quizzes", quizzesRoutes);
app.use("/exams", examsRoutes);
app.use("/results", resultsRoutes);
app.use("/users", usersRoutes);

// 🔹 DEFAULT HOMEPAGE → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 🔹 SERVER START
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
