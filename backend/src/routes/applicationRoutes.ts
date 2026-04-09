import express from "express";
import {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  parseJD
} from "../controllers/applicationController";
import { verifyUser } from "../middleware/authMiddleware";

const router = express.Router();

router.use(verifyUser);

router.get("/", getApplications);
router.get("/:id", getApplicationById);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

router.post("/parse", parseJD);

export default router;
