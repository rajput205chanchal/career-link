import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";
import AsyncWrapper from "../utils/AsyncWrapper";
import ExpressError from "../utils/ExpressError";

export const register = AsyncWrapper(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ExpressError(400, "Please provide name, email, and password", false);
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ExpressError(400, "Email already in use", false);
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = new User({
    name,
    email,
    password: hashedPassword,
  });

  await user.save();

  res.status(201).json({
    message: "Registration successful",
    success: true,
  });
});

export const login = AsyncWrapper(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ExpressError(400, "Please provide email and password", false);
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password!))) {
    throw new ExpressError(401, "Invalid email or password", false);
  }

  const token = jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.JWT_SECRET!,
    { expiresIn: "24h" }
  );

  res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    success: true,
  });
});

export const getMe = AsyncWrapper(async (req: any, res: Response) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    throw new ExpressError(404, "User not found", false);
  }
  res.status(200).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    success: true,
  });
});
