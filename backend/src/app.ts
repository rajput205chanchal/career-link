import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import ExpressError from "./utils/ExpressError.js";
import authRoutes from "./routes/authRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import cookieParser from "cookie-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";

const app = express();
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://career-link-smoky.vercel.app",
      "https://career-link-1.onrender.com"
    ],
    credentials: true,
  })
);

app.use(express.static("public"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use("/api/images", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from the AI Job Application Tracker backend!");
});

// Catch-all for undefined routes
app.all("*", (req: Request, res: Response, next: NextFunction) => {
  next(new ExpressError(404, "Page Not Found!", false));
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  let {
    status = 500,
    message = "Internal server issue",
    success = false,
  } = err;
  res.status(status).send({ message, success });
});

export default app;
