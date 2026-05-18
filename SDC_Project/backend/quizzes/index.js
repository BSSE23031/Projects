import express from "express";

import createQuiz from "./createQuiz.js";
import getAvailableQuizzes from "./getAvailableQuizzes.js";
import getQuiz from "./getQuiz.js";
import submitQuiz from "./submitQuiz.js";
import getTeacherQuizzes from "./getTeacherQuizzes.js";

const router = express.Router();

router.post("/create", createQuiz);
router.get("/available", getAvailableQuizzes);
router.get("/getquiz", getQuiz);
router.post("/submit", submitQuiz);
router.get("/teacherQuizzes", getTeacherQuizzes);

export default router;
