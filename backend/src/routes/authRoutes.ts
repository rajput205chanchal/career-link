import express from "express";
import { login, register, getMe } from "../controllers/authController";
import { verifyUser } from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", verifyUser, getMe);

export default router;
