import express from "express";

import createExam from "./createExam.js";
import getAvailableExams from "./getAvailableExams.js";
import getExam from "./get-exam.js";
import submitExam from "./submitExam.js";
import getTeacherExams from "./getTeacherExams.js";

const router = express.Router();

router.post("/create", createExam);
router.get("/available", getAvailableExams);
router.get("/getExam", getExam);
router.post("/submit", submitExam);
router.get("/teacherExams", getTeacherExams);

export default router;
