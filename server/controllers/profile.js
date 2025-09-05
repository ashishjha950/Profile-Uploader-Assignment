import profileModel from "../models/profile.js";
import { v2 as cloudinary } from "cloudinary";

export const createProfile = async (req, res) => {
  try {
    const { name, email, age, profilePhoto } = req.body;

    if (!name || !email || !age || !profilePhoto) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Upload Base64 to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(profilePhoto, {
      folder: "class_Assignment_Profiles",
    });

    const newProfile = await profileModel.create({
      name,
      email,
      age,
      profilePhoto: uploadRes.secure_url,
    });

    res.status(201).json({ success: true, message: "User Registered Successfully!", user: newProfile });
  } catch (err) {
    console.log("Error creating profile:", err);
    res.status(500).json({ message: "Something went wrong!", error: err.message });
  }
};

export const fetchProfiles = async (req, res) => {
  try {
    const profiles = await profileModel.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(profiles);
  } catch (err) {
    console.error("Error fetching profiles:", err);
    res.status(500).json({ message: "Failed to fetch profiles", error: err.message });
  }
};
