import mongoose from "mongoose";
import { themeColors } from "../utils";

const resumeSchema = new mongoose.Schema(
  {
    resumeId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    title: { type: String, required: true },
    updatedAt: { type: Date, default: Date.now },
    firstName: { type: String },
    lastName: { type: String },
    jobTitle: { type: String },
    address: { type: String },
    phone: { type: String },
    email: { type: String },
    summary: { type: String },
    experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
    education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
    skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
    projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
    hobbies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hobby" }],
    themeColor: { type: String, default: themeColors[0] },
    selectedLayout: { type: String, default: "classic" },
  },
  {
    strictPopulate: false,
  }
);

const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default Resume;
