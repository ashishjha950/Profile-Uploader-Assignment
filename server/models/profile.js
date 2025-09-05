import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    profilePhoto: {
      type: String,
      required: true
    },
  },
  { timestamps: true }
);

const profileModel = mongoose.model("Profile", profileSchema);

export default profileModel;
