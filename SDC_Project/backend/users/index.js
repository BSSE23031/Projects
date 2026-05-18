import express from "express";

import loginUser from "./loginUser.js";
import signupUser from "./signupUser.js";

const router = express.Router();
router.post("/login", loginUser);
router.post("/signup", signupUser);
export default router;
