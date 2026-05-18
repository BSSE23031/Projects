import express from "express";

import getAllStudentExamResults from "./getAllStudentExamResults.js";
import getAllStudentQuizResults from "./getAllStudentQuizResults.js";
import getExamResults from "./getExamResults.js";
import getQuizResults from "./getQuizResults.js";

const router = express.Router();
router.get("/allStudentExam", getAllStudentExamResults);
router.get("/allStudentQuiz", getAllStudentQuizResults);
router.get("/exam", getExamResults);
router.get("/quiz", getQuizResults);
export default router;
