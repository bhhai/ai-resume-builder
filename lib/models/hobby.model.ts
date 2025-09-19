import mongoose, { Document, Schema } from "mongoose";

export interface IHobby extends Document {
  _id: string;
  name: string;
  description?: string;
  category: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const HobbySchema = new Schema<IHobby>(
  {
    name: {
      type: String,
      required: [true, "Hobby name is required"],
      trim: true,
    },
    description: {
      type: String,
      default: null,
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Sports",
        "Arts",
        "Technology",
        "Music",
        "Travel",
        "Reading",
        "Gaming",
        "Cooking",
        "Photography",
        "Other",
      ],
      default: "Other",
    },
    icon: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
    strictPopulate: false,
  }
);

const Hobby =
  mongoose.models.Hobby || mongoose.model<IHobby>("Hobby", HobbySchema);

export default Hobby;
