import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema({
  org: String,
  role: String,
  description: String,
  url: String,
});

export default mongoose.model("Experience", ExperienceSchema);
