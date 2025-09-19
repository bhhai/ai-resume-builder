import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: { type: String },
    rating: { type: Number },
  },
  {
    strictPopulate: false,
  }
);

const Skill = mongoose.models.Skill || mongoose.model("Skill", skillSchema);

export default Skill;
