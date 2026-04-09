import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import Application, { ApplicationStatus } from "../models/Application";
import AsyncWrapper from "../utils/AsyncWrapper";
import ExpressError from "../utils/ExpressError";
import { parseJobDescription, generateResumeSuggestions } from "../services/aiService";

export const getApplications = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const applications = await Application.find({ userId: req.user.id }).sort({ updatedAt: -1 });
  res.status(200).json({ success: true, data: applications });
});

export const getApplicationById = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const application = await Application.findOne({ _id: req.params.id, userId: req.user.id });
  if (!application) {
    throw new ExpressError(404, "Application not found", false);
  }
  res.status(200).json({ success: true, data: application });
});

export const createApplication = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const applicationData = { ...req.body, userId: req.user.id };
  const application = new Application(applicationData);
  await application.save();
  res.status(201).json({ success: true, data: application });
});

export const updateApplication = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!application) {
    throw new ExpressError(404, "Application not found", false);
  }
  res.status(200).json({ success: true, data: application });
});

export const deleteApplication = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!application) {
    throw new ExpressError(404, "Application not found", false);
  }
  res.status(200).json({ success: true, message: "Application deleted" });
});

export const parseJD = AsyncWrapper(async (req: AuthRequest, res: Response) => {
  const { jdText } = req.body;
  if (!jdText) {
    throw new ExpressError(400, "Job description text is required", false);
  }

  const parsedData = await parseJobDescription(jdText);
  const suggestions = await generateResumeSuggestions(jdText);

  res.status(200).json({
    success: true,
    data: {
      ...parsedData,
      resumeSuggestions: suggestions,
    },
  });
});
