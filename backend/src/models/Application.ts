import mongoose, { Schema, Document } from "mongoose";

export enum ApplicationStatus {
  APPLIED = "Applied",
  PHONE_SCREEN = "Phone Screen",
  INTERVIEW = "Interview",
  OFFER = "Offer",
  REJECTED = "Rejected",
}

export interface IApplication extends Document {
  userId: mongoose.Types.ObjectId;
  company: string;
  role: string;
  jdText?: string;
  jdLink?: string;
  skills: string[];
  niceToHave: string[];
  seniority?: string;
  location?: string;
  status: ApplicationStatus;
  notes?: string;
  salaryRange?: string;
  dateApplied: Date;
  resumeSuggestions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    jdText: { type: String },
    jdLink: { type: String },
    skills: [{ type: String }],
    niceToHave: [{ type: String }],
    seniority: { type: String },
    location: { type: String },
    status: {
      type: String,
      enum: Object.values(ApplicationStatus),
      default: ApplicationStatus.APPLIED,
    },
    notes: { type: String },
    salaryRange: { type: String },
    dateApplied: { type: Date, default: Date.now },
    resumeSuggestions: [{ type: String }],
  },
  { timestamps: true }
);

const Application = mongoose.model<IApplication>("Application", applicationSchema);
export default Application;
